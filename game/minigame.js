(function () {
  // Deadline 大逃亡：拔插銷解謎。液體、課本和怪物都用格子物理模擬。
  // ===== 物理模擬：80 × 60 格，每格 4 像素 =====
  const CELL = 4;
  const COLS = 80;
  const ROWS = 60;
  const EMPTY = 0;
  const WALL = 1;
  const WATER = 2;
  const LAVA = 3;
  const COFFEE = 4;
  const STONE = 5;
  const PIN = 6;
  const LIQUID_RULES = {
    2: { spread: 4, every: 1 },
    3: { spread: 1, every: 3 },
    4: { spread: 3, every: 1 }
  };
  const PIN_SLIDE_TICKS = 20;

  // 關卡以 40 × 30 的「大格」設計，每個大格是 2 × 2 個模擬格。
  const LEVELS = [
    {
      id: 1,
      title: '第一關：Deadline 大逃亡',
      intro: '作業怪物堵在右邊，熱咖啡卡在課本上面。想好先拔哪一根。',
      walls: [[20, 2, 20, 19]],
      liquids: [[COFFEE, 21, 7, 36, 11]],
      pins: [
        { id: 1, axis: 'v', at: 20, from: 20, to: 27, pull: 'up' },
        { id: 2, axis: 'h', at: 12, from: 21, to: 36, pull: 'right' }
      ],
      books: [{ c: 26, r: 9, w: 4, h: 3 }],
      monsters: [{ c: 26, r: 25, kind: 'homework' }],
      humans: [{ c: 15, r: 25, who: 'me' }],
      goal: 0.3,
      hint: '先讓課本掉下去壓住怪物，再打開閘門讓咖啡流過來。'
    },
    {
      id: 2,
      title: '第二關：咖啡救援危機',
      intro: '右上是 Deadline 熔漿，左上是冰水，中間那桶咖啡最怕熔漿。',
      walls: [
        [13, 2, 13, 14], [26, 2, 26, 14],
        [13, 14, 26, 14], [20, 15, 20, 19]
      ],
      liquids: [
        [WATER, 3, 10, 12, 13],
        [COFFEE, 14, 7, 25, 13],
        [LAVA, 27, 10, 36, 13]
      ],
      pins: [
        { id: 1, axis: 'h', at: 14, from: 3, to: 12, pull: 'left' },
        { id: 2, axis: 'h', at: 14, from: 21, to: 25, pull: 'left', ring: 20 },
        { id: 3, axis: 'v', at: 20, from: 20, to: 27, pull: 'up' },
        { id: 4, axis: 'h', at: 14, from: 27, to: 36, pull: 'right' }
      ],
      books: [],
      monsters: [{ c: 29, r: 25, kind: 'homework' }],
      humans: [{ c: 8, r: 25, who: 'me' }],
      goal: 0.3,
      hint: '熔漿先處理怪物，冰水把熔漿冷卻成石頭，最後才放咖啡。'
    },
    {
      id: 3,
      title: '第三關：期末作業大魔王',
      intro: '你和組員被困在左邊，右邊有作業怪物，還有躲在坑裡的期末大魔王。',
      walls: [
        [16, 2, 16, 13], [27, 2, 27, 13],
        [3, 14, 36, 14], [16, 15, 16, 19],
        [28, 24, 28, 27]
      ],
      liquids: [
        [WATER, 3, 10, 15, 13],
        [LAVA, 17, 11, 26, 13],
        [COFFEE, 28, 4, 36, 8],
        [COFFEE, 28, 9, 29, 13],
        [COFFEE, 35, 9, 36, 13]
      ],
      pins: [
        { id: 1, axis: 'h', at: 14, from: 3, to: 15, pull: 'left' },
        { id: 2, axis: 'h', at: 14, from: 17, to: 26, pull: 'left', ring: 16 },
        { id: 3, axis: 'v', at: 16, from: 20, to: 27, pull: 'up' },
        { id: 4, axis: 'h', at: 14, from: 28, to: 36, pull: 'right' }
      ],
      books: [{ c: 30, r: 10, w: 5, h: 4 }],
      monsters: [
        { c: 19, r: 25, kind: 'homework' },
        { c: 31, r: 24, kind: 'boss' }
      ],
      humans: [
        { c: 5, r: 25, who: 'me' },
        { c: 11, r: 25, who: 'mate' }
      ],
      goal: 0.3,
      hint: '熔漿、冰水、閘門、最後才是大魔王頭上的課本。'
    },
    {
      id: 4,
      title: '第四關：冰水泡咖啡',
      intro: '咖啡太少，不夠你喝飽。右上那桶冰水倒進咖啡裡，可以一起泡成咖啡。',
      walls: [[25, 2, 25, 7], [26, 12, 36, 12], [12, 8, 12, 27], [25, 12, 25, 19]],
      liquids: [[WATER, 26, 3, 36, 11], [COFFEE, 13, 8, 24, 11]],
      pins: [
        { id: 1, axis: 'v', at: 25, from: 8, to: 11, pull: 'up' },
        { id: 2, axis: 'h', at: 12, from: 13, to: 24, pull: 'left' },
        { id: 3, axis: 'v', at: 25, from: 20, to: 27, pull: 'down' },
        { id: 4, axis: 'h', at: 17, from: 26, to: 36, pull: 'right' }
      ],
      books: [{ c: 29, r: 14, w: 4, h: 3 }],
      monsters: [{ c: 30, r: 25, kind: 'homework' }],
      humans: [{ c: 17, r: 25, who: 'me' }],
      goal: 1.2,
      mix: true,
      hint: '先把冰水倒進咖啡桶泡開，再放咖啡下來。課本壓住怪物就好，下面那扇門不用開。'
    },
    {
      id: 5,
      title: '第五關：樓上的我',
      intro: '你被困在左上的平台，作業怪物在樓下等著。冰水、熔漿、咖啡排成一排。',
      walls: [[10, 2, 10, 11], [11, 2, 11, 9], [17, 2, 17, 9], [18, 5, 18, 9], [25, 5, 25, 9], [26, 5, 26, 11]],
      liquids: [[WATER, 12, 3, 16, 8], [LAVA, 19, 6, 24, 8], [COFFEE, 27, 6, 36, 10]],
      pins: [
        { id: 1, axis: 'h', at: 11, from: 3, to: 9, pull: 'left' },
        { id: 2, axis: 'h', at: 9, from: 12, to: 16, pull: 'right', ring: 17 },
        { id: 3, axis: 'h', at: 9, from: 19, to: 24, pull: 'right', ring: 25 },
        { id: 4, axis: 'h', at: 11, from: 27, to: 36, pull: 'right' }
      ],
      books: [],
      monsters: [{ c: 20, r: 25, kind: 'homework' }],
      humans: [{ c: 5, r: 8, who: 'me' }],
      goal: 0.3,
      hint: '先放冰水鋪在地上，再倒熔漿燒掉怪物順便冷卻成石頭，然後才放你下來，最後放咖啡。'
    },
    {
      id: 6,
      title: '第六關：期末總決戰',
      intro: '五根插銷、兩隻怪物、咖啡又不夠。你和組員要撐到最後一關。',
      walls: [[12, 2, 12, 19], [13, 5, 13, 10], [20, 2, 20, 4], [20, 10, 25, 10], [26, 2, 26, 27], [28, 2, 28, 7]],
      liquids: [[COFFEE, 14, 6, 19, 9], [WATER, 21, 3, 25, 9], [LAVA, 29, 4, 36, 6]],
      pins: [
        { id: 1, axis: 'v', at: 12, from: 20, to: 27, pull: 'up' },
        { id: 2, axis: 'h', at: 15, from: 13, to: 25, pull: 'right', ring: 26 },
        { id: 3, axis: 'h', at: 7, from: 29, to: 36, pull: 'right' },
        { id: 4, axis: 'v', at: 20, from: 5, to: 9, pull: 'up' },
        { id: 5, axis: 'h', at: 10, from: 14, to: 19, pull: 'left', ring: 13 }
      ],
      books: [{ c: 17, r: 12, w: 4, h: 3 }],
      monsters: [
        { c: 18, r: 25, kind: 'homework' },
        { c: 31, r: 24, kind: 'boss' }
      ],
      humans: [
        { c: 4, r: 25, who: 'me' },
        { c: 8, r: 25, who: 'mate' }
      ],
      goal: 1.2,
      mix: true,
      hint: '熔漿燒大魔王、課本壓作業怪物、冰水泡進咖啡再放下來，左邊的閘門留到最後。'
    }
  ];

  const ENTITY_SIZE = {
    me: [4, 6], mate: [4, 6], homework: [6, 6], boss: [8, 8]
  };

  // 依關卡資料建立一個全新的模擬世界。
  function createWorld(def) {
    const grid = new Uint8Array(COLS * ROWS);
    const pinGrid = new Uint8Array(COLS * ROWS);
    function fill(type, c0, r0, c1, r1) {
      for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) {
          for (let dy = 0; dy < 2; dy++) {
            for (let dx = 0; dx < 2; dx++) grid[(r * 2 + dy) * COLS + c * 2 + dx] = type;
          }
        }
      }
    }
    fill(WALL, 2, 1, 37, 1);
    fill(WALL, 2, 28, 37, 28);
    fill(WALL, 2, 1, 2, 28);
    fill(WALL, 37, 1, 37, 28);
    for (const rect of def.walls) fill(WALL, rect[0], rect[1], rect[2], rect[3]);
    for (const liquid of def.liquids) fill(liquid[0], liquid[1], liquid[2], liquid[3], liquid[4]);
    const pins = def.pins.map(pin => {
      const cells = [];
      const c0 = pin.axis === 'h' ? pin.from : pin.at;
      const c1 = pin.axis === 'h' ? pin.to : pin.at;
      const r0 = pin.axis === 'h' ? pin.at : pin.from;
      const r1 = pin.axis === 'h' ? pin.at : pin.to;
      for (let y = r0 * 2; y <= r1 * 2 + 1; y++) {
        for (let x = c0 * 2; x <= c1 * 2 + 1; x++) {
          const index = y * COLS + x;
          grid[index] = PIN;
          pinGrid[index] = pin.id;
          cells.push(index);
        }
      }
      return Object.assign({}, pin, { cells, state: 'in', slide: 0 });
    });
    const books = def.books.map(book => ({
      type: 'book', x: book.c * 2, y: book.r * 2, w: book.w * 2, h: book.h * 2,
      alive: true, vy: 0, falling: false
    }));
    const creatures = def.monsters.map(monster => {
      const size = ENTITY_SIZE[monster.kind];
      return {
        type: 'monster', kind: monster.kind, x: monster.c * 2, y: (monster.r + 3) * 2 - size[1],
        w: size[0], h: size[1], alive: true, death: '', deathTick: 0, facing: -1, walkTick: 0, moved: 0
      };
    });
    const humans = def.humans.map(human => {
      const size = ENTITY_SIZE[human.who];
      return {
        type: 'human', who: human.who, x: human.c * 2, y: (human.r + 3) * 2 - size[1],
        w: size[0], h: size[1], alive: true, death: '', deathTick: 0, drank: 0, facing: 1, sip: 0
      };
    });
    let coffeeTotal = 0;
    for (let i = 0; i < grid.length; i++) if (grid[i] === COFFEE) coffeeTotal++;
    return {
      def, grid, pinGrid, pins, books, creatures, humans,
      occupancy: new Int8Array(COLS * ROWS),
      stamp: new Uint32Array(COLS * ROWS),
      tick: 0, quiet: 0, coffeeTotal,
      coffeeGoal: Math.ceil(coffeeTotal * def.goal),
      drank: 0, iced: 0, result: '', reason: '', resultTick: 0,
      events: []
    };
  }

  // 判斷一格是否擋住液體或角色。
  function isSolid(type) {
    return type === WALL || type === STONE || type === PIN;
  }

  // 判斷一格是否為液體。
  function isLiquid(type) {
    return type === WATER || type === LAVA || type === COFFEE;
  }

  // 拔掉指定插銷，回傳是否成功開始滑動。
  function pullPin(world, id) {
    if (world.result) return false;
    const pin = world.pins.find(item => item.id === id);
    if (!pin || pin.state !== 'in') return false;
    pin.state = 'sliding';
    pin.slide = 0;
    world.quiet = 0;
    world.events.push({ type: 'pull', id });
    return true;
  }

  // 重新標記角色與課本占用的格子，液體不能流進去。
  function markOccupancy(world) {
    const occupancy = world.occupancy;
    occupancy.fill(0);
    const all = world.books.concat(world.creatures, world.humans);
    all.forEach((entity, index) => {
      if (!entity.alive && entity.type !== 'book') return;
      for (let y = entity.y; y < entity.y + entity.h; y++) {
        for (let x = entity.x; x < entity.x + entity.w; x++) {
          if (x >= 0 && y >= 0 && x < COLS && y < ROWS) occupancy[y * COLS + x] = index + 1;
        }
      }
    });
  }

  // 一格可否讓液體流入。
  function liquidCanEnter(world, x, y) {
    if (x < 0 || y < 0 || x >= COLS || y >= ROWS) return false;
    const index = y * COLS + x;
    return world.grid[index] === EMPTY && world.occupancy[index] === 0;
  }

  // 推進一個液體模擬步，回傳垂直移動的格數。
  function stepLiquids(world) {
    const grid = world.grid;
    const stamp = world.stamp;
    const mark = world.tick + 1;
    const leftFirst = world.tick % 2 === 0;
    let falls = 0;
    for (let y = ROWS - 2; y >= 0; y--) {
      for (let step = 0; step < COLS; step++) {
        const x = leftFirst ? step : COLS - 1 - step;
        const index = y * COLS + x;
        const type = grid[index];
        if (!isLiquid(type) || stamp[index] === mark) continue;
        const rule = LIQUID_RULES[type];
        if (world.tick % rule.every !== 0) continue;
        let target = -1;
        if (liquidCanEnter(world, x, y + 1)) {
          target = index + COLS;
          falls++;
        } else {
          const first = ((x + y + world.tick) % 2 === 0) ? -1 : 1;
          for (const dir of [first, -first]) {
            if (liquidCanEnter(world, x + dir, y + 1) && liquidCanEnter(world, x + dir, y)) {
              target = index + COLS + dir;
              falls++;
              break;
            }
          }
          if (target < 0) {
            for (const dir of [first, -first]) {
              let reach = 0;
              for (let d = 1; d <= rule.spread; d++) {
                if (!liquidCanEnter(world, x + dir * d, y)) break;
                reach = d;
                if (liquidCanEnter(world, x + dir * d, y + 1)) break;
              }
              if (reach > 0) {
                target = index + dir * reach;
                break;
              }
            }
          }
        }
        if (target >= 0) {
          grid[target] = type;
          grid[index] = EMPTY;
          stamp[target] = mark;
        }
      }
    }
    return falls;
  }

  // 熔漿碰到冰水變成石頭，碰到咖啡會把咖啡蒸發。
  function react(world) {
    const grid = world.grid;
    let changes = 0;
    for (let y = 1; y < ROWS - 1; y++) {
      for (let x = 1; x < COLS - 1; x++) {
        const index = y * COLS + x;
        if (grid[index] === COFFEE) {
          for (const offset of [-COLS, COLS, -1, 1]) {
            if (grid[index + offset] === WATER && (x * 5 + y * 3 + world.tick) % 3 === 0) {
              grid[index + offset] = COFFEE;
              world.iced++;
              changes++;
            }
          }
          continue;
        }
        if (grid[index] !== LAVA) continue;
        for (const offset of [-COLS, COLS, -1, 1]) {
          const other = grid[index + offset];
          if (other === WATER) {
            grid[index] = STONE;
            grid[index + offset] = EMPTY;
            world.events.push({ type: 'steam', x: x + (offset === -1 ? -1 : offset === 1 ? 1 : 0), y: y + (offset === -COLS ? -1 : offset === COLS ? 1 : 0), color: 'water' });
            changes++;
            break;
          }
          if (other === STONE && (x * 7 + y * 13 + world.tick) % 2 === 0) {
            grid[index] = STONE;
            if ((x + y) % 5 === 0) world.events.push({ type: 'steam', x, y: y - 1, color: 'water' });
            changes++;
            break;
          }
          if (other === COFFEE) {
            grid[index + offset] = EMPTY;
            world.events.push({ type: 'steam', x, y: y - 1, color: 'coffee' });
            changes++;
          }
        }
      }
    }
    return changes;
  }

  // 檢查實體下方或旁邊的格子是否被擋住（不含自己）。
  function blockedFor(world, entity, x, y, width, height) {
    for (let yy = y; yy < y + height; yy++) {
      for (let xx = x; xx < x + width; xx++) {
        if (xx < 0 || yy < 0 || xx >= COLS || yy >= ROWS) return true;
        if (isSolid(world.grid[yy * COLS + xx])) return true;
      }
    }
    return false;
  }

  // 實體移動時把擋路的液體擠到身後空出來的位置。
  function moveEntity(world, entity, dx, dy) {
    const grid = world.grid;
    const displaced = [];
    for (let y = entity.y + dy; y < entity.y + dy + entity.h; y++) {
      for (let x = entity.x + dx; x < entity.x + dx + entity.w; x++) {
        const inside = x >= entity.x && x < entity.x + entity.w && y >= entity.y && y < entity.y + entity.h;
        if (inside) continue;
        const index = y * COLS + x;
        if (isLiquid(grid[index])) {
          displaced.push(grid[index]);
          grid[index] = EMPTY;
        }
      }
    }
    const vacated = [];
    for (let y = entity.y; y < entity.y + entity.h; y++) {
      for (let x = entity.x; x < entity.x + entity.w; x++) {
        const nowInside = x >= entity.x + dx && x < entity.x + dx + entity.w && y >= entity.y + dy && y < entity.y + dy + entity.h;
        if (!nowInside) vacated.push(y * COLS + x);
      }
    }
    vacated.sort((a, b) => a - b);
    for (let i = 0; i < displaced.length && i < vacated.length; i++) grid[vacated[i]] = displaced[i];
    entity.x += dx;
    entity.y += dy;
  }

  // 兩個方框是否重疊（pad 可放寬判定）。
  function overlaps(a, b, pad) {
    return a.x - pad < b.x + b.w && a.x + a.w + pad > b.x && a.y - pad < b.y + b.h && a.y + a.h + pad > b.y;
  }

  // 讓角色死亡並記下原因。
  function kill(world, entity, death) {
    if (!entity.alive) return;
    entity.alive = false;
    entity.death = death;
    entity.deathTick = world.tick;
    world.events.push({ type: 'death', who: entity.type === 'human' ? entity.who : entity.kind, death, x: entity.x + entity.w / 2, y: entity.y + entity.h / 2 });
  }

  // 檢查實體周圍一圈是否碰到某種液體，回傳格子索引。
  function touching(world, entity, type) {
    const found = [];
    for (let y = entity.y - 1; y <= entity.y + entity.h; y++) {
      for (let x = entity.x - 1; x <= entity.x + entity.w; x++) {
        if (x < 0 || y < 0 || x >= COLS || y >= ROWS) continue;
        if (world.grid[y * COLS + x] === type) found.push(y * COLS + x);
      }
    }
    return found;
  }

  // 課本與角色受重力落下；課本壓到角色會壓扁對方。
  function stepGravity(world) {
    let moves = 0;
    const bodies = world.books.concat(world.creatures.filter(item => item.alive), world.humans.filter(item => item.alive));
    for (const body of bodies) {
      if (body.y + body.h >= ROWS) continue;
      if (blockedFor(world, body, body.x, body.y + body.h, body.w, 1)) {
        if (body.type === 'book' && body.falling) {
          body.falling = false;
          world.events.push({ type: 'thud', x: body.x + body.w / 2, y: body.y + body.h });
        }
        continue;
      }
      const others = bodies.filter(other => other !== body && (other.alive || other.type === 'book'));
      const below = { x: body.x, y: body.y + 1, w: body.w, h: body.h };
      const hit = others.find(other => overlaps(below, other, 0));
      if (hit) {
        if (body.type === 'book' && hit.type !== 'book' && body.falling) {
          kill(world, hit, 'crushed');
        } else {
          if (body.type === 'book' && body.falling) {
            body.falling = false;
            world.events.push({ type: 'thud', x: body.x + body.w / 2, y: body.y + body.h });
          }
          continue;
        }
      }
      moveEntity(world, body, 0, 1);
      if (body.type === 'book') body.falling = true;
      moves++;
    }
    return moves;
  }

  // 怪物腳邊那一排到目標之間沒有牆或插銷，才算看得到人。
  function canSee(world, monster, target) {
    const y = monster.y + monster.h - 2;
    const from = Math.min(monster.x + monster.w, target.x + target.w);
    const to = Math.max(monster.x, target.x);
    const left = Math.min(from, to);
    const right = Math.max(from, to);
    for (let x = left; x < right; x++) {
      if (isSolid(world.grid[y * COLS + x]) || isSolid(world.grid[(y - 1) * COLS + x])) return false;
    }
    return Math.abs((monster.y + monster.h) - (target.y + target.h)) <= 4;
  }

  // 作業怪物會朝最近的人走過去，碰到人就把人抓走。
  function stepMonsters(world) {
    let moves = 0;
    const living = world.humans.filter(item => item.alive);
    for (const monster of world.creatures) {
      if (!monster.alive || !living.length) continue;
      const centerX = monster.x + monster.w / 2;
      const target = living.slice().sort((a, b) => Math.abs(a.x + a.w / 2 - centerX) - Math.abs(b.x + b.w / 2 - centerX))[0];
      for (const human of living) {
        if (overlaps(monster, human, 1)) kill(world, human, 'caught');
      }
      if (!blockedFor(world, monster, monster.x, monster.y + monster.h, monster.w, 1)) continue;
      if (!canSee(world, monster, target)) {
        monster.walkTick = 0;
        continue;
      }
      monster.walkTick++;
      if (monster.walkTick % 4 !== 0) continue;
      const dir = target.x + target.w / 2 < centerX ? -1 : 1;
      monster.facing = dir;
      const aheadX = dir < 0 ? monster.x - 1 : monster.x + monster.w;
      const books = world.books;
      const bookAhead = books.some(book => overlaps({ x: aheadX, y: monster.y, w: 1, h: monster.h }, book, 0));
      if (bookAhead) continue;
      if (!blockedFor(world, monster, aheadX, monster.y, 1, monster.h)) {
        moveEntity(world, monster, dir, 0);
        monster.moved = world.tick;
        moves++;
      } else if (!blockedFor(world, monster, aheadX, monster.y - 1, 1, monster.h) &&
        !blockedFor(world, monster, monster.x, monster.y - 1, monster.w, 1)) {
        moveEntity(world, monster, dir, -1);
        monster.moved = world.tick;
        moves++;
      }
    }
    return moves;
  }

  // 處理熔漿燙傷與喝到咖啡。
  function stepContacts(world) {
    let changes = 0;
    for (const creature of world.creatures) {
      if (creature.alive && touching(world, creature, LAVA).length) {
        kill(world, creature, 'burned');
        changes++;
      }
    }
    for (const human of world.humans) {
      if (!human.alive) continue;
      if (touching(world, human, LAVA).length) {
        kill(world, human, 'burned');
        changes++;
        continue;
      }
      const cups = touching(world, human, COFFEE);
      if (cups.length) {
        const sips = Math.min(4, cups.length);
        for (let i = 0; i < sips; i++) world.grid[cups[i]] = EMPTY;
        human.drank += sips;
        human.sip = world.tick;
        world.drank += sips;
        changes += sips;
      }
    }
    return changes;
  }

  // 推動插銷滑出，滑完才真的移除碰撞。
  function stepPins(world) {
    let sliding = false;
    for (const pin of world.pins) {
      if (pin.state !== 'sliding') continue;
      sliding = true;
      pin.slide++;
      if (pin.slide >= PIN_SLIDE_TICKS) {
        pin.state = 'out';
        for (const index of pin.cells) {
          if (world.grid[index] === PIN) world.grid[index] = EMPTY;
        }
      }
    }
    return sliding;
  }

  // 計算世界中剩下多少咖啡。
  function coffeeLeft(world) {
    let count = 0;
    for (let i = 0; i < world.grid.length; i++) if (world.grid[i] === COFFEE) count++;
    return count;
  }

  // 可以泡成咖啡的冰水量：只有標記 mix 的關卡、且還有咖啡時才算。
  function mixableWater(world) {
    if (!world.def.mix) return 0;
    let coffee = 0;
    let water = 0;
    for (let i = 0; i < world.grid.length; i++) {
      if (world.grid[i] === COFFEE) coffee++;
      else if (world.grid[i] === WATER) water++;
    }
    return coffee ? water : 0;
  }

  // 推進整個世界一個時間步，並判定輸贏。
  function stepWorld(world) {
    if (world.result) {
      stepPins(world);
      markOccupancy(world);
      stepGravity(world);
      markOccupancy(world);
      stepLiquids(world);
      world.tick++;
      return;
    }
    const sliding = stepPins(world);
    markOccupancy(world);
    let activity = stepGravity(world);
    markOccupancy(world);
    activity += stepMonsters(world);
    markOccupancy(world);
    activity += stepLiquids(world);
    activity += react(world);
    activity += stepContacts(world);
    world.tick++;
    world.quiet = (activity || sliding) ? 0 : world.quiet + 1;

    const deadHuman = world.humans.find(item => !item.alive);
    if (deadHuman) {
      finish(world, 'lost', deadHuman.death + ':' + deadHuman.who);
      return;
    }
    const monstersAlive = world.creatures.some(item => item.alive);
    if (world.quiet >= 40 && !monstersAlive && world.drank >= world.coffeeGoal) {
      finish(world, 'won', 'all-safe');
      return;
    }
    if (world.quiet >= 40 && world.drank + coffeeLeft(world) + mixableWater(world) < world.coffeeGoal) {
      finish(world, 'lost', 'no-coffee');
      return;
    }
    const pinsLeft = world.pins.some(pin => pin.state !== 'out');
    if (world.quiet >= 300 && !pinsLeft) {
      finish(world, 'lost', monstersAlive ? 'stuck-monster' : 'stuck-coffee');
    }
  }

  // 記錄結果，之後只剩動畫。
  function finish(world, result, reason) {
    world.result = result;
    world.reason = reason;
    world.resultTick = world.tick;
    world.events.push({ type: result });
  }

  // ===== 畫面：邏輯解析度 320 × 240，再放大四倍 =====
  const ART_SCALE = 4;
  const BOARD_WIDTH = 320;
  const BOARD_HEIGHT = 240;
  const AVATAR_SCALE = 1.5;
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
    flower: '#F6F6F6',
    yellow: '#F4E04D',
    grass: '#8CC56B',
    grassDark: '#5E9E4B',
    leaf: '#3F7A3A',
    hp: '#E05A47',
    sp: '#6CC48B',
    path: '#E8D7A8',
    pathDark: '#CDB67E'
  };
  const DIGITS = {
    1: ['010', '110', '010', '010', '111'],
    2: ['110', '001', '010', '100', '111'],
    3: ['110', '001', '010', '001', '110'],
    4: ['101', '101', '111', '001', '001'],
    5: ['111', '100', '110', '001', '110']
  };
  const DECOR = {
    1: [{ type: 'window', c: 6, r: 5 }, { type: 'board', c: 9, r: 13 }, { type: 'clock', c: 30, r: 15 }],
    2: [{ type: 'clock', c: 16, r: 3 }, { type: 'window', c: 12, r: 18 }, { type: 'poster', c: 33, r: 17 }],
    3: [{ type: 'board', c: 6, r: 17 }, { type: 'clock', c: 22, r: 3 }, { type: 'window', c: 21, r: 17 }],
    4: [{ type: 'window', c: 5, r: 5 }, { type: 'board', c: 5, r: 16 }, { type: 'poster', c: 33, r: 20 }],
    5: [{ type: 'board', c: 5, r: 17 }, { type: 'clock', c: 14, r: 14 }, { type: 'window', c: 30, r: 16 }],
    6: [{ type: 'window', c: 5, r: 5 }, { type: 'board', c: 5, r: 15 }, { type: 'clock', c: 31, r: 12 }]
  };

  // 畫一個實心像素方塊。
  function pixel(ctx, x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
  }

  // 依座標算出固定的雜湊值，讓紋理每次都一樣。
  function hash(x, y, salt) {
    let value = (x * 374761393 + y * 668265263 + (salt || 0) * 2147483647) | 0;
    value = (value ^ (value >>> 13)) * 1274126177;
    return ((value ^ (value >>> 16)) >>> 0) % 1000;
  }

  // 畫出夜空、星星、草地和教室後牆，關卡開始時只畫一次。
  function paintBackdrop(ctx, world) {
    pixel(ctx, 0, 0, BOARD_WIDTH, BOARD_HEIGHT, colors.night);
    for (let i = 0; i < 46; i++) {
      const x = hash(i, 3, 9) % BOARD_WIDTH;
      const y = hash(i, 7, 5) % 230;
      pixel(ctx, x, y, i % 5 === 0 ? 1 : 0.5, i % 5 === 0 ? 1 : 0.5, i % 3 === 0 ? colors.yellow : colors.flower);
    }
    pixel(ctx, 0, 228, BOARD_WIDTH, 12, colors.grassDark);
    pixel(ctx, 0, 228, BOARD_WIDTH, 2, colors.grass);
    for (let x = 0; x < BOARD_WIDTH; x += 6) pixel(ctx, x + (hash(x, 1) % 3), 230, 1, 1.5, colors.leaf);
    const grid = world.grid;
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        const type = grid[y * COLS + x];
        const inside = x >= 6 && x < 74 && y >= 4 && y < 56;
        if (!inside || type === WALL) continue;
        const px = x * CELL;
        const py = y * CELL;
        pixel(ctx, px, py, CELL, CELL, colors.parchment);
        if (y % 4 === 3) pixel(ctx, px, py + 3.5, CELL, 0.5, colors.parchmentDark);
        if ((x + (Math.floor(y / 4) % 2) * 2) % 4 === 0 && y % 4 !== 3) pixel(ctx, px, py, 0.5, CELL, colors.parchmentDark);
        if (y >= 46) pixel(ctx, px, py, CELL, CELL, y === 46 ? colors.wood : colors.pathDark);
        if (y > 46 && x % 6 === 0) pixel(ctx, px, py, 0.5, CELL, colors.path);
      }
    }
    for (const item of DECOR[world.def.id] || []) paintDecor(ctx, item.type, item.c * 8, item.r * 8);
  }

  // 畫教室牆上的窗戶、黑板、時鐘和海報。
  function paintDecor(ctx, type, x, y) {
    if (type === 'window') {
      pixel(ctx, x, y, 20, 16, colors.woodDark);
      pixel(ctx, x + 1.5, y + 1.5, 17, 13, colors.night);
      pixel(ctx, x + 9.25, y + 1.5, 1.5, 13, colors.woodDark);
      pixel(ctx, x + 1.5, y + 7.25, 17, 1.5, colors.woodDark);
      pixel(ctx, x + 4, y + 3.5, 1, 1, colors.yellow);
      pixel(ctx, x + 14, y + 10, 0.75, 0.75, colors.flower);
      pixel(ctx, x + 13, y + 3, 3, 3, colors.parchment);
      pixel(ctx, x + 14, y + 3, 2, 2, colors.night);
    } else if (type === 'board') {
      pixel(ctx, x, y, 34, 18, colors.woodDark);
      pixel(ctx, x + 1.5, y + 1.5, 31, 14, colors.leaf);
      pixel(ctx, x + 4, y + 5, 12, 0.75, colors.flower);
      pixel(ctx, x + 4, y + 8, 18, 0.75, colors.parchmentDark);
      pixel(ctx, x + 4, y + 11, 9, 0.75, colors.flower);
      pixel(ctx, x + 24, y + 4, 5, 5, colors.hp);
      pixel(ctx, x + 25, y + 5, 3, 3, colors.leaf);
      pixel(ctx, x + 6, y + 16.5, 4, 1, colors.flower);
    } else if (type === 'clock') {
      pixel(ctx, x + 2, y, 8, 12, colors.woodDark);
      pixel(ctx, x, y + 2, 12, 8, colors.woodDark);
      pixel(ctx, x + 2.5, y + 1.5, 7, 9, colors.flower);
      pixel(ctx, x + 1.5, y + 2.5, 9, 7, colors.flower);
      pixel(ctx, x + 5.5, y + 3, 1, 3.5, colors.ink);
      pixel(ctx, x + 5.5, y + 5.5, 3, 1, colors.hp);
    } else if (type === 'poster') {
      pixel(ctx, x, y, 16, 20, colors.ink);
      pixel(ctx, x + 1, y + 1, 14, 18, colors.yellow);
      pixel(ctx, x + 3, y + 3, 10, 6, colors.hp);
      pixel(ctx, x + 6, y + 4, 4, 4, colors.flower);
      pixel(ctx, x + 3, y + 12, 10, 1, colors.ink);
      pixel(ctx, x + 3, y + 15, 7, 1, colors.ink);
    }
  }

  // 把牆畫成棕色磚塊，靠室內那一側加上深色輪廓與亮邊。
  function paintWalls(ctx, world) {
    const grid = world.grid;
    const wallAt = (x, y) => x < 0 || y < 0 || x >= COLS || y >= ROWS || grid[y * COLS + x] === WALL || grid[y * COLS + x] === PIN;
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        if (grid[y * COLS + x] !== WALL) continue;
        const px = x * CELL;
        const py = y * CELL;
        const row = Math.floor(y / 2);
        const offset = row % 2 ? 2 : 0;
        pixel(ctx, px, py, CELL, CELL, hash(Math.floor((x + offset) / 4), row, 2) % 3 === 0 ? colors.woodDark : colors.wood);
        if (y % 2 === 1) pixel(ctx, px, py + 3.25, CELL, 0.75, colors.ink);
        if ((x + offset) % 4 === 0) pixel(ctx, px, py, 0.75, CELL, colors.ink);
        if (y % 2 === 0) pixel(ctx, px, py, CELL, 0.5, colors.parchmentDark);
        if (!wallAt(x, y - 1)) pixel(ctx, px, py, CELL, 1, colors.parchmentDark);
        if (!wallAt(x, y + 1)) pixel(ctx, px, py + 3, CELL, 1, colors.ink);
        if (!wallAt(x - 1, y)) pixel(ctx, px, py, 1, CELL, colors.parchmentDark);
        if (!wallAt(x + 1, y)) pixel(ctx, px + 3, py, 1, CELL, colors.ink);
      }
    }
  }

  // 依液體種類與表面位置畫出每一格，表面會有亮邊與泡沫。
  function paintCells(ctx, world, now) {
    const grid = world.grid;
    const frame = Math.floor(now / 140);
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        const type = grid[y * COLS + x];
        if (type === EMPTY || type === WALL || type === PIN) continue;
        const px = x * CELL;
        const py = y * CELL;
        const above = y > 0 ? grid[(y - 1) * COLS + x] : WALL;
        const surface = above !== type && !isSolid(above) && above !== STONE;
        if (type === WATER) {
          pixel(ctx, px, py, CELL, CELL, colors.water);
          if (hash(x, y, frame % 4) % 9 === 0) pixel(ctx, px + 1, py + 1.5, 1.5, 0.5, colors.flower);
          if (surface) {
            pixel(ctx, px, py, CELL, 1, colors.flower);
            if ((x + frame) % 3 === 0) pixel(ctx, px + 1, py - 0.5, 2, 0.5, colors.flower);
          }
        } else if (type === COFFEE) {
          pixel(ctx, px, py, CELL, CELL, colors.woodDark);
          if ((y + Math.floor((x + frame) / 3)) % 4 === 0) pixel(ctx, px, py + 1.5, CELL, 1, colors.wood);
          if (hash(x, y, frame % 5) % 13 === 0) pixel(ctx, px + 1, py + 0.5, 2, 1, colors.parchmentDark);
          if (surface) {
            pixel(ctx, px, py, CELL, 1.5, colors.parchment);
            pixel(ctx, px, py + 1.5, CELL, 0.75, colors.wood);
            if (hash(x, frame, 4) % 9 === 0) pixel(ctx, px + 1, py - 2 - frame % 3, 1, 1.5, colors.flower);
          }
        } else if (type === LAVA) {
          const glow = hash(x, y, frame) % 5;
          pixel(ctx, px, py, CELL, CELL, glow === 0 ? colors.hp : colors.roof);
          if (glow === 1) pixel(ctx, px + 1, py + 1, 1.5, 1.5, colors.gold);
          if (hash(x, y, 1) % 6 === 0) pixel(ctx, px + 2.5, py + 2.5, 1, 1, colors.roofDark);
          if (surface) {
            pixel(ctx, px, py, CELL, 1, colors.gold);
            if (hash(x, frame, 2) % 11 === 0) pixel(ctx, px + 1.5, py - 2 - (frame % 3), 1, 1, colors.gold);
          }
        } else if (type === STONE) {
          pixel(ctx, px, py, CELL, CELL, colors.stone);
          if (hash(x, y, 3) % 4 === 0) pixel(ctx, px + 1, py + 1.5, 1, 1, colors.ink);
          if (hash(x, y, 8) % 5 === 0) pixel(ctx, px + 2.5, py + 0.5, 1, 1, colors.flower);
          if (surface) pixel(ctx, px, py, CELL, 0.75, colors.ink);
        }
      }
    }
  }

  // 畫一疊課本，封面三種顏色，側面是書頁線。
  function paintBook(ctx, book) {
    const x = book.x * CELL;
    const y = book.y * CELL;
    const width = book.w * CELL;
    const height = book.h * CELL;
    const covers = [colors.roof, colors.water, colors.sp, colors.yellow];
    const bands = Math.max(2, Math.round(height / 6));
    const band = height / bands;
    for (let i = 0; i < bands; i++) {
      const inset = (i % 2) * 1.5;
      const top = y + i * band;
      pixel(ctx, x + inset, top, width - 1.5, band, colors.ink);
      pixel(ctx, x + inset + 0.75, top + 0.75, width - 3, band - 1.5, covers[i % covers.length]);
      pixel(ctx, x + inset + width - 7, top + 1.25, 4.5, band - 2.5, colors.parchment);
      for (let line = 1; line < band - 2; line += 1.5) pixel(ctx, x + inset + width - 6.5, top + 1 + line, 3.5, 0.4, colors.parchmentDark);
      pixel(ctx, x + inset + 3, top + band / 2 - 0.5, 6, 1, colors.parchment);
    }
  }

  // 畫作業怪物或期末大魔王，死亡時改畫燒焦或壓扁的樣子。
  function paintMonster(ctx, monster, world, now) {
    const x = monster.x * CELL;
    const y = monster.y * CELL;
    const width = monster.w * CELL;
    const height = monster.h * CELL;
    const since = world.tick - monster.deathTick;
    if (!monster.alive) {
      if (since > 70) return;
      const fade = Math.min(1, since / 60);
      if (monster.death === 'burned') {
        const shrink = height * (1 - fade * 0.6);
        pixel(ctx, x + 2, y + height - shrink, width - 4, shrink, colors.ink);
        pixel(ctx, x + 6, y + height - shrink + 4, 3, 2, colors.hp);
        pixel(ctx, x + width - 9, y + height - shrink + 4, 3, 2, colors.hp);
      } else {
        pixel(ctx, x - 2, y + height - 3, width + 4, 3, colors.parchment);
        pixel(ctx, x - 2, y + height - 3, width + 4, 0.75, colors.ink);
        for (let i = 0; i < 4; i++) pixel(ctx, x + i * 7 - since * 0.4 * (i % 2 ? 1 : -1), y + height - 8 - since * 0.5 + i * 2, 4, 3, colors.parchment);
      }
      return;
    }
    const bob = Math.round(Math.sin(now / 160 + monster.x) * 1);
    const walking = world.tick - monster.moved < 8;
    const step = walking ? Math.floor(now / 90) % 2 : 0;
    const top = y + bob;
    if (monster.kind === 'boss') {
      pixel(ctx, x + 3, top - 4, 4, 5, colors.roofDark);
      pixel(ctx, x + width - 7, top - 4, 4, 5, colors.roofDark);
      pixel(ctx, x + 4, top - 6, 2, 3, colors.roof);
      pixel(ctx, x + width - 6, top - 6, 2, 3, colors.roof);
      pixel(ctx, x, top, width, height - 2, colors.ink);
      pixel(ctx, x + 1, top + 1, width - 2, height - 4, colors.night);
      pixel(ctx, x + 3, top + 3, width - 9, height - 8, colors.parchment);
      for (let line = 0; line < 5; line++) pixel(ctx, x + 5, top + 6 + line * 3.5, width - 13, 0.75, colors.parchmentDark);
      pixel(ctx, x + width - 5, top + 4, 3, height - 10, colors.gold);
      pixel(ctx, x + 7, top + 9, 6, 5, colors.flower);
      pixel(ctx, x + width - 15, top + 9, 6, 5, colors.flower);
      pixel(ctx, x + 9 + monster.facing, top + 10, 3, 3, colors.hp);
      pixel(ctx, x + width - 13 + monster.facing, top + 10, 3, 3, colors.hp);
      pixel(ctx, x + 6, top + 7, 8, 1.5, colors.ink);
      pixel(ctx, x + width - 16, top + 7, 8, 1.5, colors.ink);
      pixel(ctx, x + 9, top + 18, width - 20, 4, colors.ink);
      for (let tooth = 0; tooth < 4; tooth++) pixel(ctx, x + 10 + tooth * 3, top + 18, 1.5, 2, colors.flower);
      pixel(ctx, x + 4, y + height - 2, 6, 2, colors.ink);
      pixel(ctx, x + width - 10, y + height - 2, 6, 2, colors.ink);
      return;
    }
    pixel(ctx, x + 1, top + 2, width - 2, height - 4, colors.ink);
    pixel(ctx, x + 2, top + 3, width - 4, height - 6, colors.parchment);
    pixel(ctx, x + 4, top + 1, width - 5, height - 6, colors.ink);
    pixel(ctx, x + 5, top + 2, width - 7, height - 8, colors.flower);
    for (let line = 0; line < 4; line++) pixel(ctx, x + 7, top + 5 + line * 3, width - 12, 0.6, colors.parchmentDark);
    pixel(ctx, x + width - 7, top + 3, 3, 4, colors.hp);
    pixel(ctx, x + width - 6, top + 4, 1, 2, colors.flower);
    const eye = monster.facing < 0 ? -1 : 1;
    pixel(ctx, x + 7, top + 8, 4, 4, colors.ink);
    pixel(ctx, x + 14, top + 8, 4, 4, colors.ink);
    pixel(ctx, x + 8 + (eye > 0 ? 1 : 0), top + 9, 2, 2, colors.hp);
    pixel(ctx, x + 15 + (eye > 0 ? 1 : 0), top + 9, 2, 2, colors.hp);
    pixel(ctx, x + 6, top + 6.5, 5, 1, colors.ink);
    pixel(ctx, x + 14, top + 6.5, 5, 1, colors.ink);
    pixel(ctx, x + 9, top + 15, 7, 2, colors.ink);
    pixel(ctx, x + 10, top + 15, 1, 1, colors.flower);
    pixel(ctx, x + 13, top + 15, 1, 1, colors.flower);
    pixel(ctx, x + 4 + step * 2, y + height - 2, 4, 2, colors.ink);
    pixel(ctx, x + width - 8 - step * 2, y + height - 2, 4, 2, colors.ink);
  }

  // 畫插銷：金色長桿加上帶編號的拉環，滑出時沿拉的方向移動。
  function paintPin(ctx, pin, highlight) {
    if (pin.state === 'out') return;
    const geometry = pinGeometry(pin);
    const progress = pin.state === 'sliding' ? Math.pow(pin.slide / PIN_SLIDE_TICKS, 1.6) : 0;
    const distance = progress * (geometry.length + 16);
    const dx = geometry.dirX * distance;
    const dy = geometry.dirY * distance;
    ctx.save();
    ctx.translate(dx, dy);
    const shaft = geometry.shaft;
    pixel(ctx, shaft.x - 0.75, shaft.y - 0.75, shaft.w + 1.5, shaft.h + 1.5, colors.ink);
    pixel(ctx, shaft.x, shaft.y, shaft.w, shaft.h, colors.gold);
    if (geometry.horizontal) {
      pixel(ctx, shaft.x, shaft.y + 0.5, shaft.w, 1, colors.parchment);
      pixel(ctx, shaft.x, shaft.y + shaft.h - 1, shaft.w, 1, colors.wood);
    } else {
      pixel(ctx, shaft.x + 0.5, shaft.y, 1, shaft.h, colors.parchment);
      pixel(ctx, shaft.x + shaft.w - 1, shaft.y, 1, shaft.h, colors.wood);
    }
    const ring = geometry.ring;
    const glow = highlight ? colors.flower : colors.gold;
    pixel(ctx, ring.x - 6, ring.y - 4, 12, 8, colors.ink);
    pixel(ctx, ring.x - 4, ring.y - 6, 8, 12, colors.ink);
    pixel(ctx, ring.x - 5, ring.y - 3, 10, 6, glow);
    pixel(ctx, ring.x - 3, ring.y - 5, 6, 10, glow);
    pixel(ctx, ring.x - 3, ring.y - 3, 6, 6, colors.parchment);
    pixel(ctx, ring.x - 4, ring.y - 4, 2, 1, colors.flower);
    const digit = DIGITS[pin.id];
    if (digit) {
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 3; col++) {
          if (digit[row][col] === '1') pixel(ctx, ring.x - 1.5 + col, ring.y - 2.5 + row, 1, 1, colors.ink);
        }
      }
    }
    ctx.restore();
  }

  // 算出插銷桿與拉環在畫面上的位置（邏輯像素）。
  function pinGeometry(pin) {
    const horizontal = pin.axis === 'h';
    const start = pin.from * 8;
    const end = (pin.to + 1) * 8;
    const middle = pin.at * 8 + 4;
    let ringPos;
    if (pin.pull === 'left') ringPos = (pin.ring !== undefined ? pin.ring * 8 + 4 : start - 12);
    else if (pin.pull === 'right') ringPos = (pin.ring !== undefined ? pin.ring * 8 + 4 : end + 12);
    else if (pin.pull === 'up') ringPos = start - 6;
    else ringPos = end + 6;
    const shaft = horizontal
      ? { x: Math.min(start, ringPos), y: middle - 2.5, w: Math.max(end, ringPos) - Math.min(start, ringPos), h: 5 }
      : { x: middle - 2.5, y: Math.min(start, ringPos), w: 5, h: Math.max(end, ringPos) - Math.min(start, ringPos) };
    return {
      horizontal,
      shaft,
      ring: horizontal ? { x: ringPos, y: middle } : { x: middle, y: ringPos },
      length: end - start,
      dirX: pin.pull === 'left' ? -1 : pin.pull === 'right' ? 1 : 0,
      dirY: pin.pull === 'up' ? -1 : pin.pull === 'down' ? 1 : 0
    };
  }

  // 組員用固定的另一套造型，跟玩家自己的小人區分開來。
  const MATE_AVATAR = {
    skin: 'skin-2', hair: 'hair-long', hairColor: 'black', outfit: 'outfit-hoodie',
    outfitColor: 'peach', hat: 'hat-none', acc: 'acc-book', shoes: 'shoes-default'
  };

  // 每一關過關時的說明。
  const WIN_TEXT = {
    1: '課本壓扁作業怪物，熱咖啡送到了！',
    2: '熔漿冷卻成石頭，咖啡平安送達！',
    3: '大魔王被封印，全組喝到熱咖啡！',
    4: '冰水泡成一大桶咖啡，你喝得飽飽的！',
    5: '熔漿燒掉怪物又變成石頭，你平安下樓喝到咖啡！',
    6: '期末總決戰勝利，全組喝飽咖啡交報告！'
  };

  // 失敗原因對應的好笑說明。
  function loseText(reason, def) {
    const parts = reason.split(':');
    const who = parts[1] === 'mate' ? '組員' : '你';
    if (parts[0] === 'caught') return '作業怪物把' + who + '抓去趕報告了！怪物還在的時候別打開閘門。';
    if (parts[0] === 'burned') return who + '被 Deadline 熔漿燙到冒煙！先讓冰水把熔漿冷卻成石頭。';
    if (parts[0] === 'crushed') return '課本砸到' + who + '的頭，眼冒金星……';
    if (parts[0] === 'no-coffee' && def && def.mix) return '咖啡不夠大家喝，小人冷到變成冰塊。先把冰水倒進咖啡裡泡開再放下來。';
    if (parts[0] === 'no-coffee') return '咖啡全被熔漿蒸發了，小人冷到變成冰塊。熔漿要先處理掉。';
    if (parts[0] === 'stuck-monster') return '插銷拔完了，作業怪物還在，大家只好通宵趕工。';
    return '咖啡沒流到身邊，小人冷到變成冰塊了。';
  }

  // ===== 操作介面：像素圖示、星星紀錄與樣式 =====
  const DAILY_WIN_LIMIT = 3;
  const PROGRESS_KEY = 'ga_deadline_progress';
  const ICONS = {
    menu: ['###..###', '###..###', '###..###', '........', '........', '###..###', '###..###', '###..###'],
    retry: ['..###.#.', '.#...##.', '#...###.', '#.......', '#......#', '#......#', '.#....#.', '..####..'],
    hint: ['..####..', '.######.', '########', '.######.', '..####..', '..#..#..', '..####..', '...##...'],
    next: ['....#...', '....##..', '#######.', '########', '#######.', '....##..', '....#...', '........'],
    star: ['...##...', '...##...', '########', '.######.', '..####..', '..####..', '.##..##.', '.#....#.'],
    cup: ['..#.#...', '...#.#..', '######..', '#....###', '#....#.#', '#....###', '.####...', '........'],
    monster: ['#......#', '##....##', '.######.', '##.##.##', '########', '#.#..#.#', '########', '#.#..#.#'],
    coin: ['..####..', '.#....#.', '#..##..#', '#..##..#', '#..##..#', '#..##..#', '.#....#.', '..####..'],
    pin: ['.###....', '#...#...', '#...####', '#...####', '.###....', '........', '........', '........']
  };
  const STYLE_ID = 'deadline-ui-style';
  const STYLE = [
    '.deadline-game{--dg-ink:#3B2615;--dg-paper:#F6E7C1;--dg-paper-dark:#E3CC97;--dg-wood:#A0643C;--dg-wood-dark:#6B3F24;--dg-gold:#FFD45C;--dg-night:#4B3F72;display:grid;gap:12px;color:var(--dg-ink)}',
    '.deadline-game [hidden]{display:none!important}',
    '.deadline-game .dg-ico{display:inline-block;flex:none;line-height:0}',
    '.deadline-game .dg-svg{display:block;width:100%;height:100%;shape-rendering:crispEdges;fill:currentColor;stroke:none;vertical-align:top}',
    '.deadline-game .deadline-heading{display:grid;gap:4px}',
    '.deadline-game .deadline-heading h2{margin:0;font-size:20px;letter-spacing:1px}',
    '.deadline-game .deadline-heading p{margin:0;line-height:1.5}',
    '.deadline-game .dg-menu{display:grid;gap:12px}',
    '.deadline-game .dg-menu-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}',
    '.deadline-game .dg-menu-bar h3{margin:0;font-size:17px}',
    '.deadline-game .dg-chip{display:inline-flex;align-items:center;gap:6px;padding:4px 8px;background:var(--dg-ink);color:var(--dg-gold);font-size:13px;font-weight:700;white-space:nowrap;box-shadow:inset 0 0 0 2px var(--dg-wood-dark)}',
    '.deadline-game .dg-chip .dg-ico{width:14px;height:14px}',
    '.deadline-game .deadline-level-options.dg-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0}',
    '.deadline-game button.dg-card{position:relative;display:grid;gap:6px;align-content:start;min-height:0;padding:6px 6px 8px;text-align:center;background:var(--dg-paper);border:2px solid var(--dg-ink);box-shadow:inset 0 0 0 2px var(--dg-paper-dark),0 4px 0 var(--dg-wood-dark);cursor:pointer;transition:transform .08s steps(2)}',
    '.deadline-game button.dg-card:hover{transform:translateY(-2px)}',
    '.deadline-game button.dg-card:active{transform:translateY(3px);box-shadow:inset 0 0 0 2px var(--dg-paper-dark),0 1px 0 var(--dg-wood-dark)}',
    '.deadline-game .dg-card.is-next{background:#FFF0B8;box-shadow:inset 0 0 0 2px var(--dg-gold),0 4px 0 var(--dg-wood-dark)}',
    '.deadline-game .dg-thumb{display:block;width:100%;height:auto;aspect-ratio:4/3;border:2px solid var(--dg-ink);background:var(--dg-night);image-rendering:pixelated}',
    '.deadline-game .dg-card-num{position:absolute;top:0;left:0;min-width:26px;padding:2px 6px;background:var(--dg-ink);color:var(--dg-gold);font-weight:700;font-size:13px}',
    '.deadline-game .dg-card-flag{position:absolute;top:0;right:0;padding:2px 6px;background:#E05A47;color:#fff;font-size:12px;font-weight:700;animation:dg-bob 1s steps(2) infinite}',
    '.deadline-game .dg-card-name{font-weight:700;font-size:14px;line-height:1.3}',
    '.deadline-game .dg-card-state{font-size:12px;color:var(--dg-wood-dark)}',
    '.deadline-game .dg-stars{display:flex;justify-content:center;gap:4px}',
    '.deadline-game .dg-star{width:18px;height:18px;color:var(--dg-paper-dark);filter:drop-shadow(1px 0 0 #3B2615) drop-shadow(-1px 0 0 #3B2615) drop-shadow(0 1px 0 #3B2615) drop-shadow(0 -1px 0 #3B2615)}',
    '.deadline-game .dg-star.is-on{color:var(--dg-gold)}',
    '.deadline-game .dg-legend{margin:0;font-size:12px;color:var(--dg-wood-dark);text-align:center}',
    '.deadline-game .dg-play{display:grid;gap:10px}',
    '.deadline-game .dg-bar{display:grid;gap:8px;padding:8px;background:var(--dg-wood-dark);color:var(--dg-paper);border:2px solid var(--dg-ink);box-shadow:inset 0 0 0 2px var(--dg-wood)}',
    '.deadline-game .dg-bar-top{display:flex;align-items:center;gap:8px}',
    '.deadline-game .dg-bar-title{flex:1;min-width:0;display:grid;line-height:1.25}',
    '.deadline-game .dg-bar-title small{color:var(--dg-gold);font-size:12px;font-weight:700}',
    '.deadline-game .dg-bar-title strong{font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.deadline-game button.dg-icon{flex:none;display:grid;place-items:center;width:44px;height:44px;min-height:44px;padding:0;background:var(--dg-paper);color:var(--dg-ink);border:2px solid var(--dg-ink);box-shadow:inset 0 0 0 2px var(--dg-paper-dark),0 3px 0 var(--dg-ink);cursor:pointer}',
    '.deadline-game button.dg-icon .dg-ico{width:22px;height:22px}',
    '.deadline-game button.dg-icon[data-hint]{background:var(--dg-gold)}',
    '.deadline-game button.dg-icon:active{transform:translateY(3px);box-shadow:inset 0 0 0 2px var(--dg-paper-dark)}',
    '.deadline-game button.dg-icon:disabled{opacity:.45;cursor:not-allowed}',
    '.deadline-game .deadline-hud.dg-hud{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;color:var(--dg-paper)}',
    '.deadline-game .dg-hud .dg-ico{width:18px;height:18px;flex:none}',
    '.deadline-game .dg-meter{position:relative;flex:1;min-width:80px;height:14px;background:var(--dg-ink);box-shadow:inset 0 0 0 2px #2A1B0F}',
    '.deadline-game .dg-meter span{position:absolute;left:2px;top:2px;bottom:2px;background:repeating-linear-gradient(90deg,#C9873F 0 6px,#A0643C 6px 8px);transition:width .2s steps(4)}',
    '.deadline-game .dg-meter.is-full span{background:repeating-linear-gradient(90deg,var(--dg-gold) 0 6px,#E0A93A 6px 8px)}',
    '.deadline-game .dg-count{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}',
    '.deadline-game .dg-count.is-clear{color:#6CC48B}',
    '.deadline-game .dg-stage{position:relative}',
    '.deadline-game .dg-stage .deadline-board{display:block;width:100%;height:auto;border:2px solid var(--dg-ink);box-shadow:0 4px 0 var(--dg-ink)}',
    '.deadline-game .deadline-status.dg-bubble{position:relative;margin:0;min-height:3em;padding:8px 10px;background:#fff8e2;border:2px solid var(--dg-ink);line-height:1.5}',
    '.deadline-game .dg-bubble.is-hint{background:#FFF0B8;animation:dg-flash .4s steps(2) 2}',
    '.deadline-game .deadline-controls.dg-pins{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:0}',
    '.deadline-game .deadline-controls.dg-pins.is-many{grid-template-columns:repeat(auto-fit,minmax(104px,1fr))}',
    '.deadline-game .dg-pins.is-many button.dg-pin .dg-ico{display:none}',
    '.deadline-game button.dg-pin span{white-space:nowrap}',
    '.deadline-game button.dg-pin{display:flex;align-items:center;gap:8px;min-height:48px;padding:6px 10px;background:var(--dg-gold);color:var(--dg-ink);border:2px solid var(--dg-ink);box-shadow:inset 0 -4px 0 #E0A93A,0 3px 0 var(--dg-ink);font-weight:700;cursor:pointer}',
    '.deadline-game button.dg-pin b{display:grid;place-items:center;width:24px;height:24px;background:var(--dg-ink);color:var(--dg-gold)}',
    '.deadline-game button.dg-pin .dg-ico{width:22px;height:22px;margin-left:auto}',
    '.deadline-game button.dg-pin:active{transform:translateY(3px);box-shadow:inset 0 -2px 0 #E0A93A}',
    '.deadline-game button.dg-pin:disabled{background:var(--dg-paper-dark);box-shadow:inset 0 0 0 2px var(--dg-paper);color:var(--dg-wood-dark);opacity:1;cursor:default}',
    '.deadline-game button.dg-pin:disabled .dg-ico{visibility:hidden}',
    '.deadline-game .dg-result{display:grid;place-items:center;margin-top:10px}',
    '.deadline-game .dg-result-card{width:min(100%,340px);display:grid;gap:8px;justify-items:center;padding:14px 14px 12px;background:var(--dg-paper);border:2px solid var(--dg-ink);box-shadow:inset 0 0 0 3px var(--dg-paper-dark),5px 5px 0 var(--dg-ink);text-align:center;animation:dg-pop .32s steps(4)}',
    '.deadline-game .dg-result.is-lost .dg-result-card{box-shadow:inset 0 0 0 3px #E9B7A8,5px 5px 0 var(--dg-ink)}',
    '.deadline-game .dg-result-title{margin:-26px 0 0;padding:4px 16px;background:var(--dg-gold);border:2px solid var(--dg-ink);font-size:20px;font-weight:700}',
    '.deadline-game .dg-result.is-lost .dg-result-title{background:#E05A47;color:#fff}',
    '.deadline-game .dg-result .dg-star{width:36px;height:36px}',
    '.deadline-game .dg-result .dg-star.is-on{animation:dg-pop .3s steps(3) backwards}',
    '.deadline-game .dg-result .dg-star:nth-child(2){animation-delay:.2s}',
    '.deadline-game .dg-result .dg-star:nth-child(3){animation-delay:.4s}',
    '.deadline-game .dg-checks{display:grid;gap:2px;margin:0;padding:0;list-style:none;font-size:13px;text-align:left}',
    '.deadline-game .dg-checks li{display:flex;align-items:center;gap:6px}',
    '.deadline-game .dg-checks .dg-ico{width:14px;height:14px;color:var(--dg-paper-dark);filter:drop-shadow(1px 0 0 #3B2615) drop-shadow(-1px 0 0 #3B2615)}',
    '.deadline-game .dg-checks .is-on .dg-ico{color:var(--dg-gold)}',
    '.deadline-game .dg-checks li:not(.is-on){color:var(--dg-wood-dark)}',
    '.deadline-game .dg-result-text{margin:0;line-height:1.5;font-size:14px}',
    '.deadline-game .dg-reward{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;background:var(--dg-ink);color:var(--dg-gold);font-weight:700}',
    '.deadline-game .dg-reward .dg-ico{width:18px;height:18px;animation:dg-spin .6s steps(4) 3}',
    '.deadline-game .deadline-end-controls.dg-actions{display:flex;justify-content:center;gap:8px;margin:2px 0 0;flex-wrap:nowrap}',
    '.deadline-game button.dg-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:0;min-height:44px;padding:6px 10px;background:var(--dg-paper);color:var(--dg-ink);border:2px solid var(--dg-ink);box-shadow:inset 0 0 0 2px var(--dg-paper-dark),0 3px 0 var(--dg-ink);font-weight:700;cursor:pointer;white-space:nowrap}',
    '.deadline-game button.dg-btn .dg-ico{width:18px;height:18px}',
    '.deadline-game button.dg-btn.is-main{background:var(--dg-gold)}',
    '.deadline-game button.dg-btn:active{transform:translateY(3px);box-shadow:inset 0 0 0 2px var(--dg-paper-dark)}',
    '.deadline-game button.dg-btn:disabled{opacity:.5;cursor:not-allowed}',
    '@media (min-width:600px){.deadline-game .dg-result{position:absolute;inset:0;margin:0;background:rgba(59,38,21,.45)}}',
    '@media (max-width:420px){.deadline-game .dg-play .dg-chip-label{display:none}.deadline-game button.dg-pin .dg-ico{display:none}.deadline-game button.dg-pin{white-space:nowrap}.deadline-game .dg-cards .dg-card-name{font-size:12px}.deadline-game .dg-star{width:14px;height:14px}.deadline-game button.dg-btn{padding:6px 8px}.deadline-game .dg-result .dg-star{width:30px;height:30px}}',
    '@keyframes dg-pop{0%{transform:scale(.4)}60%{transform:scale(1.12)}100%{transform:scale(1)}}',
    '@keyframes dg-bob{50%{transform:translateY(-2px)}}',
    '@keyframes dg-flash{50%{background:var(--dg-gold)}}',
    '@keyframes dg-spin{25%{transform:scaleX(.5)}50%{transform:scaleX(.1)}75%{transform:scaleX(.5)}}',
    '@media (prefers-reduced-motion:reduce){.deadline-game *{animation:none!important;transition:none!important}}'
  ].join('\n');

  // 把 8 × 8 的像素圖轉成 SVG，顏色跟著文字顏色走。
  function icon(name, extraClass) {
    const rows = ICONS[name];
    let rects = '';
    for (let y = 0; y < rows.length; y++) {
      for (let x = 0; x < rows[y].length; x++) {
        if (rows[y][x] === '#') rects += 'M' + x + ' ' + y + 'h1v1h-1z';
      }
    }
    return '<span class="dg-ico' + (extraClass ? ' ' + extraClass : '') + '" aria-hidden="true"><svg class="dg-svg" viewBox="0 0 8 8"><path d="' + rects + '"/></svg></span>';
  }

  // 畫三顆星，亮幾顆看拿到幾顆。
  function starRow(count, label) {
    let html = '<span class="dg-stars" role="img" aria-label="' + (label || '') + count + ' 顆星">';
    for (let i = 0; i < 3; i++) html += icon('star', 'dg-star' + (i < count ? ' is-on' : ''));
    return html + '</span>';
  }

  // 第一次開遊戲時把介面樣式放進頁面，只放一次。
  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = STYLE;
    document.head.appendChild(style);
  }

  // 讀取這台裝置上每關拿過的最高星數。
  function readProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
      return saved && typeof saved === 'object' ? saved : {};
    } catch (_) {
      return {};
    }
  }

  // 只在星數變多時才更新紀錄。
  function saveStars(levelId, stars) {
    const progress = readProgress();
    if ((progress[levelId] || 0) >= stars) return false;
    progress[levelId] = stars;
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)); } catch (_) {}
    return true;
  }

  // 從遊戲核心算出今天還能領幾次過關獎勵，讀不到就回傳 null。
  function rewardsLeftToday() {
    try {
      const record = window.Game.get().minigameWinsToday;
      if (!record) return null;
      const today = new Date().toISOString().slice(0, 10);
      const count = record.date === today ? record.count : 0;
      return Math.max(0, DAILY_WIN_LIMIT - count);
    } catch (_) {
      return null;
    }
  }

  // 把「第一關：名稱」拆成關卡編號和名稱。
  function splitTitle(title) {
    const parts = title.split('：');
    return { tag: parts.length > 1 ? parts[0] : '', name: parts[parts.length - 1] };
  }

  // 建立 Deadline 大逃亡並回傳清理函式。
  function mountMinigame(el, onWin) {
    if (!el || typeof el.appendChild !== 'function') throw new TypeError('請提供遊戲容器 el。');
    if (onWin !== undefined && typeof onWin !== 'function') throw new TypeError('onWin 必須是函式。');
    if (!window.Game || typeof window.Game.reward !== 'function' || typeof window.drawAvatar !== 'function') {
      throw new Error('小遊戲需要先載入 Game 核心與 drawAvatar。');
    }

    injectStyle();
    const complete = typeof onWin === 'function' ? onWin : function () {};
    el.innerHTML =
      '<section class="deadline-game" aria-label="Deadline 大逃亡">' +
        '<header class="deadline-heading"><h2>Deadline 大逃亡</h2><p>拔金色插銷，讓熱咖啡流到小人身邊，別讓作業怪物和熔漿碰到人。</p></header>' +
        '<section class="deadline-level-select dg-menu" aria-label="關卡選擇">' +
          '<div class="dg-menu-bar"><h3>選擇關卡</h3><span class="dg-chip" data-plays hidden></span></div>' +
          '<div class="deadline-level-options dg-cards">' +
            LEVELS.map(item => {
              const title = splitTitle(item.title);
              return '<button type="button" class="dg-card" data-select-level="' + item.id + '" aria-label="' + item.title + '">' +
                '<canvas class="dg-thumb" width="' + BOARD_WIDTH + '" height="' + BOARD_HEIGHT + '" aria-hidden="true"></canvas>' +
                '<span class="dg-card-num">' + item.id + '</span>' +
                '<span class="dg-card-flag" hidden>挑戰</span>' +
                '<span class="dg-card-name">' + title.name + '</span>' +
                '<span data-card-stars></span>' +
                '<span class="dg-card-state" data-card-state></span>' +
              '</button>';
            }).join('') +
          '</div>' +
          '<p class="dg-legend">每關三顆星：過關、不看提示、一次就過</p>' +
        '</section>' +
        '<section class="deadline-play-area dg-play" hidden>' +
          '<div class="dg-bar">' +
            '<div class="dg-bar-top">' +
              '<button type="button" class="dg-icon" data-menu aria-label="返回關卡選單" title="關卡選單">' + icon('menu') + '</button>' +
              '<div class="dg-bar-title"><small data-level-tag></small><strong data-level-name></strong></div>' +
              '<span class="dg-chip" data-plays hidden></span>' +
              '<button type="button" class="dg-icon" data-hint aria-label="給我提示" title="提示">' + icon('hint') + '</button>' +
              '<button type="button" class="dg-icon" data-retry aria-label="重新開始" title="重來">' + icon('retry') + '</button>' +
            '</div>' +
            '<div class="deadline-hud dg-hud" data-hud></div>' +
          '</div>' +
          '<div class="dg-stage">' +
            '<canvas class="deadline-board" width="' + BOARD_WIDTH * ART_SCALE + '" height="' + BOARD_HEIGHT * ART_SCALE + '" tabindex="0" aria-label="教室剖面圖，點金色拉環拔插銷"></canvas>' +
            '<div class="dg-result" data-result hidden>' +
              '<div class="dg-result-card" aria-live="polite">' +
                '<p class="dg-result-title" data-result-title></p>' +
                '<div data-result-stars></div>' +
                '<ul class="dg-checks" data-result-checks></ul>' +
                '<p class="dg-result-text" data-result-text></p>' +
                '<div class="deadline-end-controls dg-actions">' +
                  '<button type="button" class="dg-btn" data-menu>' + icon('menu') + '選單</button>' +
                  '<button type="button" class="dg-btn" data-retry>' + icon('retry') + '再玩一次</button>' +
                  '<button type="button" class="dg-btn is-main" data-hint-retry hidden>' + icon('hint') + '看提示</button>' +
                  '<button type="button" class="dg-btn is-main" data-next-level hidden>下一關' + icon('next') + '</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<p class="deadline-status dg-bubble" role="status" aria-live="polite"></p>' +
          '<div class="deadline-controls dg-pins" aria-label="插銷操作"></div>' +
        '</section>' +
      '</section>';

    const root = el.querySelector('.deadline-game');
    const headingText = el.querySelector('.deadline-heading p');
    const levelSelect = el.querySelector('.deadline-level-select');
    const playArea = el.querySelector('.deadline-play-area');
    const canvas = el.querySelector('.deadline-board');
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('瀏覽器無法建立 2D 畫布。');
    canvas.style.width = '100%';
    canvas.style.height = 'auto';
    canvas.style.maxWidth = '100%';
    canvas.style.imageRendering = 'pixelated';
    canvas.style.touchAction = 'manipulation';
    canvas.style.cursor = 'pointer';
    const hud = el.querySelector('[data-hud]');
    const status = el.querySelector('.deadline-status');
    const controls = el.querySelector('.deadline-controls');
    const levelTag = el.querySelector('[data-level-tag]');
    const levelName = el.querySelector('[data-level-name]');
    const result = el.querySelector('[data-result]');
    const resultTitle = el.querySelector('[data-result-title]');
    const resultStars = el.querySelector('[data-result-stars]');
    const resultChecks = el.querySelector('[data-result-checks]');
    const resultText = el.querySelector('[data-result-text]');
    const nextLevel = el.querySelector('[data-next-level]');
    const hintButton = el.querySelector('[data-hint]');
    const hintRetry = el.querySelector('[data-hint-retry]');
    const backdrop = document.createElement('canvas');
    backdrop.width = canvas.width;
    backdrop.height = canvas.height;
    const backdropCtx = backdrop.getContext('2d');
    let world = null;
    let level = null;
    let animation = 0;
    let lastTime = 0;
    let carry = 0;
    let destroyed = false;
    let rewarded = false;
    let rewardPending = false;
    let toastTimer = 0;
    let particles = [];
    let shake = 0;
    let hoverPin = 0;
    let endShown = '';
    let hudKey = '';
    let hintUsed = false;
    let failures = 0;
    let earned = 0;
    let playsCap = DAILY_WIN_LIMIT;

    // 更新遊戲提示文字。
    function showStatus(text) {
      status.textContent = text;
      status.classList.remove('is-hint');
    }

    // 今天還能領幾次：取核心紀錄和這次遊戲已領次數中較少的那個。
    function shownPlays() {
      const left = rewardsLeftToday();
      return left === null ? null : Math.min(left, playsCap);
    }

    // 更新今天剩下的領獎次數小標籤。
    function updatePlays() {
      const shown = shownPlays();
      for (const chip of el.querySelectorAll('[data-plays]')) {
        chip.hidden = shown === null;
        if (shown === null) continue;
        chip.innerHTML = icon('coin') + '<span class="dg-chip-label">今日獎勵</span>' + shown + '/' + DAILY_WIN_LIMIT;
        chip.title = shown ? '今天還能領 ' + shown + ' 次過關金幣' : '今天的過關金幣已領完，還是可以玩';
      }
    }

    // 畫出關卡卡片上的縮圖：教室剖面、液體、插銷和小人。
    function paintThumbnail(thumb, def) {
      const thumbCtx = thumb.getContext('2d');
      if (!thumbCtx) return;
      const preview = createWorld(def);
      thumbCtx.setTransform(1, 0, 0, 1, 0, 0);
      thumbCtx.imageSmoothingEnabled = false;
      paintBackdrop(thumbCtx, preview);
      paintWalls(thumbCtx, preview);
      paintCells(thumbCtx, preview, 0);
      for (const book of preview.books) paintBook(thumbCtx, book);
      for (const monster of preview.creatures) paintMonster(thumbCtx, monster, preview, 0);
      for (const human of preview.humans) {
        const avatar = human.who === 'me' ? (window.Game.get().avatar || window.DEFAULT_AVATAR) : MATE_AVATAR;
        window.drawAvatar(thumbCtx, avatar, (human.x + human.w / 2) * CELL, (human.y + human.h) * CELL, AVATAR_SCALE, 0, 'down');
      }
      for (const pin of preview.pins) paintPin(thumbCtx, pin, false);
    }

    // 依存下來的星數更新關卡卡片，並標出下一個該挑戰的關卡。
    function renderCards() {
      const progress = readProgress();
      const nextId = (LEVELS.find(item => !progress[item.id]) || {}).id;
      for (const card of el.querySelectorAll('[data-select-level]')) {
        const id = Number(card.dataset.selectLevel);
        const stars = Math.min(3, Number(progress[id]) || 0);
        card.querySelector('[data-card-stars]').innerHTML = starRow(stars, '最佳紀錄 ');
        card.querySelector('[data-card-state]').textContent = stars === 3 ? '完美通關' : (stars ? '已過關' : '還沒過關');
        card.classList.toggle('is-next', id === nextId);
        card.querySelector('.dg-card-flag').hidden = id !== nextId;
      }
    }

    // 依關卡建立插銷按鈕，手機上不用精準點拉環也能玩。
    function buildPinButtons() {
      controls.replaceChildren(...world.pins.map(pin => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'dg-pin';
        button.dataset.pin = String(pin.id);
        button.setAttribute('aria-label', '拔 ' + pin.id + ' 號插銷');
        button.innerHTML = '<b>' + pin.id + '</b><span>' + pinLabel(pin.id, false) + '</span>' + icon('pin');
        return button;
      }));
      controls.classList.toggle('is-many', world.pins.length > 4);
    }

    // 插銷按鈕上的字；插銷超過四根時改用短字，按鈕才排得下。
    function pinLabel(id, pulled) {
      if (world.pins.length > 4) return pulled ? '已拔出' : '拔出';
      return pulled ? id + ' 號已拔出' : '拔 ' + id + ' 號插銷';
    }

    // 設定按鈕可否操作。
    function updateControls() {
      const playing = world && !world.result;
      for (const button of controls.querySelectorAll('[data-pin]')) {
        const pin = world.pins.find(item => item.id === Number(button.dataset.pin));
        const pulled = !pin || pin.state !== 'in';
        button.disabled = !playing || pulled;
        button.querySelector('span').textContent = pinLabel(pin.id, pulled);
        button.setAttribute('aria-label', pulled ? pin.id + ' 號已拔出' : '拔 ' + pin.id + ' 號插銷');
      }
      nextLevel.hidden = rewardPending || !world || world.result !== 'won' || level.id >= LEVELS.length;
      for (const button of el.querySelectorAll('[data-retry], [data-menu]')) button.disabled = rewardPending;
      hintButton.disabled = !playing;
      hintRetry.hidden = !world || world.result !== 'lost';
    }

    // 更新頂部狀態列：咖啡量表和剩下的作業怪物。
    function updateHud() {
      if (!world) return;
      const drank = Math.min(world.drank, world.coffeeGoal);
      const monsters = world.creatures.filter(item => item.alive).length;
      const key = drank + '|' + monsters;
      if (key === hudKey) return;
      hudKey = key;
      const percent = Math.round(drank / world.coffeeGoal * 100);
      hud.innerHTML =
        icon('cup') +
        '<span class="dg-meter' + (percent >= 100 ? ' is-full' : '') + '" role="img" aria-label="熱咖啡 ' + percent + '%"><span style="width:calc(' + percent + '% - 4px)"></span></span>' +
        '<span>' + percent + '%</span>' +
        '<span class="dg-count' + (monsters ? '' : ' is-clear') + '">' + icon('monster') + '× ' + monsters + '</span>';
    }

    // 開始指定關卡；從選單進來時重算「一次就過」。
    function selectLevel(id, fresh) {
      const picked = LEVELS.find(item => item.id === id);
      if (!picked) return;
      if (fresh || !level || level.id !== id) failures = 0;
      level = picked;
      world = createWorld(level);
      rewarded = false;
      rewardPending = false;
      hintUsed = false;
      earned = 0;
      particles = [];
      shake = 0;
      endShown = '';
      hudKey = '';
      carry = 0;
      levelSelect.hidden = true;
      headingText.hidden = true;
      playArea.hidden = false;
      result.hidden = true;
      status.hidden = false;
      controls.hidden = false;
      const title = splitTitle(level.title);
      levelTag.textContent = title.tag;
      levelName.textContent = title.name;
      backdropCtx.setTransform(ART_SCALE, 0, 0, ART_SCALE, 0, 0);
      backdropCtx.imageSmoothingEnabled = false;
      paintBackdrop(backdropCtx, world);
      paintWalls(backdropCtx, world);
      buildPinButtons();
      showStatus(level.intro);
      updateControls();
      updateHud();
      updatePlays();
      canvas.focus({ preventScroll: true });
    }

    // 返回關卡選單。
    function showLevelMenu() {
      world = null;
      level = null;
      levelSelect.hidden = false;
      headingText.hidden = false;
      playArea.hidden = true;
      renderCards();
      updatePlays();
    }

    // 拔掉一根插銷。
    function pull(id) {
      if (!world || !pullPin(world, id)) return;
      showStatus('拔出 ' + id + ' 號插銷……');
      updateControls();
    }

    // 顯示提示，並記下這次用過提示。
    function showHint() {
      if (!world || world.result) return;
      hintUsed = true;
      showStatus('提示：' + level.hint);
      status.classList.add('is-hint');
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

    // 打開結算畫面：過關顯示星星和獎勵，失敗顯示原因。
    function showResult(won, text) {
      result.hidden = false;
      result.classList.toggle('is-lost', !won);
      status.hidden = true;
      controls.hidden = true;
      resultTitle.textContent = won ? '過關！' : '失敗了';
      if (won) {
        const checks = [['過關', true], ['不看提示', !hintUsed], ['一次就過', failures === 0]];
        resultStars.innerHTML = starRow(earned, '這次拿到 ');
        resultChecks.innerHTML = checks.map(item => '<li class="' + (item[1] ? 'is-on' : '') + '">' + icon('star') + item[0] + '</li>').join('');
      } else {
        resultStars.innerHTML = '';
        resultChecks.innerHTML = '';
      }
      resultText.innerHTML = text;
      updateControls();
      const focusTarget = won && !nextLevel.hidden ? nextLevel : result.querySelector(won ? '[data-retry]' : '[data-hint-retry]');
      if (focusTarget && !focusTarget.disabled) focusTarget.focus({ preventScroll: true });
    }

    // 通關後只透過遊戲核心領獎一次，再通知呼叫端。
    async function win() {
      if (rewarded) return;
      rewarded = true;
      rewardPending = true;
      const completed = level.id;
      const before = shownPlays();
      showResult(true, '正在領取金幣……');
      let amount;
      try { amount = await window.Game.reward('minigameWin'); }
      catch (error) {
        rewardPending = false;
        if (destroyed) return;
        showStatus('過關！獎勵尚未領取：' + error.message);
        showResult(true, '過關了，但獎勵尚未領取：' + error.message);
        complete();
        return;
      }
      if (destroyed) return;
      rewardPending = false;
      const done = WIN_TEXT[completed] || WIN_TEXT[1];
      showStatus(amount > 0
        ? '+' + amount + ' 金幣：' + done
        : '過關！' + done + '今天的小遊戲金幣已領完。');
      playsCap = amount > 0 ? Math.max(0, before === null ? DAILY_WIN_LIMIT - 1 : before - 1) : 0;
      updatePlays();
      showResult(true, (amount > 0
        ? '<span class="dg-reward">' + icon('coin') + '+' + amount + ' 金幣</span><br>'
        : '今天的過關金幣已經領完，明天再來拿。<br>') + done);
      announceReward(amount);
      complete();
    }

    // 把模擬事件轉成蒸氣、灰塵和碎紙等粒子。
    function spawnParticles() {
      for (const event of world.events) {
        if (event.type === 'steam') {
          particles.push({ x: event.x * CELL + 2, y: event.y * CELL, vx: (hash(event.x, world.tick) % 7 - 3) * 0.05, vy: -0.35, life: 40, size: 2, color: event.color === 'coffee' ? colors.parchmentDark : colors.flower });
        } else if (event.type === 'thud') {
          shake = Math.max(shake, 4);
          for (let i = 0; i < 8; i++) particles.push({ x: event.x * CELL, y: event.y * CELL, vx: (i - 3.5) * 0.35, vy: -0.4 - (i % 3) * 0.2, life: 26, size: 1.5, color: colors.pathDark, gravity: 0.04 });
        } else if (event.type === 'death') {
          shake = Math.max(shake, event.who === 'me' || event.who === 'mate' ? 8 : 5);
          const color = event.death === 'burned' ? colors.ink : colors.parchment;
          for (let i = 0; i < 14; i++) particles.push({ x: event.x * CELL, y: event.y * CELL, vx: Math.cos(i) * (0.6 + i % 3 * 0.3), vy: Math.sin(i) * 0.8 - 0.6, life: 50, size: 2, color: i % 3 ? color : colors.gold, gravity: 0.03 });
        } else if (event.type === 'pull') {
          const pin = world.pins.find(item => item.id === event.id);
          const ring = pinGeometry(pin).ring;
          for (let i = 0; i < 8; i++) particles.push({ x: ring.x, y: ring.y, vx: Math.cos(i * 0.8) * 0.8, vy: Math.sin(i * 0.8) * 0.8, life: 18, size: 1.5, color: colors.gold });
        } else if (event.type === 'won') {
          for (let i = 0; i < 70; i++) particles.push({ x: 40 + hash(i, 1) % 240, y: -4 - hash(i, 2) % 60, vx: (hash(i, 3) % 9 - 4) * 0.08, vy: 0.6 + hash(i, 4) % 5 * 0.15, life: 240, size: 2, color: [colors.gold, colors.hp, colors.water, colors.sp, colors.flower][i % 5], spin: true });
        }
      }
      world.events.length = 0;
    }

    // 畫玩家與組員：沒喝到咖啡會發抖結霜，喝到後冒熱氣。
    function paintHumans(now) {
      for (const human of world.humans) {
        const centerX = (human.x + human.w / 2) * CELL;
        const feetY = (human.y + human.h) * CELL;
        const avatar = human.who === 'me'
          ? (window.Game.get().avatar || window.DEFAULT_AVATAR)
          : MATE_AVATAR;
        const warm = human.drank > 0;
        const won = world.result === 'won';
        const since = world.tick - human.deathTick;
        let offsetX = 0;
        let offsetY = 0;
        if (!human.alive) offsetX = since < 30 ? Math.round(Math.sin(now / 25) * 2) : 0;
        else if (won) offsetY = -Math.round(Math.abs(Math.sin(now / 120 + human.x)) * 6);
        else if (!warm) offsetX = Math.floor(now / 70) % 2 ? 0.5 : -0.5;
        if (!(human.alive === false && human.death === 'caught' && since > 20)) {
          window.drawAvatar(ctx, avatar, centerX + offsetX, feetY + offsetY, AVATAR_SCALE, 0, 'down');
        }
        const headY = feetY + offsetY - 22;
        if (!human.alive) {
          paintHumanDeath(human, centerX, feetY, headY, since, now);
          continue;
        }
        if (!warm) {
          const frost = Math.floor(now / 200) % 3;
          pixel(ctx, centerX - 10, headY + 4 + frost, 1.5, 1.5, colors.water);
          pixel(ctx, centerX + 9, headY + 8 - frost, 1.5, 1.5, colors.flower);
          pixel(ctx, centerX - 8, headY - 2, 1, 1, colors.flower);
        } else {
          const puff = Math.floor(now / 110 + human.x) % 6;
          pixel(ctx, centerX - 3, headY - 3 - puff, 2, 2, colors.flower);
          pixel(ctx, centerX + 3, headY - 1 - (puff + 3) % 6, 1.5, 1.5, colors.parchment);
          if (world.tick - human.sip < 10) {
            pixel(ctx, centerX + 7, headY + 2, 4, 3, colors.hp);
            pixel(ctx, centerX + 6, headY + 1, 2, 2, colors.hp);
            pixel(ctx, centerX + 9, headY + 1, 2, 2, colors.hp);
          }
        }
      }
    }

    // 人物失敗時：燒焦冒煙、被抓走、被砸暈或結成冰塊。
    function paintHumanDeath(human, centerX, feetY, headY, since, now) {
      if (human.death === 'burned') {
        for (let i = 0; i < 18; i++) pixel(ctx, centerX - 7 + hash(i, 1) % 14, feetY - 22 + hash(i, 2) % 20, 2, 2, colors.ink);
        const smoke = (since * 0.4) % 12;
        pixel(ctx, centerX - 2, headY - smoke, 3, 3, colors.stone);
        pixel(ctx, centerX + 3, headY - (smoke + 6) % 12, 2, 2, colors.stone);
      } else if (human.death === 'crushed') {
        for (let i = 0; i < 3; i++) {
          const angle = now / 200 + i * 2.1;
          pixel(ctx, centerX + Math.cos(angle) * 9, headY - 4 + Math.sin(angle) * 3, 2, 2, colors.yellow);
        }
      } else if (human.death === 'caught') {
        if (since < 20) pixel(ctx, centerX - 2, headY - 8, 4, 6, colors.hp);
      }
    }

    // 失敗時若是沒喝到咖啡，就把小人包進一大塊冰裡。
    function paintFrozen(now) {
      for (const human of world.humans) {
        if (!human.alive) continue;
        const x = human.x * CELL - 4;
        const y = human.y * CELL - 3;
        const width = human.w * CELL + 8;
        const height = human.h * CELL + 3;
        const grow = Math.min(1, (world.tick - world.resultTick) / 30);
        ctx.globalAlpha = 0.55;
        pixel(ctx, x, y + height * (1 - grow), width, height * grow, colors.water);
        ctx.globalAlpha = 1;
        pixel(ctx, x, y + height * (1 - grow), width, 1, colors.flower);
        pixel(ctx, x + 2, y + height * (1 - grow) + 2, 1, height * grow - 4, colors.flower);
        if (grow === 1) pixel(ctx, x + width - 5, y + 4 + Math.floor(now / 300) % 2, 2, 2, colors.flower);
      }
    }

    // 繪製並推進粒子。
    function paintParticles() {
      particles = particles.filter(item => item.life > 0);
      for (const item of particles) {
        item.x += item.vx;
        item.y += item.vy;
        item.vy += item.gravity || 0;
        item.life--;
        const size = item.spin && item.life % 20 < 10 ? item.size / 2 : item.size;
        pixel(ctx, item.x, item.y, size, item.size, item.color);
      }
    }

    // 主繪圖迴圈：固定每秒 60 步模擬，再畫出整個場景。
    function draw(now) {
      if (destroyed) return;
      animation = requestAnimationFrame(draw);
      if (!world) return;
      const delta = Math.min(100, now - (lastTime || now));
      lastTime = now;
      carry += delta;
      while (carry >= 1000 / 60) {
        stepWorld(world);
        carry -= 1000 / 60;
      }
      spawnParticles();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.imageSmoothingEnabled = false;
      const jolt = shake > 0 ? Math.round(Math.sin(now / 20) * shake) : 0;
      shake = Math.max(0, shake - 0.3);
      ctx.drawImage(backdrop, jolt * ART_SCALE / 2, 0);
      ctx.setTransform(ART_SCALE, 0, 0, ART_SCALE, jolt * ART_SCALE / 2, 0);
      paintCells(ctx, world, now);
      for (const book of world.books) paintBook(ctx, book);
      for (const monster of world.creatures) paintMonster(ctx, monster, world, now);
      paintHumans(now);
      for (const pin of world.pins) paintPin(ctx, pin, pin.id === hoverPin);
      if (world.result === 'lost' && world.reason.indexOf('stuck-coffee') === 0 || world.reason === 'no-coffee') paintFrozen(now);
      paintParticles();
      if (world.result === 'lost') {
        ctx.globalAlpha = Math.min(0.25, (world.tick - world.resultTick) / 120);
        pixel(ctx, 0, 0, BOARD_WIDTH, BOARD_HEIGHT, colors.roofDark);
        ctx.globalAlpha = 1;
      }
      updateHud();
      handleResult();
    }

    // 模擬分出勝負時算星星、存紀錄，再打開結算畫面。
    function handleResult() {
      if (!world.result || endShown === world.result) return;
      const elapsed = world.tick - world.resultTick;
      if (world.result === 'won' && elapsed >= 20) {
        endShown = 'won';
        earned = 1 + (hintUsed ? 0 : 1) + (failures === 0 ? 1 : 0);
        saveStars(level.id, earned);
        win();
      } else if (world.result === 'lost' && elapsed >= 30) {
        endShown = 'lost';
        failures++;
        const text = loseText(world.reason, level);
        showStatus(text);
        showResult(false, text);
      }
    }

    // 換算點擊位置到邏輯像素，找出最近的插銷。
    function pinAt(event) {
      if (!world) return 0;
      const rect = canvas.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width * BOARD_WIDTH;
      const y = (event.clientY - rect.top) / rect.height * BOARD_HEIGHT;
      let best = 0;
      let bestDistance = 14;
      for (const pin of world.pins) {
        if (pin.state !== 'in') continue;
        const geometry = pinGeometry(pin);
        const ringDistance = Math.hypot(x - geometry.ring.x, y - geometry.ring.y) - 4;
        const shaft = geometry.shaft;
        const dx = Math.max(shaft.x - x, 0, x - (shaft.x + shaft.w));
        const dy = Math.max(shaft.y - y, 0, y - (shaft.y + shaft.h));
        const distance = Math.min(ringDistance, Math.hypot(dx, dy) + 2);
        if (distance < bestDistance) {
          best = pin.id;
          bestDistance = distance;
        }
      }
      return best;
    }

    // 點畫布上的插銷就拔掉它。
    function clickBoard(event) {
      const id = pinAt(event);
      if (id) pull(id);
    }

    // 滑鼠移到插銷上時讓拉環發亮。
    function hoverBoard(event) {
      hoverPin = pinAt(event);
    }

    // 鍵盤 1～5 拔插銷，R 重新開始，H 看提示。
    function handleKey(event) {
      if (!world) return;
      const id = Number(event.key);
      if (id >= 1 && id <= 5) {
        pull(id);
        event.preventDefault();
      } else if (event.key === 'r' || event.key === 'R') {
        if (rewardPending) return;
        if (!world.result && world.pins.some(pin => pin.state !== 'in')) failures++;
        selectLevel(level.id, false);
      } else if (event.key === 'h' || event.key === 'H') {
        showHint();
      }
    }

    // 所有按鈕都在這裡分派：關卡卡片、插銷、提示、重來、下一關和選單。
    function handleClick(event) {
      const button = event.target.closest('button');
      if (!button || button.disabled || !root.contains(button)) return;
      if (button.dataset.selectLevel) selectLevel(Number(button.dataset.selectLevel), true);
      else if (button.dataset.pin) pull(Number(button.dataset.pin));
      else if (button.hasAttribute('data-retry')) {
        if (world && !world.result && world.pins.some(pin => pin.state !== 'in')) failures++;
        selectLevel(level.id, false);
      }
      else if (button.hasAttribute('data-next-level')) selectLevel(level.id + 1, true);
      else if (button.hasAttribute('data-hint')) showHint();
      else if (button.hasAttribute('data-hint-retry')) {
        selectLevel(level.id, false);
        showHint();
      }
      else if (button.hasAttribute('data-menu')) showLevelMenu();
    }

    for (const card of el.querySelectorAll('[data-select-level]')) {
      const def = LEVELS.find(item => item.id === Number(card.dataset.selectLevel));
      paintThumbnail(card.querySelector('.dg-thumb'), def);
    }
    renderCards();
    updatePlays();
    root.addEventListener('click', handleClick);
    canvas.addEventListener('click', clickBoard);
    canvas.addEventListener('pointermove', hoverBoard);
    el.addEventListener('keydown', handleKey);
    animation = requestAnimationFrame(draw);

    return function unmountMinigame() {
      destroyed = true;
      cancelAnimationFrame(animation);
      window.clearTimeout(toastTimer);
      root.removeEventListener('click', handleClick);
      canvas.removeEventListener('click', clickBoard);
      canvas.removeEventListener('pointermove', hoverBoard);
      el.removeEventListener('keydown', handleKey);
      el.innerHTML = '';
    };
  }

  window.mountMinigame = mountMinigame;
})();
