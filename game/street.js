(function () {
  const zones = window.STAGES;
  const W = 320, H = 180, ground = 120, zoneWidth = 320;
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
      '<div class="street-hud"><div class="hud-player"><canvas width="24" height="24" aria-hidden="true"></canvas><div><strong data-player></strong><small>HP <progress aria-label="本週體力" class="hp" max="100"></progress></small><small>SP <progress aria-label="團隊士氣" class="sp" max="100"></progress></small></div></div>',
      '<div class="hud-chapter"><span><i class="coin" aria-hidden="true"></i> <strong data-coins></strong></span><span data-chapter></span></div></div>',
      '<div class="street-message pixel-panel" hidden><canvas width="16" height="16" aria-hidden="true"></canvas><div><strong data-speaker></strong><div data-line></div></div></div>',
      '<div class="street-toolbar"><div class="inventory" aria-label="道具欄"></div><button class="btn-ghost" data-street="summary">全組分工</button><button class="btn-ghost" data-street="help">求助</button></div>',
      '<div class="street-controls"><div class="dpad" aria-label="方向鍵">',
      '<button class="btn-secondary" data-dir="up" aria-label="向上">▲</button><button class="btn-secondary" data-dir="left" aria-label="向左">◀</button>',
      '<button class="btn-secondary" data-dir="down" aria-label="向下">▼</button><button class="btn-secondary" data-dir="right" aria-label="向右">▶</button></div>',
      '<div class="street-actions"><button class="btn-secondary" data-street="back" aria-label="取消">B</button><button class="btn-primary" data-street="use" aria-label="互動">A</button></div></div>',
      '<p class="street-hint pixel-panel" role="status" hidden></p></div><div class="street-overlay" hidden><section class="pixel-panel street-panel" role="dialog" aria-label="街道面板"></section></div>'
    ].join('');
    const frame = el.querySelector('.street-frame');
    const canvas = el.querySelector('.street-world'), output = canvas.getContext('2d');
    const scene = document.createElement('canvas');
    scene.width = W;
    scene.height = H;
    const ctx = scene.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    let scale=1, offsetX=0, offsetY=0;
    // 在視窗中置中放大畫面，多出的區域由畫布填上草地。
    function resize() {
      const width = frame.clientWidth, height = frame.clientHeight;
      if (!width || !height) return;
      const fit = Math.min(width/W,height/H);
      scale = fit>=1 ? Math.floor(fit) : fit;
      offsetX = Math.floor((width-W*scale)/2);
      offsetY = Math.floor((height-H*scale)/2);
      canvas.width=width;
      canvas.height=height;
      output.imageSmoothingEnabled=false;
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
      ctx.fillRect(Math.round(x-camera),Math.round(y),w,h);
    }

    // 畫小鎮的樹冠、樹幹和右下陰影。
    function tree(x,y) {
      rect(x+5,y+18,23,5,palette.shade);
      rect(x+9,y+8,6,15,palette.ink);
      rect(x+10,y+9,3,13,palette.wood);
      rect(x+3,y,17,15,palette.ink);
      rect(x,y+4,23,8,palette.ink);
      rect(x+4,y+1,15,13,palette.leaf);
      rect(x+1,y+5,21,6,palette.leaf);
      rect(x+5,y+2,8,3,palette.shade);
    }

    // 為每個路段畫出不同的建築。
    function building(x,y,index) {
      const width = index === 3 ? 124 : 100;
      const roof = [palette.leaf,palette.roof,palette.night,palette.wood][index];
      rect(x+6,y+38,width,7,palette.shade);
      rect(x,y+10,width,32,palette.ink);
      rect(x+2,y+12,width-4,28,index===2?palette.stone:palette.paper);
      for (let row=0;row<5;row++) {
        rect(x-6+row*3,y+8-row*3,width+12-row*6,3,roof);
        rect(x+width+3-row*3,y+8-row*3,3,3,palette.ink);
      }
      rect(x-6,y+11,width+12,3,palette.ink);
      for (let i=0;i<3;i++) {
        rect(x+12+i*28,y+18,14,10,palette.dark);
        rect(x+14+i*28,y+20,10,6,index===3?palette.roof:palette.water);
        rect(x+18+i*28,y+20,2,6,palette.paper);
      }
      rect(x+width/2-7,y+30,14,12,palette.dark);
      rect(x+width/2-5,y+31,9,10,palette.wood);
    }

    // 畫每段街景的地磚、草、花和建築。
    function landscape() {
      rect(0,0,zoneWidth*zones.length,H,palette.grass);
      const min = Math.max(0,Math.floor(camera/16));
      const max = Math.min(zoneWidth*zones.length/16,Math.ceil((camera+W)/16));
      for (let tile=min;tile<max;tile++) {
        const x = tile*16;
        for (let y=0;y<H;y+=16) {
          if (y>=80 && y<144) {
            rect(x,y,16,16,palette.path);
            if (y===80 || y===128) rect(x,y+(y===80?0:14),16,2,palette.edge);
            rect(x+((tile*9+y)%12),y+8,2,1,palette.edge);
          } else {
            rect(x+(tile*7+y)%13,y+9,3,1,palette.shade);
            if ((tile+y)%5===0) rect(x+6,y+4,2,2,(tile%2)?palette.flower:palette.white);
          }
        }
      }
      zones.forEach((zone,i) => {
        const x = i*zoneWidth;
        if (x>camera+W || x+zoneWidth<camera) return;
        building(x+111,33,i);
        tree(x+13,45); tree(x+244,39); tree(x+275,51); tree(x+48,152);
        if ((i%2)===0) {
          rect(x+230,157,63,18,palette.shade);
          rect(x+232,159,59,14,palette.water);
          rect(x+236,162,12,1,palette.white);
        } else {
          for (let k=0;k<5;k++) rect(x+222+k*12,158,10,9,palette.stone);
        }
        if(i>0) {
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
        rect(x-11,y-28,22,28,palette.ink);rect(x-9,y-26,18,24,palette.night);
        rect(x-7,y-23,14,12,palette.ink);rect(x-5,y-21,10,8,palette.water);
        rect(x-3,y-18,2,2,palette.gold);rect(x+1,y-16,3,1,palette.white);
        rect(x-9,y-9,18,4,palette.roof);rect(x-5,y-10,2,3,palette.ink);
        rect(x+3,y-8,2,2,palette.gold);return;
      }
      if (kind === 'shop') {
        rect(x-19,y-25,38,25,palette.ink);rect(x-17,y-23,34,21,palette.paper);
        rect(x-22,y-31,44,9,palette.roofDark);rect(x-20,y-29,40,5,palette.roof);
        for(let i=0;i<5;i++)rect(x-20+i*8,y-24,4,4,palette.paper);
        rect(x-13,y-16,12,10,palette.dark);rect(x-11,y-14,8,6,palette.water);
        rect(x+5,y-16,10,16,palette.wood);rect(x+6,y-12,2,2,palette.gold);return;
      }
      if (kind === 'box') {
        const delivering = effect?.kind==='delivery' && now-effect.since<560;
        if (delivering) {
          const glow = Math.floor((now-effect.since)/100)%2 ? palette.gold : palette.white;
          rect(x-14,y-16,28,17,glow);
        }
        rect(x-11,y-13,22,13,palette.ink);
        rect(x-9,y-11,18,9,palette.wood);
        rect(x-9,y-10,18,2,palette.gold);
        rect(x-2,y-8,4,4,palette.edge);
        return;
      }
      rect(x-8,y-15,3,15,palette.dark); rect(x+5,y-15,3,15,palette.dark);
      rect(x-12,y-25,24,16,palette.ink);
      rect(x-10,y-23,20,12,palette.wood);
      rect(x-7,y-22,14,9,palette.paper);
      rect(x-4,y-20,8,1,palette.dark);
      rect(x-4,y-17,6,1,palette.dark);
      if (kind==='setup') rect(x-1,y-24,2,2,palette.gold);
    }

    // 以目前章節畫出四階段的吉祥物。
    function drawPet(x,y) {
      const form = handoff ? chapter() : Math.max(0,window.MASCOT.forms.findIndex(form=>form.id===api.state().mascot)), sway = Math.floor(now/150)%2;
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

    // 每個路段都有遊戲機與商店，認領前也能使用。
    function points() {
      const x = chapter()*zoneWidth;
      const amenities=[{x:x+49,y:147,kind:'arcade',label:'遊戲機'},{x:x+149,y:147,kind:'shop',label:'商店'}];
      if (api.state().step === 'A') return amenities.concat([{x:103,y:106,kind:'setup',label:'任務看板'},{x:pet.x,y:pet.y,kind:'pet',label:'餵吉祥物'}]);
      if (api.state().stage === null) return amenities;
      return amenities.concat([
        {x:x+100,y:107,kind:'todo',label:'待辦看板'},
        {x:x+248,y:125,kind:'box',label:'交付箱'},
        {x:pet.x,y:pet.y,kind:'pet',label:'餵吉祥物'}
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
        return [{kind:'npc',member,label:member.name,x:zone*zoneWidth+116+slot*44+Math.sin(beat)*5,y:117+(slot%3)*10,face:Math.cos(beat)>0?'right':'left'}];
      });
    }

    // 只替三格內的組員畫名字，若相交就把名字牌向上移。
    function drawNameplates(npcs) {
      const placed = [];
      ctx.font = '12px "Cubic 11",sans-serif';
      ctx.textAlign = 'center';
      for (const npc of npcs) {
        if (Math.hypot(npc.x-position.x,npc.y-position.y)>48) continue;
        if (Math.floor(npc.x/zoneWidth)!==chapter()) continue;
        const width = Math.ceil(ctx.measureText(npc.member.name).width)+8;
        const x = Math.max(camera+1,Math.min(camera+W-width-1,Math.round(npc.x-width/2)));
        let y = Math.round(npc.y-34);
        const height = 14;
        while (placed.some(box=>x<box.x+box.width+2 && x+width+2>box.x && y<box.y+height+2 && y+height+2>box.y)) y-=height+2;
        placed.push({x,y,width});
        rect(x,y,width,height,palette.ink);
        ctx.fillStyle=palette.paper;
        ctx.fillText(npc.member.name,Math.round(x+width/2-camera),y+11);
      }
    }

    // 只挑選玩家能碰到的最近互動點。
    function nearest() {
      const candidates = points().concat(api.state().step==='B' && api.state().stage!==null ? actors() : []);
      let best = null, distance = 25;
      for (const point of candidates) {
        if (Math.floor(point.x/zoneWidth)!==chapter()) continue;
        const difference = Math.hypot(point.x-position.x,point.y-position.y);
        if (difference < distance) { best=point; distance=difference; }
      }
      return best;
    }

    // 更新 HUD、貨幣和飼料格。
    function hud() {
      const state = api.state(), active = state.stage!==null, guide = active && state.step==='B' ? api.guide() : null;
      el.querySelector('[data-player]').textContent = '你 · '+state.role;
      el.querySelector('[data-coins]').textContent = game.get().coins;
      el.querySelector('[data-chapter]').textContent = active ? '第 '+(chapter()+1)+' 章：'+zones[chapter()].name : '專案完成';
      el.querySelector('.hp').value = guide?.total ? Math.max(25,100-Math.round(guide.completed/guide.total*60)) : 100;
      el.querySelector('.sp').value = journey.mood;
      el.querySelector('.inventory').innerHTML = '<span class="selected" title="飼料"><i class="feed-icon" aria-hidden="true"></i><span>'+journey.food+'</span></span>'+'<span aria-hidden="true"></span>'.repeat(4);
      const head = el.querySelector('.hud-player canvas').getContext('2d');
      head.clearRect(0,0,24,24);
      window.drawAvatar(head,game.get().avatar,12,21);
    }

    // 儲存玩家位置。
    function savePosition() {
      game.get().pos = {x:position.x,y:position.y};
      game.save();
    }

    // 關閉街道上的小面板。
    function closePanel() {
      if (panelType==='setup' && api.state().step==='A') {
        api.toast('完成任務認領後，就能開始冒險。');
        return;
      }
      unmountModule();
      panelType = '';
      overlay.hidden = true;
      overlay.classList.remove('street-module-overlay');
      canvas.focus({preventScroll:true});
      held.clear();
    }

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
        panel.innerHTML='<h2>任務看板</h2><p role="status">正在讀取任務…</p>';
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
      panel.innerHTML='<header class="row street-module-header"><h2>'+ (type==='arcade'?'遊戲機':'商店') +'</h2><button type="button" class="btn-secondary" data-street="back">離開</button></header>'+
        (type==='shop'?'<div class="row" aria-label="商店分類"><button type="button" class="btn-secondary" data-street="shop-avatar">小人</button><button type="button" class="btn-secondary" data-street="shop-mascot">吉祥物</button></div>':'')+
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
      }else renderMascotShop();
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
        panel.innerHTML = '<h2>任務看板</h2>'+api.setup();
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
      panel.innerHTML = `<header class="row"><h2>待辦看板｜${zones[chapter()].name}</h2><button class="btn-ghost" data-street="back">返回</button></header>
        <p>這階段的目標：${api.esc(goal)}</p><p>要交接的成果：${api.esc(deliverable)}</p><p>已完成 ${completed} / ${total}</p>
        ${groups.map(({task,steps})=>`<div class="section-gap"><h3>${api.esc(task.name)}</h3><p>負責人：${api.esc(state.members.find(member=>member.id===state.assignments[task.id])?.name || '未認領')}${task.delivered_at?' · 已交付':''}</p>
          ${steps.map(step=>`<label class="todo"><input type="checkbox" data-street-check="${step.index}" ${(pendingChecks.has(step.index)?pendingChecks.get(step.index):step.checked)?'checked':''} ${task.delivered_at||pendingChecks.has(step.index)?'disabled':''}><span>${api.esc(step.text)}</span></label>`).join('')}</div>`).join('')}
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
      window.drawAvatar(portrait,window.memberAvatar(member.id),8,16);
      message.querySelector('[data-speaker]').textContent=member.name;
      message.querySelector('[data-line]').textContent='';
      message.hidden=false;
    }

    // 消耗一份飼料，補充吉祥物飽足度與心情。
    function feedPet() {
      if (!journey.food) { api.toast('還沒有飼料，可以到待辦看板完成待辦。'); return; }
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
      else if (point.kind==='box') deliver(point);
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
      if(raw==='a'&&!event.repeat&&nearest()){event.preventDefault();interact();return;}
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
      if(panelType==='shop'&&(action==='shop-avatar'||action==='shop-mascot')){shopTab=action.slice(5);renderShop();}
      if (action==='use') interact();
      if (action==='back') { if (panelType) closePanel(); else hideDialog(); }
      if (action==='help' && api.state().step==='B' && api.state().stage!==null && !handoff) openPanel('help');
      if (action?.startsWith('mood-')) { mood=action.slice(5);renderHelp(); }
      if (action==='summary' && api.state().step==='B' && !handoff) openPanel('summary');
      if (action==='review') api.toast('互評功能將在正式版開放');
      if (action==='meeting' && panelType==='todo') { api.meeting();renderTodos(); }
    }

    // 更新玩家位置並限制未解鎖路段。
    function move(dt) {
      moving = false;
      if (panelType || handoff || api.state().stage===null) return;
      if (dialog && (held.size || pointers.size)) hideDialog();
      const controls = new Set([...held,...pointers.values()]);
      const dx = Number(controls.has('right')) - Number(controls.has('left'));
      const dy = Number(controls.has('down')) - Number(controls.has('up'));
      if (!dx && !dy) return;
      const speed = .085*dt/Math.hypot(dx,dy);
      const index = chapter(), base = index*zoneWidth;
      const max = api.state().step==='A' ? 143 : base+zoneWidth-12;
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
      window.drawAvatar(ctx,window.memberAvatar(lead.id),x-camera,y,1,Math.floor(now/150)%2,'right');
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
        ctx.font='12px sans-serif';ctx.textAlign='center';ctx.fillStyle=palette.ink;
        ctx.fillText('+1 飼料',effect.x-camera,effect.y-age/35-4);
        return;
      }
      for(let i=0;i<12;i++) {
        const angle=i*Math.PI/6, distance=age/22;
        const x=effect.x+Math.cos(angle)*distance,y=effect.y+Math.sin(angle)*distance;
        rect(x-2,y,5,1,palette.gold);rect(x,y-2,1,5,palette.white);
      }
      if (age<450 && (age<100 || (age>=230 && age<320))) {
        ctx.globalAlpha=.3;rect(camera,0,W,H,palette.white);ctx.globalAlpha=1;
      }
    }

    // 畫地圖、角色、霧和可互動記號。
    function draw() {
      const follow = handoff ? handoff.fromX+19+(handoff.toX-handoff.fromX-19)*Math.max(0,Math.min(1,(now-handoff.since-650)/1350)) : position.x;
      camera = Math.round(Math.max(0,Math.min(zoneWidth*zones.length-W,follow-W/2)));
      landscape();
      const finished=api.state().stage===null;
      const dancers=finished ? api.state().members.filter(m=>m.id!=='me').map((member,i)=>({kind:'npc',member,x:chapter()*zoneWidth+70+i*36,y:119+(i%2)*10,face:'down'})) : actors();
      const objects=points().concat(dancers,[{kind:'player',...position}]);
      if (finished) objects.push({kind:'pet',x:chapter()*zoneWidth+250,y:136});
      objects.sort((a,b)=>a.y-b.y);
      for (const point of objects) {
        const bob=finished ? Math.floor((now+point.x*8)/140)%2*4 : 0;
        if (point.kind==='player') window.drawAvatar(ctx,game.get().avatar,point.x-camera,point.y-bob,1,moving||finished?Math.floor(now/150)%2:0,direction);
        else if (point.kind==='npc') {
          window.drawAvatar(ctx,window.memberAvatar(point.member.id),point.x-camera,point.y-bob,1,Math.floor(now/150)%2,point.face);
        } else prop({...point,y:point.y-bob});
      }
      ctx.globalAlpha=.73;
      for (let i=0;i<zones.length;i++) if (i!==chapter()) rect(i*zoneWidth,0,zoneWidth,H,palette.night);
      ctx.globalAlpha=1;
      drawNameplates(dancers);
      if (handoff) drawRelay();
      drawEffect();
      const target = nearest();
      if (target && !panelType && !handoff) {
        const y = target.y-(target.kind==='setup'||target.kind==='todo'?35:28)-Math.floor((now%600)/150);
        rect(target.x-3,y-1,7,10,palette.ink);
        rect(target.x-1,y,3,5,palette.gold);
        rect(target.x-1,y+6,3,2,palette.gold);
      }
      const instruction = matchMedia('(pointer: coarse)').matches ? 'A' : '空白鍵';
      const text = panelType ? '' : finished ? '專案完成！' : handoff ? '交接中…' : dialog ? '' : target ? instruction+'：'+target.label : api.state().step==='A'?'往右走到任務看板':'';
      if (text!==lastHint) { hint.textContent=text;lastHint=text; }
      hint.hidden=!text;
      if (text) {
        const anchorX=offsetX+(target && !finished && !handoff ? target.x-camera : position.x-camera)*scale;
        const anchorY=offsetY+(target?.y ?? position.y)*scale;
        const half=hint.offsetWidth/2+8;
        hint.style.left=Math.max(half,Math.min(canvas.width-half,anchorX))+'px';
        hint.style.top=Math.max(hint.offsetHeight+8,anchorY-38*scale)+'px';
      }
      output.fillStyle=palette.grass;
      output.fillRect(0,0,canvas.width,canvas.height);
      output.drawImage(scene,offsetX,offsetY,W*scale,H*scale);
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


