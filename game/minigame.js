(function () {
  const colors = {
    night: '#4B3F72',
    parchment: '#F6E7C1',
    parchmentDark: '#E3CC97',
    ink: '#3B2615',
    wood: '#A0643C',
    woodDark: '#6B3F24',
    roof: '#C9503A',
    roofDark: '#8E3324',
    stone: '#B8B2A7',
    water: '#5BB4D9',
    gold: '#FFD45C',
    flower: '#F6F6F6'
  };
  const pins = {
    coffee: { x: 76, y: 70, length: 45 },
    trap: { x: 176, y: 103, length: 64 }
  };

  // 在畫布上繪製像素矩形。
  function pixel(ctx, x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height));
  }

  // 繪製共用咖啡落點、怪物平台與下層組員及陷阱。
  function drawRoom(ctx, coffeeProgress, game, now, trapOpen) {
    pixel(ctx, 0, 0, 320, 180, colors.night);
    pixel(ctx, 5, 5, 310, 170, colors.ink);
    pixel(ctx, 8, 8, 304, 164, colors.parchmentDark);
    pixel(ctx, 10, 10, 300, 100, colors.parchment);
    pixel(ctx, 10, 113, 300, 59, colors.stone);
    pixel(ctx, 10, 10, 300, 5, colors.woodDark);
    pixel(ctx, 10, 15, 300, 3, colors.wood);

    for (let x = 16; x < 310; x += 32) {
      pixel(ctx, x, 116, 2, 52, colors.parchmentDark);
      pixel(ctx, x + 12, 168, 12, 2, colors.ink);
    }

    drawTank(ctx, coffeeProgress, game);
    pixel(ctx, 10, 98, 136, 9, colors.ink);
    pixel(ctx, 10, 99, 135, 4, colors.wood);
    pixel(ctx, 250, 98, 60, 9, colors.ink);
    pixel(ctx, 251, 99, 59, 4, colors.wood);
    if (!trapOpen) {
      pixel(ctx, 180, 98, 71, 9, colors.ink);
      pixel(ctx, 181, 99, 69, 4, colors.woodDark);
    }

    drawCoffeeRoute(ctx);
    drawPit(ctx);
    if (game !== 'thaw' && game !== 'won') drawColdDetails(ctx, now);
    drawRoomText(ctx);
  }

  // 繪製左上獨立咖啡儲槽及下降的液面。
  function drawTank(ctx, coffeeProgress, game) {
    pixel(ctx, 17, 22, 119, 49, colors.ink);
    pixel(ctx, 20, 25, 113, 43, colors.woodDark);
    pixel(ctx, 24, 29, 105, 35, colors.wood);
    pixel(ctx, 28, 33, 97, 27, colors.parchmentDark);

    const pouring = game === 'coffee-intercept' || game === 'coffee-fall' || game === 'thaw' || game === 'won' || game === 'failure' || game === 'failed';
    const progress = pouring || game === 'failure' || game === 'failed' ? coffeeProgress : 0;
    const liquidHeight = Math.round(22 * (1 - progress));
    if (liquidHeight > 0) {
      const liquidY = 60 - liquidHeight;
      pixel(ctx, 69, liquidY, 50, liquidHeight, colors.woodDark);
      pixel(ctx, 69, liquidY, 50, 3, colors.wood);
      for (let x = 73; x < 113; x += 12) {
        pixel(ctx, x + Math.floor((Math.sin(x + coffeeProgress * 15) + 1) * 2), liquidY + 4, 6, 2, colors.parchmentDark);
      }
    }

    pixel(ctx, 17, 22, 119, 5, colors.woodDark);
    pixel(ctx, 103, 58, 31, 26, colors.ink);
    pixel(ctx, 106, 59, 25, 23, colors.woodDark);
    pixel(ctx, 109, 61, 19, 20, colors.wood);
    pixel(ctx, 110, 61, 17, 4, colors.parchmentDark);
    pixel(ctx, 17, 22, 7, 46, colors.woodDark);
    pixel(ctx, 132, 22, 4, 40, colors.woodDark);
  }

  // 以連續下坡的像素槽道連接咖啡出口、怪物平台與左下組員。
  function drawCoffeeRoute(ctx) {
    for (let step = 0; step < 10; step++) {
      const x = 119 + step * 6;
      const y = 76 + step;
      pixel(ctx, x, y, 11, 9, colors.ink);
      pixel(ctx, x + 2, y + 2, 8, 5, colors.woodDark);
      pixel(ctx, x + 2, y + 2, 8, 2, colors.wood);
    }
    for (let step = 0; step < 8; step++) {
      const x = 174 - step * 5;
      const y = 87 + step * 6;
      pixel(ctx, x, y, 11, 9, colors.ink);
      pixel(ctx, x + 2, y + 2, 8, 5, colors.woodDark);
      pixel(ctx, x + 2, y + 2, 8, 2, colors.wood);
    }
  }

  // 讓咖啡在錯誤路徑被怪物喝掉，或沿同一重力路徑落向組員。
  function drawCoffeeFlow(ctx, progress, game, now) {
    if (game !== 'coffee-intercept' && game !== 'coffee-fall' && game !== 'thaw' && game !== 'won') return;

    const intercepted = game === 'coffee-intercept';
    const firstLegProgress = intercepted ? progress : Math.min(1, progress / 0.42);
    const firstLegSteps = Math.floor(firstLegProgress * 10);
    for (let step = 0; step <= firstLegSteps; step++) {
      const x = 119 + step * 6;
      const y = 76 + step;
      pixel(ctx, x + 2, y + 2, 8, 4, step % 2 ? colors.wood : colors.woodDark);
      pixel(ctx, x + 3, y + 2, 5, 2, colors.parchmentDark);
    }

    if (!intercepted && progress > 0.42) {
      const secondLegProgress = Math.min(1, (progress - 0.42) / 0.58);
      const secondLegSteps = Math.floor(secondLegProgress * 8);
      for (let step = 0; step <= secondLegSteps; step++) {
        const x = 174 - step * 5;
        const y = 87 + step * 6;
        pixel(ctx, x + 2, y + 2, 8, 4, step % 2 ? colors.wood : colors.woodDark);
        pixel(ctx, x + 3, y + 2, 5, 2, colors.parchmentDark);
      }
    }

    const steam = Math.floor((now / 120) % 4);
    pixel(ctx, 115, 64 - steam, 3, 5, colors.parchment);
    pixel(ctx, 126, 62 + steam, 3, 5, colors.parchmentDark);
    const dropStep = Math.floor(now / 90) % (intercepted ? 9 : 17);
    if (intercepted) {
      const dropX = 121 + dropStep * 6;
      pixel(ctx, dropX, 79 + dropStep, 4, 6, colors.woodDark);
      pixel(ctx, dropX + 1, 80 + dropStep, 2, 2, colors.parchmentDark);
    } else if (dropStep < 9) {
      const dropX = 121 + dropStep * 6;
      pixel(ctx, dropX, 79 + dropStep, 4, 6, colors.woodDark);
    } else {
      const step = dropStep - 9;
      const dropX = 174 - step * 5;
      pixel(ctx, dropX, 90 + step * 6, 4, 6, colors.woodDark);
    }

    if (intercepted && progress > 0.25) {
      const gulp = Math.floor((now / 90) % 3);
      pixel(ctx, 161, 78 - gulp, 6, 6, colors.wood);
      pixel(ctx, 176, 76 - gulp, 4, 4, colors.parchmentDark);
    } else if (!intercepted && progress > 0.72) {
      const splash = Math.floor((progress - 0.72) * 42);
      pixel(ctx, 115 - splash, 143, 11, 5, colors.woodDark);
      pixel(ctx, 133 + splash, 143, 10, 5, colors.wood);
      pixel(ctx, 123, 137 - Math.floor((now / 55) % 4), 5, 5, colors.parchment);
      pixel(ctx, 108 - splash, 136 - Math.floor((now / 75) % 3), 4, 4, colors.wood);
      pixel(ctx, 142 + splash, 135 - Math.floor((now / 65) % 3), 4, 4, colors.woodDark);
    }
  }

  // 繪製由怪物平台斜向連通的下層陷阱。
  function drawPit(ctx) {
    pixel(ctx, 178, 113, 67, 33, colors.ink);
    pixel(ctx, 182, 117, 59, 26, colors.woodDark);
    for (let step = 0; step < 7; step++) {
      pixel(ctx, 179 + step * 9, 114 + step * 4, 13, 4, step % 2 ? colors.wood : colors.woodDark);
    }
    pixel(ctx, 225, 141, 70, 31, colors.ink);
    pixel(ctx, 229, 145, 62, 23, colors.night);
    pixel(ctx, 234, 147, 4, 18, colors.wood);
    pixel(ctx, 257, 148, 4, 16, colors.wood);
    pixel(ctx, 282, 147, 4, 18, colors.wood);
    pixel(ctx, 229, 143, 62, 4, colors.woodDark);
    pixel(ctx, 235, 156, 50, 2, colors.woodDark);
    pixel(ctx, 241, 163, 38, 2, colors.woodDark);
  }

  // 繪製組員腳邊的冰霜與飄動寒氣。
  function drawColdDetails(ctx, now) {
    const glint = Math.floor(now / 450) % 2;
    [105, 151].forEach(function (x, index) {
      pixel(ctx, x - 19, 167, 10, 3, colors.water);
      pixel(ctx, x + 8, 167, 12, 3, colors.water);
      pixel(ctx, x - 18, 123 + glint + index, 3, 7, colors.water);
      pixel(ctx, x + 13, 119 + (1 - glint) + index, 3, 8, colors.flower);
    });
  }

  // 繪製隔間標籤，不透露插銷的正確操作順序。
  function drawRoomText(ctx) {
    ctx.textBaseline = 'top';
    ctx.font = '12px sans-serif';
    ctx.fillStyle = colors.ink;
    ctx.fillText('咖啡', 34, 39);
    ctx.fillText('作業怪物', 174, 23);
    ctx.fillText('組員', 102, 117);
    ctx.fillText('陷阱', 247, 126);
  }

  // 繪製粗金色插銷、深色輪廓與圓形拉環。
  function drawPin(ctx, pin, shift, shaking) {
    const x = pin.x + shift;
    const y = pin.y + shaking;
    const shaft = pin.length;
    pixel(ctx, x - 3, y - 7, shaft + 20, 16, colors.ink);
    pixel(ctx, x, y - 5, shaft, 12, colors.gold);
    pixel(ctx, x + 2, y - 3, shaft - 5, 3, colors.parchment);
    pixel(ctx, x + 4, y + 3, shaft - 8, 3, colors.wood);
    pixel(ctx, x + shaft - 3, y - 4, 7, 10, colors.gold);
    drawRing(ctx, x + shaft + 9, y, colors.ink);
    drawRing(ctx, x + shaft + 9, y, colors.gold, true);
    pixel(ctx, x + shaft + 6, y - 2, 6, 4, colors.parchmentDark);
  }

  // 用像素方塊組成可辨識的圓形拉環。
  function drawRing(ctx, centerX, centerY, color, inner) {
    const rows = inner
      ? [[-4, 2, 4], [-2, 1, 6], [0, 1, 6], [2, 2, 4]]
      : [[-7, 3, 8], [-5, 1, 12], [-3, 0, 14], [-1, 0, 14], [1, 0, 14], [3, 1, 12], [5, 3, 8]];
    rows.forEach(function (row) {
      pixel(ctx, centerX - 7 + row[1], centerY + row[0], row[2], 2, color);
    });
  }

  // 依動畫階段繪製會攔咖啡、喝咖啡或跌入陷阱的怪物。
  function drawMonster(ctx, x, y, now, mode) {
    const gulp = mode === 'drinking' ? Math.floor(now / 150) % 2 : 0;
    pixel(ctx, x - 4, y + 7, 51, 40, colors.ink);
    pixel(ctx, x, y + 4, 43, 37, colors.stone);
    pixel(ctx, x + 4, y + 8, 35, 25, colors.parchment);
    pixel(ctx, x + 6, y + 16, 7, 8, colors.roof);
    pixel(ctx, x + 28, y + 16, 7, 8, colors.roof);
    pixel(ctx, x + 8, y + 18, 2, 3, colors.flower);
    pixel(ctx, x + 30, y + 18, 2, 3, colors.flower);
    pixel(ctx, x + 14, y + 29 - gulp, 17, mode === 'drinking' ? 7 : 4, colors.ink);
    pixel(ctx, x + 5, y + 2, 12, 7, colors.roofDark);
    pixel(ctx, x + 27, y + 2, 12, 7, colors.roofDark);
    pixel(ctx, x + 9, y, 8, 5, colors.roof);
    pixel(ctx, x + 28, y, 8, 5, colors.roof);
    pixel(ctx, x + 5, y + 39, 12, 6, colors.woodDark);
    pixel(ctx, x + 29, y + 39, 12, 6, colors.woodDark);

    if (mode === 'drinking') {
      pixel(ctx, x - 12, y + 20 - gulp, 12, 14, colors.ink);
      pixel(ctx, x - 10, y + 22 - gulp, 8, 8, colors.wood);
      pixel(ctx, x - 9, y + 21 - gulp, 6, 2, colors.parchmentDark);
      pixel(ctx, x - 5, y + 20 - gulp, 3, 4, colors.woodDark);
    } else if (mode === 'belch') {
      pixel(ctx, x + 44, y - 5, 6, 6, colors.parchment);
      pixel(ctx, x + 52, y - 12, 5, 5, colors.parchmentDark);
      pixel(ctx, x + 59, y - 17, 4, 4, colors.flower);
    }
  }

  // 呼叫共用小人繪製函式並呈現發抖、結冰或解凍跳躍。
  function drawMembers(ctx, now, state, iceAmount, shaking, jump) {
    const avatar = window.Game.get().avatar || window.DEFAULT_AVATAR;
    const frame = state === 'thaw' || state === 'won' ? Math.floor(now / 150) % 2 : 0;
    const members = [{ x: 105, direction: 'right' }, { x: 151, direction: 'left' }];
    members.forEach(function (member, index) {
      const wobble = shaking ? Math.round(Math.sin(now / 28 + index) * shaking) : 0;
      const x = member.x + wobble;
      const hop = jump ? Math.round(Math.abs(Math.sin(now / 105 + index)) * jump) : 0;
      window.drawAvatar(ctx, avatar, x, 166 - hop, 2, frame, member.direction);
      if (iceAmount > 0) drawIce(ctx, x, iceAmount, now, index, hop);
      if (state === 'thaw' || state === 'won') drawWarmth(ctx, x, now, index, hop);
    });
  }

  // 疊加半透明的像素冰塊、冰晶與融冰裂痕。
  function drawIce(ctx, centerX, amount, now, index, hop) {
    const top = 132 - hop;
    const height = Math.max(4, Math.round(38 * amount));
    ctx.save();
    ctx.globalAlpha = 0.7 * amount;
    pixel(ctx, centerX - 21, top + 4, 42, height - 4, colors.water);
    ctx.restore();
    pixel(ctx, centerX - 22, top + 4, 3, height - 7, colors.night);
    pixel(ctx, centerX + 19, top + 4, 3, height - 7, colors.night);
    pixel(ctx, centerX - 17, top, 34, 3, colors.water);
    pixel(ctx, centerX - 14, top + 2, 9, 3, colors.flower);
    pixel(ctx, centerX + 10, top + 8, 5, 3, colors.parchment);
    pixel(ctx, centerX - 21, top + height - 3, 12, 3, colors.water);
    pixel(ctx, centerX + 8, top + height - 3, 13, 3, colors.water);

    if (amount < 0.95) {
      const drift = Math.floor((now / 38 + index * 5) % 13);
      pixel(ctx, centerX - 25 - drift, top + 5 - drift, 4, 4, colors.water);
      pixel(ctx, centerX + 19 + drift, top + 13 - drift, 3, 3, colors.flower);
      pixel(ctx, centerX - 14 + drift, top + height - 7, 4, 2, colors.parchment);
    } else {
      pixel(ctx, centerX - 3, top + 13, 2, 10, colors.parchment);
      pixel(ctx, centerX - 1, top + 22, 7, 2, colors.parchment);
    }
  }

  // 加上融冰蒸氣與獲救後的像素星光。
  function drawWarmth(ctx, centerX, now, index, hop) {
    const puff = Math.floor((now / 95 + index * 3) % 4);
    pixel(ctx, centerX - 9, 129 - hop - puff, 4, 4, colors.parchment);
    pixel(ctx, centerX + 7, 126 - hop + puff, 4, 4, colors.flower);
    pixel(ctx, centerX - 18, 126 - hop + puff, 3, 3, colors.gold);
    pixel(ctx, centerX + 15, 131 - hop - puff, 3, 3, colors.gold);
  }

  // 建立 Deadline 大逃亡並回傳清理函式。
  function mountMinigame(el, onWin) {
    if (!el || typeof el.appendChild !== 'function') throw new TypeError('請提供遊戲容器 el。');
    if (onWin !== undefined && typeof onWin !== 'function') throw new TypeError('onWin 必須是函式。');
    if (!window.Game || typeof window.Game.reward !== 'function' || typeof window.drawAvatar !== 'function') {
      throw new Error('小遊戲需要先載入 Game 核心與 drawAvatar。');
    }

    const complete = typeof onWin === 'function' ? onWin : function () {};
    el.innerHTML =
      '<section class="deadline-game" aria-label="Deadline 大逃亡">' +
        '<header class="deadline-heading"><h2>Deadline 大逃亡</h2><p>觀察上下隔間，拉動金色插銷看看會發生什麼事。</p></header>' +
        '<canvas class="deadline-board" width="320" height="180" tabindex="0" aria-label="上下分層的像素解謎場景，點擊金色圓環插銷操作"></canvas>' +
        '<p class="deadline-status" role="status" aria-live="polite">教室裡的東西似乎都卡在奇怪的位置。</p>' +
        '<div class="deadline-controls" aria-label="插銷操作">' +
          '<button type="button" data-pin="coffee">左側插銷</button>' +
          '<button type="button" data-pin="trap">右側插銷</button>' +
        '</div>' +
        '<button class="deadline-retry" type="button" data-retry hidden>再來一次</button>' +
      '</section>';

    const canvas = el.querySelector('.deadline-board');
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('瀏覽器無法建立 2D 畫布。');
    const status = el.querySelector('.deadline-status');
    const controls = el.querySelector('.deadline-controls');
    const retry = el.querySelector('[data-retry]');
    const coffeeButton = el.querySelector('[data-pin="coffee"]');
    const trapButton = el.querySelector('[data-pin="trap"]');
    let state = 'ready';
    let stateStarted = 0;
    let animation = 0;
    let destroyed = false;
    let rewarded = false;
    let toastTimer = 0;
    let activePin = '';
    let nextState = '';
    let coffeeProgress = 0;
    let failureStarted = 0;
    const pulled = { coffee: false, trap: false };

    // 更新遊戲提示文字。
    function showStatus(text) {
      status.textContent = text;
    }

    // 設定目前可操作的插銷與重試按鈕。
    function updateControls() {
      coffeeButton.disabled = state !== 'ready' && state !== 'coffee-ready';
      trapButton.disabled = state !== 'ready';
      retry.hidden = state !== 'failed';
    }

    // 開始水平抽出被點擊的插銷。
    function pullPin(kind) {
      if (state !== 'ready' && state !== 'coffee-ready') return;
      if (kind === 'trap' && state !== 'ready') return;
      activePin = kind;
      nextState = kind === 'trap' ? 'monster-fall' : (state === 'ready' ? 'coffee-intercept' : 'coffee-fall');
      state = 'pulling';
      stateStarted = performance.now();
      showStatus('插銷正在滑動……');
      updateControls();
      canvas.focus();
    }

    // 顯示獎勵提示，並讓整合頁面的金幣數字跳動。
    function announceReward(amount) {
      if (!amount) return;
      const toast = document.querySelector('#toast');
      if (toast) {
        toast.textContent = '+' + amount + ' 金幣：小遊戲過關';
        toast.hidden = false;
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(function () { toast.hidden = true; }, 2000);
      }

      const coins = document.querySelector('[data-coins]');
      if (coins) {
        let started;
        requestAnimationFrame(function bounce(now) {
          started = started || now;
          const progress = Math.min(1, (now - started) / 250);
          coins.style.transform = 'translateY(' + -Math.round(Math.sin(progress * Math.PI) * 4) + 'px)';
          if (progress < 1 && coins.isConnected) requestAnimationFrame(bounce);
        });
      }
    }

    // 通關後只透過遊戲核心領獎一次，再通知呼叫端。
    function win() {
      if (rewarded) return;
      rewarded = true;
      state = 'won';
      updateControls();
      const amount = window.Game.reward('minigameWin');
      showStatus(amount > 0
        ? '+' + amount + ' 金幣：小遊戲過關！作業怪物已入坑，咖啡也成功送達。'
        : '過關！作業怪物已入坑，今天的小遊戲金幣已領完。');
      announceReward(amount);
      complete();
    }

    // 重置失敗關卡的機關與動畫。
    function restart() {
      if (state !== 'failed') return;
      state = 'ready';
      stateStarted = performance.now();
      coffeeProgress = 0;
      activePin = '';
      nextState = '';
      failureStarted = 0;
      pulled.coffee = false;
      pulled.trap = false;
      showStatus('教室裡的東西似乎都卡在奇怪的位置。');
      updateControls();
      canvas.focus();
    }

    // 將畫布點擊座標對應到兩個大型金色拉環。
    function clickBoard(event) {
      const bounds = canvas.getBoundingClientRect();
      const x = (event.clientX - bounds.left) * canvas.width / bounds.width;
      const y = (event.clientY - bounds.top) * canvas.height / bounds.height;
      if (x >= 69 && x <= 149 && y >= 57 && y <= 84) pullPin('coffee');
      else if (x >= 167 && x <= 262 && y >= 91 && y <= 119) pullPin('trap');
    }

    // 以數字鍵操作插銷，按鈕也保留標準鍵盤支援。
    function handleKey(event) {
      if (event.key === '1') pullPin('coffee');
      else if (event.key === '2') pullPin('trap');
    }

    // 繪製插銷水平抽出、怪物墜落、咖啡流動與組員解凍動畫。
    function draw(now) {
      if (destroyed) return;
      let monsterX = 184;
      let monsterY = 54;
      let monsterMode = 'idle';
      let iceAmount = 0.3;
      let memberShake = 1.5;
      let memberJump = 0;
      let coffeeFlow = 0;
      let pinShiftCoffee = 0;
      let pinShiftTrap = 0;

      if (state === 'pulling') {
        const progress = Math.min(1, (now - stateStarted) / 320);
        const eased = 1 - Math.pow(1 - progress, 3);
        if (activePin === 'coffee') pinShiftCoffee = eased * 54;
        else pinShiftTrap = eased * 54;
        if (progress >= 1) {
          pulled[activePin] = true;
          state = nextState;
          stateStarted = now;
          if (state === 'monster-fall') showStatus('地板打開了，怪物失去支撐！');
          else if (state === 'coffee-intercept') showStatus('咖啡流出來了！');
          else if (state === 'coffee-fall') showStatus('咖啡正往下流！');
          updateControls();
        }
      }

      if (state === 'monster-fall') {
        const progress = Math.min(1, (now - stateStarted) / 820);
        const gravity = progress * progress;
        monsterX = 184 + 51 * gravity;
        monsterY = 54 + 76 * gravity;
        monsterMode = 'falling';
        if (progress >= 1) {
          state = 'coffee-ready';
          stateStarted = now;
          monsterX = 235;
          monsterY = 130;
          showStatus('作業怪物掉進陷阱裡了！');
          updateControls();
        }
      } else if (state === 'coffee-ready') {
        monsterX = 235;
        monsterY = 130;
        monsterMode = 'trapped';
      } else if (state === 'coffee-intercept') {
        const progress = Math.min(1, (now - stateStarted) / 1250);
        coffeeProgress = progress;
        coffeeFlow = progress;
        monsterMode = 'drinking';
        if (progress >= 1) {
          state = 'failure';
          stateStarted = now;
          failureStarted = now;
          monsterMode = 'belch';
          showStatus('咖啡被喝光了，組員已成為永久冷凍食品！');
          updateControls();
        }
      } else if (state === 'coffee-fall') {
        coffeeProgress = Math.min(1, (now - stateStarted) / 1050);
        coffeeFlow = coffeeProgress;
        monsterX = 235;
        monsterY = 130;
        monsterMode = 'trapped';
        if (coffeeProgress >= 1) {
          state = 'thaw';
          stateStarted = now;
          showStatus('咖啡暖流抵達組員，冰塊開始融化！');
        }
      } else if (state === 'thaw') {
        coffeeProgress = 1;
        coffeeFlow = 1;
        monsterX = 235;
        monsterY = 130;
        monsterMode = 'trapped';
        const progress = Math.min(1, (now - stateStarted) / 1050);
        iceAmount = 1 - progress;
        memberShake = 0;
        if (progress > 0.65) memberJump = Math.min(7, (progress - 0.65) * 20);
        if (progress >= 1) win();
      } else if (state === 'won') {
        coffeeProgress = 1;
        coffeeFlow = 1;
        iceAmount = 0;
        monsterX = 235;
        monsterY = 130;
        monsterMode = 'trapped';
        memberJump = 3;
      } else if (state === 'failure' || state === 'failed') {
        const progress = state === 'failed' ? 1 : Math.min(1, (now - failureStarted) / 1100);
        coffeeProgress = 1;
        monsterMode = 'belch';
        iceAmount = Math.min(1, 0.3 + progress * 0.7);
        memberShake = progress < 0.5 ? (1 - progress * 2) * 4 : 0;
        if (progress >= 1 && state !== 'failed') {
          state = 'failed';
          showStatus('咖啡被喝光了，組員已成為永久冷凍食品！');
          updateControls();
        }
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = false;
      drawRoom(ctx, coffeeProgress, state, now, pulled.trap);
      drawMembers(ctx, now, state, iceAmount, memberShake, memberJump);
      drawMonster(ctx, monsterX, monsterY, now, monsterMode);
      drawCoffeeFlow(ctx, coffeeFlow, state, now);
      drawPins(ctx, pinShiftCoffee, pinShiftTrap);
      if (state === 'failure' || state === 'failed') drawFailBurst(ctx, Math.min(1, (now - failureStarted) / 1100), now);
      animation = requestAnimationFrame(draw);
    }

    // 繪製失敗時的咖啡噴濺、冰霜爆炸與飛散像素。
    function drawFailBurst(ctx, progress, now) {
      const burst = Math.floor((now / 36) % 8);
      pixel(ctx, 167 + burst, 59 - burst, 5, 5, colors.parchment);
      pixel(ctx, 177 + burst, 50 - burst, 5, 5, colors.parchmentDark);
      pixel(ctx, 187 + burst, 43 - burst, 4, 4, colors.flower);
      pixel(ctx, 172 - burst, 75 + burst, 4, 4, colors.wood);
      if (progress > 0.42) {
        pixel(ctx, 79 - burst, 127 - burst, 5, 5, colors.water);
        pixel(ctx, 172 + burst, 130 - burst, 5, 5, colors.flower);
        pixel(ctx, 86 + burst, 145 + burst, 4, 4, colors.water);
        pixel(ctx, 182 - burst, 149 + burst, 4, 4, colors.water);
      }
    }

    // 根據抽出狀態繪製兩支可點擊的金色插銷。
    function drawPins(ctx, coffeeShift, trapShift) {
      if (!pulled.coffee || state === 'pulling' && activePin === 'coffee') {
        drawPin(ctx, pins.coffee, coffeeShift, 0);
      }
      if (!pulled.trap || state === 'pulling' && activePin === 'trap') {
        drawPin(ctx, pins.trap, trapShift, 0);
      }
    }

    // 將輔助按鈕操作轉交給插銷或重試流程。
    function handleControl(event) {
      const button = event.target.closest('[data-pin], [data-retry]');
      if (!button) return;
      if (button.hasAttribute('data-retry')) restart();
      else pullPin(button.dataset.pin);
    }

    controls.addEventListener('click', handleControl);
    retry.addEventListener('click', handleControl);
    canvas.addEventListener('click', clickBoard);
    el.addEventListener('keydown', handleKey);
    updateControls();
    animation = requestAnimationFrame(draw);

    return function unmountMinigame() {
      destroyed = true;
      cancelAnimationFrame(animation);
      window.clearTimeout(toastTimer);
      controls.removeEventListener('click', handleControl);
      retry.removeEventListener('click', handleControl);
      canvas.removeEventListener('click', clickBoard);
      el.removeEventListener('keydown', handleKey);
      el.innerHTML = '';
    };
  }

  window.mountMinigame = mountMinigame;
})();
