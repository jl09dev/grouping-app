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
    trap: { x: 176, y: 103, length: 64 },
    levelTwoTrap: { x: 134, y: 102, length: 34 },
    ice: { x: 218, y: 74, length: 34 },
    levelThreeTrap: { x: 165, y: 99, length: 38 },
    wall: { x: 128, y: 133, length: 30 }
  };

  // 畫布內部用四倍解析度繪製，文字和組員造型會比較清楚。
  const boardScale = 4;
  const boardFont = '700 12px "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif';

  // 先描一圈對比色再寫字，讓標籤在任何背景上都看得清楚。
  function boardText(ctx, text, x, y) {
    const fill = ctx.fillStyle;
    ctx.lineJoin = 'round';
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = fill === colors.parchment.toLowerCase() ? colors.ink : colors.parchment;
    ctx.strokeText(text, x, y);
    ctx.fillText(text, x, y);
  }

  // 在畫布上繪製像素矩形。
  function pixel(ctx, x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height));
  }

  // 繪製共用咖啡落點、怪物平台與下層組員及陷阱。
  function drawRoom(ctx, coffeeProgress, game, now, trapOpen, scene) {
    if (scene && scene.level === 2) {
      drawSecondRoom(ctx, coffeeProgress, game, now, scene);
      return;
    }
    if (scene && scene.level === 3) {
      drawThirdRoom(ctx, coffeeProgress, game, now, scene);
      return;
    }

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

  // 繪製第二關的咖啡槽、冰水導流槽、怪物平台與陷阱。
  function drawSecondRoom(ctx, coffeeProgress, game, now, scene) {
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
    pixel(ctx, 207, 22, 96, 47, colors.ink);
    pixel(ctx, 210, 25, 90, 41, colors.woodDark);
    pixel(ctx, 214, 29, 82, 33, colors.parchmentDark);
    if (!scene.iceReleased) {
      const waterHeight = Math.max(0, 20 - Math.round(20 * scene.iceProgress));
      if (waterHeight > 0) {
        const waterTop = 59 - waterHeight;
        pixel(ctx, 217, waterTop, 76, waterHeight, colors.water);
        pixel(ctx, 217, waterTop, 76, 4, colors.flower);
        pixel(ctx, 221, waterTop + 8, 6, 3, colors.parchment);
        pixel(ctx, 245, waterTop + 12, 7, 3, colors.parchment);
        pixel(ctx, 276, waterTop + 6, 6, 3, colors.parchmentDark);
      }
    }
    pixel(ctx, 207, 22, 96, 5, colors.woodDark);

    drawSecondCoffeeRoute(ctx);
    drawSecondWaterRoute(ctx, scene);
    pixel(ctx, 10, 98, 124, 9, colors.ink);
    pixel(ctx, 11, 99, 123, 4, colors.wood);
    pixel(ctx, 194, 98, 28, 9, colors.ink);
    pixel(ctx, 195, 99, 26, 4, colors.woodDark);
    if (!scene.trapOpen) {
      pixel(ctx, 130, 94, 65, 9, colors.ink);
      pixel(ctx, 131, 95, 63, 4, colors.woodDark);
    }
    drawPit(ctx, true);

    if (game !== 'thaw' && game !== 'won') drawColdDetails(ctx, now);
    drawSecondRoomText(ctx);
  }

  // 繪製第三關的大魔王、冰牆安全槽與四條互相連通的路徑。
  function drawThirdRoom(ctx, coffeeProgress, game, now, scene) {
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
    pixel(ctx, 207, 22, 96, 47, colors.ink);
    pixel(ctx, 210, 25, 90, 41, colors.woodDark);
    pixel(ctx, 214, 29, 82, 33, colors.parchmentDark);
    if (!scene.iceReleased) {
      const waterHeight = Math.max(0, 20 - Math.round(20 * scene.iceProgress));
      if (waterHeight > 0) {
        const waterTop = 59 - waterHeight;
        pixel(ctx, 217, waterTop, 76, waterHeight, colors.water);
        pixel(ctx, 217, waterTop, 76, 4, colors.flower);
        pixel(ctx, 221, waterTop + 8, 6, 3, colors.parchment);
        pixel(ctx, 245, waterTop + 12, 7, 3, colors.parchment);
        pixel(ctx, 276, waterTop + 6, 6, 3, colors.parchmentDark);
      }
    }
    pixel(ctx, 207, 22, 96, 5, colors.woodDark);

    drawThirdCoffeeRoute(ctx);
    drawThirdWaterRoute(ctx);
    pixel(ctx, 10, 98, 120, 9, colors.ink);
    pixel(ctx, 11, 99, 119, 4, colors.wood);
    if (!scene.trapOpen) {
      pixel(ctx, 123, 90, 98, 10, colors.ink);
      pixel(ctx, 126, 92, 92, 5, colors.woodDark);
      pixel(ctx, 151, 96, 41, 5, colors.wood);
    }

    pixel(ctx, 176, 113, 90, 59, colors.ink);
    pixel(ctx, 180, 117, 82, 51, colors.woodDark);
    pixel(ctx, 184, 121, 74, 43, colors.night);
    pixel(ctx, 188, 144, 67, 3, colors.woodDark);

    pixel(ctx, 154, 120, 117, 12, colors.ink);
    pixel(ctx, 158, 123, 109, 6, colors.woodDark);
    pixel(ctx, 158, 123, 109, 2, colors.wood);
    pixel(ctx, 267, 131, 43, 41, colors.ink);
    pixel(ctx, 271, 135, 35, 33, colors.woodDark);
    pixel(ctx, 275, 139, 27, 25, colors.night);

    if (scene.coldWaterPresent) {
      pixel(ctx, 119, 109, 48, 6, colors.water);
      pixel(ctx, 124, 109, 37, 2, colors.flower);
      const chill = Math.floor((now / 170) % 3);
      pixel(ctx, 124, 101 - chill, 4, 5, colors.parchment);
      pixel(ctx, 152, 99 + chill, 4, 5, colors.flower);
    }

    drawThirdWall(ctx, scene, now);
    if (game !== 'thaw' && game !== 'won') drawColdDetails(ctx, now);
    drawThirdRoomText(ctx);
  }

  // 繪製咖啡通過大魔王所在區域、再沿斜槽流向組員。
  function drawThirdCoffeeRoute(ctx) {
    for (let step = 0; step < 10; step++) {
      const x = 110 + step * 6;
      const y = 73 + Math.floor(step / 3);
      pixel(ctx, x, y, 11, 9, colors.ink);
      pixel(ctx, x + 2, y + 2, 8, 5, colors.woodDark);
      pixel(ctx, x + 2, y + 2, 8, 2, colors.wood);
    }
    for (let step = 0; step < 9; step++) {
      const x = 169 - step * 6;
      const y = 82 + step * 7;
      pixel(ctx, x, y, 11, 9, colors.ink);
      pixel(ctx, x + 2, y + 2, 8, 5, colors.woodDark);
      pixel(ctx, x + 2, y + 2, 8, 2, colors.wood);
    }
  }

  // 繪製冰水流到大魔王頭頂並沿平台邊緣排入陷阱的導流槽。
  function drawThirdWaterRoute(ctx) {
    pixel(ctx, 239, 66, 12, 24, colors.ink);
    pixel(ctx, 242, 68, 6, 21, colors.woodDark);
    pixel(ctx, 160, 79, 91, 13, colors.ink);
    pixel(ctx, 163, 82, 85, 7, colors.woodDark);
    pixel(ctx, 163, 82, 85, 3, colors.wood);
    pixel(ctx, 159, 85, 12, 22, colors.ink);
    pixel(ctx, 162, 88, 6, 16, colors.woodDark);
    pixel(ctx, 190, 96, 12, 20, colors.ink);
    pixel(ctx, 193, 99, 6, 14, colors.woodDark);
  }

  // 繪製冰牆滑入右下方獨立安全槽的動畫。
  function drawThirdWall(ctx, scene, now) {
    let x = 132;
    let y = 104;
    if (scene.wallCleared) {
      x = 273;
      y = 138;
    } else if (scene.state === 'wall-fall') {
      const progress = scene.wallProgress;
      x += 141 * progress;
      y += 34 * progress + Math.round(Math.sin(progress * Math.PI * 3) * 3);
    }
    drawWallBlock(ctx, x, y, now);
  }

  // 繪製帶有冰晶和反光的像素冰牆方塊。
  function drawWallBlock(ctx, x, y, now) {
    pixel(ctx, x - 3, y - 3, 32, 38, colors.ink);
    pixel(ctx, x, y, 26, 32, colors.water);
    pixel(ctx, x + 3, y + 3, 20, 25, colors.parchmentDark);
    pixel(ctx, x + 4, y + 4, 8, 3, colors.flower);
    pixel(ctx, x + 16, y + 8, 3, 13, colors.water);
    pixel(ctx, x + 7, y + 17, 3, 10, colors.flower);
    const glint = Math.floor(now / 170) % 3;
    pixel(ctx, x - 7, y + 5 + glint, 4, 4, colors.flower);
    pixel(ctx, x + 28, y + 19 - glint, 4, 4, colors.parchment);
  }

  // 繪製帶有尖角王冠和披風的大型作業大魔王及其結冰效果。
  function drawBoss(ctx, x, y, now, mode, freezeAmount) {
    const gulp = mode === 'drinking' ? Math.floor(now / 130) % 2 : 0;
    pixel(ctx, x - 5, y + 11, 82, 51, colors.ink);
    pixel(ctx, x, y + 8, 72, 48, colors.roofDark);
    pixel(ctx, x + 5, y + 13, 62, 35, colors.roof);
    pixel(ctx, x + 5, y + 45, 62, 12, colors.woodDark);
    pixel(ctx, x + 11, y + 53, 14, 8, colors.ink);
    pixel(ctx, x + 48, y + 53, 14, 8, colors.ink);
    pixel(ctx, x + 12, y + 54, 10, 5, colors.wood);
    pixel(ctx, x + 51, y + 54, 10, 5, colors.wood);
    pixel(ctx, x + 7, y + 9, 15, 8, colors.gold);
    pixel(ctx, x + 26, y + 4, 18, 12, colors.gold);
    pixel(ctx, x + 50, y + 9, 15, 8, colors.gold);
    pixel(ctx, x + 11, y + 11, 7, 4, colors.woodDark);
    pixel(ctx, x + 31, y + 7, 8, 7, colors.parchment);
    pixel(ctx, x + 55, y + 11, 7, 4, colors.woodDark);
    pixel(ctx, x + 13, y + 25, 11, 9, colors.ink);
    pixel(ctx, x + 49, y + 25, 11, 9, colors.ink);
    pixel(ctx, x + 16, y + 27, 5, 4, colors.flower);
    pixel(ctx, x + 52, y + 27, 5, 4, colors.flower);
    pixel(ctx, x + 25, y + 39 - gulp, 25, mode === 'drinking' ? 9 : 5, colors.ink);
    pixel(ctx, x + 29, y + 40 - gulp, 5, 3, colors.flower);
    pixel(ctx, x + 39, y + 40 - gulp, 5, 3, colors.flower);
    pixel(ctx, x - 10, y + 25, 10, 23, colors.ink);
    pixel(ctx, x - 8, y + 28, 8, 17, colors.wood);
    pixel(ctx, x + 72, y + 25, 10, 23, colors.ink);
    pixel(ctx, x + 74, y + 28, 8, 17, colors.wood);

    if (mode === 'belch') {
      pixel(ctx, x + 80, y + 3, 6, 6, colors.parchment);
      pixel(ctx, x + 87, y - 7, 5, 5, colors.parchmentDark);
      pixel(ctx, x + 93, y - 15, 4, 4, colors.flower);
    } else if (mode === 'drinking') {
      pixel(ctx, x - 18, y + 33 - gulp, 12, 12, colors.woodDark);
      pixel(ctx, x - 16, y + 35 - gulp, 8, 4, colors.parchmentDark);
    }

    if (freezeAmount > 0) {
      ctx.save();
      ctx.globalAlpha = 0.74 * freezeAmount;
      pixel(ctx, x - 8, y + 7, 78, 56, colors.water);
      ctx.restore();
      pixel(ctx, x - 9, y + 10, 3, 45, colors.night);
      pixel(ctx, x + 68, y + 10, 3, 45, colors.night);
      pixel(ctx, x - 4, y + 5, 70, 3, colors.flower);
      pixel(ctx, x + 5, y + 17, 15, 3, colors.parchment);
      pixel(ctx, x + 48, y + 43, 14, 3, colors.flower);
      const sparkle = Math.floor(now / 120) % 4;
      pixel(ctx, x - 13, y + 21 + sparkle, 5, 5, colors.flower);
      pixel(ctx, x + 70, y + 35 - sparkle, 5, 5, colors.parchment);
      if (mode === 'coffee-blocked') {
        pixel(ctx, x + 34, y + 20, 3, 17, colors.ink);
        pixel(ctx, x + 27, y + 33, 12, 3, colors.ink);
      }
    }
  }

  // 標示第三關的咖啡槽、冰水槽、大魔王、冰牆及安全槽。
  function drawThirdRoomText(ctx) {
    ctx.textBaseline = 'top';
    ctx.font = boardFont;
    ctx.fillStyle = colors.ink;
    boardText(ctx, '咖啡', 34, 39);
    boardText(ctx, '冰水', 245, 29);
    boardText(ctx, '期末大魔王', 130, 17);
    boardText(ctx, '組員', 102, 117);
    boardText(ctx, '冰牆', 100, 102);
    ctx.fillStyle = colors.parchment;
    boardText(ctx, '陷阱', 198, 122);
    ctx.fillStyle = colors.ink;
    boardText(ctx, '安全槽', 270, 117);
  }

  // 繪製第三關咖啡流動、被阻擋、冷卻或安全抵達組員的動畫。
  function drawThirdCoffeeFlow(ctx, progress, game, now, scene) {
    const failed = game === 'failure' || game === 'failed';
    if (game !== 'coffee-intercept' && game !== 'coffee-blocked-boss' &&
      game !== 'coffee-blocked-wall' && game !== 'coffee-cooled' &&
      game !== 'coffee-fall' && game !== 'thaw' && game !== 'won' && !failed) return;

    const intercepted = game === 'coffee-intercept' || failed && scene.failureReason === 'intercept';
    const blockedBoss = game === 'coffee-blocked-boss' ||
      failed && scene.failureReason === 'boss';
    const blockedWall = game === 'coffee-blocked-wall' ||
      failed && scene.failureReason === 'wall';
    const cooled = game === 'coffee-cooled' ||
      failed && scene.failureReason === 'cooled';
    const stopped = intercepted || blockedBoss || blockedWall;
    const firstProgress = stopped ? Math.min(1, progress / 0.42) : Math.min(1, progress / 0.3);
    for (let step = 0; step <= Math.floor(firstProgress * 10); step++) {
      const x = 110 + step * 6;
      const y = 73 + Math.floor(step / 3);
      pixel(ctx, x + 2, y + 2, 8, 4, step % 2 ? colors.wood : colors.woodDark);
      pixel(ctx, x + 3, y + 2, 5, 2, colors.parchmentDark);
    }

    if (!intercepted && !blockedBoss && progress > 0.3) {
      const secondProgress = Math.min(1, (progress - 0.3) / 0.7);
      const stepLimit = Math.floor(secondProgress * 9);
      const lastStep = blockedWall ? Math.min(4, stepLimit) : stepLimit;
      for (let step = 0; step <= lastStep; step++) {
        const x = 169 - step * 6;
        const y = 82 + step * 7;
        const liquid = cooled && step >= 3 ? colors.water : (step % 2 ? colors.wood : colors.woodDark);
        pixel(ctx, x + 2, y + 2, 8, 4, liquid);
        pixel(ctx, x + 3, y + 2, 5, 2, cooled && step >= 3 ? colors.flower : colors.parchmentDark);
      }
    }

    const steam = Math.floor((now / 110) % 4);
    if (!cooled) {
      pixel(ctx, 109, 65 - steam, 3, 5, colors.parchment);
      pixel(ctx, 121, 63 + steam, 3, 5, colors.parchmentDark);
    } else {
      pixel(ctx, 126, 99 - steam, 4, 5, colors.water);
      pixel(ctx, 155, 101 + steam, 4, 5, colors.flower);
    }

    if (intercepted && progress > 0.3) {
      const gulp = Math.floor((now / 95) % 3);
      const bossX = scene.monsterEscaped ? 118 : 142;
      pixel(ctx, bossX + 3, 63 - gulp, 8, 8, colors.wood);
      pixel(ctx, bossX + 16, 59 - gulp, 5, 5, colors.parchmentDark);
    } else if (blockedBoss && progress > 0.3) {
      const spark = Math.floor((now / 55) % 4);
      pixel(ctx, 154 - spark, 72, 7, 5, colors.wood);
      pixel(ctx, 170 + spark, 79, 6, 4, colors.parchment);
    } else if (blockedWall && progress > 0.55) {
      const splash = Math.floor((now / 60) % 4);
      pixel(ctx, 124 - splash, 108, 7, 5, colors.woodDark);
      pixel(ctx, 153 + splash, 111, 6, 4, colors.parchment);
    } else if (cooled && progress > 0.72) {
      pixel(ctx, 104, 139, 10, 5, colors.water);
      pixel(ctx, 117, 135 - Math.floor((now / 80) % 3), 5, 5, colors.parchment);
      pixel(ctx, 98, 133, 4, 4, colors.flower);
    } else if (!stopped && !cooled && progress > 0.75) {
      pixel(ctx, 105, 141, 11, 5, colors.woodDark);
      pixel(ctx, 121, 136 - Math.floor((now / 70) % 3), 5, 5, colors.parchment);
      pixel(ctx, 96, 137, 4, 4, colors.wood);
    }
  }

  // 在第三關通關時播放像素煙火與跳躍彩帶。
  function drawFinalCelebration(ctx, elapsed) {
    const burst = Math.floor(elapsed / 140);
    const colorsList = [colors.gold, colors.flower, colors.water, colors.roof];
    for (let index = 0; index < 18; index++) {
      const x = 18 + (index * 47 + burst * (index % 4 + 1)) % 284;
      const y = 18 + (index * 29 + burst * 5) % 100;
      const size = index % 3 === 0 ? 5 : 3;
      pixel(ctx, x, y, size, size, colorsList[(index + burst) % colorsList.length]);
      if (index % 4 === 0) {
        pixel(ctx, x - 3, y + 1, 2, 2, colors.flower);
        pixel(ctx, x + size + 1, y + 1, 2, 2, colors.flower);
      }
    }
    const twinkle = Math.floor(elapsed / 220) % 2;
    pixel(ctx, 69, 52 + twinkle * 4, 7, 7, colors.gold);
    pixel(ctx, 244, 46 - twinkle * 3, 7, 7, colors.gold);
    pixel(ctx, 156, 20 + twinkle * 3, 8, 8, colors.flower);
  }

  // 繪製咖啡從儲槽經過怪物平台再流向左下組員的槽道。
  function drawSecondCoffeeRoute(ctx) {
    for (let step = 0; step < 9; step++) {
      const x = 110 + step * 6;
      const y = 73 + Math.floor(step / 3);
      pixel(ctx, x, y, 11, 9, colors.ink);
      pixel(ctx, x + 2, y + 2, 8, 5, colors.woodDark);
      pixel(ctx, x + 2, y + 2, 8, 2, colors.wood);
    }
    for (let step = 0; step < 9; step++) {
      const x = 163 - step * 6;
      const y = 82 + step * 7;
      pixel(ctx, x, y, 11, 9, colors.ink);
      pixel(ctx, x + 2, y + 2, 8, 5, colors.woodDark);
      pixel(ctx, x + 2, y + 2, 8, 2, colors.wood);
    }
  }

  // 繪製冰水槽通往怪物平台的導流槽及落水口。
  function drawSecondWaterRoute(ctx, scene) {
    pixel(ctx, 239, 66, 12, 24, colors.ink);
    pixel(ctx, 242, 68, 6, 21, colors.woodDark);
    pixel(ctx, 160, 79, 91, 13, colors.ink);
    pixel(ctx, 163, 82, 85, 7, colors.woodDark);
    pixel(ctx, 163, 82, 85, 3, colors.wood);
    pixel(ctx, 159, 85, 12, 22, colors.ink);
    pixel(ctx, 162, 88, 6, 16, colors.woodDark);
    pixel(ctx, 190, 96, 12, 20, colors.ink);
    pixel(ctx, 193, 99, 6, 14, colors.woodDark);

    if (scene.iceReleased && !scene.monsterFrozen) {
      pixel(ctx, 188, 117, 18, 5, colors.water);
      pixel(ctx, 192, 117, 10, 2, colors.flower);
    }
  }

  // 讓冰水沿導流槽淋向作業怪物，並在接觸時結成冰塊。
  function drawIceFlow(ctx, progress, now) {
    const verticalSteps = Math.floor(Math.min(1, progress / 0.2) * 5);
    for (let step = 0; step <= verticalSteps; step++) {
      pixel(ctx, 243, 70 + step * 4, 5, 7, step % 2 ? colors.water : colors.parchment);
    }

    if (progress > 0.2) {
      const horizontalSteps = Math.floor(Math.min(1, (progress - 0.2) / 0.48) * 11);
      for (let step = 0; step <= horizontalSteps; step++) {
        pixel(ctx, 238 - step * 7, 83, 8, 5, step % 2 ? colors.water : colors.parchment);
      }
    }

    if (progress > 0.68) {
      const fallHeight = Math.floor(Math.min(1, (progress - 0.68) / 0.32) * 18);
      pixel(ctx, 164, 87, 5, fallHeight, colors.water);
      pixel(ctx, 165, 88, 2, Math.max(0, fallHeight - 3), colors.flower);
      const splash = Math.floor((now / 50) % 4);
      pixel(ctx, 157 - splash, 91, 4, 4, colors.water);
      pixel(ctx, 172 + splash, 94, 4, 3, colors.parchment);
    }
  }

  // 繪製第二關咖啡流動，並呈現怪物攔截或冰塊阻擋。
  function drawSecondCoffeeFlow(ctx, progress, game, now, scene) {
    const failed = game === 'failure' || game === 'failed';
    if (game !== 'coffee-intercept' && game !== 'coffee-blocked' && game !== 'coffee-fall' && game !== 'thaw' && game !== 'won' && !failed) return;

    const blocked = game === 'coffee-blocked' || failed && scene.monsterFrozen && !scene.monsterCleared;
    const intercepted = game === 'coffee-intercept' || failed && (!scene.monsterFrozen || scene.monsterEscaped);
    const routeProgress = intercepted || blocked ? Math.min(1, progress / 0.55) : progress;
    const firstLegSteps = Math.floor(Math.min(1, routeProgress / 0.4) * 9);
    for (let step = 0; step <= firstLegSteps; step++) {
      const x = 110 + step * 6;
      const y = 73 + Math.floor(step / 3);
      pixel(ctx, x + 2, y + 2, 8, 4, step % 2 ? colors.wood : colors.woodDark);
      pixel(ctx, x + 3, y + 2, 5, 2, colors.parchmentDark);
    }

    if (!intercepted && !blocked && progress > 0.4) {
      const secondProgress = Math.min(1, (progress - 0.4) / 0.6);
      const steps = Math.floor(secondProgress * 9);
      for (let step = 0; step <= steps; step++) {
        const x = 163 - step * 6;
        const y = 82 + step * 7;
        pixel(ctx, x + 2, y + 2, 8, 4, step % 2 ? colors.wood : colors.woodDark);
        pixel(ctx, x + 3, y + 2, 5, 2, colors.parchmentDark);
      }
    }

    const steam = Math.floor((now / 120) % 4);
    pixel(ctx, 109, 65 - steam, 3, 5, colors.parchment);
    pixel(ctx, 121, 63 + steam, 3, 5, colors.parchmentDark);
    if (intercepted && progress > 0.35) {
      const gulp = Math.floor((now / 90) % 3);
      const monsterX = scene.monsterEscaped ? 88 : 150;
      pixel(ctx, monsterX, 77 - gulp, 6, 6, colors.wood);
      pixel(ctx, monsterX + 14, 75 - gulp, 4, 4, colors.parchmentDark);
    } else if (blocked && progress > 0.45) {
      const splash = Math.floor((now / 55) % 4);
      pixel(ctx, 157 - splash, 82, 6, 5, colors.wood);
      pixel(ctx, 167 + splash, 87, 5, 4, colors.parchment);
      pixel(ctx, 176 - splash, 79, 4, 4, colors.water);
    } else if (!intercepted && !blocked) {
      const dropStep = Math.floor(now / 90) % 18;
      if (dropStep < 9) {
        const x = 112 + dropStep * 6;
        const y = 75 + Math.floor(dropStep / 3);
        pixel(ctx, x, y, 4, 6, colors.woodDark);
      } else {
        const step = dropStep - 9;
        pixel(ctx, 164 - step * 6, 84 + step * 7, 4, 6, colors.woodDark);
      }
    }
  }

  // 繪製左上獨立咖啡儲槽及下降的液面。
  function drawTank(ctx, coffeeProgress, game) {
    pixel(ctx, 17, 22, 119, 49, colors.ink);
    pixel(ctx, 20, 25, 113, 43, colors.woodDark);
    pixel(ctx, 24, 29, 105, 35, colors.wood);
    pixel(ctx, 28, 33, 97, 27, colors.parchmentDark);

    const pouring = game === 'coffee-intercept' || game === 'coffee-blocked' || game === 'coffee-fall' || game === 'thaw' || game === 'won' || game === 'failure' || game === 'failed';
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
  function drawPit(ctx, levelTwo) {
    if (levelTwo) {
      pixel(ctx, 184, 114, 66, 58, colors.ink);
      pixel(ctx, 188, 118, 58, 50, colors.woodDark);
      pixel(ctx, 192, 122, 50, 44, colors.night);
      pixel(ctx, 197, 124, 4, 42, colors.wood);
      pixel(ctx, 235, 124, 4, 42, colors.wood);
      pixel(ctx, 195, 160, 48, 2, colors.woodDark);
      return;
    }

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
    ctx.font = boardFont;
    ctx.fillStyle = colors.ink;
    boardText(ctx, '咖啡', 34, 39);
    boardText(ctx, '作業怪物', 174, 23);
    boardText(ctx, '組員', 102, 117);
    boardText(ctx, '陷阱', 247, 126);
  }

  // 標示第二關的咖啡、冰水、組員與陷阱。
  function drawSecondRoomText(ctx) {
    ctx.textBaseline = 'top';
    ctx.font = boardFont;
    ctx.fillStyle = colors.ink;
    boardText(ctx, '咖啡', 34, 39);
    boardText(ctx, '冰水', 245, 29);
    boardText(ctx, '作業怪物', 137, 22);
    boardText(ctx, '組員', 102, 117);
    ctx.fillStyle = colors.parchment;
    boardText(ctx, '陷阱', 198, 126);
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

  // 依動畫階段繪製攔咖啡、喝咖啡、結冰或跌入陷阱的怪物。
  function drawMonster(ctx, x, y, now, mode, freezeAmount) {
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

    if (freezeAmount > 0) {
      ctx.save();
      ctx.globalAlpha = 0.72 * freezeAmount;
      pixel(ctx, x - 5, y + 3, 52, 43, colors.water);
      ctx.restore();
      pixel(ctx, x - 6, y + 4, 3, 36, colors.night);
      pixel(ctx, x + 44, y + 4, 3, 36, colors.night);
      pixel(ctx, x - 2, y + 1, 44, 3, colors.flower);
      pixel(ctx, x + 2, y + 7, 10, 3, colors.parchment);
      pixel(ctx, x + 29, y + 31, 10, 3, colors.flower);
      const sparkle = Math.floor(now / 140) % 3;
      pixel(ctx, x - 11, y + 13 + sparkle, 4, 4, colors.flower);
      pixel(ctx, x + 47, y + 24 - sparkle, 4, 4, colors.parchment);
      if (mode === 'coffee-blocked') {
        pixel(ctx, x + 18, y + 13, 2, 14, colors.ink);
        pixel(ctx, x + 12, y + 24, 10, 2, colors.ink);
      }
    }
  }

  // 呼叫共用小人繪製函式並呈現三關一致的結凍與解凍效果。
  function drawMembers(ctx, now, state, iceAmount, shaking, jump, freezeImpact) {
    const avatar = window.Game.get().avatar || window.DEFAULT_AVATAR;
    const frame = state === 'thaw' || state === 'won' ? Math.floor(now / 150) % 2 : 0;
    const members = [{ x: 105, direction: 'right' }, { x: 151, direction: 'left' }];
    members.forEach(function (member, index) {
      const wobble = shaking ? Math.round(Math.sin(now / 28 + index) * shaking) : 0;
      const x = member.x + wobble;
      const hop = jump ? Math.round(Math.abs(Math.sin(now / 105 + index)) * jump) : 0;
      window.drawAvatar(ctx, avatar, x, 166 - hop, 2, frame, member.direction);
      if (iceAmount > 0) drawAvatarIce(ctx, x, 166 - hop, iceAmount, now, index, state, freezeImpact);
      if (state === 'thaw') drawAvatarThaw(ctx, x, 166 - hop, 1 - iceAmount, now, index);
      if (state === 'thaw' || state === 'won') drawWarmth(ctx, x, now, index, hop);
    });
  }

  // 以角色腳底座標繪製留有配件空間的完整像素冰殼。
  function drawAvatarIce(ctx, centerX, feetY, amount, now, index, state, impact) {
    const failing = state === 'failure' || state === 'failed';
    const expansion = failing ? Math.round(impact * 2) : 0;
    const width = 44 + expansion * 2;
    const height = 44 + expansion * 2;
    const left = centerX - width / 2;
    const top = feetY - 37 - expansion;
    const opacity = failing ? 0.38 + impact * 0.2 : 0.34;

    ctx.save();
    ctx.globalAlpha = opacity * amount;
    pixel(ctx, left + 3, top + 3, width - 6, height - 6, colors.water);
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = 0.86 * amount;
    pixel(ctx, left + 5, top, width - 10, 3, colors.night);
    pixel(ctx, left + 2, top + 4, 3, height - 10, colors.night);
    pixel(ctx, left + width - 5, top + 4, 3, height - 10, colors.night);
    pixel(ctx, left + 5, top + height - 6, width - 10, 3, colors.night);
    pixel(ctx, left + 6, top + 3, width - 12, 2, colors.flower);
    pixel(ctx, left + 5, top + 5, 3, height - 13, colors.water);
    pixel(ctx, left + width - 8, top + 9, 2, height - 19, colors.parchment);
    pixel(ctx, left + 8, top + 7, 8, 3, colors.flower);
    pixel(ctx, left + width - 15, top + 13, 5, 3, colors.parchment);
    pixel(ctx, left + 9, top + height - 10, 7, 2, colors.flower);
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = amount;
    pixel(ctx, centerX - 24 - expansion, feetY - 3, 9, 3, colors.water);
    pixel(ctx, centerX - 16, feetY + 4, 13, 3, colors.water);
    pixel(ctx, centerX + 4, feetY + 5, 14, 3, colors.water);
    pixel(ctx, centerX + 18 + expansion, feetY - 2, 8, 3, colors.water);
    ctx.restore();
    drawIceCrystal(ctx, left + 2, top + 12, colors.flower, amount);
    drawIceCrystal(ctx, left + width - 2, top + 23, colors.parchment, amount);

    if (failing) {
      const chill = Math.floor(now / 75) % 3;
      pixel(ctx, left - 4, top + 16 - chill, 4, 6, colors.parchment);
      pixel(ctx, left + width, top + 25 + chill, 4, 6, colors.water);
      pixel(ctx, centerX - 3, feetY + 8, 7, 2, colors.flower);
    }
  }

  // 在冰殼上繪製像素冰晶，透明度隨冰殼淡出。
  function drawIceCrystal(ctx, centerX, centerY, color, amount) {
    ctx.save();
    ctx.globalAlpha = amount;
    pixel(ctx, centerX - 1, centerY - 5, 3, 11, color);
    pixel(ctx, centerX - 5, centerY - 1, 11, 3, color);
    pixel(ctx, centerX - 3, centerY - 3, 2, 2, color);
    pixel(ctx, centerX + 2, centerY + 2, 2, 2, color);
    ctx.restore();
  }

  // 隨解凍進度裂開冰殼、飛出碎冰並升起蒸氣。
  function drawAvatarThaw(ctx, centerX, feetY, progress, now, index) {
    if (progress <= 0.08) return;
    const alpha = Math.sin(Math.PI * progress);
    ctx.save();
    ctx.globalAlpha = alpha;
    pixel(ctx, centerX - 8, feetY - 29, 3, 12, colors.night);
    pixel(ctx, centerX - 5, feetY - 20, 10, 3, colors.night);
    pixel(ctx, centerX + 3, feetY - 20, 3, 12, colors.night);
    pixel(ctx, centerX - 2, feetY - 8, 3, 7, colors.night);
    pixel(ctx, centerX + 7, feetY - 28, 2, 7, colors.flower);
    pixel(ctx, centerX + 9, feetY - 22, 6, 2, colors.flower);
    pixel(ctx, centerX - 15, feetY - 14, 3, 5, colors.water);
    pixel(ctx, centerX + 13, feetY - 8, 3, 5, colors.parchment);
    if (progress > 0.25) {
      const drift = Math.floor((now / 42 + index * 5) % 12);
      pixel(ctx, centerX - 23 - drift, feetY - 20 - drift, 4, 4, colors.water);
      pixel(ctx, centerX + 19 + drift, feetY - 10 - drift, 4, 4, colors.flower);
      pixel(ctx, centerX - 11 + drift, feetY - 36 - drift, 3, 3, colors.parchment);
    }
    const puff = Math.floor((now / 95 + index * 3) % 4);
    pixel(ctx, centerX - 10, feetY - 42 - puff, 4, 4, colors.parchment);
    pixel(ctx, centerX + 8, feetY - 39 + puff, 4, 4, colors.flower);
    ctx.restore();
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
        '<section class="deadline-level-select" aria-label="關卡選擇">' +
          '<h3>選擇關卡</h3>' +
          '<div class="deadline-level-options">' +
            '<button type="button" data-select-level="1">第一關：Deadline 大逃亡</button>' +
            '<button type="button" data-select-level="2">第二關：咖啡救援危機</button>' +
            '<button type="button" data-select-level="3">第三關：期末作業大魔王</button>' +
          '</div>' +
        '</section>' +
        '<section class="deadline-play-area" hidden>' +
          '<canvas class="deadline-board" width="1280" height="720" tabindex="0" aria-label="像素拔插銷解謎場景，點擊金色圓環插銷操作"></canvas>' +
          '<p class="deadline-status" role="status" aria-live="polite"></p>' +
          '<div class="deadline-controls" aria-label="插銷操作">' +
            '<button type="button" data-pin="coffee">左側插銷</button>' +
            '<button type="button" data-pin="trap">右側插銷</button>' +
            '<button type="button" data-pin="ice" hidden>釋放冰水</button>' +
            '<button type="button" data-pin="wall" hidden>解除冰牆</button>' +
          '</div>' +
          '<div class="deadline-end-controls">' +
            '<button type="button" data-retry hidden>重新挑戰</button>' +
            '<button type="button" data-next-level hidden>下一關</button>' +
            '<button type="button" data-menu>返回關卡選單</button>' +
          '</div>' +
        '</section>' +
      '</section>';

    const heading = el.querySelector('.deadline-heading h2');
    const levelSelect = el.querySelector('.deadline-level-select');
    const levelOptions = levelSelect.querySelector('.deadline-level-options');
    const playArea = el.querySelector('.deadline-play-area');
    const canvas = el.querySelector('.deadline-board');
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('瀏覽器無法建立 2D 畫布。');
    const status = el.querySelector('.deadline-status');
    const controls = el.querySelector('.deadline-controls');
    const retry = el.querySelector('[data-retry]');
    const nextLevel = el.querySelector('[data-next-level]');
    const coffeeButton = el.querySelector('[data-pin="coffee"]');
    const trapButton = el.querySelector('[data-pin="trap"]');
    const iceButton = el.querySelector('[data-pin="ice"]');
    const wallButton = el.querySelector('[data-pin="wall"]');
    let selectedLevel = 0;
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
    let iceProgress = 0;
    let iceReleased = false;
    let monsterFrozen = false;
    let monsterCleared = false;
    let monsterEscaped = false;
    let wallCleared = false;
    let wallProgress = 0;
    let coldWaterPresent = false;
    let coldWaterUntil = 0;
    let thirdFailure = '';
    let celebrationStarted = 0;
    const pulled = { coffee: false, trap: false, ice: false, wall: false };

    // 更新遊戲提示文字。
    function showStatus(text) {
      status.textContent = text;
    }

    // 設定目前可操作的插銷與重試按鈕。
    function updateControls() {
      const active = selectedLevel !== 0;
      const ready = state === 'ready';
      coffeeButton.disabled = !active || (selectedLevel === 1
        ? state !== 'ready' && state !== 'coffee-ready'
        : !ready || pulled.coffee);
      trapButton.disabled = !active || !ready || pulled.trap;
      iceButton.hidden = selectedLevel !== 2 && selectedLevel !== 3;
      iceButton.disabled = (selectedLevel !== 2 && selectedLevel !== 3) || !ready || pulled.ice;
      wallButton.hidden = selectedLevel !== 3;
      wallButton.disabled = selectedLevel !== 3 || !ready || pulled.wall;
      retry.hidden = state !== 'failed' && state !== 'won';
      nextLevel.hidden = state !== 'won' || selectedLevel !== 1;
    }

    // 初始化所選關卡的機關、畫面和通關旗標。
    function selectLevel(level) {
      if (level !== 1 && level !== 2 && level !== 3) return;
      selectedLevel = level;
      levelSelect.hidden = true;
      playArea.hidden = false;
      heading.textContent = level === 1
        ? 'Deadline 大逃亡'
        : (level === 2 ? '第二關：咖啡救援危機' : '第三關：期末作業大魔王');
      coffeeButton.textContent = level === 1 ? '左側插銷' : (level === 2 ? '釋放咖啡' : '熱咖啡');
      trapButton.textContent = level === 1 ? '右側插銷' : (level === 2 ? '放下怪物平台' : '大魔王平台');
      iceButton.textContent = '釋放冰水';
      wallButton.textContent = '解除冰牆';
      retry.textContent = level === 1 ? '再來一次' : '重新挑戰';
      state = 'ready';
      stateStarted = performance.now();
      coffeeProgress = 0;
      iceProgress = 0;
      failureStarted = 0;
      activePin = '';
      nextState = '';
      rewarded = false;
      iceReleased = false;
      monsterFrozen = false;
      monsterCleared = false;
      monsterEscaped = false;
      wallCleared = false;
      wallProgress = 0;
      coldWaterPresent = false;
      coldWaterUntil = 0;
      thirdFailure = '';
      celebrationStarted = 0;
      pulled.coffee = false;
      pulled.trap = false;
      pulled.ice = false;
      pulled.wall = false;
      showStatus(level === 1
        ? '教室裡的東西似乎都卡在奇怪的位置。'
        : (level === 2
          ? '冰水槽的導流管正對怪物，咖啡槽道也會經過牠的平台。'
          : '冰水對準大魔王，冰牆擋住了通往組員的咖啡槽。'));
      updateControls();
      canvas.focus();
    }

    // 返回關卡選單，不改動第一關或第二關的場景定義。
    function showLevelMenu() {
      selectedLevel = 0;
      levelSelect.hidden = false;
      playArea.hidden = true;
      heading.textContent = 'Deadline 大逃亡';
      updateControls();
    }

    // 開始水平抽出被點擊的插銷。
    function pullPin(kind) {
      if (selectedLevel === 3) {
        if (state !== 'ready' || pulled[kind]) return;
        if (kind === 'coffee') {
          if (!monsterFrozen || monsterEscaped) {
            nextState = 'coffee-intercept';
            thirdFailure = 'intercept';
          } else if (coldWaterPresent) {
            nextState = 'coffee-cooled';
            thirdFailure = 'cooled';
          } else if (!monsterCleared) {
            nextState = 'coffee-blocked-boss';
            thirdFailure = 'boss';
          } else if (!wallCleared) {
            nextState = 'coffee-blocked-wall';
            thirdFailure = 'wall';
          } else {
            nextState = 'coffee-fall';
            thirdFailure = '';
          }
        } else if (kind === 'trap') {
          nextState = 'monster-fall';
        } else if (kind === 'ice') {
          nextState = 'ice-water';
        } else if (kind === 'wall') {
          nextState = 'wall-fall';
        } else {
          return;
        }
      } else if (selectedLevel === 2) {
        if (state !== 'ready' || pulled[kind]) return;
        if (kind === 'coffee') {
          nextState = monsterCleared && monsterFrozen
            ? 'coffee-fall'
            : (monsterFrozen ? 'coffee-blocked' : 'coffee-intercept');
        } else if (kind === 'trap') {
          nextState = 'monster-fall';
        } else if (kind === 'ice') {
          nextState = 'ice-water';
        } else {
          return;
        }
      } else {
        if (state !== 'ready' && state !== 'coffee-ready') return;
        if (kind === 'trap' && state !== 'ready') return;
        if (kind !== 'coffee' && kind !== 'trap') return;
        nextState = kind === 'trap' ? 'monster-fall' : (state === 'ready' ? 'coffee-intercept' : 'coffee-fall');
      }
      activePin = kind;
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
    async function win() {
      if (rewarded) return;
      rewarded = true;
      state = 'won';
      if (selectedLevel === 3) celebrationStarted = performance.now();
      updateControls();
      let amount;
      try { amount = await window.Game.reward('minigameWin'); }
      catch (error) {
        if (destroyed) return;
        showStatus('過關！獎勵尚未領取：'+error.message);
        complete();
        return;
      }
      if (destroyed) return;
      if (selectedLevel === 1) {
        showStatus(amount > 0
          ? '+' + amount + ' 金幣：小遊戲過關！作業怪物已入坑，咖啡也成功送達。'
          : '過關！作業怪物已入坑，今天的小遊戲金幣已領完。');
      } else if (selectedLevel === 2) {
        showStatus(amount > 0
          ? '+' + amount + ' 金幣：咖啡救援成功！作業怪物冰封入坑，組員獲救。'
          : '過關！作業怪物冰封入坑，組員獲救，今天的小遊戲金幣已領完。');
      } else {
        showStatus(amount > 0
          ? '+' + amount + ' 金幣：期末作業大魔王封印成功！全組獲救！'
          : '大魔王已封印、全組獲救！今天的小遊戲金幣已領完。');
      }
      announceReward(amount);
      complete();
    }

    // 重置目前關卡的機關與動畫。
    function restart() {
      if (state !== 'failed' && state !== 'won') return;
      selectLevel(selectedLevel);
    }

    // 將畫布點擊座標對應到所選關卡的金色拉環。
    function clickBoard(event) {
      const bounds = canvas.getBoundingClientRect();
      const x = (event.clientX - bounds.left) * canvas.width / boardScale / bounds.width;
      const y = (event.clientY - bounds.top) * canvas.height / boardScale / bounds.height;
      if (x >= 69 && x <= 149 && y >= 57 && y <= 84) pullPin('coffee');
      else if (selectedLevel === 1 && x >= 167 && x <= 262 && y >= 91 && y <= 119) pullPin('trap');
      else if (selectedLevel === 2 && x >= 127 && x <= 205 && y >= 88 && y <= 118) pullPin('trap');
      else if (selectedLevel === 2 && x >= 211 && x <= 284 && y >= 57 && y <= 92) pullPin('ice');
      else if (selectedLevel === 3 && x >= 210 && x <= 284 && y >= 57 && y <= 84) pullPin('ice');
      else if (selectedLevel === 3 && x >= 158 && x <= 235 && y >= 85 && y <= 116) pullPin('trap');
      else if (selectedLevel === 3 && x >= 116 && x <= 209 && y >= 117 && y <= 155) pullPin('wall');
    }

    // 以數字鍵操作插銷，按鈕也保留標準鍵盤支援。
    function handleKey(event) {
      if (event.key === '1') pullPin('coffee');
      else if (event.key === '2') pullPin('trap');
      else if (event.key === '3') pullPin('ice');
      else if (event.key === '4') pullPin('wall');
    }

    // 繪製插銷水平抽出、怪物墜落、咖啡流動與組員解凍動畫。
    function draw(now) {
      if (destroyed) return;
      if (selectedLevel === 0) {
        animation = requestAnimationFrame(draw);
        return;
      }
      let monsterX = selectedLevel === 2
        ? (monsterCleared ? 195 : (monsterEscaped ? 88 : 150))
        : (state === 'coffee-ready' || state === 'won' ? 235 : 184);
      let monsterY = selectedLevel === 2 && monsterCleared || state === 'coffee-ready' || state === 'won' ? 130 : 54;
      let monsterMode = selectedLevel === 2
        ? (monsterFrozen ? 'frozen' : (monsterCleared ? 'trapped' : 'idle'))
        : (state === 'coffee-ready' || state === 'won' ? 'trapped' : 'idle');
      let monsterFreeze = selectedLevel === 2 && monsterFrozen ? 1 : 0;
      let iceAmount = 1;
      let memberShake = 1.5;
      let memberJump = 0;
      let freezeImpact = 0;
      let coffeeFlow = 0;
      let pinShiftCoffee = 0;
      let pinShiftTrap = 0;
      let pinShiftIce = 0;
      let pinShiftWall = 0;
      let iceFlow = 0;
      let bossX = monsterEscaped ? 108 : (monsterCleared ? 182 : 132);
      let bossY = monsterCleared ? 112 : 29;
      let bossMode = monsterCleared ? 'trapped' : 'idle';
      let bossFreeze = monsterFrozen ? 1 : 0;
      let wallShift = 0;
      if (selectedLevel === 3 && coldWaterPresent && now >= coldWaterUntil) coldWaterPresent = false;

      if (state === 'pulling') {
        const progress = Math.min(1, (now - stateStarted) / 320);
        const eased = 1 - Math.pow(1 - progress, 3);
        if (activePin === 'coffee') pinShiftCoffee = eased * 54;
        else if (activePin === 'trap') pinShiftTrap = eased * 54;
        else if (activePin === 'ice') pinShiftIce = eased * 54;
        else if (activePin === 'wall') {
          pinShiftWall = eased * 54;
          wallShift = eased * 64;
        }
        if (progress >= 1) {
          pulled[activePin] = true;
          state = nextState;
          stateStarted = now;
          if (state === 'monster-fall') showStatus('地板打開了，怪物失去支撐！');
          else if (state === 'coffee-intercept') showStatus('咖啡流出來了！');
          else if (state === 'coffee-blocked') showStatus('咖啡撞上冰封怪物，暖流被擋住了！');
          else if (state === 'coffee-fall') showStatus('咖啡正往下流！');
          else if (state === 'ice-water') showStatus('冰水沿著導流槽淋向作業怪物！');
          else if (state === 'wall-fall') showStatus('冰牆正落入右側安全槽！');
          else if (state === 'coffee-blocked-boss') showStatus('咖啡撞上大魔王，暖流被擋住了！');
          else if (state === 'coffee-blocked-wall') showStatus('咖啡撞上冰牆，暖流被擋住了！');
          else if (state === 'coffee-cooled') showStatus('咖啡混入殘留冰水，暖流被冷卻了！');
          updateControls();
        }
      }

      if (state === 'monster-fall') {
        const progress = Math.min(1, (now - stateStarted) / 820);
        const gravity = progress * progress;
        if (selectedLevel === 3) {
          bossX = 132 + 50 * gravity;
          bossY = 29 + 83 * gravity;
          bossMode = monsterFrozen ? 'frozen' : 'falling';
          bossFreeze = monsterFrozen ? 1 : 0;
        } else {
          const monsterStartX = selectedLevel === 2 ? 150 : 184;
          const monsterDrop = selectedLevel === 2 ? 45 : 51;
          monsterX = monsterStartX + monsterDrop * gravity;
          monsterY = 54 + 76 * gravity;
          monsterMode = selectedLevel === 2 && monsterFrozen ? 'frozen' : 'falling';
          monsterFreeze = selectedLevel === 2 && monsterFrozen ? 1 : 0;
        }
        if (progress >= 1) {
          if (selectedLevel === 3) {
            bossX = 182;
            bossY = 112;
            if (monsterFrozen) {
              monsterCleared = true;
              bossMode = 'frozen';
              state = 'ready';
              showStatus('冰封大魔王掉進陷阱，終於爬不出來了！');
              updateControls();
            } else {
              state = 'monster-escape';
              bossMode = 'falling';
              showStatus('大魔王掉進陷阱了……牠好像還能跳出來！');
            }
          } else if (selectedLevel === 2) {
            monsterX = 195;
            monsterY = 130;
            if (monsterFrozen) {
              monsterCleared = true;
              state = 'ready';
              showStatus('冰封怪物掉進陷阱，終於爬不出來了！');
              updateControls();
            } else {
              state = 'monster-escape';
              showStatus('怪物掉進陷阱了……牠好像還能跳出來！');
            }
          } else {
            state = 'coffee-ready';
            monsterX = 235;
            monsterY = 130;
            showStatus('作業怪物掉進陷阱裡了！');
            updateControls();
          }
          stateStarted = now;
        }
      } else if (state === 'monster-escape') {
        const progress = Math.min(1, (now - stateStarted) / 760);
        if (selectedLevel === 3) {
          bossX = 182 - 74 * progress;
          bossY = 112 - 83 * Math.sin(progress * Math.PI / 2);
          bossMode = 'idle';
        } else {
          monsterX = 195 - 107 * progress;
          monsterY = 130 - 76 * Math.sin(progress * Math.PI / 2);
          monsterMode = 'idle';
        }
        if (progress >= 1) {
          monsterEscaped = true;
          state = 'ready';
          stateStarted = now;
          if (selectedLevel === 3) {
            bossX = 108;
            bossY = 29;
            showStatus('沒凍住的大魔王跳出陷阱，跑到咖啡槽道旁了！');
          } else {
            monsterX = 88;
            monsterY = 54;
            showStatus('沒凍住的怪物跳出陷阱，跑到咖啡槽道旁了！');
          }
          updateControls();
        }
      } else if (selectedLevel === 3 && state === 'ready') {
        bossX = monsterEscaped ? 108 : (monsterCleared ? 182 : 132);
        bossY = monsterEscaped ? 29 : (monsterCleared ? 112 : 29);
        bossMode = monsterEscaped ? 'idle' : (monsterCleared ? 'frozen' : 'idle');
        bossFreeze = monsterFrozen ? 1 : 0;
      } else if (state === 'coffee-ready') {
        monsterX = 235;
        monsterY = 130;
        monsterMode = 'trapped';
      } else if (state === 'ice-water') {
        iceProgress = Math.min(1, (now - stateStarted) / 1250);
        iceFlow = iceProgress;
        if (selectedLevel === 3) {
          bossMode = monsterEscaped ? 'idle' : 'freezing';
          bossFreeze = monsterEscaped ? 0 : Math.max(0, (iceProgress - 0.22) / 0.78);
        } else {
          monsterMode = monsterEscaped ? 'idle' : 'freezing';
          monsterFreeze = monsterEscaped ? 0 : Math.max(0, (iceProgress - 0.22) / 0.78);
        }
        if (iceProgress >= 1) {
          iceReleased = true;
          if (!monsterEscaped) monsterFrozen = true;
          if (selectedLevel === 3 && !wallCleared) {
            coldWaterPresent = true;
            coldWaterUntil = now + 8000;
          }
          state = 'ready';
          stateStarted = now;
          showStatus(monsterEscaped
            ? '冰水淋空了平台，逃走的大魔王沒有被凍住！'
            : (selectedLevel === 3
              ? '冰水把大魔王凍成冰雕，冷水正沿通道流動！'
              : '冰水把作業怪物凍成大冰塊了！'));
          updateControls();
        }
      } else if (state === 'wall-fall') {
        wallProgress = Math.min(1, (now - stateStarted) / 850);
        wallShift = wallProgress * 82;
        if (wallProgress >= 1) {
          wallCleared = true;
          coldWaterPresent = false;
          coldWaterUntil = 0;
          state = 'ready';
          stateStarted = now;
          showStatus('冰牆落進右側安全槽，咖啡通道已打開！');
          updateControls();
        }
      } else if (state === 'coffee-intercept') {
        const progress = Math.min(1, (now - stateStarted) / (selectedLevel === 3 ? 1500 : 1250));
        coffeeProgress = progress;
        coffeeFlow = progress;
        if (selectedLevel === 3) bossMode = 'drinking';
        else monsterMode = 'drinking';
        if (progress >= 1) {
          state = 'failure';
          stateStarted = now;
          failureStarted = now;
          if (selectedLevel === 3) bossMode = 'belch';
          else monsterMode = 'belch';
          showStatus(selectedLevel === 2
            ? '怪物攔截了咖啡，組員凍成永久冷凍食品！'
            : (selectedLevel === 3
              ? '大魔王喝光了咖啡，組員已成為永久冷凍食品！'
              : '咖啡被喝光了，組員已成為永久冷凍食品！'));
          updateControls();
        }
      } else if (state === 'coffee-blocked') {
        const progress = Math.min(1, (now - stateStarted) / 1250);
        coffeeProgress = progress;
        coffeeFlow = progress;
        monsterMode = 'coffee-blocked';
        monsterFreeze = Math.max(0.65, 1 - progress * 0.35);
        if (progress >= 1) {
          state = 'failure';
          stateStarted = now;
          failureStarted = now;
          showStatus('咖啡撞上冰封怪物，暖流沒能送到組員！');
          updateControls();
        }
      } else if (state === 'coffee-blocked-boss') {
        const progress = Math.min(1, (now - stateStarted) / 1250);
        coffeeProgress = progress;
        coffeeFlow = progress;
        bossMode = 'coffee-blocked';
        bossFreeze = 1;
        if (progress >= 1) {
          state = 'failure';
          stateStarted = now;
          failureStarted = now;
          showStatus('咖啡撞上冰封大魔王，暖流沒能送到組員！');
          updateControls();
        }
      } else if (state === 'coffee-blocked-wall') {
        const progress = Math.min(1, (now - stateStarted) / 1050);
        coffeeProgress = progress;
        coffeeFlow = progress;
        if (progress >= 1) {
          state = 'failure';
          stateStarted = now;
          failureStarted = now;
          showStatus('咖啡撞上冰牆，暖流沒能送到組員！');
          updateControls();
        }
      } else if (state === 'coffee-cooled') {
        const progress = Math.min(1, (now - stateStarted) / 1400);
        coffeeProgress = progress;
        coffeeFlow = progress;
        bossMode = monsterCleared ? 'frozen' : 'idle';
        if (progress >= 1) {
          state = 'failure';
          stateStarted = now;
          failureStarted = now;
          showStatus('殘留冰水冷卻了咖啡，組員仍然被冰封！');
          updateControls();
        }
      } else if (state === 'coffee-fall') {
        coffeeProgress = Math.min(1, (now - stateStarted) / 1050);
        coffeeFlow = coffeeProgress;
        if (selectedLevel === 3) {
          bossX = 182;
          bossY = 112;
          bossMode = 'trapped';
        } else {
          monsterX = selectedLevel === 2 ? 195 : 235;
          monsterY = 130;
          monsterMode = 'trapped';
        }
        if (coffeeProgress >= 1) {
          state = 'thaw';
          stateStarted = now;
          showStatus('咖啡暖流抵達組員，冰塊開始融化！');
        }
      } else if (state === 'thaw') {
        coffeeProgress = 1;
        coffeeFlow = 1;
        if (selectedLevel === 3) {
          bossX = 182;
          bossY = 112;
          bossMode = 'trapped';
        } else {
          monsterX = selectedLevel === 2 ? 195 : 235;
          monsterY = 130;
          monsterMode = 'trapped';
        }
        const progress = Math.min(1, (now - stateStarted) / 1050);
        iceAmount = 1 - progress;
        memberShake = 0;
        if (progress > 0.65) memberJump = Math.min(7, (progress - 0.65) * 20);
        if (progress >= 1) win();
      } else if (state === 'won') {
        coffeeProgress = 1;
        coffeeFlow = 1;
        iceAmount = 0;
        if (selectedLevel === 3) {
          bossX = 182;
          bossY = 112;
          bossMode = 'trapped';
        } else {
          monsterX = selectedLevel === 2 ? 195 : 235;
          monsterY = 130;
          monsterMode = 'trapped';
        }
        memberJump = 3;
      } else if (state === 'failure' || state === 'failed') {
        const progress = state === 'failed' ? 1 : Math.min(1, (now - failureStarted) / 1100);
        freezeImpact = progress;
        coffeeProgress = 1;
        coffeeFlow = selectedLevel === 1 ? 0 : 1;
        if (selectedLevel === 3) {
          if (thirdFailure === 'intercept') {
            bossX = monsterEscaped ? 108 : (monsterCleared ? 182 : 132);
            bossY = monsterEscaped ? 29 : (monsterCleared ? 112 : 29);
            bossMode = 'belch';
          } else if (thirdFailure === 'boss') {
            bossX = 132;
            bossY = 29;
            bossMode = 'coffee-blocked';
            bossFreeze = 1;
          } else {
            bossX = monsterCleared ? 182 : 132;
            bossY = monsterCleared ? 112 : 29;
            bossMode = monsterCleared ? 'frozen' : 'idle';
          }
          bossFreeze = monsterFrozen ? 1 : bossFreeze;
        } else if (selectedLevel === 2) {
          if (monsterCleared) {
            monsterX = 195;
            monsterY = 130;
            monsterMode = 'frozen';
          } else if (monsterEscaped) {
            monsterX = 88;
            monsterY = 54;
            monsterMode = 'belch';
          } else if (monsterFrozen) {
            monsterX = 150;
            monsterY = 54;
            monsterMode = 'coffee-blocked';
          } else {
            monsterX = 150;
            monsterY = 54;
            monsterMode = 'belch';
          }
          monsterFreeze = monsterFrozen ? 1 : 0;
        } else {
          monsterMode = 'belch';
        }
        iceAmount = 1;
        memberShake = progress < 0.25 ? (1 - progress / 0.25) * 4 : 0;
        if (progress >= 1 && state !== 'failed') {
          state = 'failed';
          if (selectedLevel === 3 && thirdFailure === 'boss') {
            showStatus('咖啡撞上冰封大魔王，暖流沒能送到組員！');
          } else if (selectedLevel === 3 && thirdFailure === 'wall') {
            showStatus('咖啡撞上冰牆，暖流沒能送到組員！');
          } else if (selectedLevel === 3 && thirdFailure === 'cooled') {
            showStatus('殘留冰水冷卻了咖啡，組員仍然被冰封！');
          } else if (selectedLevel === 3) {
            showStatus('大魔王喝光了咖啡，組員已成為永久冷凍食品！');
          } else if (selectedLevel === 2 && monsterFrozen && !monsterCleared) {
            showStatus('咖啡撞上冰封怪物，暖流沒能送到組員！');
          } else if (selectedLevel === 2) {
            showStatus('怪物喝掉咖啡了，組員凍成永久冷凍食品！');
          } else {
            showStatus('咖啡被喝光了，組員已成為永久冷凍食品！');
          }
          updateControls();
        }
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(boardScale, 0, 0, boardScale, 0, 0);
      ctx.imageSmoothingEnabled = false;
      const scene = selectedLevel === 2
        ? { level: 2, iceReleased, iceProgress, monsterFrozen, monsterCleared, monsterEscaped, trapOpen: pulled.trap }
        : (selectedLevel === 3
          ? {
            level: 3,
            iceReleased,
            iceProgress,
            monsterFrozen,
            monsterCleared,
            monsterEscaped,
            trapOpen: pulled.trap,
            wallCleared,
            wallProgress,
            coldWaterPresent,
            state,
            failureReason: thirdFailure
          }
          : null);
      drawRoom(ctx, coffeeProgress, state, now, pulled.trap, scene);
      drawMembers(ctx, now, state, iceAmount, memberShake, memberJump, freezeImpact);
      if (selectedLevel === 3) drawBoss(ctx, bossX, bossY, now, bossMode, bossFreeze);
      else drawMonster(ctx, monsterX, monsterY, now, monsterMode, monsterFreeze);
      if ((selectedLevel === 2 || selectedLevel === 3) && iceFlow > 0) drawIceFlow(ctx, iceFlow, now);
      if (selectedLevel === 1) drawCoffeeFlow(ctx, coffeeFlow, state, now);
      else if (selectedLevel === 2) drawSecondCoffeeFlow(ctx, coffeeFlow, state, now, scene);
      else drawThirdCoffeeFlow(ctx, coffeeFlow, state, now, scene);
      drawPins(ctx, pinShiftCoffee, pinShiftTrap, pinShiftIce, pinShiftWall);
      if (state === 'failure' || state === 'failed') drawFailBurst(ctx, Math.min(1, (now - failureStarted) / 1100), now);
      if (selectedLevel === 3 && state === 'won') drawFinalCelebration(ctx, now - celebrationStarted);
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

    // 根據關卡及抽出狀態繪製金色插銷。
    function drawPins(ctx, coffeeShift, trapShift, iceShift, wallPinShift) {
      const trapPin = selectedLevel === 2
        ? pins.levelTwoTrap
        : (selectedLevel === 3 ? pins.levelThreeTrap : pins.trap);
      if (!pulled.coffee || state === 'pulling' && activePin === 'coffee') drawPin(ctx, pins.coffee, coffeeShift, 0);
      if (!pulled.trap || state === 'pulling' && activePin === 'trap') drawPin(ctx, trapPin, trapShift, 0);
      if ((selectedLevel === 2 || selectedLevel === 3) && (!pulled.ice || state === 'pulling' && activePin === 'ice')) {
        drawPin(ctx, pins.ice, iceShift, 0);
      }
      if (selectedLevel === 3 && (!pulled.wall || state === 'pulling' && activePin === 'wall')) {
        drawPin(ctx, pins.wall, wallPinShift, 0);
      }
    }

    // 將輔助按鈕操作轉交給插銷或重試流程。
    function handleControl(event) {
      const button = event.target.closest('[data-pin], [data-retry], [data-next-level], [data-menu]');
      if (!button) return;
      if (button.hasAttribute('data-retry')) restart();
      else if (button.hasAttribute('data-next-level')) selectLevel(2);
      else if (button.hasAttribute('data-menu')) showLevelMenu();
      else pullPin(button.dataset.pin);
    }

    // 從關卡選單開始指定關卡。
    function handleLevelSelect(event) {
      const button = event.target.closest('[data-select-level]');
      if (!button) return;
      selectLevel(Number(button.dataset.selectLevel));
    }

    controls.addEventListener('click', handleControl);
    el.querySelector('.deadline-end-controls').addEventListener('click', handleControl);
    levelOptions.addEventListener('click', handleLevelSelect);
    canvas.addEventListener('click', clickBoard);
    el.addEventListener('keydown', handleKey);
    updateControls();
    animation = requestAnimationFrame(draw);

    return function unmountMinigame() {
      destroyed = true;
      cancelAnimationFrame(animation);
      window.clearTimeout(toastTimer);
      controls.removeEventListener('click', handleControl);
      el.querySelector('.deadline-end-controls').removeEventListener('click', handleControl);
      levelOptions.removeEventListener('click', handleLevelSelect);
      canvas.removeEventListener('click', clickBoard);
      el.removeEventListener('keydown', handleKey);
      el.innerHTML = '';
    };
  }

  window.mountMinigame = mountMinigame;
})();
