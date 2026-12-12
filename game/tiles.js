// 小鎮街道素材：Sunnyside World（Daniel Diggle，https://danieldiggle.itch.io/sunnyside）。
// 圖集只放街道用到的圖，原圖 16px，畫面上一律放大 2 倍，和 PixelLab 小人的像素密度接近。
(() => {
  const SCALE = 2;
  const PROP = 1.5;
  const image = new Image();
  let ready = false;
  image.onload = () => { ready = true; };
  image.src = 'assets/town/sunnyside/sunnyside-street.png';

  // 圖集座標 [x, y, 寬, 高]，由素材原圖裁切打包而來。
  const SPRITES = {"grass":[[0,0,16,16],[16,0,16,16],[32,0,16,16],[48,0,16,16],[64,0,16,16],[80,0,16,16]],"dirt":[[96,0,16,16],[112,0,16,16],[128,0,16,16],[144,0,16,16],[160,0,16,16]],"lipTop":[[176,0,16,16]],"lipBottom":[[192,0,16,16]],"houseSubmit":[[208,0,32,32]],"houseWardrobe":[[0,32,32,32]],"tree":[[32,32,32,34],[64,32,32,34],[96,32,32,34],[128,32,32,34]],"bush":[[160,32,15,13]],"flowerbed":[[175,32,34,13]],"rocks":[[209,32,31,12]],"pond":[[0,66,32,10]],"board":[[32,66,24,32],[56,66,24,32]],"arcade":[[80,66,18,28],[98,66,18,28]],"pet0":[[116,66,9,14],[125,66,9,14]],"pet1":[[134,66,11,12],[145,66,11,12]],"pet2":[[156,66,13,14],[169,66,13,14]],"pet3":[[182,66,23,15],[205,66,23,15]]};

  // 用格子座標算固定的亂數，同一格每次都挑到同一張地磚。
  function hash(a, b) {
    let h = (a * 374761393 + b * 668265263) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return (h ^ (h >>> 16)) >>> 0;
  }

  // 把圖集裡一張圖的某一塊放大畫到畫布上，k 是放大倍數。
  function blit(ctx, rect, sx, sy, sw, sh, dx, dy, k = SCALE) {
    ctx.drawImage(image, rect[0] + sx, rect[1] + sy, sw, sh, dx, dy, sw * k, sh * k);
  }

  // 畫一個 16×16 世界格：一張 16px 素材放大後蓋 2×2 格，這裡只畫屬於這一格的那四分之一。
  function draw(ctx, kind, x, y, scale, worldX) {
    if (!ready) return false;
    const col = Math.floor((typeof worldX === 'number' ? worldX : x) / 16);
    const row = Math.floor(y / 16) + 1;  // 加 1 讓大格從道路上緣 y=80 開始對齊
    const qx = ((col % 2) + 2) % 2, qy = ((row % 2) + 2) % 2;
    const h = hash(Math.floor(col / 2), Math.floor(row / 2));
    const ground = kind === 'grass'
      ? SPRITES.grass[h % 10 < 7 ? 0 : 1 + (h % 5)]
      : SPRITES.dirt[h % SPRITES.dirt.length];
    blit(ctx, ground, qx * 8, qy * 8, 8, 8, x, y);
    if (kind === 'path-edge') blit(ctx, qy === 0 ? SPRITES.lipTop[0] : SPRITES.lipBottom[0], qx * 8, qy * 8, 8, 8, x, y);
    return true;
  }

  // 以底部中央 (x, y) 為基準畫一張圖，dx、dy 可微調位置。
  function place(ctx, rect, x, y, dx = 0, dy = 0, k = SCALE) {
    blit(ctx, rect, 0, 0, rect[2], rect[3], x - rect[2] * k / 2 + dx, y + dy - rect[3] * k, k);
    return true;
  }

  // 畫房子、樹、小擺設、告示牌、遊戲機和吉祥物；沒有對應素材的物件回傳 false，交給 street.js 的色塊畫法。
  function drawObject(ctx, name, x, y, scale, frame = 0) {
    if (!ready) return false;
    // 房子和上方的樹往下貼齊道路，電腦版畫面上緣才不會切掉屋頂。
    if (name === 'house-submit') return place(ctx, SPRITES.houseSubmit[0], x, y, 0, 4);
    if (name === 'house-wardrobe') return place(ctx, SPRITES.houseWardrobe[0], x, y, 0, 4);
    if (name === 'tree') {
      // 路下方的草地只有 36px 高，放不下大樹，改種樹叢；上方的樹往右移一點，避開換裝屋。
      if (y > 120) return place(ctx, SPRITES.bush[0], x, y);
      return place(ctx, SPRITES.tree[Math.floor(performance.now() / 400) % 4], x, y, 8, 9);
    }
    if (name === 'flowerbed') return place(ctx, SPRITES.flowerbed[0], x, y);
    if (name === 'rocks') return place(ctx, SPRITES.rocks[0], x, y);
    if (name === 'pond') return place(ctx, SPRITES.pond[0], x, y);
    // 告示牌、遊戲機和吉祥物是另外手繪的像素圖（配合 Sunnyside 色調），放大 1.5 倍和小人同高。
    if (name === 'board-task') return place(ctx, SPRITES.board[frame ? 1 : 0], x, y, 0, 3, PROP);
    if (name === 'arcade') return place(ctx, SPRITES.arcade[Math.floor(performance.now() / 450) % 2], x, y, 0, 3, PROP);
    if (name === 'pet') {
      const form = Math.max(0, Math.min(3, Math.floor(frame / 2)));
      return place(ctx, SPRITES['pet' + form][frame % 2], x, y, 0, 2, PROP);
    }
    return false;
  }

  window.TILES = { draw, drawObject };
})();
