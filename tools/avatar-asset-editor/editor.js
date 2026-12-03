(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const directions = ['down', 'left', 'right', 'up'];
  const opposite = {left: 'right', right: 'left'};
  const categories = {
    skin: '膚色', hair: '髮型', face: '五官', top: '上衣', jacket: '外套',
    pants: '褲子', shoes: '鞋子', accessory: '配件'
  };
  const anchorLabels = {head: '頭部', body: '身體', feet: '腳底'};
  const maxSourcePixels = 32 * 1024 * 1024;
  const anchors = {};
  const layers = [];
  const marked = new Set();
  let active;
  let playing = false;
  let busy = false;
  let phase = 0;
  let lastTick = 0;

  const preview = byId('preview');
  const status = byId('status');
  const bounded = (value, min, max, fallback = min) =>
    Number.isFinite(value) ? Math.max(min, Math.min(max, Math.round(value))) : fallback;
  const number = (id, min, max, fallback) => bounded(byId(id).valueAsNumber, min, max, fallback);
  const size = () => [number('width', 16, 256, 128), number('height', 16, 256, 128)];
  const direction = () => byId('direction').value;
  const emptyDirections = () => Object.fromEntries(directions.map(dir => [dir, []]));
  const tell = message => { status.textContent = message; };
  const rgb = hex => hex.slice(1).match(/../g).map(value => parseInt(value, 16));

  // 建立不做平滑插值的透明畫布。
  function surface(width, height) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    canvas.getContext('2d').imageSmoothingEnabled = false;
    return canvas;
  }

  // 建立下拉選單選項。
  function option(label, value) {
    return new Option(label, value);
  }

  // 建立三組定位點的座標欄位。
  function setupAnchors() {
    const panel = byId('anchors');
    for (const [name, label] of Object.entries(anchorLabels)) {
      for (const axis of ['x', 'y']) {
        const field = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'number';
        input.min = 0;
        input.max = 256;
        input.id = `anchor-${name}-${axis}`;
        field.append(`${label} ${axis.toUpperCase()}`, input);
        panel.append(field);
      }
    }
    resetAnchors();
  }

  // 將 128 格原稿的定位點換算到目前尺寸。
  function resetAnchors() {
    const [width, height] = size();
    const defaults = {head: 44, body: 80, feet: 112};
    for (const [name, y] of Object.entries(defaults)) {
      byId(`anchor-${name}-x`).value = Math.round(width / 2);
      byId(`anchor-${name}-y`).value = Math.round(y * height / 128);
    }
    updateAnchors();
  }

  // 讀取有效範圍內的定位點並更新畫面。
  function updateAnchors() {
    const [width, height] = size();
    for (const name of Object.keys(anchorLabels)) {
      anchors[name] = {
        x: number(`anchor-${name}-x`, 0, width),
        y: number(`anchor-${name}-y`, 0, height)
      };
    }
    render();
  }

  // 依素材名稱猜測分類，匯入後仍可更改。
  function inferCategory(name) {
    const rules = [
      [/hair.?tie|accessor|glasses|配件|髮圈|眼鏡/i, 'accessory'],
      [/hair|髮/i, 'hair'], [/face|眼睛|五官/i, 'face'],
      [/body|skin|膚|身體/i, 'skin'], [/jacket|coat|外套/i, 'jacket'],
      [/pants|cargo|trousers|褲/i, 'pants'], [/shoe|boot|鞋/i, 'shoes'],
      [/shirt|hoodie|hoddie|outfit|top|上衣|衣/i, 'top']
    ];
    return rules.find(([pattern]) => pattern.test(name))?.[1] || 'accessory';
  }

  // 等待瀏覽器完成 PNG 解碼。
  function loadImage(source) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('無法讀取 PNG 圖片'));
      image.src = source;
    });
  }

  // 從影格表切出一張不縮放的影格。
  function slice(image, x, y, width, height) {
    const frame = surface(width, height);
    frame.getContext('2d').drawImage(image, x, y, width, height, 0, 0, width, height);
    return frame;
  }

  // 在分配畫布前檢查影格規模。
  function withinFrameLimit(count, width, height) {
    if (!Number.isInteger(count) || count < 1 || count > 64 ||
        !Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1 ||
        width > 1024 || height > 1024 || count * width * height > 16777216) {
      throw new Error('每層限 64 格、單格最大 1024×1024，且 PNG 必須能平均切格');
    }
  }

  // 依 Piskel 的欄列索引還原各層影格，保留空白格和圖層透明度。
  async function importPiskel(file) {
    const input = JSON.parse((await file.text()).replace(/^\ufeff/, ''));
    const {width, height, layers: rawLayers} = input.piskel || {};
    if (!Array.isArray(rawLayers) || !rawLayers.length || rawLayers.length > 48) {
      throw new Error('Piskel 必須包含 1 至 48 個圖層');
    }
    const inputLayers = rawLayers.map(raw => typeof raw === 'string' ? JSON.parse(raw) : raw);
    let pixels = 0;
    for (const {frameCount} of inputLayers) {
      withinFrameLimit(frameCount, width, height);
      pixels += frameCount * width * height;
    }
    if (pixels > maxSourcePixels) throw new Error('Piskel 素材過大，請分批匯入。');
    const imported = [];
    for (const item of inputLayers) {
      const {frameCount, chunks, opacity = 1} = item;
      if (!Array.isArray(chunks)) throw new Error('Piskel 缺少圖層影格資料');
      const frames = Array(frameCount).fill(null);
      for (const chunk of chunks) {
        const png = chunk.base64PNG;
        if (typeof png !== 'string' || !/^(?:data:image\/png;base64,)?[\w+/=]+$/.test(png)) {
          throw new Error('Piskel 只接受內嵌 PNG');
        }
        const image = await loadImage(png.startsWith('data:') ? png : 'data:image/png;base64,' + png);
        for (const [column, rowIndexes] of chunk.layout.entries()) {
          for (const [row, index] of rowIndexes.entries()) {
            if (!Number.isInteger(index) || index < 0 || index >= frames.length) continue;
            if ((column + 1) * width > image.width || (row + 1) * height > image.height) {
              throw new Error('Piskel 影格位置超出素材');
            }
            frames[index] = slice(image, column * width, row * height, width, height);
          }
        }
      }
      imported.push({
        name: String(item.name || '圖層'),
        frames: frames.map(frame => frame || surface(width, height)),
        opacity: Math.max(0, Math.min(1, Number(opacity) || 0))
      });
    }
    return imported;
  }

  // 依匯入格線切分 PNG，單張模式也使用相同流程。
  async function importPng(file, options) {
    const url = URL.createObjectURL(file);
    try {
      const image = await loadImage(url);
      const {columns, rows} = options;
      const width = image.width / columns;
      const height = image.height / rows;
      withinFrameLimit(columns * rows, width, height);
      const frames = [];
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          frames.push(slice(image, column * width, row * height, width, height));
        }
      }
      return [{name: file.name.replace(/\.png$/i, ''), frames, opacity: 1}];
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  // 建立可調整的圖層，依對應表分配方向。
  function addLayer(item, options, sourceName) {
    const mapped = emptyDirections();
    item.frames.forEach((frame, index) => {
      const dir = options.mapping[index] || options.direction;
      if (dir !== 'skip') mapped[dir].push(frame);
    });
    const layer = {
      name: item.name.slice(0, 80), sourceName, category: inferCategory(item.name),
      frames: mapped, opacity: item.opacity, visible: true, x: 0, y: 0,
      scaleX: 100, scaleY: 100, background: null, colors: [], cache: new WeakMap()
    };
    layers.push(layer);
    marked.add(layer);
    active ??= layer;
  }

  // 逐檔匯入，個別檔案錯誤不影響其他檔案。
  async function importFiles() {
    const files = [...byId('files').files];
    if (busy || !files.length) return tell('請選擇要匯入的檔案。');
    const raw = byId('mapping').value.trim().toLowerCase();
    const mapping = raw ? raw.split(/[\s,]+/) : [];
    if (mapping.some(dir => !directions.includes(dir) && dir !== 'skip')) return tell('方向對應包含無法辨識的值。');
    const sheet = byId('png-mode').value === 'sheet';
    const options = {
      mapping, direction: direction(),
      columns: sheet ? number('cols', 1, 64) : 1,
      rows: sheet ? number('rows', 1, 64) : 1
    };
    let added = 0;
    const countPixels = frames => frames.reduce((sum, frame) => sum + frame.width * frame.height, 0);
    let pixels = layers.reduce((sum, layer) => sum + countPixels(Object.values(layer.frames).flat()), 0);
    const errors = [];
    setBusy(true);
    tell('正在匯入素材…');
    try {
      for (const file of files) {
        try {
          if (file.size > 25 * 1024 * 1024) throw new Error('單檔超過 25 MB');
          let imported;
          if (/\.piskel$/i.test(file.name)) imported = await importPiskel(file);
          else if (/\.png$/i.test(file.name)) imported = await importPng(file, options);
          else throw new Error('檔案類型不支援');
          if (layers.length + imported.length > 48) throw new Error('整份素材包最多 48 層');
          const addedPixels = imported.reduce((sum, item) => sum + countPixels(item.frames), 0);
          if (pixels + addedPixels > maxSourcePixels) throw new Error('素材包過大，請拆成多個素材包。');
          for (const item of imported) addLayer(item, options, file.name);
          pixels += addedPixels;
          added += imported.length;
        } catch (error) {
          errors.push(`${file.name}：${error.message}`);
        }
      }
    } finally {
      setBusy(false);
      refresh();
    }
    tell([`已匯入 ${added} 層。`, ...errors].join(' '));
  }

  // 鎖定匯入與儲存，避免操作重疊。
  function setBusy(value) {
    busy = value;
    byId('save').disabled = value;
    byId('import').disabled = value;
  }

  // 逐一比較 RGB 色彩通道。
  function withinColor(bytes, offset, target, tolerance) {
    return target.every((value, channel) => Math.abs(bytes[offset + channel] - value) <= tolerance);
  }

  // 從四邊向內尋找連通的背景色，保留被輪廓包住的同色像素。
  function removeBorderBackground(image, {color, tolerance, automatic}) {
    const {width, height, data} = image;
    if (automatic) {
      const corners = [0, width - 1, (height - 1) * width, width * height - 1].map(index => index * 4);
      const opaque = corners.filter(offset => data[offset + 3] >= 250);
      if (opaque.length < 3) return;
      const candidate = opaque.find(offset => {
        const color = [...data.slice(offset, offset + 3)];
        return opaque.filter(other => withinColor(data, other, color, tolerance)).length >= 3;
      });
      if (candidate === undefined) return;
      color = [...data.slice(candidate, candidate + 3)];
    }
    const seen = new Uint8Array(width * height);
    const queue = new Int32Array(seen.length);
    let tail = 0;
    // 將符合背景條件的像素加入走訪佇列。
    function visit(index) {
      if (seen[index]) return;
      seen[index] = 1;
      const offset = index * 4;
      if (data[offset + 3] && !withinColor(data, offset, color, tolerance)) return;
      data[offset + 3] = 0;
      queue[tail++] = index;
    }
    for (let x = 0; x < width; x++) {
      visit(x);
      visit((height - 1) * width + x);
    }
    for (let y = 0; y < height; y++) {
      visit(y * width);
      visit(y * width + width - 1);
    }
    for (let head = 0; head < tail; head++) {
      const index = queue[head];
      const x = index % width;
      if (x) visit(index - 1);
      if (x < width - 1) visit(index + 1);
      if (index >= width) visit(index - width);
      if (index < width * (height - 1)) visit(index + width);
    }
  }

  // 快取目前去背和換色結果，保留原始影格供還原。
  function processedFrame(layer, source) {
    if (!layer.background && !layer.colors.length) return source;
    if (layer.cache.has(source)) return layer.cache.get(source);
    const result = surface(source.width, source.height);
    const ctx = result.getContext('2d');
    ctx.drawImage(source, 0, 0);
    const image = ctx.getImageData(0, 0, source.width, source.height);
    if (layer.background) removeBorderBackground(image, layer.background);
    const {data} = image;
    if (layer.colors.length) {
      for (let i = 0; i < data.length; i += 4) {
        if (!data[i + 3]) continue;
        for (const {from, to, tolerance} of layer.colors) {
          if (withinColor(data, i, from, tolerance)) data.set(to, i);
        }
      }
    }
    ctx.putImageData(image, 0, 0);
    layer.cache.set(source, result);
    return result;
  }

  // 對勾選圖層套用同一個處理方式並清除快取。
  function applyBatch(action) {
    const selected = layers.filter(layer => marked.has(layer));
    if (!selected.length) return tell('請勾選至少一個圖層。');
    for (const layer of selected) {
      action(layer);
      layer.cache = new WeakMap();
    }
    render();
    tell(`已更新 ${selected.length} 個圖層。`);
  }

  // 優先使用指定方向，缺少左右任一側時取對側鏡射。
  function sourceFrames(layer, dir) {
    const direct = layer.frames[dir];
    if (direct.length) return {frames: direct, mirrored: false};
    return {frames: layer.frames[opposite[dir]] || [], mirrored: Boolean(opposite[dir])};
  }

  // 以目前方向最長的可見圖層決定播放長度。
  function frameCount(dir) {
    return Math.max(0, ...layers.filter(layer => layer.visible).map(layer => sourceFrames(layer, dir).frames.length));
  }

  // 將影格裁在統一畫布內後，依整數位置與大小繪製。
  function drawLayer(ctx, layer, frame, offsetX = 0, offsetY = 0, mirrored = false, withOpacity = true) {
    const source = processedFrame(layer, frame);
    const width = Math.max(1, Math.round(source.width * layer.scaleX / 100));
    const height = Math.max(1, Math.round(source.height * layer.scaleY / 100));
    const [canvasWidth, canvasHeight] = size();
    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.beginPath();
    ctx.rect(0, 0, canvasWidth, canvasHeight);
    ctx.clip();
    if (mirrored) {
      ctx.translate(canvasWidth, 0);
      ctx.scale(-1, 1);
    }
    ctx.globalAlpha = withOpacity ? layer.opacity : 1;
    ctx.drawImage(source, layer.x, layer.y, width, height);
    ctx.restore();
  }

  // 由底往上疊合圖層，較短的圖層停在最後一格。
  function compose(ctx, dir, index) {
    for (const layer of layers) {
      if (!layer.visible) continue;
      const {frames, mirrored} = sourceFrames(layer, dir);
      if (frames.length) drawLayer(ctx, layer, frames[Math.min(index, frames.length - 1)], 0, 0, mirrored);
    }
  }

  // 畫出即時預覽，定位線只顯示在編輯畫面。
  function render() {
    const [width, height] = size();
    if (preview.width !== width || preview.height !== height) {
      preview.width = width;
      preview.height = height;
    }
    const ctx = preview.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, width, height);
    compose(ctx, direction(), phase);
    if (!byId('guides').checked) return;
    ctx.font = `${Math.max(5, Math.round(height / 16))}px sans-serif`;
    for (const [name, point] of Object.entries(anchors)) {
      ctx.fillStyle = '#19789a';
      ctx.fillRect(0, point.y, width, 1);
      ctx.fillRect(point.x - 2, point.y - 2, 5, 5);
      ctx.fillText(anchorLabels[name], 2, point.y - 2);
    }
  }

  // 更新目前方向的影格選單與方向摘要。
  function refreshFrames() {
    const count = frameCount(direction());
    phase = Math.min(phase, Math.max(0, count - 1));
    byId('frame').replaceChildren(...Array.from({length: Math.max(1, count)}, (_, index) => option(index + 1, index)));
    byId('frame').value = phase;
    byId('coverage').textContent = directions.map(dir => `${dir} ${frameCount(dir)} 格`).join(' · ');
    byId('play').disabled = count < 2;
    render();
  }

  // 重建圖層清單並同步目前圖層的編輯欄位。
  function refresh() {
    const list = byId('layers');
    list.replaceChildren();
    for (const [index, layer] of layers.entries()) {
      const row = document.createElement('li');
      const check = document.createElement('input');
      check.type = 'checkbox';
      check.checked = marked.has(layer);
      check.setAttribute('aria-label', `批次選取 ${layer.name}`);
      check.addEventListener('change', () => check.checked ? marked.add(layer) : marked.delete(layer));
      const chosen = document.createElement('button');
      chosen.type = 'button';
      chosen.textContent = `${index + 1}. ${layer.name} · ${categories[layer.category]}${layer.visible ? '' : '（隱藏）'}`;
      chosen.setAttribute('aria-pressed', layer === active);
      chosen.addEventListener('click', () => { active = layer; refresh(); });
      row.append(check, chosen);
      list.append(row);
    }
    byId('layer-settings').disabled = !active;
    byId('up').disabled = !active || layers.at(-1) === active;
    byId('down').disabled = !active || layers[0] === active;
    byId('remove').disabled = !active;
    if (active) {
      byId('layer-name').value = active.name;
      byId('category').value = active.category;
      byId('visible').checked = active.visible;
      byId('layer-x').value = active.x;
      byId('layer-y').value = active.y;
      byId('scale-x').value = active.scaleX;
      byId('scale-y').value = active.scaleY;
    }
    refreshFrames();
  }

  // 對調相鄰圖層的前後順序。
  function moveLayer(delta) {
    const index = layers.indexOf(active);
    const target = index + delta;
    if (index < 0 || target < 0 || target >= layers.length) return;
    [layers[index], layers[target]] = [layers[target], layers[index]];
    refresh();
  }

  // 用實際像素範圍，把圖層對到所屬部位的定位點。
  function alignLayer() {
    if (!active) return;
    const frames = sourceFrames(active, direction()).frames;
    const source = frames[phase] || frames[0] || directions.flatMap(dir => active.frames[dir])[0];
    if (!source) return tell('目前圖層沒有可對齊的影格。');
    const frame = processedFrame(active, source);
    const {data} = frame.getContext('2d').getImageData(0, 0, frame.width, frame.height);
    let left = frame.width, right = -1, top = frame.height, bottom = -1;
    for (let y = 0; y < frame.height; y++) {
      for (let x = 0; x < frame.width; x++) {
        if (!data[(y * frame.width + x) * 4 + 3]) continue;
        left = Math.min(left, x); right = Math.max(right, x);
        top = Math.min(top, y); bottom = Math.max(bottom, y);
      }
    }
    if (right < 0) return tell('目前影格是空白，請選擇有內容的影格。');
    const {head, body, feet} = anchors;
    const heightRatio = size()[1] / 128;
    const targets = {
      skin: [feet.x, feet.y, bottom + 1],
      shoes: [feet.x, feet.y, bottom + 1],
      hair: [head.x, head.y + 10 * heightRatio, bottom + 1],
      face: [head.x, head.y + 10 * heightRatio, (top + bottom + 1) / 2],
      accessory: [head.x, head.y, (top + bottom + 1) / 2],
      top: [body.x, body.y, (top + bottom + 1) / 2],
      jacket: [body.x, body.y, (top + bottom + 1) / 2],
      pants: [body.x, body.y + 16 * heightRatio, (top + bottom + 1) / 2]
    };
    const [x, y, sourceY] = targets[active.category];
    active.x = Math.round(x - (left + right + 1) / 2 * active.scaleX / 100);
    active.y = Math.round(y - sourceY * active.scaleY / 100);
    refresh();
  }

  // 將名稱轉成檔名安全的短字串。
  function slug(value, fallback) {
    return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || fallback;
  }

  // 產生圖層素材、合成素材、遊戲尺寸影格表和設定。
  function makeExport() {
    const [width, height] = size();
    const pack = byId('pack').value.trim();
    const mode = byId('format').value;
    const images = [];
    let payloadLength = 0;
    const record = (name, canvas) => {
      const data = canvas.toDataURL('image/png').split(',')[1];
      if (!data) throw new Error('無法產生 PNG，請減少畫布或影格數量。');
      payloadLength += data.length;
      if (payloadLength > 48 * 1024 * 1024 || images.length >= 2048) {
        throw new Error('素材包過大，請改用影格表或分批儲存。');
      }
      images.push({name, data});
      return name;
    };
    const layerData = layers.map((layer, index) => {
      const id = `${String(index + 1).padStart(2, '0')}-${layer.category}-${slug(layer.name, 'layer')}`;
      const exportDirections = {};
      for (const dir of directions) {
        const frames = layer.frames[dir];
        if (!frames.length) continue;
        const entry = {frameCount: frames.length};
        if (mode !== 'sheet') {
          entry.frames = frames.map((frame, frameIndex) => {
            const canvas = surface(width, height);
            drawLayer(canvas.getContext('2d'), layer, frame, 0, 0, false, false);
            return record(`${id}-${dir}-${String(frameIndex + 1).padStart(2, '0')}.png`, canvas);
          });
        }
        if (mode !== 'frames') {
          const sheet = surface(width * frames.length, height);
          frames.forEach((frame, frameIndex) => drawLayer(sheet.getContext('2d'), layer, frame, frameIndex * width, 0, false, false));
          entry.sheet = record(`${id}-${dir}-sheet.png`, sheet);
        }
        exportDirections[dir] = entry;
      }
      return {
        id, name: layer.name, category: layer.category, source: layer.sourceName, order: index,
        opacity: layer.opacity, visible: layer.visible, transformsBaked: true,
        transform: {x: layer.x, y: layer.y, scaleX: layer.scaleX, scaleY: layer.scaleY},
        directions: exportDirections
      };
    });
    const tileSize = 16;
    const gameFrames = 2;
    const runtime = surface(tileSize * gameFrames, tileSize * directions.length);
    const gameContext = runtime.getContext('2d');
    const art = surface(width, height);
    const artContext = art.getContext('2d');
    const extent = Math.max(1, Math.round(96 * height / 128));
    const packedDirections = {};
    const nativeDirections = {};
    for (const [row, dir] of directions.entries()) {
      const count = frameCount(dir);
      const mirrored = count > 0 && layers.some(layer => layer.visible && !layer.frames[dir].length && layer.frames[opposite[dir]]?.length);
      packedDirections[dir] = {row, available: Boolean(count), mirrored, sourceFrames: count ? [0, Math.floor(count / 2)] : []};
      if (!count) continue;
      const entry = {frameCount: count};
      const nativeSheet = mode !== 'frames' ? surface(width * count, height) : null;
      if (mode !== 'sheet') entry.frames = [];
      for (let index = 0; index < count; index++) {
        artContext.clearRect(0, 0, width, height);
        compose(artContext, dir, index);
        if (entry.frames) entry.frames.push(record(`avatar-${dir}-${index + 1}.png`, art));
        if (nativeSheet) nativeSheet.getContext('2d').drawImage(art, index * width, 0);
        for (const [column, source] of packedDirections[dir].sourceFrames.entries()) {
          if (index !== source) continue;
          gameContext.drawImage(art, anchors.feet.x - extent / 2, anchors.feet.y - extent, extent, extent,
            column * tileSize, row * tileSize, tileSize, tileSize);
        }
      }
      if (nativeSheet) entry.sheet = record(`avatar-${dir}-sheet.png`, nativeSheet);
      nativeDirections[dir] = entry;
    }
    if (!Object.keys(nativeDirections).length) throw new Error('至少需要一個可顯示的方向與影格。');
    const runtimeName = record('avatar-runtime-sheet.png', runtime);
    return {
      slug: slug(pack, 'avatar'), images,
      manifest: {
        version: 1, name: pack || 'avatar', canvas: {width, height}, anchors,
        layerOrder: 'bottom-to-top', frameDurationMs: number('speed', 50, 2000, 150),
        layers: layerData, composite: nativeDirections,
        runtime: {sheet: runtimeName, tileSize, framesPerDirection: gameFrames, directions: packedDirections}
      }
    };
  }

  // 交給本機服務儲存完整素材包。
  async function saveAssets() {
    if (busy) return;
    if (!layers.length) return tell('請先匯入素材。');
    if (location.protocol === 'file:') return tell('請用 Start-AvatarAssetEditor.ps1 開啟工具，才能儲存到專案。');
    setBusy(true);
    tell('正在產生透明 PNG 與 JSON…');
    try {
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const response = await fetch('/api/save', {
        method: 'POST',
        headers: {'Content-Type': 'application/json', 'X-Avatar-Editor': '1'},
        body: JSON.stringify(makeExport())
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || '儲存失敗');
      tell(`已儲存 ${data.images} 張 PNG 與 avatar.json 到 ${data.path}`);
    } catch (error) {
      tell(`儲存失敗：${error.message}`);
    } finally {
      setBusy(false);
    }
  }

  // 按照所選時間間隔切換走路影格。
  function animate(time) {
    const count = frameCount(direction());
    const interval = number('speed', 50, 2000, 150);
    if (playing && count > 1 && time - lastTick >= interval) {
      phase = (phase + 1) % count;
      lastTick = time;
      byId('frame').value = phase;
      render();
    }
    requestAnimationFrame(animate);
  }

  byId('category').replaceChildren(...Object.entries(categories).map(([id, name]) => option(name, id)));
  byId('import').addEventListener('click', importFiles);
  byId('save').addEventListener('click', saveAssets);
  byId('direction').addEventListener('change', () => { phase = 0; refreshFrames(); });
  byId('frame').addEventListener('change', event => { phase = Number(event.target.value); render(); });
  byId('play').addEventListener('click', event => {
    playing = !playing;
    lastTick = performance.now();
    event.target.setAttribute('aria-pressed', playing);
    event.target.textContent = playing ? '暫停走路' : '播放走路';
  });
  byId('guides').addEventListener('change', render);
  byId('anchors').addEventListener('input', updateAnchors);
  byId('width').addEventListener('change', resetAnchors);
  byId('height').addEventListener('change', resetAnchors);
  byId('reset-anchors').addEventListener('click', resetAnchors);
  byId('align').addEventListener('click', alignLayer);
  byId('select-all').addEventListener('click', () => {
    if (marked.size === layers.length) marked.clear();
    else for (const layer of layers) marked.add(layer);
    refresh();
  });
  byId('up').addEventListener('click', () => moveLayer(1));
  byId('down').addEventListener('click', () => moveLayer(-1));
  byId('remove').addEventListener('click', () => {
    const index = layers.indexOf(active);
    if (index < 0) return;
    marked.delete(active);
    layers.splice(index, 1);
    active = layers[Math.min(index, layers.length - 1)];
    refresh();
  });
  byId('layer-name').addEventListener('change', event => {
    active.name = event.target.value.trim() || '圖層';
    refresh();
  });
  byId('category').addEventListener('change', event => { active.category = event.target.value; refresh(); });
  byId('visible').addEventListener('change', event => { active.visible = event.target.checked; refresh(); });
  for (const [id, key, min, max] of [['layer-x', 'x', -512, 512], ['layer-y', 'y', -512, 512],
    ['scale-x', 'scaleX', 1, 400], ['scale-y', 'scaleY', 1, 400]]) {
    byId(id).addEventListener('input', () => { active[key] = number(id, min, max, active[key]); render(); });
  }
  byId('remove-bg').addEventListener('click', () => {
    const background = {color: rgb(byId('background').value), tolerance: number('background-tolerance', 0, 255),
      automatic: byId('auto-background').checked};
    applyBatch(layer => { layer.background = background; });
  });
  byId('restore-bg').addEventListener('click', () => applyBatch(layer => { layer.background = null; }));
  byId('recolor').addEventListener('click', () => {
    const rule = {from: rgb(byId('from').value), to: rgb(byId('to').value), tolerance: number('color-tolerance', 0, 255)};
    applyBatch(layer => layer.colors.push(rule));
  });
  byId('clear-colors').addEventListener('click', () => applyBatch(layer => { layer.colors = []; }));
  setupAnchors();
  refresh();
  requestAnimationFrame(animate);
})();
