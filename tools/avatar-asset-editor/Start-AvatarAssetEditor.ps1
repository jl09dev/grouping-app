param(
    [ValidateRange(1024, 65535)]
    [int]$Port = 8787
)

$ErrorActionPreference = 'Stop'
$toolPath = $PSScriptRoot
$projectPath = (Resolve-Path -LiteralPath (Join-Path $toolPath '../..')).Path
$assetsPath = Join-Path $projectPath 'assets'
$outputPath = Join-Path $assetsPath 'avatar-imports'
$origin = "http://127.0.0.1:$Port"
$maxRequest = 64MB
$utf8 = [System.Text.UTF8Encoding]::new($false)
$pngHeader = [byte[]]@(137, 80, 78, 71, 13, 10, 26, 10)

# Reject redirected asset directories before creating or writing any files.
function Assert-LocalDirectory([string]$Path) {
    $item = Get-Item -LiteralPath $Path -Force
    if (!$item.PSIsContainer -or ($item.Attributes -band [IO.FileAttributes]::ReparsePoint)) {
        throw 'The export directory must be a regular local directory.'
    }
}

# Write a response with a fixed content type and no third-party access.
function Write-Response($Context, [int]$Status, [string]$Type, [byte[]]$Bytes) {
    $response = $Context.Response
    $response.StatusCode = $Status
    $response.ContentType = $Type
    $response.Headers['Cache-Control'] = 'no-store'
    $response.Headers['X-Content-Type-Options'] = 'nosniff'
    $response.Headers['Content-Security-Policy'] = "default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'"
    $response.ContentLength64 = $Bytes.Length
    $response.OutputStream.Write($Bytes, 0, $Bytes.Length)
}

# Serialize the save result or an error.
function Write-Json($Context, [int]$Status, $Object) {
    Write-Response $Context $Status 'application/json; charset=utf-8' ($utf8.GetBytes(($Object | ConvertTo-Json -Depth 20 -Compress)))
}

# Validate and decode the package before writing a new versioned directory.
function Save-Package($Request) {
    if ($Request.Headers['Origin'] -ne $origin -or $Request.Headers['X-Avatar-Editor'] -ne '1' -or
        $Request.ContentType -notmatch '^application/json(?:;|$)') {
        throw 'Save requests must come from this local editor.'
    }
    if ($Request.ContentLength64 -lt 1 -or $Request.ContentLength64 -gt $maxRequest) {
        throw 'The request is missing or exceeds 64 MB.'
    }
    $reader = [IO.StreamReader]::new($Request.InputStream, $utf8)
    try {
        $package = $reader.ReadToEnd() | ConvertFrom-Json
    } finally {
        $reader.Dispose()
    }
    if ($package.slug -cnotmatch '^[a-z0-9][a-z0-9-]{0,39}$' -or $package.manifest.version -ne 1) {
        throw 'The asset name or manifest version is invalid.'
    }
    if (!$package.images -or $package.images.Count -gt 2048) {
        throw 'The package must contain 1 to 2048 images.'
    }
    $imageNames = [Collections.Generic.HashSet[string]]::new([StringComparer]::OrdinalIgnoreCase)
    $files = foreach ($image in $package.images) {
        if ($image.name -cnotmatch '^[a-z0-9][a-z0-9-]{0,100}\.png$' -or
            $image.name -match '^(con|prn|aux|nul|com[1-9]|lpt[1-9])\.' -or !$imageNames.Add($image.name)) {
            throw 'The package contains an invalid or duplicate PNG name.'
        }
        $bytes = [Convert]::FromBase64String($image.data)
        if ($bytes.Length -lt 33 -or ($bytes[0..7] -join ',') -ne ($pngHeader -join ',')) {
            throw 'The package contains an invalid PNG header.'
        }
        [PSCustomObject]@{Name = $image.name; Bytes = $bytes}
    }
    $manifest = $package.manifest | ConvertTo-Json -Depth 30

    Assert-LocalDirectory $assetsPath
    if (![IO.Directory]::Exists($outputPath)) { [IO.Directory]::CreateDirectory($outputPath) | Out-Null }
    Assert-LocalDirectory $outputPath
    $suffix = [Guid]::NewGuid().ToString('N').Substring(0, 10)
    $folder = "$($package.slug)-$(Get-Date -Format 'yyyyMMdd-HHmmss')-$suffix"
    $destination = Join-Path $outputPath $folder
    $draft = Join-Path $outputPath ('.staging-' + $suffix)
    if ([IO.Directory]::Exists($draft) -or [IO.Directory]::Exists($destination)) {
        throw 'An export directory already exists. Please try again.'
    }
    [IO.Directory]::CreateDirectory($draft) | Out-Null
    $created = [Collections.Generic.List[string]]::new()
    try {
        foreach ($file in $files) {
            $path = Join-Path $draft $file.Name
            $stream = [IO.File]::Open($path, [IO.FileMode]::CreateNew)
            $created.Add($path)
            try { $stream.Write($file.Bytes, 0, $file.Bytes.Length) } finally { $stream.Dispose() }
        }
        $manifestPath = Join-Path $draft 'avatar.json'
        $stream = [IO.File]::Open($manifestPath, [IO.FileMode]::CreateNew)
        $created.Add($manifestPath)
        try {
            $bytes = $utf8.GetBytes($manifest)
            $stream.Write($bytes, 0, $bytes.Length)
        } finally { $stream.Dispose() }
        [IO.Directory]::Move($draft, $destination)
    } catch {
        foreach ($path in $created) { [IO.File]::Delete($path) }
        [IO.Directory]::Delete($draft)
        throw
    }
    return @{path = "assets/avatar-imports/$folder"; images = $imageNames.Count}
}

$routes = @{
    '/' = @('index.html', 'text/html; charset=utf-8')
    '/editor.js' = @('editor.js', 'text/javascript; charset=utf-8')
}
$listener = [Net.HttpListener]::new()
$listener.Prefixes.Add("$origin/")
$listener.Start()
Write-Host "Avatar Asset Editor: $origin/"
Write-Host "Assets: $outputPath"
Write-Host 'Press Ctrl+C to stop.'
try {
    while ($listener.IsListening) {
        $pending = $listener.GetContextAsync()
        while (!$pending.IsCompleted) { Start-Sleep -Milliseconds 100 }
        $context = $pending.GetAwaiter().GetResult()
        try {
            $request = $context.Request
            $route = $request.Url.AbsolutePath
            if ($request.UserHostName -ne "127.0.0.1:$Port") {
                Write-Json $context 403 @{error = 'This editor only accepts requests on 127.0.0.1.'}
            } elseif ($request.HttpMethod -eq 'GET' -and $routes.ContainsKey($route)) {
                $file, $type = $routes[$route]
                Write-Response $context 200 $type ([IO.File]::ReadAllBytes((Join-Path $toolPath $file)))
            } elseif ($request.HttpMethod -eq 'POST' -and $route -eq '/api/save') {
                $result = Save-Package $request
                Write-Json $context 201 $result
                Write-Host "Saved $($result.images) PNGs: $($result.path)"
            } else {
                Write-Json $context 404 @{error = 'This route is not available.'}
            }
        } catch {
            try { Write-Json $context 400 @{error = $_.Exception.Message} } catch { Write-Warning $_.Exception.Message }
        } finally {
            $context.Response.Close()
        }
    }
} finally {
    $listener.Close()
}
