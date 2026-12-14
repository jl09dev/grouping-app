(function () {
  // 素材代號（之後換成手繪素材時，在 game/tiles.js 實作同名代號即可，沒有實作的代號沿用下方色塊畫法）：
  // TILES.draw(ctx, 'grass' | 'path' | 'path-edge', x, y, 1, worldX)：x, y 是 16×16 格子的左上角，worldX 是未扣鏡頭的世界 x。
  // TILES.drawObject(ctx, 代號, x, y, 1, frame)：x, y 是物件底部中央；畫好回傳 true。
  //   'board-task' 任務告示牌、'house-submit' 繳交處、'house-wardrobe' 換裝屋、'arcade' 遊戲機、
  //   'tree' 樹、'bush' 草叢、'pond' 池塘、'rocks' 石頭、'gate' 路段拱門、'flowerbed' 花圃。
  // 座標單位都是世界像素：整個地圖高 180、每個路段寬 320；畫面會依螢幕大小整數倍放大。
  const zones = window.STAGES;
  const W = 320, H = 180, ground = 120, zoneWidth = 320;
  const avatarScale = 1.75, avatarHeight = 16*avatarScale;
  const palette = {
    grass:'#8CC56B', shade:'#5E9E4B', leaf:'#3F7A3A', path:'#E8D7A8', edge:'#CDB67E',
    wood:'#A0643C', dark:'#6B3F24', roof:'#C9503A', roofDark:'#8E3324', stone:'#B8B2A7',
    water:'#5BB4D9', flower:'#F4E04D', paper:'#F6E7C1', ink:'#3B2615', white:'#F6F6F6',
    gold:'#FFD45C', night:'#4B3F72', sp:'#6CC48B'
  };

  // 建立街道、控制器與任務面板。
  function mountStreet(el, api) {
    const game = window.Game;
    el.innerHTML = [
      '<div class="street-frame"><canvas class="street-world" width="320" height="180" tabindex="0" aria-label="分組小鎮街道"></canvas>',
      '<div class="street-hud"><div class="hud-player"><canvas width="24" height="24" aria-hidden="true"></canvas><div><strong data-player></strong></div></div>',
      '<div class="hud-chapter"><span><i class="coin" aria-hidden="true"></i> <strong data-coins></strong></span><span data-chapter></span></div></div>',
      '<div class="street-message pixel-panel" hidden><canvas width="16" height="16" aria-hidden="true"></canvas><div><strong data-speaker></strong><div data-line></div></div></div>',
      '<div class="street-toolbar"><div class="inventory" aria-label="道具欄"></div><div class="street-tool-buttons"><button type="button" class="btn-secondary" data-street="wardrobe">換裝屋</button><button type="button" class="btn-secondary" data-street="summary">全組分工</button><button type="button" class="btn-secondary" data-street="help">求助</button></div></div>',
      '<p class="street-keys" aria-hidden="true"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> 或方向鍵移動・<kbd>空白鍵</kbd> 互動</p>',
      '<div class="street-controls"><div class="dpad" aria-label="方向鍵">',
      '<button class="btn-secondary" data-dir="up" aria-label="向上">▲</button><button class="btn-secondary" data-dir="left" aria-label="向左">◀</button>',
      '<button class="btn-secondary" data-dir="down" aria-label="向下">▼</button><button class="btn-secondary" data-dir="right" aria-label="向右">▶</button></div>',
      '<div class="street-actions"><button class="btn-secondary" data-street="back" aria-label="取消">B</button><button class="btn-primary" data-street="use" aria-label="互動">A</button></div></div>',
      '<p class="street-hint pixel-panel" role="status" hidden></p></div><div class="street-overlay" hidden><section class="pixel-panel street-panel" role="dialog" aria-label="街道面板"></section></div>'
    ].join('');
    const frame = el.querySelector('.street-frame');
    const canvas = el.querySelector('.street-world'), output = canvas.getContext('2d');
    const ctx = output;
    // scale：一個世界像素在螢幕上的 CSS 像素；viewW、viewH：畫面看得到的世界範圍；cameraY：畫面頂端的世界座標。
    let scale=3, ratio=1, viewW=W, viewH=H, cameraY=0, cssWidth=0, cssHeight=0;
    // 依螢幕大小整數倍放大地圖，手機約看到半個路段，鏡頭跟著小人左右移動。
    function resize() {
      const width = frame.clientWidth, height = frame.clientHeight;
      if (!width || !height) return;
      if (width >= 600) {
        // 電腦版：至少看到約 250×170 的世界，屋頂、道路和下方花圃都在畫面裡。
        scale = Math.max(2,Math.floor(Math.min(width/250,height/170)));
      } else {
        scale = Math.max(2,Math.floor(height/H),Math.floor(width/240));
        while (scale>2 && height/scale<130) scale--;
      }
      ratio = window.devicePixelRatio || 1;
      cssWidth = width; cssHeight = height;
      viewW = width/scale; viewH = height/scale;
      canvas.width=Math.round(width*ratio);
      canvas.height=Math.round(height*ratio);
      output.imageSmoothingEnabled=false;
    }
    // 把世界座標換成街道框內的 CSS 像素。
    function toScreen(x,y) { return {x:(x-camera)*scale,y:(y-cameraY)*scale}; }
    // 量出上方 HUD 與下方工具列的高度，讓路面落在中間看得到的區域。
    function usableArea() {
      const frameBox = frame.getBoundingClientRect();
      const hudBox = el.querySelector('.street-hud').getBoundingClientRect();
      const bars = [...el.querySelectorAll('.street-toolbar,.street-controls,.street-keys')].map(item=>item.getBoundingClientRect()).filter(box=>box.height);
      const top = hudBox.bottom-frameBox.top;
      const bottom = bars.length ? Math.min(...bars.map(box=>box.top))-frameBox.top : cssHeight;
      return {top:Math.max(0,top),bottom:Math.max(top+1,bottom)};
    }
    const panel = el.querySelector('.street-panel'), overlay = el.querySelector('.street-overlay');
    const message = el.querySelector('.street-message'), hint = el.querySelector('.street-hint');
    const held = new Set(), pointers = new Map();
    let panelType = '', animation, last = 0, now = 0, positionSaved = 0;
    let direction = 'down', moving = false, camera = 0;
    let dialog = null, handoff = null, effect = null, mood = '', lastHint = '', delivering = false, mounted = true;
    let closeModule=null, shopTab='avatar', mascotBusy=false, minigameAward=0;
    const transitions = new Set();
    const pendingChecks = new Map();
    const stored = game.get().pos;
    const position = {x:stored.x || 34,y:stored.y || ground};
    const pet = {x:220,y:133,followUntil:0};
    game.get().street ??= {food:0,hunger:0,mood:65,delivered:{}};
    const journey = game.get().street;
    const rewardKey = key => (game.get().streetRun || 0)+':'+key;
    const firstX = chapter()*zoneWidth;
    if (position.x<firstX+10 || position.x>firstX+zoneWidth-12) position.x=firstX+38;
    pet.x=firstX+215;
    game.save();

    // 讀取小組進度及對應的路段。
    function chapter() {
      const state = api.state();
      if(handoff)return Math.max(0,zones.findIndex(zone=>zone.id===handoff.stage));
      return state.stage === null ? zones.length - 1 : Math.max(0,zones.findIndex(z => z.id === state.stage));
    }

    // 在整數像素上畫實心方格。
    function rect(x,y,w,h,color) {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x)-camera,Math.round(y),w,h);
    }
    // 先試 B 的素材包；沒有對應素材時回傳 false，改用色塊畫法。
    function art(name,x,y,frame=0) {
      const tiles = window.TILES;
      if (!tiles || typeof tiles.drawObject!=='function') return false;
      try { return tiles.drawObject(ctx,name,x-camera,y,1,frame)===true; } catch (_) { return false; }
    }
    // 以 (x, y) 為原點放大 k 倍畫一組色塊，讓物件和放大的小人比例一致。
    function zoomed(x,y,k,draw) {
      const saved = camera;
      ctx.save();
      ctx.translate(Math.round(x)-camera,Math.round(y));
      ctx.scale(k,k);
      camera = 0;
      try { draw(); } finally { camera = saved; ctx.restore(); }
    }

    // 畫小鎮的樹冠、樹幹和右下陰影。
    function tree(x,y) {
      if (art('tree',x+11,y+23)) return;
      rect(x+5,y+18,23,5,palette.shade);
      rect(x+9,y+8,6,15,palette.ink);
      rect(x+10,y+9,3,13,palette.wood);
      rect(x+3,y,17,15,palette.ink);
      rect(x,y+4,23,8,palette.ink);
      rect(x+4,y+1,15,13,palette.leaf);
      rect(x+1,y+5,21,6,palette.leaf);
      rect(x+5,y+2,8,3,palette.shade);
      rect(x+14,y+3,3,2,palette.grass);
    }

    // 畫有招牌的小房子：kind 決定屋頂顏色與門口裝飾。
    function house(x,y,width,kind) {
      if (art(kind==='submit'?'house-submit':'house-wardrobe',x+width/2,y+46)) return;
      const roof = kind==='submit' ? palette.roof : palette.night;
      const roofDark = kind==='submit' ? palette.roofDark : palette.ink;
      rect(x+4,y+44,width,5,palette.shade);
      rect(x,y+14,width,32,palette.ink);
      rect(x+2,y+16,width-4,28,palette.paper);
      for (let i=0;i<6;i++) rect(x+2,y+20+i*5,width-4,1,palette.edge);
      if (kind==='submit') { rect(x+width-18,y-2,8,12,palette.ink); rect(x+width-17,y-1,6,10,palette.stone); }
      for (let row=0;row<6;row++) {
        rect(x-6+row*3,y+12-row*3,width+12-row*6,3,row%2?roof:roofDark);
      }
      rect(x-6,y+14,width+12,2,palette.ink);
      const door = x+width/2;
      for (const wx of [x+7,x+width-21]) {
        rect(wx,y+22,14,11,palette.dark);
        rect(wx+2,y+24,10,7,palette.water);
        rect(wx+6,y+24,2,7,palette.paper);
        rect(wx-1,y+33,16,2,palette.wood);
      }
      rect(door-8,y+27,16,19,palette.dark);
      rect(door-6,y+29,12,17,palette.wood);
      rect(door+3,y+37,2,2,palette.gold);
      rect(door-10,y+46,20,3,palette.stone);
      if (kind==='submit') {
        rect(door+12,y+34,8,12,palette.ink); rect(door+13,y+35,6,5,palette.roof); rect(door+15,y+40,2,6,palette.ink);
      } else {
        rect(door+12,y+38,6,8,palette.ink); rect(door+13,y+39,4,6,palette.flower); rect(door-19,y+38,6,8,palette.ink); rect(door-18,y+39,4,6,palette.roof);
      }
    }

    // 每個路段的房子位置；互動點在門口。
    function layout(i) {
      const x = i*zoneWidth;
      return {board:{x:x+62,y:100},submit:{x:x+124,w:76},wardrobe:{x:x+228,w:68},arcade:{x:x+102,y:98}};
    }

    // 畫每段街景的地磚、草、花和建築。
    function landscape() {
      const top = Math.floor(cameraY/16)*16, bottom = cameraY+viewH;
      const min = Math.max(0,Math.floor(camera/16));
      const max = Math.min(zoneWidth*zones.length/16,Math.ceil((camera+viewW)/16));
      const tiles = window.TILES && typeof window.TILES.draw==='function' ? window.TILES : null;
      for (let tile=min;tile<max;tile++) {
        const x = tile*16;
        for (let y=top;y<bottom;y+=16) {
          const kind = y>=80 && y<144 ? (y===80||y===128?'path-edge':'path') : 'grass';
          try { if (tiles && tiles.draw(ctx,kind,x-camera,y,1,x)===true) continue; } catch (_) {}
          if (kind!=='grass') {
            rect(x,y,16,16,palette.path);
            if (y===80) rect(x,y,16,2,palette.edge);
            if (y===128) rect(x,y+14,16,2,palette.edge);
            rect(x+((tile*9+y)%12),y+8,2,1,palette.edge);
            if ((tile+y/16)%7===0) rect(x+3,y+4,3,2,palette.stone);
          } else {
            rect(x,y,16,16,palette.grass);
            rect(x+(tile*7+y)%13,y+9,3,1,palette.shade);
            rect(x+(tile*5+y)%11,y+3,1,2,palette.shade);
            if ((tile+y)%5===0) rect(x+6,y+4,2,2,(tile%2)?palette.flower:palette.white);
          }
        }
      }
      zones.forEach((zone,i) => {
        const x = i*zoneWidth;
        if (x>camera+viewW || x+zoneWidth<camera) return;
        const spot = layout(i);
        house(spot.submit.x,30,spot.submit.w,'submit');
        house(spot.wardrobe.x,30,spot.wardrobe.w,'wardrobe');
        tree(x+300,46); tree(x+8,150); tree(x+96,150); tree(x+200,152);
        if (!art('flowerbed',x+152,160)) for (let k=0;k<5;k++) { rect(x+140+k*6,156,4,4,k%2?palette.roof:palette.flower); rect(x+141+k*6,160,2,2,palette.leaf); }
        if ((i%2)===0) {
          if (!art('pond',x+262,173)) {
            rect(x+230,157,63,18,palette.shade);
            rect(x+232,159,59,14,palette.water);
            rect(x+236,162,12,1,palette.white);rect(x+262,167,9,1,palette.white);
          }
        } else if (!art('rocks',x+252,167)) {
          for (let k=0;k<5;k++) rect(x+222+k*12,158,10,9,palette.stone);
        }
        if (i>0 && !art('gate',x,92)) {
          rect(x-8,76,17,4,palette.dark);
          rect(x-8,76,3,16,palette.wood);rect(x+6,76,3,16,palette.wood);
        }
      });
    }

    // 畫任務牌、待辦牌、交付箱和吉祥物。
    function prop(point) {
      const {x,y,kind} = point;
      if (kind === 'pet') { drawPet(x,y); return; }
      if (kind === 'arcade') {
        if (art('arcade',x,y)) return;
        zoomed(x,y,1.4,()=>{
          rect(-11,-28,22,28,palette.ink);rect(-9,-26,18,24,palette.night);
          rect(-7,-23,14,12,palette.ink);rect(-5,-21,10,8,palette.water);
          rect(-3,-18,2,2,palette.gold);rect(1,-16,3,1,palette.white);
          rect(-9,-9,18,4,palette.roof);rect(-5,-10,2,3,palette.ink);
          rect(3,-8,2,2,palette.gold);
        });
        return;
      }
      if (kind === 'shop') return;
      if (kind === 'submit') {
        const delivering = effect?.kind==='delivery' && now-effect.since<560;
        if (delivering && Math.floor((now-effect.since)/100)%2) rect(x-10,y-21,20,19,palette.gold);
        return;
      }
      if (art('board-task',x,y,kind==='setup'?1:0)) return;
      zoomed(x,y,1.5,()=>{
        rect(-8,-15,3,15,palette.dark); rect(5,-15,3,15,palette.dark);
        rect(-12,-25,24,16,palette.ink);
        rect(-10,-23,20,12,palette.wood);
        rect(-7,-22,6,8,palette.paper); rect(1,-22,6,6,palette.white);
        rect(-6,-20,4,1,palette.dark); rect(-6,-18,3,1,palette.dark); rect(2,-20,4,1,palette.dark);
        rect(-5,-23,2,2,palette.roof); rect(3,-23,2,2,palette.roof);
        if (kind==='setup') rect(-1,-29,2,3,palette.gold);
      });
    }

    // 以目前章節畫出四階段的吉祥物。
    function drawPet(x,y) {
      const form = petForm(), sway = Math.floor(now/150)%2;
      if (art('pet',x,y,form*2+sway)) { zoomed(x,y,1.5,()=>drawPetAccessory(0,0,[11,9,11,12][form])); return; }
      zoomed(x,y,1.6,()=>drawPetShape(0,0));
    }
    // 目前吉祥物的型態：0 是蛋，1 到 3 依章節長大。
    function petForm() {
      return handoff ? chapter() : Math.max(0,window.MASCOT.forms.findIndex(form=>form.id===api.state().mascot));
    }
    // 吉祥物本體，座標以腳底為原點。
    function drawPetShape(x,y) {
      const form = petForm(), sway = Math.floor(now/150)%2;
      if (form===0) {
        rect(x-4,y-9,8,8,palette.ink); rect(x-3,y-8,6,6,palette.paper);
        rect(x-2,y-7,2,2,palette.gold); rect(x+1,y-5,1,1,palette.wood);
        drawPetAccessory(x,y,8);return;
      }
      const size = 6+form*2;
      rect(x-size/2-1,y-size-1,size+2,size,palette.ink);
      rect(x-size/2,y-size,size,size-2,[palette.paper,palette.gold,palette.sp,palette.flower][form]);
      rect(x-2,y-size+3,1,1,palette.ink); rect(x+2,y-size+3,1,1,palette.ink);
      rect(x,y-size+5,2,2,palette.roof);
      rect(x-4,y-2,2,sway?2:1,palette.dark);rect(x+2,y-2,2,sway?1:2,palette.dark);
      if (form===3) { rect(x-8,y-9,2,5,palette.gold); rect(x+6,y-9,2,5,palette.gold); }
      drawPetAccessory(x,y,size);
    }

    // 配件一律讀取小組目前保存的款式，連蛋型態也能穿戴。
    function drawPetAccessory(x,y,size){
      const id=api.state().mascotAccessory;
      if(id==='pet-ribbon'){
        rect(x-6,y-size-3,5,4,palette.roofDark);rect(x+1,y-size-3,5,4,palette.roofDark);
        rect(x-5,y-size-2,3,2,palette.roof);rect(x+2,y-size-2,3,2,palette.roof);
        rect(x-1,y-size-2,2,2,palette.gold);
      }else if(id==='pet-cap'){
        rect(x-5,y-size-5,9,5,palette.ink);rect(x-4,y-size-4,7,3,palette.water);
        rect(x-6,y-size,13,2,palette.night);
      }else if(id==='pet-scarf'){
        rect(x-size/2-1,y-5,size+2,3,palette.roofDark);
        rect(x-size/2,y-5,size,2,palette.roof);rect(x+2,y-3,3,5,palette.roof);
      }
    }

    // 每個路段都有告示牌、繳交處、換裝屋與遊戲機；認領前也能換裝和玩遊戲。
    function points() {
      const spot = layout(chapter());
      const doorY = 93;
      const amenities=[{x:spot.arcade.x,y:spot.arcade.y,kind:'arcade',label:'遊戲機',sign:'遊戲機',top:spot.arcade.y-46},
        {x:spot.wardrobe.x+spot.wardrobe.w/2,y:doorY,kind:'shop',label:'換裝屋',sign:'換裝屋・寵物零食',top:57}];
      if (api.state().step === 'A') return amenities.concat([{x:spot.board.x,y:spot.board.y,kind:'setup',label:'任務告示牌',sign:'任務告示牌・認領',top:spot.board.y-48},{x:pet.x,y:pet.y,kind:'pet',label:'餵吉祥物',reach:34}]);
      if (api.state().stage === null) return amenities;
      return amenities.concat([
        {x:spot.board.x,y:spot.board.y,kind:'todo',label:'任務告示牌',sign:'任務告示牌・待辦',top:spot.board.y-48},
        {x:spot.submit.x+spot.submit.w/2,y:doorY,kind:'submit',label:'繳交處',sign:'繳交處',top:57},
        {x:pet.x,y:pet.y,kind:'pet',label:'餵吉祥物',reach:34}
      ]);
    }

    // 同一段的組員分配不同散步位置，兩人相隔至少兩格。
    function actors() {
      const state = api.state();
      const visible = zones[chapter()].id;
      const counts = new Map();
      return state.members.flatMap((member,i) => {
        if (member.id==='me') return [];
        const areas = state.tasks.filter(t=>state.assignments[t.id]===member.id).map(t=>t.stage);
        const zone = zones.findIndex(z=>z.id===(areas.includes(visible)?visible:areas[0]));
        if (zone < 0) return [];
        const slot = counts.get(zone) ?? 0;
        counts.set(zone,slot+1);
        const beat = now/1000+i;
        return [{kind:'npc',member,label:member.name,x:zone*zoneWidth+116+slot*44+Math.sin(beat)*5,y:139+(slot%2)*8,face:Math.cos(beat)>0?'right':'left'}];
      });
    }

    // 在螢幕座標畫文字牌（字級固定，不跟著地圖放大），重疊時往上移。
    function drawPlates(plates) {
      const placed = [];
      ctx.setTransform(ratio,0,0,ratio,0,0);
      ctx.font = '600 13px "Noto Sans TC",system-ui,sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const plate of plates) {
        const at = toScreen(plate.x,plate.y);
        if (at.x<-20 || at.x>cssWidth+20) continue;
        const width = Math.ceil(ctx.measureText(plate.text).width)+14, height = 22;
        const x = Math.max(2,Math.min(cssWidth-width-2,Math.round(at.x-width/2)));
        let y = Math.round(at.y-height);
        while (placed.some(box=>x<box.x+box.width+2 && x+width+2>box.x && y<box.y+height+2 && y+height+2>box.y)) y-=height+2;
        placed.push({x,y,width});
        ctx.fillStyle = palette.ink; ctx.fillRect(x,y,width,height);
        ctx.fillStyle = plate.active ? palette.gold : plate.dark ? palette.ink : palette.paper;
        ctx.fillRect(x+2,y+2,width-4,height-4);
        ctx.fillStyle = plate.dark && !plate.active ? palette.paper : palette.ink;
        ctx.fillText(plate.text,x+width/2,y+height/2+1);
      }
    }

    // 只挑選玩家能碰到的最近互動點；建築和吉祥物優先，附近沒有才找組員對話，組員不會擋住門口。
    function nearest() {
      const reach = candidates => {
        let best = null, distance = Infinity;
        for (const point of candidates) {
          if (Math.floor(point.x/zoneWidth)!==chapter()) continue;
          const difference = Math.hypot(point.x-position.x,point.y-position.y);
          if (difference < (point.reach || 25) && difference < distance) { best=point; distance=difference; }
        }
        return best;
      };
      return reach(points()) || (api.state().step==='B' && api.state().stage!==null ? reach(actors()) : null);
    }

    // 只替換自己的街道外觀，頭像、移動和交接使用相同的角色圖。
    function streetAvatar(id) {
      return id === 'me' && api.playerLook ? api.playerLook : window.memberAvatar(id);
    }

    // 更新 HUD、貨幣和飼料格。
    function hud() {
      const state = api.state(), active = state.stage!==null;
      el.querySelector('[data-player]').textContent = '你 · '+state.role;
      el.querySelector('[data-coins]').textContent = game.get().coins;
      el.querySelector('[data-chapter]').textContent = active ? '第 '+(chapter()+1)+' 章：'+zones[chapter()].name : '專案完成';
      el.querySelector('.inventory').innerHTML = '<span class="selected" title="寵物飼料"><i class="feed-icon" aria-hidden="true"></i><span>飼料 '+journey.food+'</span></span>';
      const head = el.querySelector('.hud-player canvas').getContext('2d');
      head.clearRect(0,0,24,24);
      window.drawAvatar(head,streetAvatar('me'),12,21);
    }

    // 儲存玩家位置。
    function savePosition() {
      game.get().pos = {x:position.x,y:position.y};
      game.save();
    }

    // 關閉街道上的小面板。
    function closePanel() {
      unmountModule();
      panelType = '';
      overlay.hidden = true;
      overlay.classList.remove('street-module-overlay');
      canvas.focus({preventScroll:true});
      held.clear();
    }

    // 讀取中與認領中都能離開告示牌，已儲存的分工由小組共用。
    const setupHeader = '<header class="row"><h2>任務告示牌</h2><button type="button" class="btn-ghost" data-street="back">返回</button></header>';

    // 打開面板，任務看板沿用原有的表單。
    async function openPanel(type) {
      unmountModule();
      savePosition();
      panelType = type;
      overlay.hidden = false;
      overlay.classList.toggle('street-module-overlay',type==='arcade'||type==='shop');
      held.clear();pointers.clear();
      if(type==='arcade'||type==='shop'){openModule(type);return;}
      if(type==='setup'){
        panel.innerHTML=setupHeader+'<p role="status">正在讀取任務…</p>';
        await api.prepare();
        if(!mounted||panelType!==type)return;
      }
      refresh();
      panel.scrollTop = 0;
    }

    // 關閉遊戲或商店零件，避免離開後仍有鍵盤監聽與動畫。
    function unmountModule(){
      const close=closeModule;closeModule=null;
      if(typeof close==='function')close();
      minigameAward=0;
    }
    // 遊戲本身負責發獎，街道只讀取此次成功的領獎事件。
    function rewardReceived(event){
      if(panelType==='arcade'&&event.detail.type==='minigameWin')minigameAward=event.detail.amount;
    }
    // 建立全螢幕容器；一般街道刷新不會重設正在玩的關卡。
    function openModule(type){
      panel.innerHTML='<header class="row street-module-header"><h2>'+ (type==='arcade'?'遊戲機':'換裝屋') +'</h2><button type="button" class="btn-secondary" data-street="back">離開</button></header>'+
        (type==='shop'?'<div class="row" aria-label="換裝屋分類"><button type="button" class="btn-secondary" data-street="shop-avatar">小人換裝</button><button type="button" class="btn-secondary" data-street="shop-mascot">吉祥物配件</button><button type="button" class="btn-secondary" data-street="shop-snack">寵物零食</button></div>':'')+
        '<div class="street-module-body"></div>';
      if(type==='shop'){shopTab='avatar';renderShop();}
      else{
        const body=panel.querySelector('.street-module-body');
        if(typeof window.mountMinigame!=='function')body.textContent='遊戲機維修中';
        else closeModule=window.mountMinigame(body,()=>{
          if(!mounted||panelType!=='arcade')return;
          const amount=minigameAward;minigameAward=0;
          if(amount)api.toast('+'+amount+' 金幣：小遊戲過關');
          else if(body.querySelector('.deadline-status')?.textContent.includes('尚未領取'))api.toast('過關獎勵尚未領取，重新整理後重試');
          else api.toast('今天的小遊戲金幣已經領完了，明天再來！');
        });
      }
      panel.scrollTop=0;
      panel.querySelector('[data-street="back"]').focus({preventScroll:true});
    }
    // 保留原商店的試穿與購買流程，另提供全組吉祥物配件頁。
    function renderShop(){
      unmountModule();
      const body=panel.querySelector('.street-module-body');
      for(const button of panel.querySelectorAll('[data-street^="shop-"]'))button.setAttribute('aria-pressed',String(button.dataset.street==='shop-'+shopTab));
      if(shopTab==='avatar'){
        if(typeof window.mountShop==='function')closeModule=window.mountShop(body);
        else body.textContent='商店整理中';
      }else if(shopTab==='snack')renderSnacks();
      else renderMascotShop();
    }
    // 寵物零食：目前的飼料由完成待辦取得，在這裡直接餵吉祥物。
    function renderSnacks(){
      if(panelType!=='shop'||shopTab!=='snack')return;
      panel.querySelector('.street-module-body').innerHTML='<h3>寵物零食</h3><p>你有 '+journey.food+' 份飼料。</p><p>在任務告示牌勾完一項待辦，就能拿到 1 份飼料。</p><p>吉祥物飽足度 '+journey.hunger+' / 100・心情 '+journey.mood+' / 100</p><button type="button" class="btn-primary" data-street="feed" '+(journey.food?'':'disabled')+'>餵吉祥物 1 份</button>';
    }
    // 只重新繪製配件區，保留原商店的預覽與操作狀態。
    function renderMascotShop(){
      if(panelType!=='shop'||shopTab!=='mascot')return;
      const current=api.state().mascotAccessory;
      panel.querySelector('.street-module-body').innerHTML='<h3>吉祥物配件</h3><p>金幣 '+game.get().coins+'</p><p>目前配件：'+api.esc(window.MASCOT.accessories.find(item=>item.id===current)?.name || '不戴')+'</p>'+window.MASCOT.accessories.map(item=>{
        const owns=game.get().owned.includes(item.id)||!item.price;
        return '<article class="card"><h3>'+api.esc(item.name)+'</h3><p>'+item.price+' 金幣</p><button type="button" class="btn-secondary" data-mascot-buy="'+api.esc(item.id)+'" '+(mascotBusy||current===item.id?'disabled':'')+'>'+(current===item.id?'已戴上':owns?'換上':'購買')+' '+api.esc(item.name)+'</button></article>';
      }).join('');
    }
    // 套用成功後才顯示提示；失敗可重試已買配件而不再扣款。
    async function buyMascot(id){
      if(mascotBusy)return;
      mascotBusy=true;renderMascotShop();
      try{
        const saved=await api.buyMascot(id);
        if(saved&&mounted)api.toast('已替吉祥物換上配件');
      }catch(error){if(mounted)api.toast(error.message);}
      finally{mascotBusy=false;if(mounted)renderMascotShop();}
    }

    // 更新任務面板和開始冒險的狀態。
    function refresh() {
      if(!mounted)return;
      const focused=panel.contains(document.activeElement)?document.activeElement:null;
      const field=focused&&['draftName','draftStage','draftStep','draftRole','task'].find(key=>focused.dataset[key]!==undefined);
      const value=field&&focused.dataset[field],selection=focused?.selectionStart;
      hud();
      renderMascotShop();
      if (panelType==='todo') renderTodos();
      if (panelType==='help') renderHelp();
      if (panelType==='summary') {
        panel.innerHTML = '<header class="row"><h2>全組分工</h2><button class="btn-ghost" data-street="back">返回</button></header>' +
          api.assignments().map(item=>'<div class="assignment-row '+(item.mine?'mine':'')+'"><strong>'+api.esc(item.name)+'</strong><div>'+api.esc(item.owner || '未認領')+' · '+item.status+'</div></div>').join('') +
          (api.state().stage===null?'<button class="btn-secondary" data-street="review">開始互評</button>':'');
      }
      if (panelType==='setup') {
        if (api.state().step==='B') {
          closePanel();
          return;
        }
        const scroll = panel.scrollTop;
        panel.innerHTML = setupHeader+api.setup();
        panel.scrollTop = scroll;
        api.paint();
      }
      if(field){
        const next=[...panel.querySelectorAll('input,select,textarea')].find(input=>input.dataset[field]===value);
        next?.focus({preventScroll:true});
        if(typeof selection==='number'&&next?.type==='text')next.setSelectionRange(selection,selection);
      }
    }

    // 顯示目前階段的原有待辦及短會提醒。
    function renderTodos() {
      const state = api.state(), {groups,total,completed} = api.guide();
      const {goal,deliverable,meeting} = window.STAGE_GUIDES[state.stage];
      panel.innerHTML = `<header class="row"><h2>任務告示牌｜${zones[chapter()].name}</h2><button class="btn-ghost" data-street="back">返回</button></header>
        <p>這階段的目標：${api.esc(goal)}</p><p>要交接的成果：${api.esc(deliverable)}</p><p>已完成 ${completed} / ${total}</p>
        ${groups.map(({task,steps})=>{const owner=state.assignments[task.id],canCheck=owner==='me'||String(owner).startsWith('fake-');return `<div class="section-gap"><h3>${api.esc(task.name)}</h3><p>負責人：${api.esc(state.members.find(member=>member.id===owner)?.name || '未認領')}${task.delivered_at?' · 已交付':!owner||canCheck?'':' · 只有負責人能勾'}</p>
          ${!owner&&!task.delivered_at?`<button class="btn-secondary" data-action="claim-${api.esc(task.id)}">認領這項任務</button>`:''}
          ${steps.map(step=>`<label class="todo"><input type="checkbox" data-street-check="${step.index}" ${(pendingChecks.has(step.index)?pendingChecks.get(step.index):step.checked)?'checked':''} ${task.delivered_at||!canCheck||pendingChecks.has(step.index)?'disabled':''}><span>${api.esc(step.text)}</span></label>`).join('')}</div>`;}).join('')}
        <div class="section-gap"><h3>這階段建議的短會</h3><p>${api.esc(meeting)}</p>
        <button class="btn-secondary" data-street="meeting">${state.meetingDone?'已開會 ✓':'已開完會'}</button></div>`;
    }

    // 顯示原本的三種卡關選項與符合角色的組員。
    function renderHelp() {
      const state = api.state(), teammates = state.members.filter(m=>m.id!=='me');
      const tasks = state.tasks.filter(t=>t.stage===state.stage);
      const own = tasks.filter(t=>state.assignments[t.id]==='me');
      const related = new Set((own.length?own:tasks).flatMap(t=>t.fitRoles));
      const matching = teammates.filter(m=>m.roles.some(id=>related.has(id)));
      const help = matching.length?matching:teammates.slice(0,1);
      panel.innerHTML = `<header class="row"><h2>這階段有卡住嗎？</h2><button class="btn-ghost" data-street="back">返回</button></header>
        <div class="stack">${['沒問題','有點卡','需要幫忙'].map((text,index)=>`<button class="btn-secondary ${mood===String(index)?'selected':''}" data-street="mood-${index}">${text}</button>`).join('')}</div>
        ${mood===''?'':`<p class="section-gap">${['照著待辦逐步完成，再把成果交給組員。','把卡住的地方拆成小問題，在短會上一起討論。',`可以找 ${api.esc(help.map(m=>m.name).join('、'))} 一起討論。`][mood]}</p>`}`;
    }

    // 記錄勾選，首次完成時發飼料及核心定義的金幣。
    async function change(event) {
      const input = event.target;
      if (input.dataset.streetCheck===undefined || panelType!=='todo') return;
      const index = Number(input.dataset.streetCheck);
      const guide = api.guide();
      const entry = guide.groups.find(group=>group.steps.some(step=>step.index===index));
      const step = entry?.steps.find(item=>item.index===index);
      if (!step) return;
      const checked=input.checked;
      pendingChecks.set(index,checked);
      input.disabled=true;
      const saved=await api.check(index,checked);
      pendingChecks.delete(index);
      if(!mounted)return;
      if(!saved){renderTodos();return;}
      if (checked && !step.checked) {
        const stage = api.state().stage;
        const stepIndex = entry.steps.indexOf(step);
        const amount = await game.reward('todoChecked',stage+':'+entry.task.id+':'+stepIndex,true).catch(error=>{api.toast(error.message+'；重新整理後重試領獎');return 0;});
        if(!mounted)return;
        if (amount) {
          journey.food++;
          pet.followUntil=now+7000;
          effect={kind:'feed',since:now,x:position.x,y:position.y-18};
          game.save();
        }
      }
      renderTodos();
      hud();
      panel.querySelector('[data-street-check="'+index+'"]')?.focus({preventScroll:true});
    }

    // 在對話框顯示說話者，文字會由動畫逐字填入。
    function say(member,text) {
      dialog={text,since:now,filled:false};
      const portrait=message.querySelector('canvas').getContext('2d');
      portrait.clearRect(0,0,16,16);
      window.drawAvatar(portrait,streetAvatar(member.id),8,16);
      message.querySelector('[data-speaker]').textContent=member.name;
      message.querySelector('[data-line]').textContent='';
      message.hidden=false;
    }

    // 消耗一份飼料，補充吉祥物飽足度與心情。
    function feedPet() {
      if (!journey.food) { api.toast('還沒有飼料，可以到任務告示牌完成待辦。'); return; }
      journey.food--;
      journey.hunger=Math.min(100,journey.hunger+18);
      journey.mood=Math.min(100,journey.mood+8);
      effect={kind:'spark',since:now,x:pet.x,y:pet.y-10};
      game.save();
      api.toast('已餵食・飽足度 '+journey.hunger+' / 100・心情 '+journey.mood+' / 100');
    }

    // 交付資料由 Store 檢查與寫回，動畫不再自行推進共用階段。
    async function deliver(point) {
      if(delivering)return;
      delivering=true;
      const saved=await api.deliver();
      delivering=false;
      if(saved&&mounted)effect={kind:'delivery',since:now,x:point.x,y:point.y-12};
    }

    // 同組每個畫面收到階段變更時都只播放一次接力動畫。
    function playHandoff(stage,nextStage) {
      const key=stage+':'+nextStage;
      if(!mounted||transitions.has(key))return;
      transitions.add(key);
      const next=zones.find(zone=>zone.id===nextStage);
      const state=api.state();
      const task=state.tasks.find(task=>task.stage===nextStage);
      const lead=state.members.find(member=>member.id===state.assignments[task?.id]);
      handoff={since:now,next,lead,fromX:position.x,fromY:position.y,
        toX:next?zones.indexOf(next)*zoneWidth+36:(zones.length-1)*zoneWidth+266,stage};
      unmountModule();panelType='';overlay.hidden=true;overlay.classList.remove('street-module-overlay');held.clear();pointers.clear();
      canvas.setAttribute('aria-label','分組小鎮街道：交接中');
    }
    // 場景控制從鍵盤或手機按鈕共用入口。
    function interact() {
      if (panelType || handoff) return;
      if (dialog) {
        if (dialog.filled) hideDialog();
        else dialog.filled=true;
        return;
      }
      const point = nearest();
      if (!point) return;
      if (point.kind==='arcade'||point.kind==='shop') openPanel(point.kind);
      else if (point.kind==='setup') openPanel('setup');
      else if (point.kind==='todo') openPanel('todo');
      else if (point.kind==='submit') deliver(point);
      else if (point.kind==='pet') feedPet();
      else if (point.kind==='npc') {
        const line = window.ROLE_REMINDERS[point.member.roles[0]];
        say(point.member,line.split('{member}').join('你'));
      }
    }

    const keys = {ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right'};
    // 將鍵盤按下和放開轉換成持續移動。
    function key(event) {
      const raw = event.key.length===1 ? event.key.toLowerCase() : event.key;
      const dir = keys[raw];
      if (event.type==='keyup') { if (dir) held.delete(dir); return; }
      const editing = event.target.closest?.('input,select,textarea');
      if (raw==='Escape') { if (panelType) closePanel(); else hideDialog(); return; }
      if (panelType || editing) return;
      if (dir) { event.preventDefault(); held.add(dir); if(!event.repeat)move(16); }
      if ((raw===' ' || raw==='Enter') && !event.repeat && !event.target.closest?.('button,a')) { event.preventDefault(); interact(); }
    }

    // 處理手機十字鍵長按與放開。
    function pointer(event) {
      if (event.type==='pointerdown') {
        const button = event.target.closest('[data-dir]');
        if (!button) return;
        event.preventDefault();
        button.setPointerCapture?.(event.pointerId);
        pointers.set(event.pointerId,button.dataset.dir);
      } else pointers.delete(event.pointerId);
    }

    // 處理手機互動與取消鍵。
    function click(event) {
      const accessory=event.target.closest('[data-mascot-buy]')?.dataset.mascotBuy;
      if(accessory)void buyMascot(accessory);
      const action = event.target.closest('[data-street]')?.dataset.street;
      if(panelType==='shop'&&(action==='shop-avatar'||action==='shop-mascot'||action==='shop-snack')){shopTab=action.slice(5);renderShop();}
      if(action==='feed'&&panelType==='shop'){feedPet();renderSnacks();hud();}
      if (action==='use') interact();
      if (action==='back') { if (panelType) closePanel(); else hideDialog(); }
      if (action==='help' && api.state().step==='B' && api.state().stage!==null && !handoff) openPanel('help');
      if (action?.startsWith('mood-')) { mood=action.slice(5);renderHelp(); }
      if (action==='summary' && api.state().step==='B' && !handoff) openPanel('summary');
      if (action==='wardrobe' && !handoff) { savePosition(); location.hash='avatar'; }
      if (action==='review') api.toast('互評功能將在正式版開放');
      if (action==='meeting' && panelType==='todo') { api.meeting();renderTodos(); }
    }

    // 更新玩家位置並限制未解鎖路段。
    function move(dt) {
      moving = false;
      if (panelType || handoff) return;
      if (dialog && (held.size || pointers.size)) hideDialog();
      const controls = new Set([...held,...pointers.values()]);
      const dx = Number(controls.has('right')) - Number(controls.has('left'));
      const dy = Number(controls.has('down')) - Number(controls.has('up'));
      if (!dx && !dy) return;
      const speed = .085*dt/Math.hypot(dx,dy);
      const index = chapter(), base = index*zoneWidth;
      const max = base+zoneWidth-12;
      position.x = Math.min(max,Math.max(base+10,position.x+dx*speed));
      position.y = Math.min(149,Math.max(91,position.y+dy*speed));
      direction = dx ? (dx>0?'right':'left') : (dy>0?'down':'up');
      moving = true;
      if (now-positionSaved>900) { positionSaved=now; savePosition(); }
    }

    // 隱藏對話。
    function hideDialog() {
      dialog=null;
      message.hidden=true;
    }

    // 在營地走動，新待辦完成時靠近玩家。
    function movePet(dt) {
      if (api.state().step!=='B' || api.state().stage===null || handoff) return;
      const start=chapter()*zoneWidth;
      const targetX=pet.followUntil>now ? position.x+6 : start+206+Math.sin(now/1250)*42;
      const targetY=pet.followUntil>now ? position.y+3 : 136+Math.cos(now/820)*9;
      const boundX=Math.min(start+300,Math.max(start+16,targetX));
      pet.x+=Math.sign(boundX-pet.x)*Math.min(Math.abs(boundX-pet.x),dt*.033);
      pet.y+=Math.sign(targetY-pet.y)*Math.min(Math.abs(targetY-pet.y),dt*.028);
    }

    // 交接動畫結束時才保存新階段，重新整理可繼續原階段的交接。
    function finishHandoff() {
      const {next,lead,toX,stage}=handoff;
      position.x=toX;position.y=ground;
      handoff=null;
      canvas.setAttribute('aria-label','分組小鎮街道');
      mood='';
      pet.x=chapter()*zoneWidth+(next?64:257);pet.y=132;
      savePosition();

      effect={kind:'spark',since:now,x:pet.x,y:pet.y-9};
      if (next) say(lead || {id:'me',name:'你'},(lead?.name || '你')+'，換你了！這階段的目標是：'+window.STAGE_GUIDES[next.id].goal);
      else api.toast('專案完成！');
    }

    // 畫接力棒與接棒小人，讓鏡頭跟著下一位移動。
    function drawRelay() {
      const elapsed=now-handoff.since, lead=handoff.lead || {id:'me',name:'你'};
      const amount=Math.max(0,Math.min(1,(elapsed-650)/1350));
      const start=handoff.fromX+19;
      const x=start+(handoff.toX-start)*amount;
      const y=handoff.fromY+(ground-handoff.fromY)*amount;
      window.drawAvatar(ctx,streetAvatar(lead.id),x-camera,y,avatarScale,Math.floor(now/150)%2,'right');
      const batonX=elapsed<650 ? handoff.fromX+Math.min(19,elapsed/650*19) : x;
      const batonY=elapsed<650 ? handoff.fromY-12-Math.sin(elapsed/650*Math.PI)*11 : y-10;
      rect(batonX-1,batonY-1,6,4,palette.ink);rect(batonX,batonY,4,2,palette.gold);
    }

    // 畫飼料浮字、兩次閃光和散開的星星。
    function drawEffect() {
      if (!effect) return;
      const age=now-effect.since;
      if (age>950) { effect=null;return; }
      if (effect.kind==='feed') {
        rect(effect.x-2,effect.y-age/35,5,5,palette.ink);
        rect(effect.x-1,effect.y-age/35+1,3,3,palette.wood);
        return;
      }
      for(let i=0;i<12;i++) {
        const angle=i*Math.PI/6, distance=age/22;
        const x=effect.x+Math.cos(angle)*distance,y=effect.y+Math.sin(angle)*distance;
        rect(x-2,y,5,1,palette.gold);rect(x,y-2,1,5,palette.white);
      }
      if (age<450 && (age<100 || (age>=230 && age<320))) {
        ctx.globalAlpha=.3;rect(camera,cameraY,Math.ceil(viewW)+1,Math.ceil(viewH)+1,palette.white);ctx.globalAlpha=1;
      }
    }

    // 畫地圖、角色、霧和可互動記號。
    function draw() {
      if (!cssWidth) return;
      const follow = handoff ? handoff.fromX+19+(handoff.toX-handoff.fromX-19)*Math.max(0,Math.min(1,(now-handoff.since-650)/1350)) : position.x;
      const step = 1/(scale*ratio);
      camera = Math.round(Math.max(0,Math.min(zoneWidth*zones.length-viewW,follow-viewW/2))/step)*step;
      const area = usableArea();
      const low = -area.top/scale, high = H-area.bottom/scale;
      const wanted = (handoff ? ground : position.y)-avatarHeight/2-(area.top+area.bottom)/2/scale;
      cameraY = Math.round((low>high ? (low+high)/2 : Math.max(low,Math.min(high,wanted)))/step)*step;
      ctx.setTransform(scale*ratio,0,0,scale*ratio,0,-cameraY*scale*ratio);
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = palette.grass;
      ctx.fillRect(0,cameraY,viewW+1,viewH+1);
      landscape();
      const finished=api.state().stage===null;
      const dancers=finished ? api.state().members.filter(m=>m.id!=='me').map((member,i)=>({kind:'npc',member,x:chapter()*zoneWidth+70+i*36,y:119+(i%2)*10,face:'down'})) : actors();
      const spots=points();
      const objects=spots.concat(dancers,[{kind:'player',...position}]);
      if (finished) objects.push({kind:'pet',x:chapter()*zoneWidth+250,y:136});
      objects.sort((a,b)=>a.y-b.y);
      for (const point of objects) {
        const bob=finished ? Math.floor((now+point.x*8)/140)%2*4 : 0;
        if (point.kind==='player') window.drawAvatar(ctx,streetAvatar('me'),point.x-camera,point.y-bob,avatarScale,moving||finished?Math.floor(now/150)%2:0,direction);
        else if (point.kind==='npc') {
          window.drawAvatar(ctx,window.memberAvatar(point.member.id),point.x-camera,point.y-bob,avatarScale,Math.floor(now/150)%2,point.face);
        } else prop({...point,y:point.y-bob});
      }
      ctx.globalAlpha=.73;
      for (let i=0;i<zones.length;i++) if (i!==chapter()) rect(i*zoneWidth,cameraY,zoneWidth,Math.ceil(viewH)+1,palette.night);
      ctx.globalAlpha=1;
      if (handoff) drawRelay();
      drawEffect();
      const target = nearest();
      if (target && !panelType && !handoff) {
        const top = (target.top ?? target.y-avatarHeight-6)-12-Math.floor((now%600)/150);
        rect(target.x-3,top-1,7,10,palette.ink);
        rect(target.x-1,top,3,5,palette.gold);
        rect(target.x-1,top+6,3,2,palette.gold);
      }
      const instruction = matchMedia('(pointer: coarse)').matches ? 'A' : '空白鍵';
      const plates = spots.filter(point=>point.sign).map(point=>({x:point.x,y:point.top,text:point.kind===target?.kind&&!panelType&&!handoff&&!dialog?instruction+'：'+point.sign:point.sign,active:point.kind===target?.kind}));
      for (const npc of dancers) {
        if (Math.hypot(npc.x-position.x,npc.y-position.y)>60 || Math.floor(npc.x/zoneWidth)!==chapter()) continue;
        plates.push({x:npc.x,y:npc.y-avatarHeight-2,text:npc.member.name,dark:true});
      }
      if (effect?.kind==='feed') plates.push({x:effect.x,y:effect.y-(now-effect.since)/35-12,text:'+1 飼料',active:true});
      drawPlates(plates);
      const text = panelType ? '' : handoff ? '交接中…' : dialog ? '' : finished && !target ? '專案完成！' : target ? (target.sign ? '' : instruction+'：'+target.label) : api.state().step==='A'?'往右走到任務告示牌認領任務':'';
      if (text!==lastHint) { hint.textContent=text;lastHint=text; }
      hint.hidden=!text;
      if (text) {
        const anchor=toScreen(position.x,position.y-avatarHeight-4);
        const half=hint.offsetWidth/2+8;
        hint.style.left=Math.max(half,Math.min(cssWidth-half,anchor.x))+'px';
        hint.style.top=Math.max(hint.offsetHeight+8,anchor.y)+'px';
      }
    }

    // 推進每一格動畫。
    function tick(time) {
      now = time;
      const dt=Math.min(32,last?time-last:16);
      move(dt);
      movePet(dt);
      last=time;
      if (handoff && now-handoff.since>=2200) finishHandoff();
      if (dialog) {
        const length = dialog.filled ? dialog.text.length : Math.floor((now-dialog.since)/30);
        message.querySelector('[data-line]').textContent=dialog.text.slice(0,length);
        if (length>=dialog.text.length) dialog.filled=true;
      }
      draw();
      animation=requestAnimationFrame(tick);
    }

    // 離開視窗時放開控制，避免按鍵卡住。
    function releaseControls() { held.clear();pointers.clear(); }
    resize();
    const observer=typeof ResizeObserver==='function' ? new ResizeObserver(resize) : null;
    observer?.observe(frame);
    window.addEventListener('resize',resize);
    window.addEventListener('blur',releaseControls);
    window.addEventListener('keydown',key);window.addEventListener('keyup',key);
    window.addEventListener('ga:game',hud);
    window.addEventListener('ga:reward',rewardReceived);
    el.addEventListener('click',click);
    el.addEventListener('change',change);
    for(const event of ['pointerdown','pointerup','pointercancel','lostpointercapture']) el.addEventListener(event,pointer);
    hud();
    animation=requestAnimationFrame(tick);
    return {
      refresh,
      playHandoff,
      unmount() {
        mounted=false;
        unmountModule();
        savePosition();
        cancelAnimationFrame(animation);
        observer?.disconnect();
        window.removeEventListener('resize',resize);
        window.removeEventListener('blur',releaseControls);
        window.removeEventListener('keydown',key);window.removeEventListener('keyup',key);
        window.removeEventListener('ga:game',hud);
        window.removeEventListener('ga:reward',rewardReceived);
        el.removeEventListener('click',click);
        el.removeEventListener('change',change);
        for(const event of ['pointerdown','pointerup','pointercancel','lostpointercapture']) el.removeEventListener(event,pointer);
      }
    };
  }

  window.mountStreet = mountStreet;
})();


