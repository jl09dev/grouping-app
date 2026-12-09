// 只查詢 PixelLab 走路動畫工具的參數與說明，不生成、不扣額度。
// 用法（PowerShell，在 資訊管理專案 資料夾）：node out\pixellab\walk-schema.cjs
const fs = require('node:fs/promises'), path = require('node:path'), child = require('node:child_process');
let token, endpoint, session, protocol = '2024-11-05', counter = 0;
const redact = s => String(s).split(token || 'UNSET_SECRET').join('[REDACTED]');

async function rpc(method, params = {}, notification = false) {
  const id = ++counter;
  const headers = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream', 'MCP-Protocol-Version': protocol };
  if (session) headers['Mcp-Session-Id'] = session;
  const r = await fetch(endpoint, { method: 'POST', headers,
    body: JSON.stringify({ jsonrpc: '2.0', ...(notification ? {} : { id }), method, params }) });
  if (r.headers.get('mcp-session-id')) session = r.headers.get('mcp-session-id');
  if (!r.ok) throw Error('PixelLab HTTP ' + r.status);
  const raw = await r.text(); if (!raw) return null;
  const msgs = raw.trim().startsWith('{') ? [JSON.parse(raw)] : raw.split('\n').filter(l => l.startsWith('data: '))
    .map(l => { try { return JSON.parse(l.slice(6)); } catch { return null; } }).filter(Boolean);
  const msg = msgs.find(m => m.id === id) || msgs[msgs.length - 1];
  if (msg?.error) throw Error(redact(JSON.stringify(msg.error)));
  return msg?.result;
}

(async () => {
  const cfg = await fs.readFile(path.join(require('node:os').homedir(), '.codex', 'config.toml'), 'utf8');
  const section = cfg.match(/^\[mcp_servers\.pixellab\]\s*\n([\s\S]*?)(?=^\[|$(?![\s\S]))/m)[1];
  endpoint = JSON.parse(section.match(/^url\s*=\s*(".*")/m)[1]);
  const name = JSON.parse(section.match(/^bearer_token_env_var\s*=\s*(".*")/m)[1]);
  token = child.execFileSync('powershell.exe', ['-NoProfile', '-Command',
    '$n=[Console]::In.ReadToEnd();$v=[Environment]::GetEnvironmentVariable($n,"Process");if(!$v){$v=[Environment]::GetEnvironmentVariable($n,"User")};if(!$v){$v=[Environment]::GetEnvironmentVariable($n,"Machine")};[Console]::Write($v)'],
    { input: name, encoding: 'utf8', windowsHide: true }).trim();
  if (!token) throw Error('讀不到 Token');
  const hello = await rpc('initialize', { protocolVersion: protocol, capabilities: {}, clientInfo: { name: 'walk-schema', version: '1.0.0' } });
  protocol = hello.protocolVersion; await rpc('notifications/initialized', {}, true);
  const tools = [];
  let cursor;
  do { const r = await rpc('tools/list', cursor ? { cursor } : {}); tools.push(...(r.tools || [])); cursor = r.nextCursor; } while (cursor);
  const wanted = tools.filter(t => /animat|walk|skeleton|balance|wait_for_jobs|get_image/i.test(t.name));
  await fs.mkdir(path.join(__dirname, 'out'), { recursive: true });
  const out = path.join(__dirname, 'out', 'walk-schema.json');
  await fs.writeFile(out, redact(JSON.stringify(wanted, null, 2)));
  console.log('✔ 已存：' + out);
  console.log('工具：' + wanted.map(t => t.name).join(', '));
})().catch(e => { console.error('✘ 停止：', redact(e.message)); process.exit(1); });
