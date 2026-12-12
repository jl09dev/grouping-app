(function () {
  // 畫面使用四倍像素網格，機關與動畫沿用原本座標。
  const ART_SCALE = 4;
  const BOARD_WIDTH = 320;
  const BOARD_HEIGHT = 240;
  const PLAYER_SCALE = 2.75;
  const PLAYER_FEET_Y = 229;
  const PLAYER_CENTER_X = 128;
  const PLAYER_COFFEE_EXIT_X = PLAYER_CENTER_X + 20;
  const THIRD_PLAYER_CENTER_X = 112;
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
    coffee: { x: 88, y: 70, length: 36 },
    trap: { x: 176, y: 103, length: 51 },
    levelTwoTrap: { x: 151, y: 102, length: 27 },
    ice: { x: 230, y: 74, length: 27 },
    levelThreeTrap: { x: 148, y: 115, length: 30 },
    outlet: { x: 77, y: 114, length: 30 }
  };

  // 繪製加高後的房間外框、牆面及下層地板。
  function drawRoomShell(ctx) {
    pixel(ctx, 0, 0, 320, 180, colors.night);
    pixel(ctx, 5, 5, 310, 170, colors.ink);
    pixel(ctx, 8, 8, 304, 164, colors.parchmentDark);
    pixel(ctx, 10, 10, 300, 127, colors.parchment);
    pixel(ctx, 10, 140, 300, 32, colors.stone);
    pixel(ctx, 10, 10, 300, 5, colors.woodDark);
    pixel(ctx, 10, 15, 300, 3, colors.wood);
    for (let x = 16; x < 310; x += 32) {
      pixel(ctx, x, 143, 2, 25, colors.parchmentDark);
      pixel(ctx, x + 12, 168, 12, 2, colors.ink);
    }
    detailFrame(ctx, 5, 5, 310, 170);
    for (let x = 17; x < 286; x += 24) {
      pixel(ctx, x, 18.5, 13, 0.5, colors.parchmentDark);
      pixel(ctx, x + 3, 170.5, 16, 0.5, colors.parchment);
    }
  }

  // 繪製連續斜面管道，避免液體路徑呈現階梯狀。
  function drawChute(ctx, startX, startY, endX, endY, width) {
    const steps = Math.max(1, Math.ceil(Math.hypot(endX - startX, endY - startY) * 2));
    const layers = [[width + 2, 9, colors.ink], [width + 1, 7.5, colors.wood], [width - 1, 4.5, colors.woodDark]];
    for (const [span, height, color] of layers) {
      for (let step = 0; step <= steps; step++) {
        const progress = step / steps;
        const x = startX + (endX - startX) * progress;
        const y = startY + (endY - startY) * progress;
        pixel(ctx, x - span / 2, y - height / 2, span, height, color);
      }
    }
    for (let step = 0; step <= steps; step++) {
      const progress = step / steps;
      const x = startX + (endX - startX) * progress;
      const y = startY + (endY - startY) * progress;
      pixel(ctx, x - width / 2, y - 3.5, 0.75, 0.5, colors.parchmentDark);
    }
  }

  // 沿著連續管道繪製液體的已行進區段。
  function drawFlowSegment(ctx, startX, startY, endX, endY, progress, color) {
    const distance = Math.hypot(endX - startX, endY - startY);
    const steps = Math.ceil(distance / 4 * Math.min(1, progress));
    for (let step = 0; step <= steps; step++) {
      const amount = steps ? step / Math.ceil(distance / 4) : 0;
      const x = startX + (endX - startX) * amount;
      const y = startY + (endY - startY) * amount;
      pixel(ctx, x - 2, y - 2, 5, 5, color);
      pixel(ctx, x - 1, y - 2, 3, 2, colors.parchmentDark);
    }
  }

  // 用四分之一像素畫出金屬框的倒角、亮暗邊與鉚釘。
  function detailFrame(ctx, x, y, width, height) {
    pixel(ctx, x + 1, y + 1, width - 2, 0.5, colors.parchment);
    pixel(ctx, x + 1, y + 1.5, 0.5, height - 3, colors.parchmentDark);
    pixel(ctx, x + width - 1.5, y + 2, 0.5, height - 3, colors.ink);
    pixel(ctx, x + 2, y + height - 1.5, width - 3, 0.5, colors.ink);
    for (const dx of [2.5, width - 3.5]) {
      for (const dy of [2.5, height - 3.5]) {
        pixel(ctx, x + dx - 0.5, y + dy - 0.5, 2, 2, colors.ink);
        pixel(ctx, x + dx, y + dy, 1, 1, colors.stone);
        pixel(ctx, x + dx, y + dy + 0.5, 1, 0.25, colors.woodDark);
      }
    }
  }

  // 畫出透明冰晶切面與細裂紋，讓原有小人仍清楚可見。
  function iceFacets(ctx, x, y, width, height) {
    for (let row = 0; row < 3; row++) {
      const left = x + 3 + row * width / 5;
      const top = y + 4 + row * height / 5;
      for (let step = 0; step < 6; step++) {
        pixel(ctx, left + step * 0.75, top + step, 0.75, 1, colors.parchment);
      }
      pixel(ctx, left + 4, top + 6, 4, 0.5, colors.water);
    }
    pixel(ctx, x + 2, y + 3, 0.5, height - 7, colors.flower);
    pixel(ctx, x + 3, y + 2, width / 3, 0.5, colors.flower);
  }

  // 繪製陷阱內壁、警示斜紋與底部尖齒。
  function detailPit(ctx, x, y, width, height) {
    detailFrame(ctx, x, y, width, height);
    for (let step = 0; step < 5; step++) {
      pixel(ctx, x + 9 + step, y + 9 + step * 4, width - 18 - step * 2, 0.5, colors.woodDark);
    }
    for (let mark = 0; mark < Math.floor((width - 10) / 7); mark++) {
      pixel(ctx, x + 6 + mark * 7, y + 3.5, 3, 1, colors.gold);
      pixel(ctx, x + 7 + mark * 7, y + 4.5, 3, 0.5, colors.gold);
    }
    for (let spike = 0; spike < Math.floor((width - 20) / 9); spike++) {
      const tip = x + 13 + spike * 9;
      pixel(ctx, tip, y + height - 9, 5, 3, colors.woodDark);
      pixel(ctx, tip + 1, y + height - 11, 3, 2, colors.stone);
      pixel(ctx, tip + 2, y + height - 12, 1, 2, colors.parchmentDark);
    }
  }

  // 在畫布上繪製像素矩形。
  function pixel(ctx, x, y, width, height, color) {
    ctx.fillStyle = color;
    const left = Math.round(x * ART_SCALE) / ART_SCALE;
    const top = Math.round(y * ART_SCALE) / ART_SCALE;
    ctx.fillRect(left, top, Math.round((x + width) * ART_SCALE) / ART_SCALE - left,
      Math.round((y + height) * ART_SCALE) / ART_SCALE - top);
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

    drawRoomShell(ctx);
    drawTank(ctx, coffeeProgress, game);
    pixel(ctx, 145, 10, 7, 63, colors.ink);
    pixel(ctx, 147, 12, 3, 59, colors.woodDark);
    pixel(ctx, 145, 91, 7, 15, colors.ink);
    pixel(ctx, 147, 93, 3, 11, colors.woodDark);
    if (!trapOpen) {
      pixel(ctx, 172, 97, 60, 10, colors.ink);
      pixel(ctx, 175, 99, 54, 5, colors.woodDark);
      pixel(ctx, 175, 99, 54, 2, colors.wood);
    }

    drawPit(ctx, false);
    drawCoffeeRoute(ctx);
    if (game !== 'thaw' && game !== 'won') drawColdDetails(ctx, now);
  }

  // 繪製縮小的冰水儲槽，並保留與插銷相連的出口。
  function drawIceTank(ctx, scene) {
    pixel(ctx, 220, 22, 80, 41, colors.ink);
    pixel(ctx, 223, 25, 74, 35, colors.woodDark);
    pixel(ctx, 227, 29, 66, 27, colors.parchmentDark);
    if (!scene.iceReleased) {
      const waterHeight = Math.max(0, 15 - Math.round(15 * scene.iceProgress));
      if (waterHeight > 0) {
        const waterTop = 54 - waterHeight;
        pixel(ctx, 233, waterTop, 54, waterHeight, colors.water);
        pixel(ctx, 233, waterTop, 54, 3, colors.flower);
        pixel(ctx, 237, waterTop + 6, 5, 3, colors.parchment);
        pixel(ctx, 258, waterTop + 9, 6, 3, colors.parchment);
        pixel(ctx, 278, waterTop + 5, 6, 3, colors.parchmentDark);
      }
    }
    pixel(ctx, 220, 22, 80, 5, colors.woodDark);
    detailFrame(ctx, 220, 22, 80, 41);
    pixel(ctx, 229, 31, 1, 21, colors.flower);
    for (let mark = 0; mark < 4; mark++) {
      pixel(ctx, 288, 34 + mark * 5, mark % 2 ? 2 : 4, 0.5, colors.woodDark);
    }
    if (!scene.iceReleased) iceFacets(ctx, 236, 37, 44, 16);
  }

  // 繪製第二關的咖啡槽、冰水導流槽、怪物平台與陷阱。
  function drawSecondRoom(ctx, coffeeProgress, game, now, scene) {
    drawRoomShell(ctx);
    drawTank(ctx, coffeeProgress, game);
    drawIceTank(ctx, scene);

    pixel(ctx, 123, 10, 7, 64, colors.ink);
    pixel(ctx, 125, 12, 3, 60, colors.woodDark);
    pixel(ctx, 123, 93, 7, 31, colors.ink);
    pixel(ctx, 125, 95, 3, 27, colors.woodDark);
    if (!scene.trapOpen) {
      pixel(ctx, 140, 97, 64, 10, colors.ink);
      pixel(ctx, 143, 99, 58, 5, colors.woodDark);
      pixel(ctx, 143, 99, 58, 2, colors.wood);
    }
    drawPit(ctx, true);
    drawSecondCoffeeRoute(ctx);
    drawSecondWaterRoute(ctx, scene);

    if (game !== 'thaw' && game !== 'won') drawColdDetails(ctx, now);
  }

  // 繪製第三關的大魔王、咖啡暫存槽及四根插銷對應的路徑。
  function drawThirdRoom(ctx, coffeeProgress, game, now, scene) {
    drawRoomShell(ctx);
    drawTank(ctx, coffeeProgress, game, scene);
    drawIceTank(ctx, scene);

    pixel(ctx, 171, 132, 82, 40, colors.ink);
    pixel(ctx, 175, 136, 74, 32, colors.woodDark);
    pixel(ctx, 179, 140, 66, 24, colors.night);
    detailPit(ctx, 171, 132, 82, 40);
    if (!scene.trapOpen) {
      pixel(ctx, 148, 113, 105, 11, colors.ink);
      pixel(ctx, 151, 115, 99, 5, colors.woodDark);
      pixel(ctx, 151, 115, 99, 2, colors.wood);
    }
    drawThirdCoffeeRoute(ctx, scene);
    drawThirdWaterRoute(ctx);
    if (game !== 'thaw' && game !== 'won') drawColdDetails(ctx, now, 112);
  }

  // 繪製玩家上方的咖啡暫存槽及通往底部出口的重力路徑。
  function drawThirdCoffeeRoute(ctx, scene) {
    pixel(ctx, 63, 94, 53, 28, colors.ink);
    pixel(ctx, 66, 97, 47, 21, colors.woodDark);
    pixel(ctx, 69, 100, 41, 15, colors.parchmentDark);
    pixel(ctx, 66, 97, 3, 22, colors.wood);
    pixel(ctx, 110, 97, 3, 3, colors.wood);
    pixel(ctx, 110, 115, 3, 4, colors.wood);

    let coffeeHeight = 0;
    if (scene.coffeeStored && scene.outletOpen) {
      coffeeHeight = Math.round(10 * (1 - scene.coffeeProgress));
    } else if (scene.coffeeStored) {
      coffeeHeight = 10;
    } else if (scene.state === 'coffee-store') {
      coffeeHeight = Math.round(10 * scene.coffeeProgress);
    }
    if (coffeeHeight > 0) {
      pixel(ctx, 70, 111 - coffeeHeight, 39, coffeeHeight, colors.woodDark);
      pixel(ctx, 72, 111 - coffeeHeight, 34, 1, colors.wood);
      pixel(ctx, 74, 111.5 - coffeeHeight, 11, 0.5, colors.parchmentDark);
    }
    detailFrame(ctx, 63, 94, 53, 28);

    drawChute(ctx, 110, 76, 184, 83, 7);
    drawChute(ctx, 184, 83, 146, 97, 7);
    drawChute(ctx, 146, 97, 102, 109, 7);
    drawChute(ctx, 102, 109, 92, 114, 7);
    if (scene.outletOpen) drawChute(ctx, 92, 114, 92, 138, 7);
  }

  // 繪製冰水沿著斜槽下落並淋向大魔王的導流槽。
  function drawThirdWaterRoute(ctx) {
    drawChute(ctx, 243, 56, 243, 78, 6);
    drawChute(ctx, 243, 78, 202, 86, 6);
    drawChute(ctx, 202, 86, 202, 96, 6);
  }

  // 繪製帶有尖角王冠和披風的大型作業大魔王及其結冰效果。
  function drawBoss(ctx, x, y, now, mode, freezeAmount) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(0.75, 0.5625);
    ctx.translate(-x, -y);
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

    for (let fold = 0; fold < 5; fold++) {
      pixel(ctx, x + 8 + fold * 12, y + 47, 1, 7, colors.roofDark);
      pixel(ctx, x + 9 + fold * 12, y + 46, 0.5, 6, colors.wood);
    }
    pixel(ctx, x + 6, y + 18, 59, 0.75, colors.parchmentDark);
    pixel(ctx, x + 7, y + 19, 0.75, 22, colors.wood);
    pixel(ctx, x + 14, y + 23, 12, 1, colors.roofDark);
    pixel(ctx, x + 47, y + 23, 12, 1, colors.roofDark);
    pixel(ctx, x + 17, y + 27, 2, 1, colors.parchment);
    pixel(ctx, x + 53, y + 27, 2, 1, colors.parchment);
    pixel(ctx, x + 34, y + 9, 3, 5, colors.roofDark);
    pixel(ctx, x + 35, y + 9, 1, 2, colors.flower);
    for (const jewelX of [12, 32, 54]) pixel(ctx, x + jewelX, y + 11, 4, 0.75, colors.flower);
    pixel(ctx, x + 31, y + 35, 12, 0.75, colors.woodDark);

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
      iceFacets(ctx, x - 6, y + 7, 76, 53);
      if (mode === 'coffee-blocked') {
        pixel(ctx, x + 34, y + 20, 3, 17, colors.ink);
        pixel(ctx, x + 27, y + 33, 12, 3, colors.ink);
      }
    }
    ctx.restore();
  }

  // 繪製第三關咖啡流入暫存槽，或由底部出口落向玩家的動畫。
  function drawThirdCoffeeFlow(ctx, progress, game, now, scene) {
    const failed = game === 'failure' || game === 'failed';
    const intercepted = game === 'coffee-intercept' || failed && scene.failureReason === 'intercept';
    const blockedBoss = game === 'coffee-blocked-boss' ||
      failed && scene.failureReason === 'boss';
    const moving = scene.coffeeReleased &&
      (game === 'coffee-store' || game === 'coffee-fall' || game === 'thaw' || game === 'won' || failed);
    if (!moving && !intercepted && !blockedBoss) return;

    if (scene.coffeeStored && scene.outletOpen && game !== 'coffee-store') {
      drawFlowSegment(ctx, 92, 114, 92, 138, progress, colors.woodDark);
    } else if (intercepted || blockedBoss) {
      drawFlowSegment(ctx, 110, 76, 184, 83, Math.min(1, progress / 0.55), colors.woodDark);
    } else {
      drawFlowSegment(ctx, 110, 76, 184, 83, Math.min(1, progress / 0.38), colors.woodDark);
      if (progress > 0.38) {
        drawFlowSegment(ctx, 184, 83, 146, 97, Math.min(1, (progress - 0.38) / 0.21), colors.woodDark);
      }
      if (progress > 0.59) {
        drawFlowSegment(ctx, 146, 97, 102, 109, Math.min(1, (progress - 0.59) / 0.24), colors.woodDark);
      }
      if (progress > 0.83) {
        drawFlowSegment(ctx, 102, 109, 92, 114, Math.min(1, (progress - 0.83) / 0.06), colors.woodDark);
      }
      if (game !== 'coffee-store' && progress > 0.89) {
        drawFlowSegment(ctx, 92, 114, 92, 138, Math.min(1, (progress - 0.89) / 0.11), colors.woodDark);
      }
    }

    const steam = Math.floor((now / 110) % 4);
    pixel(ctx, 109, 65 - steam, 3, 5, colors.parchment);
    pixel(ctx, 121, 63 + steam, 3, 5, colors.parchmentDark);

    if (intercepted && progress > 0.3) {
      const gulp = Math.floor((now / 95) % 3);
      const bossX = scene.monsterEscaped ? 108 : 184;
      pixel(ctx, bossX + 3, 63 - gulp, 8, 8, colors.wood);
      pixel(ctx, bossX + 16, 59 - gulp, 5, 5, colors.parchmentDark);
    } else if (blockedBoss && progress > 0.3) {
      const spark = Math.floor((now / 55) % 4);
      pixel(ctx, 178 - spark, 80, 7, 5, colors.wood);
      pixel(ctx, 191 + spark, 85, 6, 4, colors.parchment);
    }
  }

  // 在第三關通關時播放像素煙火與跳躍彩帶。
  function drawFinalCelebration(ctx, elapsed, centerX) {
    const burst = Math.floor(elapsed / 140);
    const colorsList = [colors.gold, colors.flower, colors.water, colors.roof];
    for (let index = 0; index < 18; index++) {
      const x = centerX - 44 + (index * 23 + burst * (index % 4 + 1)) % 88;
      const y = 130 + (index * 11 + burst * 5) % 18;
      const size = index % 3 === 0 ? 5 : 3;
      pixel(ctx, x, y, size, size, colorsList[(index + burst) % colorsList.length]);
      if (index % 4 === 0) {
        pixel(ctx, x - 3, y + 1, 2, 2, colors.flower);
        pixel(ctx, x + size + 1, y + 1, 2, 2, colors.flower);
      }
    }
    const twinkle = Math.floor(elapsed / 220) % 2;
    pixel(ctx, centerX - 25, 133 + twinkle * 4, 7, 7, colors.gold);
    pixel(ctx, centerX + 18, 131 - twinkle * 3, 7, 7, colors.gold);
    pixel(ctx, centerX - 4, 141 + twinkle * 3, 8, 8, colors.flower);
  }

  // 繪製咖啡從儲槽經過怪物平台再流向玩家的槽道。
  function drawSecondCoffeeRoute(ctx) {
    drawChute(ctx, 110, 76, 163, 83, 7);
    drawChute(ctx, 163, 83, 142, 124, 7);
    drawChute(ctx, 142, 124, PLAYER_COFFEE_EXIT_X, 126, 7);
  }

  // 繪製冰水槽通往怪物平台的導流槽及落水口。
  function drawSecondWaterRoute(ctx, scene) {
    drawChute(ctx, 243, 56, 243, 78, 6);
    drawChute(ctx, 243, 78, 165, 86, 6);
    drawChute(ctx, 165, 86, 165, 105, 6);

    if (scene.iceReleased && !scene.monsterFrozen) {
      pixel(ctx, 158, 107, 18, 5, colors.water);
      pixel(ctx, 162, 107, 10, 2, colors.flower);
    }
  }

  // 讓冰水沿導流槽淋向作業怪物，並在接觸時結成冰塊。
  function drawIceFlow(ctx, progress, now, level) {
    const targetX = level === 3 ? 202 : 165;
    const outletY = 78;
    const targetY = 86;
    const endY = level === 3 ? 96 : 105;
    if (progress <= 0.18) {
      drawFlowSegment(ctx, 243, 56, 243, outletY, progress / 0.18, colors.water);
    } else {
      drawFlowSegment(ctx, 243, 56, 243, outletY, 1, colors.water);
      if (progress <= 0.78) {
        drawFlowSegment(ctx, 243, outletY, targetX, targetY, (progress - 0.18) / 0.6, colors.water);
      } else {
        drawFlowSegment(ctx, 243, outletY, targetX, targetY, 1, colors.water);
        drawFlowSegment(ctx, targetX, targetY, targetX, endY, (progress - 0.78) / 0.22, colors.water);
        const splash = Math.floor((now / 50) % 4);
        pixel(ctx, targetX - 8 - splash, endY - 2, 4, 4, colors.water);
        pixel(ctx, targetX + 6 + splash, endY, 4, 3, colors.parchment);
      }
    }
  }

  // 繪製第二關咖啡流動，並呈現怪物攔截或冰塊阻擋。
  function drawSecondCoffeeFlow(ctx, progress, game, now, scene) {
    const failed = game === 'failure' || game === 'failed';
    if (game !== 'coffee-intercept' && game !== 'coffee-blocked' && game !== 'coffee-fall' && game !== 'thaw' && game !== 'won' && !failed) return;

    const blocked = game === 'coffee-blocked' || failed && scene.monsterFrozen && !scene.monsterCleared;
    const intercepted = game === 'coffee-intercept' || failed && (!scene.monsterFrozen || scene.monsterEscaped);
    const routeProgress = intercepted || blocked ? Math.min(1, progress / 0.55) : progress;
    drawFlowSegment(ctx, 110, 76, 163, 83, Math.min(1, routeProgress / 0.4), colors.woodDark);

    if (!intercepted && !blocked && progress > 0.4) {
      const secondProgress = Math.min(1, (progress - 0.4) / 0.6);
      if (secondProgress <= 0.62) {
        drawFlowSegment(ctx, 163, 83, 142, 124, secondProgress / 0.62, colors.woodDark);
      } else {
        drawFlowSegment(ctx, 163, 83, 142, 124, 1, colors.woodDark);
        drawFlowSegment(ctx, 142, 124, PLAYER_COFFEE_EXIT_X, 126, (secondProgress - 0.62) / 0.38, colors.woodDark);
      }
    }

    const steam = Math.floor((now / 120) % 4);
    pixel(ctx, 109, 65 - steam, 3, 5, colors.parchment);
    pixel(ctx, 121, 63 + steam, 3, 5, colors.parchmentDark);
    if (intercepted && progress > 0.35) {
      const gulp = Math.floor((now / 90) % 3);
      const monsterX = scene.monsterEscaped ? 88 : 150;
      pixel(ctx, monsterX + 14, 81 - gulp, 6, 6, colors.wood);
      pixel(ctx, monsterX + 29, 79 - gulp, 4, 4, colors.parchmentDark);
    } else if (blocked && progress > 0.45) {
      const splash = Math.floor((now / 55) % 4);
      pixel(ctx, 157 - splash, 83, 6, 5, colors.wood);
      pixel(ctx, 167 + splash, 88, 5, 4, colors.parchment);
      pixel(ctx, 176 - splash, 79, 4, 4, colors.water);
    } else if (!intercepted && !blocked) {
      const activeSlope = Math.floor(now / 90) % 3;
      const amount = (now % 90) / 90;
      const startX = activeSlope === 0 ? 110 : activeSlope === 1 ? 163 : 142;
      const startY = activeSlope === 0 ? 76 : activeSlope === 1 ? 83 : 124;
      const endX = activeSlope === 0 ? 163 : activeSlope === 1 ? 142 : PLAYER_COFFEE_EXIT_X;
      const endY = activeSlope === 0 ? 83 : activeSlope === 1 ? 124 : 126;
      pixel(ctx, startX + (endX - startX) * amount,
        startY + (endY - startY) * amount, 4, 6, colors.woodDark);
    }

    if (!intercepted && !blocked && progress > 0.72) {
      const splash = Math.floor((progress - 0.72) * 42);
      pixel(ctx, PLAYER_COFFEE_EXIT_X - 8 - splash, 126, 11, 4, colors.woodDark);
      pixel(ctx, PLAYER_COFFEE_EXIT_X + 5 + splash, 126, 10, 4, colors.wood);
      pixel(ctx, PLAYER_COFFEE_EXIT_X, 120 - Math.floor((now / 55) % 4), 5, 5, colors.parchment);
      pixel(ctx, PLAYER_COFFEE_EXIT_X - 16 - splash, 119 - Math.floor((now / 75) % 3), 4, 4, colors.wood);
      pixel(ctx, PLAYER_COFFEE_EXIT_X + 11 + splash, 118 - Math.floor((now / 65) % 3), 4, 4, colors.woodDark);
    }
  }

  // 繪製左上獨立咖啡儲槽及下降的液面。
  function drawTank(ctx, coffeeProgress, game, scene) {
    pixel(ctx, 17, 22, 112, 45, colors.ink);
    pixel(ctx, 20, 25, 106, 39, colors.woodDark);
    pixel(ctx, 24, 29, 98, 31, colors.wood);
    pixel(ctx, 28, 33, 90, 23, colors.parchmentDark);

    const pouring = game === 'coffee-intercept' || game === 'coffee-blocked' ||
      game === 'coffee-blocked-boss' || game === 'coffee-store' || game === 'coffee-fall' ||
      game === 'thaw' || game === 'won' || game === 'failure' || game === 'failed';
    const thirdSourceDrained = scene && scene.level === 3 && scene.coffeeReleased;
    const progress = thirdSourceDrained ? 1 : (pouring ? coffeeProgress : 0);
    const liquidHeight = Math.round(18 * (1 - progress));
    if (liquidHeight > 0) {
      const liquidY = 56 - liquidHeight;
      pixel(ctx, 67, liquidY, 45, liquidHeight, colors.woodDark);
      pixel(ctx, 67, liquidY, 45, 3, colors.wood);
      for (let x = 71; x < 107; x += 12) {
        pixel(ctx, x + Math.floor((Math.sin(x + coffeeProgress * 15) + 1) * 2), liquidY + 4, 6, 2, colors.parchmentDark);
      }
    }

    pixel(ctx, 17, 22, 112, 5, colors.woodDark);
    pixel(ctx, 98, 54, 29, 30, colors.ink);
    pixel(ctx, 101, 55, 23, 27, colors.woodDark);
    pixel(ctx, 104, 57, 17, 23, colors.wood);
    pixel(ctx, 105, 57, 15, 4, colors.parchmentDark);
    pixel(ctx, 17, 22, 7, 42, colors.woodDark);
    pixel(ctx, 125, 22, 4, 40, colors.woodDark);
    detailFrame(ctx, 17, 22, 112, 45);
    pixel(ctx, 30, 34, 1, 20, colors.parchment);
    pixel(ctx, 32, 34, 17, 0.5, colors.parchment);
    for (let mark = 0; mark < 4; mark++) {
      pixel(ctx, 114, 36 + mark * 5, mark % 2 ? 2 : 4, 0.5, colors.parchment);
    }
    detailFrame(ctx, 98, 54, 29, 30);
    pixel(ctx, 106, 63, 0.5, 15, colors.parchmentDark);
  }

  // 以連續下坡的像素槽道連接咖啡出口、怪物平台與玩家。
  function drawCoffeeRoute(ctx) {
    drawChute(ctx, 119, 76, 174, 87, 7);
    drawChute(ctx, 174, 87, PLAYER_COFFEE_EXIT_X, 126, 7);
  }

  // 讓咖啡在錯誤路徑被怪物喝掉，或沿同一重力路徑落向組員。
  function drawCoffeeFlow(ctx, progress, game, now) {
    if (game !== 'coffee-intercept' && game !== 'coffee-fall' && game !== 'thaw' && game !== 'won') return;

    const intercepted = game === 'coffee-intercept';
    const firstLegProgress = intercepted ? progress : Math.min(1, progress / 0.42);
    drawFlowSegment(ctx, 119, 76, 174, 87, firstLegProgress, colors.woodDark);

    if (!intercepted && progress > 0.42) {
      const secondLegProgress = Math.min(1, (progress - 0.42) / 0.58);
      drawFlowSegment(ctx, 174, 87, PLAYER_COFFEE_EXIT_X, 126, secondLegProgress, colors.woodDark);
    }

    const steam = Math.floor((now / 120) % 4);
    pixel(ctx, 115, 64 - steam, 3, 5, colors.parchment);
    pixel(ctx, 126, 62 + steam, 3, 5, colors.parchmentDark);
    const dropStep = Math.floor(now / 90) % (intercepted ? 9 : 2);
    if (intercepted) {
      const dropX = 121 + dropStep * 6;
      pixel(ctx, dropX, 79 + dropStep, 4, 6, colors.woodDark);
      pixel(ctx, dropX + 1, 80 + dropStep, 2, 2, colors.parchmentDark);
    } else {
      const amount = (now % 90) / 90;
      const startX = dropStep ? 174 : 119;
      const startY = dropStep ? 87 : 76;
      const endX = dropStep ? PLAYER_COFFEE_EXIT_X : 174;
      const endY = dropStep ? 126 : 87;
      pixel(ctx, startX + (endX - startX) * amount,
        startY + (endY - startY) * amount, 4, 6, colors.woodDark);
    }

    if (intercepted && progress > 0.25) {
      const gulp = Math.floor((now / 90) % 3);
      pixel(ctx, 191, 81 - gulp, 6, 6, colors.wood);
      pixel(ctx, 207, 79 - gulp, 4, 4, colors.parchmentDark);
    } else if (!intercepted && progress > 0.72) {
      const splash = Math.floor((progress - 0.72) * 42);
      pixel(ctx, PLAYER_COFFEE_EXIT_X - 8 - splash, 126, 11, 4, colors.woodDark);
      pixel(ctx, PLAYER_COFFEE_EXIT_X + 5 + splash, 126, 10, 4, colors.wood);
      pixel(ctx, PLAYER_COFFEE_EXIT_X, 120 - Math.floor((now / 55) % 4), 5, 5, colors.parchment);
      pixel(ctx, PLAYER_COFFEE_EXIT_X - 16 - splash, 119 - Math.floor((now / 75) % 3), 4, 4, colors.wood);
      pixel(ctx, PLAYER_COFFEE_EXIT_X + 11 + splash, 118 - Math.floor((now / 65) % 3), 4, 4, colors.woodDark);
    }
  }

  // 繪製由怪物平台斜向連通的下層陷阱。
  function drawPit(ctx, levelTwo) {
    if (levelTwo) {
      pixel(ctx, 153, 114, 80, 54, colors.ink);
      pixel(ctx, 157, 118, 72, 46, colors.woodDark);
      pixel(ctx, 161, 122, 64, 38, colors.night);
      pixel(ctx, 164, 158, 56, 2, colors.woodDark);
      detailPit(ctx, 153, 114, 80, 54);
      return;
    }

    pixel(ctx, 208, 112, 78, 54, colors.ink);
    pixel(ctx, 212, 116, 70, 46, colors.woodDark);
    pixel(ctx, 216, 120, 62, 38, colors.night);
    pixel(ctx, 220, 158, 54, 2, colors.woodDark);
    detailPit(ctx, 208, 112, 78, 54);
  }

  // 繪製組員腳邊的冰霜與飄動寒氣。
  function drawColdDetails(ctx, now, centerX) {
    const glint = Math.floor(now / 450) % 2;
    centerX = centerX === undefined ? 128 : centerX;
    pixel(ctx, centerX - 25, 167, 10, 3, colors.water);
    pixel(ctx, centerX + 13, 167, 12, 3, colors.water);
    pixel(ctx, centerX - 24, 123 + glint, 3, 7, colors.water);
    pixel(ctx, centerX + 17, 119 + (1 - glint), 3, 8, colors.flower);
  }


  // 繪製粗金色插銷、深色輪廓與圓形拉環。
  function drawPin(ctx, pin, shift, shaking) {
    const x = pin.x + shift, y = pin.y + shaking, shaft = pin.length;
    pixel(ctx, x - 1, y - 3, shaft + 8, 6, colors.ink);
    pixel(ctx, x, y - 2.25, shaft + 6, 4.5, colors.wood);
    pixel(ctx, x, y - 1.75, shaft + 6, 3, colors.gold);
    pixel(ctx, x + 1, y - 1.5, shaft - 1, 0.5, colors.flower);
    pixel(ctx, x + 2, y + 1.25, shaft - 2, 0.5, colors.woodDark);
    for (let notch = 4; notch < shaft - 2; notch += 6) {
      pixel(ctx, x + notch, y - 1, 0.5, 2, colors.parchmentDark);
    }
    drawRing(ctx, x + shaft + 7, y, colors.ink);
    drawRing(ctx, x + shaft + 7, y, colors.gold, true);
    pixel(ctx, x + shaft + 4, y - 3.5, 3, 0.5, colors.flower);
  }

  // 用像素方塊組成可辨識的圓形拉環。
  function drawRing(ctx, centerX, centerY, color, inner) {
    const radius = inner ? 4.75 : 5.5, hole = inner ? 3.25 : 2.5;
    for (let y = -5.5; y <= 5.5; y += 0.25) {
      const outer = Math.floor(Math.sqrt(Math.max(0, radius * radius - y * y)) * 4) / 4;
      if (!outer) continue;
      const opening = Math.abs(y) < hole ? Math.ceil(Math.sqrt(hole * hole - y * y) * 4) / 4 : 0;
      if (opening) {
        pixel(ctx, centerX - outer, centerY + y, outer - opening, 0.25, color);
        pixel(ctx, centerX + opening, centerY + y, outer - opening, 0.25, color);
      } else pixel(ctx, centerX - outer, centerY + y, outer * 2, 0.25, color);
    }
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

    pixel(ctx, x + 5, y + 9, 32, 0.5, colors.flower);
    pixel(ctx, x + 5, y + 10, 0.5, 20, colors.parchmentDark);
    for (let line = 0; line < 3; line++) pixel(ctx, x + 9, y + 11.5 + line * 2, 19 - line * 4, 0.5, colors.parchmentDark);
    pixel(ctx, x + 7, y + 16, 2, 0.5, colors.flower);
    pixel(ctx, x + 29, y + 16, 2, 0.5, colors.flower);
    pixel(ctx, x + 15, y + 30 - gulp, 12, 0.5, colors.roofDark);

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
      iceFacets(ctx, x - 3, y + 6, 46, 37);
      if (mode === 'coffee-blocked') {
        pixel(ctx, x + 18, y + 13, 2, 14, colors.ink);
        pixel(ctx, x + 12, y + 24, 10, 2, colors.ink);
      }
    }
  }

  // 呼叫共用小人繪製函式並呈現三關一致的結凍與解凍效果。
  function drawMembers(ctx, now, state, iceAmount, shaking, jump, freezeImpact, memberX) {
    const avatar = window.Game.get().avatar || window.DEFAULT_AVATAR;
    const wobble = shaking ? Math.round(Math.sin(now / 28) * shaking) : 0;
    const centerX = memberX + wobble;
    const hop = jump ? Math.round(Math.abs(Math.sin(now / 105)) * jump) : 0;
    const feetY = PLAYER_FEET_Y - hop;
    window.drawAvatar(ctx, avatar, centerX, feetY, PLAYER_SCALE, 0, 'down');
    if (iceAmount > 0) drawAvatarIce(ctx, centerX, feetY, iceAmount, now, 0, state, freezeImpact);
    if (state === 'thaw') drawAvatarThaw(ctx, centerX, feetY, 1 - iceAmount, now, 0);
    if (state === 'thaw' || state === 'won') drawWarmth(ctx, centerX, feetY, now, 0);
  }

  // 依共用角色縮放繪製包覆全身的半透明冰殼。
  function drawAvatarIce(ctx, centerX, feetY, amount, now, index, state, impact) {
    const failing = state === 'failure' || state === 'failed';
    const expansion = failing ? Math.round(impact * 2) : 0;
    const width = PLAYER_SCALE * 16 + 4 + expansion * 2;
    const height = PLAYER_SCALE * 16 + 6 + expansion * 2;
    const left = centerX - width / 2;
    const top = feetY - PLAYER_SCALE * 16 - 4 - expansion;
    const opacity = failing ? 0.28 + impact * 0.08 : 0.28;

    ctx.save();
    ctx.globalAlpha = opacity * amount;
    pixel(ctx, left + 2, top + 2, width - 4, height - 4, colors.water);
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = 0.78 * amount;
    pixel(ctx, left + 4, top, width - 8, 2, colors.water);
    pixel(ctx, left + 1, top + 4, 2, height - 8, colors.water);
    pixel(ctx, left + width - 3, top + 4, 2, height - 8, colors.water);
    pixel(ctx, left + 4, top + height - 2, width - 8, 2, colors.parchment);
    iceFacets(ctx, left + 2, top + 2, width - 4, height - 4);
    ctx.globalAlpha = 0.92 * amount;
    pixel(ctx, left + 6, top + 2, 13, 2, colors.flower);
    pixel(ctx, left + 4, top + 5, 2, 10, colors.flower);
    pixel(ctx, left + width - 14, top + height - 9, 8, 2, colors.flower);
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = amount;
    pixel(ctx, left - 5, top + 15, 3, 5, colors.water);
    pixel(ctx, left + width + 2, top + 29, 3, 5, colors.parchment);
    pixel(ctx, left + 8, top - 4, 5, 3, colors.flower);
    ctx.restore();
    drawIceCrystal(ctx, left + 2, top + 12, colors.flower, amount);
    drawIceCrystal(ctx, left + width - 2, top + height - 14, colors.parchment, amount);

    if (failing) {
      const chill = Math.floor(now / 75) % 3;
      pixel(ctx, left - 4, top + 21 - chill, 4, 6, colors.parchment);
      pixel(ctx, left + width, top + 31 + chill, 4, 6, colors.water);
      pixel(ctx, centerX - 6, feetY - 2, 12, 2, colors.flower);
    }
  }

  // 在冰殼上繪製像素冰晶，透明度隨冰殼淡出。
  function drawIceCrystal(ctx, centerX, centerY, color, amount) {
    ctx.save();
    ctx.globalAlpha = amount;
    pixel(ctx, centerX - 1, centerY - 4, 2, 9, color);
    pixel(ctx, centerX - 4, centerY - 1, 9, 2, color);
    ctx.restore();
  }

  // 隨解凍進度裂開冰殼、飛出碎冰並升起蒸氣。
  function drawAvatarThaw(ctx, centerX, feetY, progress, now, index) {
    if (progress <= 0.08) return;
    const alpha = Math.sin(Math.PI * progress);
    ctx.save();
    ctx.translate(centerX, feetY);
    ctx.scale(PLAYER_SCALE, PLAYER_SCALE);
    ctx.globalAlpha = alpha;
    pixel(ctx, -7, -15, 2, 12, colors.night);
    pixel(ctx, -5, -9, 10, 2, colors.night);
    pixel(ctx, 4, -14, 2, 12, colors.night);
    pixel(ctx, -1, -6, 2, 5, colors.night);
    pixel(ctx, 5, -15, 2, 7, colors.flower);
    pixel(ctx, 7, -10, 6, 2, colors.flower);
    pixel(ctx, -15, -12, 3, 5, colors.water);
    pixel(ctx, 13, -7, 3, 5, colors.parchment);
    if (progress > 0.25) {
      const drift = Math.floor((now / 42 + index * 5) % 12);
      pixel(ctx, -23 - drift, -20 - drift, 4, 4, colors.water);
      pixel(ctx, 19 + drift, -10 - drift, 4, 4, colors.flower);
      pixel(ctx, -11 + drift, -36 - drift, 3, 3, colors.parchment);
    }
    const puff = Math.floor((now / 95 + index * 3) % 4);
    pixel(ctx, -10, -42 - puff, 4, 4, colors.parchment);
    pixel(ctx, 8, -39 + puff, 4, 4, colors.flower);
    ctx.restore();
  }

  // 加上融冰蒸氣與獲救後的像素星光。
  function drawWarmth(ctx, centerX, feetY, now, index) {
    const puff = Math.floor((now / 95 + index * 3) % 4);
    const headY = feetY - PLAYER_SCALE * 16;
    pixel(ctx, centerX - 10, headY - 8 - puff, 4, 4, colors.parchment);
    pixel(ctx, centerX + 7, headY - 10 + puff, 4, 4, colors.flower);
    pixel(ctx, centerX - 17, headY - 5 + puff, 3, 3, colors.gold);
    pixel(ctx, centerX + 14, headY - 4 - puff, 3, 3, colors.gold);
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
          '<div class="deadline-label-rail" data-scene-labels aria-label="上層場景標籤"></div>' +
          '<canvas class="deadline-board" width="1280" height="960" tabindex="0" aria-label="像素拔插銷解謎場景，點擊金色圓環插銷操作"></canvas>' +
          '<div class="deadline-label-rail" data-lower-labels aria-label="下層場景標籤"></div>' +
          '<p class="deadline-status" role="status" aria-live="polite"></p>' +
          '<div class="deadline-controls" aria-label="插銷操作">' +
            '<button type="button" data-pin="coffee">左側插銷</button>' +
            '<button type="button" data-pin="trap">右側插銷</button>' +
            '<button type="button" data-pin="ice" hidden>釋放冰水</button>' +
            '<button type="button" data-pin="outlet" hidden>打開暫存槽出口</button>' +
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
    const displayCtx = canvas.getContext('2d');
    const renderCanvas = document.createElement('canvas');
    renderCanvas.width = BOARD_WIDTH * ART_SCALE;
    renderCanvas.height = BOARD_HEIGHT * ART_SCALE;
    canvas.style.width = '100%';
    canvas.style.height = 'auto';
    canvas.style.maxWidth = '100%';
    canvas.style.imageRendering = 'pixelated';
    const ctx = renderCanvas.getContext('2d');
    if (!ctx || !displayCtx) throw new Error('瀏覽器無法建立 2D 畫布。');
    ctx.imageSmoothingEnabled = false;
    displayCtx.imageSmoothingEnabled = false;
    const status = el.querySelector('.deadline-status');
    const controls = el.querySelector('.deadline-controls');
    const retry = el.querySelector('[data-retry]');
    const nextLevel = el.querySelector('[data-next-level]');
    const coffeeButton = el.querySelector('[data-pin="coffee"]');
    const trapButton = el.querySelector('[data-pin="trap"]');
    const iceButton = el.querySelector('[data-pin="ice"]');
    const outletButton = el.querySelector('[data-pin="outlet"]');
    const menuButton = el.querySelector('[data-menu]');
    let selectedLevel = 0;
    let state = 'ready';
    let stateStarted = 0;
    let animation = 0;
    let destroyed = false;
    let rewarded = false;
    let rewardPending = false;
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
    let coffeeStored = false;
    let thirdFailure = '';
    let celebrationStarted = 0;
    const pulled = { coffee: false, trap: false, ice: false, outlet: false };

    // 場景名稱移到畫布外，手機仍保持可讀字級與自動換行。
    function labelRail(selector, labels) {
      const rail = el.querySelector(selector);
      rail.style.cssText = 'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin:4px 0;font-size:12px;line-height:1.5;font-weight:700;text-align:center;color:#3B2615';
      rail.replaceChildren(...labels.map(text => {
        const label = document.createElement('span');
        label.textContent = text;
        label.style.cssText = 'padding:4px 2px;background:#F6E7C1;border:1px solid #6B3F24;overflow-wrap:anywhere';
        return label;
      }));
    }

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
      outletButton.hidden = selectedLevel !== 3;
      outletButton.disabled = selectedLevel !== 3 || !ready || pulled.outlet;
      retry.hidden = rewardPending || state !== 'failed' && state !== 'won';
      nextLevel.hidden = rewardPending || state !== 'won' || selectedLevel >= 3;
      menuButton.disabled = rewardPending;
    }

    // 初始化所選關卡的機關、畫面和通關旗標。
    function selectLevel(level) {
      if (level !== 1 && level !== 2 && level !== 3) return;
      selectedLevel = level;
      labelRail('[data-scene-labels]', ['咖啡槽', level === 3 ? '期末大魔王' : '作業怪物', level === 1 ? '拉環插銷' : '冰水槽']);
      labelRail('[data-lower-labels]', [level === 3 ? '咖啡暫存槽' : '咖啡導流槽', '組員・冰牆／安全槽', '陷阱']);
      levelSelect.hidden = true;
      playArea.hidden = false;
      heading.textContent = level === 1
        ? 'Deadline 大逃亡'
        : (level === 2 ? '第二關：咖啡救援危機' : '第三關：期末作業大魔王');
      coffeeButton.textContent = level === 1 ? '左側插銷' : (level === 2 ? '釋放咖啡' : '熱咖啡');
      trapButton.textContent = level === 1 ? '右側插銷' : (level === 2 ? '放下怪物平台' : '大魔王平台');
      iceButton.textContent = '釋放冰水';
      outletButton.textContent = '打開暫存槽出口';
      retry.textContent = level === 1 ? '再來一次' : '重新挑戰';
      state = 'ready';
      stateStarted = performance.now();
      coffeeProgress = 0;
      iceProgress = 0;
      failureStarted = 0;
      activePin = '';
      nextState = '';
      rewarded = false;
      rewardPending = false;
      iceReleased = false;
      monsterFrozen = false;
      monsterCleared = false;
      monsterEscaped = false;
      coffeeStored = false;
      thirdFailure = '';
      celebrationStarted = 0;
      pulled.coffee = false;
      pulled.trap = false;
      pulled.ice = false;
      pulled.outlet = false;
      showStatus(level === 1
        ? '教室裡的東西似乎都卡在奇怪的位置。'
        : (level === 2
          ? '冰水槽的導流管正對怪物，咖啡槽道也會經過牠的平台。'
          : '冰水槽正對大魔王，咖啡會流進玩家上方的暫存槽。觀察陷阱與底部出口。'));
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
          } else if (!monsterCleared) {
            nextState = 'coffee-blocked-boss';
            thirdFailure = 'boss';
          } else if (pulled.outlet) {
            nextState = 'coffee-fall';
          } else {
            nextState = 'coffee-store';
          }
        } else if (kind === 'trap') {
          nextState = 'monster-fall';
        } else if (kind === 'ice') {
          nextState = 'ice-water';
        } else if (kind === 'outlet') {
          nextState = coffeeStored ? 'coffee-fall' : 'ready';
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
      const completedLevel = selectedLevel;
      rewardPending = true;
      state = 'won';
      if (completedLevel === 3) celebrationStarted = performance.now();
      updateControls();
      let amount;
      try { amount = await window.Game.reward('minigameWin'); }
      catch (error) {
        rewardPending = false;
        if (destroyed) return;
        updateControls();
        showStatus('過關！獎勵尚未領取：'+error.message);
        complete();
        return;
      }
      if (destroyed) return;
      rewardPending = false;
      updateControls();
      if (completedLevel === 1) {
        showStatus(amount > 0
          ? '+' + amount + ' 金幣：小遊戲過關！作業怪物已入坑，咖啡也成功送達。'
          : '過關！作業怪物已入坑，今天的小遊戲金幣已領完。');
      } else if (completedLevel === 2) {
        showStatus(amount > 0
          ? '+' + amount + ' 金幣：咖啡救援成功！作業怪物冰封入坑，組員獲救。'
          : '過關！作業怪物冰封入坑，組員獲救，今天的小遊戲金幣已領完。');
      } else {
        showStatus(amount > 0
          ? '+' + amount + ' 金幣：全部關卡完成！期末作業大魔王封印成功，全組獲救！'
          : '全部關卡完成！大魔王已封印、全組獲救，今天的小遊戲金幣已領完。');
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
      const x = (event.clientX - bounds.left) * BOARD_WIDTH / bounds.width;
      const y = (event.clientY - bounds.top) * 180 / bounds.height;
      const trapPin = selectedLevel === 2
        ? pins.levelTwoTrap
        : (selectedLevel === 3 ? pins.levelThreeTrap : pins.trap);
      if (isPinHit(pins.coffee, x, y)) pullPin('coffee');
      else if (isPinHit(trapPin, x, y)) pullPin('trap');
      else if ((selectedLevel === 2 || selectedLevel === 3) && isPinHit(pins.ice, x, y)) pullPin('ice');
      else if (selectedLevel === 3 && isPinHit(pins.outlet, x, y)) pullPin('outlet');
    }

    // 依插銷實際繪製範圍判斷點擊，包含拉環與軸身。
    function isPinHit(pin, x, y) {
      return x >= pin.x - 5 && x <= pin.x + pin.length + 18 &&
        y >= pin.y - 9 && y <= pin.y + 9;
    }

    // 以數字鍵操作插銷，按鈕也保留標準鍵盤支援。
    function handleKey(event) {
      if (event.key === '1') pullPin('coffee');
      else if (event.key === '2') pullPin('trap');
      else if (event.key === '3') pullPin('ice');
      else if (event.key === '4') pullPin('outlet');
    }

    // 繪製插銷水平抽出、怪物墜落、咖啡流動與組員解凍動畫。
    function draw(now) {
      if (destroyed) return;
      if (selectedLevel === 0) {
        animation = requestAnimationFrame(draw);
        return;
      }
      let monsterX = selectedLevel === 2
        ? (monsterCleared ? 165 : (monsterEscaped ? 88 : 150))
        : (state === 'coffee-ready' || state === 'won' ? 214 : 184);
      let monsterY = selectedLevel === 2 && monsterCleared || state === 'coffee-ready' || state === 'won' ? 108 : 54;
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
      let pinShiftOutlet = 0;
      let iceFlow = 0;
      let bossX = monsterEscaped ? 108 : 184;
      let bossY = monsterCleared ? 125 : 67;
      let bossMode = monsterCleared ? 'trapped' : 'idle';
      let bossFreeze = monsterFrozen ? 1 : 0;

      if (state === 'pulling') {
        const progress = Math.min(1, (now - stateStarted) / 320);
        const eased = 1 - Math.pow(1 - progress, 3);
        if (activePin === 'coffee') pinShiftCoffee = eased * 54;
        else if (activePin === 'trap') pinShiftTrap = eased * 54;
        else if (activePin === 'ice') pinShiftIce = eased * 54;
        else if (activePin === 'outlet') pinShiftOutlet = eased * 54;
        if (progress >= 1) {
          pulled[activePin] = true;
          state = nextState;
          stateStarted = now;
          if (state === 'monster-fall') showStatus(selectedLevel === 3
            ? '平台抽開了，大魔王正垂直墜落！'
            : '地板打開了，怪物失去支撐！');
          else if (state === 'coffee-intercept') showStatus('咖啡流出來了！');
          else if (state === 'coffee-blocked') showStatus('咖啡撞上冰封怪物，暖流被擋住了！');
          else if (state === 'coffee-fall') showStatus('咖啡正往下流！');
          else if (state === 'ice-water') showStatus(selectedLevel === 3
            ? '冰水正沿斜槽淋向大魔王！'
            : '冰水沿著導流槽淋向作業怪物！');
          else if (state === 'coffee-blocked-boss') showStatus('咖啡撞上大魔王，暖流被擋住了！');
          else if (state === 'coffee-store') showStatus('咖啡流進玩家上方的暫存槽，拔除底部擋板就能讓它落下！');
          else if (activePin === 'outlet' && state === 'ready') showStatus('暫存槽底部已打開，咖啡流入後會直接落向玩家。');
          updateControls();
        }
      }

      if (state === 'monster-fall') {
        const progress = Math.min(1, (now - stateStarted) / 820);
        const gravity = progress * progress;
        if (selectedLevel === 3) {
          bossX = 184;
          bossY = 67 + 58 * gravity;
          bossMode = monsterFrozen ? 'frozen' : 'falling';
          bossFreeze = monsterFrozen ? 1 : 0;
        } else {
          const monsterStartX = selectedLevel === 2 ? 150 : 184;
          const monsterDrop = selectedLevel === 2 ? 15 : 30;
          monsterX = monsterStartX + monsterDrop * gravity;
          monsterY = 54 + 54 * gravity;
          monsterMode = selectedLevel === 2 && monsterFrozen ? 'frozen' : 'falling';
          monsterFreeze = selectedLevel === 2 && monsterFrozen ? 1 : 0;
        }
        if (progress >= 1) {
          if (selectedLevel === 3) {
            bossX = 184;
            bossY = 125;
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
            monsterX = 165;
            monsterY = 108;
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
            monsterX = 214;
            monsterY = 108;
            showStatus('作業怪物掉進陷阱裡了！');
            updateControls();
          }
          stateStarted = now;
        }
      } else if (state === 'monster-escape') {
        const progress = Math.min(1, (now - stateStarted) / 760);
        if (selectedLevel === 3) {
          bossX = 184 - 76 * progress;
          bossY = 125 - 58 * Math.sin(progress * Math.PI / 2);
          bossMode = 'idle';
        } else {
          const trapX = selectedLevel === 2 ? 165 : 214;
          monsterX = trapX + (88 - trapX) * progress;
          monsterY = 108 - 54 * Math.sin(progress * Math.PI / 2);
          monsterMode = 'idle';
        }
        if (progress >= 1) {
          monsterEscaped = true;
          state = 'ready';
          stateStarted = now;
          if (selectedLevel === 3) {
            bossX = 108;
            bossY = 67;
            showStatus('沒凍住的大魔王跳出陷阱，跑到咖啡槽道旁了！');
          } else {
            monsterX = 88;
            monsterY = 54;
            showStatus('沒凍住的怪物跳出陷阱，跑到咖啡槽道旁了！');
          }
          updateControls();
        }
      } else if (selectedLevel === 3 && state === 'ready') {
        bossX = monsterEscaped ? 108 : 184;
        bossY = monsterEscaped ? 67 : (monsterCleared ? 125 : 67);
        bossMode = monsterEscaped ? 'idle' : (monsterCleared ? 'frozen' : 'idle');
        bossFreeze = monsterFrozen ? 1 : 0;
      } else if (state === 'coffee-ready') {
        monsterX = 214;
        monsterY = 108;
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
          state = 'ready';
          stateStarted = now;
          showStatus(monsterEscaped
            ? '冰水淋空了平台，逃走的大魔王沒有被凍住！'
            : (selectedLevel === 3
              ? '冰水把大魔王凍住了！放下平台讓牠垂直落入陷阱。'
              : '冰水把作業怪物凍成大冰塊了！'));
          updateControls();
        }
      } else if (state === 'coffee-store') {
        coffeeProgress = Math.min(1, (now - stateStarted) / 1050);
        coffeeFlow = coffeeProgress;
        if (coffeeProgress >= 1) {
          coffeeStored = true;
          state = 'ready';
          stateStarted = now;
          showStatus('咖啡已存入暫存槽；打開底部出口，讓暖流落到玩家身上。');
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
      } else if (state === 'coffee-fall') {
        coffeeProgress = Math.min(1, (now - stateStarted) / 1050);
        coffeeFlow = coffeeProgress;
        if (selectedLevel === 3) {
          bossX = 184;
          bossY = 125;
          bossMode = 'trapped';
        } else {
          monsterX = selectedLevel === 2 ? 165 : 214;
          monsterY = 108;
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
          bossX = 184;
          bossY = 125;
          bossMode = 'trapped';
        } else {
          monsterX = selectedLevel === 2 ? 165 : 214;
          monsterY = 108;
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
          bossX = 184;
          bossY = 125;
          bossMode = 'trapped';
        } else {
          monsterX = selectedLevel === 2 ? 165 : 214;
          monsterY = 108;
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
            bossX = monsterEscaped ? 108 : 184;
            bossY = monsterEscaped ? 67 : (monsterCleared ? 125 : 67);
            bossMode = 'belch';
          } else if (thirdFailure === 'boss') {
            bossX = 184;
            bossY = 67;
            bossMode = 'coffee-blocked';
            bossFreeze = 1;
          } else {
            bossX = 184;
            bossY = monsterCleared ? 125 : 67;
            bossMode = monsterCleared ? 'frozen' : 'idle';
          }
          bossFreeze = monsterFrozen ? 1 : bossFreeze;
        } else if (selectedLevel === 2) {
          if (monsterCleared) {
            monsterX = 165;
            monsterY = 108;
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
      ctx.clearRect(0, 0, renderCanvas.width, renderCanvas.height);
      ctx.setTransform(ART_SCALE, 0, 0, ART_SCALE, 0, 0);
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
            coffeeStored,
            coffeeReleased: pulled.coffee,
            outletOpen: pulled.outlet,
            coffeeProgress,
            state,
            failureReason: thirdFailure
          }
          : null);
      ctx.save();
      ctx.scale(1, 4 / 3);
      drawRoom(ctx, coffeeProgress, state, now, pulled.trap, scene);
      if (selectedLevel === 3) drawBoss(ctx, bossX, bossY, now, bossMode, bossFreeze);
      else drawMonster(ctx, monsterX, monsterY, now, monsterMode, monsterFreeze);
      if ((selectedLevel === 2 || selectedLevel === 3) && iceFlow > 0) drawIceFlow(ctx, iceFlow, now, selectedLevel);
      if (selectedLevel === 1) drawCoffeeFlow(ctx, coffeeFlow, state, now);
      else if (selectedLevel === 2) drawSecondCoffeeFlow(ctx, coffeeFlow, state, now, scene);
      else drawThirdCoffeeFlow(ctx, coffeeFlow, state, now, scene);
      drawPins(ctx, pinShiftCoffee, pinShiftTrap, pinShiftIce, pinShiftOutlet);
      if (state === 'failure' || state === 'failed') drawFailBurst(ctx, Math.min(1, (now - failureStarted) / 1100), now);
      if (selectedLevel === 3 && state === 'won') {
        drawFinalCelebration(ctx, now - celebrationStarted, THIRD_PLAYER_CENTER_X);
      }
      ctx.restore();
      const memberX = selectedLevel === 3 ? THIRD_PLAYER_CENTER_X : PLAYER_CENTER_X;
      pixel(ctx, memberX - 29, 230, 58, 5, colors.ink);
      pixel(ctx, memberX - 27, 230.75, 54, 2, colors.wood);
      pixel(ctx, memberX - 25, 231, 50, 0.5, colors.parchmentDark);
      drawMembers(ctx, now, state, iceAmount, memberShake, memberJump, freezeImpact, memberX);
      displayCtx.clearRect(0, 0, canvas.width, canvas.height);
      displayCtx.imageSmoothingEnabled = false;
      displayCtx.drawImage(renderCanvas, 0, 0, canvas.width, canvas.height);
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
    function drawPins(ctx, coffeeShift, trapShift, iceShift, outletPinShift) {
      const trapPin = selectedLevel === 2
        ? pins.levelTwoTrap
        : (selectedLevel === 3 ? pins.levelThreeTrap : pins.trap);
      if (!pulled.coffee || state === 'pulling' && activePin === 'coffee') drawPin(ctx, pins.coffee, coffeeShift, 0);
      if (!pulled.trap || state === 'pulling' && activePin === 'trap') drawPin(ctx, trapPin, trapShift, 0);
      if ((selectedLevel === 2 || selectedLevel === 3) && (!pulled.ice || state === 'pulling' && activePin === 'ice')) {
        drawPin(ctx, pins.ice, iceShift, 0);
      }
      if (selectedLevel === 3 && (!pulled.outlet || state === 'pulling' && activePin === 'outlet')) {
        drawPin(ctx, pins.outlet, outletPinShift, 0);
      }
    }

    // 將輔助按鈕操作轉交給插銷或重試流程。
    function handleControl(event) {
      const button = event.target.closest('[data-pin], [data-retry], [data-next-level], [data-menu]');
      if (!button) return;
      if (button.hasAttribute('data-retry')) restart();
      else if (button.hasAttribute('data-next-level')) selectLevel(selectedLevel + 1);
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
