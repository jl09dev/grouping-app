// ===== 遊戲共用核心（4 個部分共用，只有芊禕可以修改這個檔案）=====
// 所有遊戲資料都透過這裡讀寫，不要自己直接碰 localStorage 的 ga_game。
(function () {
  const KEY = "ga_game";

  // 建立新玩家資料。
  function fresh() {
    return {
      coins: 0,
      avatar: Object.assign({}, window.DEFAULT_AVATAR),
      avatarDone: false,
      owned: window.ITEMS.filter(i => i.price === 0).map(i => i.id),
      rewardsClaimed: {},   // 一次性獎勵：{ "finishAvatar": true, "taskDelivered:t4": true }
      minigameWinsToday: { date: "", count: 0 },
      icebreakerDone: false,
      chat: [],             // [{ from: "me" | 學生id, text, time }]
      pos: { x: 0, y: 0 },  // 小人在進度地圖上的位置
      mascot: { accessory: "pet-none", food: 0 } // 吉祥物：配件、身上的飼料數
    };
  }

  let game = fresh(), owner = null, memberId = null, generation = 0;
  let subscriptions = [], operations = Promise.resolve(), reads = Promise.resolve();
  let roster = new Map(), ready = false;

  // 個人操作資料依帳號隔離；金幣、物品與穿搭不寫入本機存檔。
  function localKey() { return 'ga_game_view_'+owner; }
  // 通知畫面使用目前帳號的資料重畫。
  function publish() { window.dispatchEvent(new CustomEvent('ga:game',{detail:game})); }
  // 保留街道位置等原有本機資料，不把舊 demo 匯入雲端。
  function save() {
    if (owner) {
      const {coins,avatar,avatarDone,owned,rewardsClaimed,minigameWinsToday,...view}=game;
      try { localStorage.setItem(localKey(),JSON.stringify(view)); } catch (_) {}
    }
    publish();
  }
  // 所有後端錯誤都由入口顯示 Toast。
  function report(error) { window.dispatchEvent(new CustomEvent('ga:game-error',{detail:error})); }
  // 離開帳號時先停止訂閱，再清掉上一位使用者的所有快取。
  function stop() {
    generation++; subscriptions.forEach(cancel=>cancel()); subscriptions=[];
    owner=null;memberId=null;ready=false;roster.clear();game=fresh();publish();
  }
  // 套用目前班級的穿搭；尚未儲存完成時不跳過換裝屋。
  function applyAvatar() {
    const member=roster.get(memberId);
    game.avatar={...window.DEFAULT_AVATAR,...member?.avatar,role:member?.primary_role};
    game.avatarDone=member?.avatar?.saved===true;
  }
  // 用班級既有訂閱提供其他真人的最新穿搭。
  function setMembers(members, ownMember) {
    members.forEach(member=>roster.set(member.id,member));
    memberId=ownMember?.id || null;applyAvatar();publish();
  }
  // 後端資料永遠重新查詢，不以本機金幣或舊獎勵紀錄判斷。
  function refresh() {
    const version=generation,userId=owner;
    reads=reads.catch(()=>{}).then(async()=>{
      if(!userId||version!==generation)return;
      const [rewards,items,members]=await Promise.all([
        Store.list('reward_log',{user_id:userId}),Store.list('owned_items',{user_id:userId}),
        Store.list('class_members',{user_id:userId})]);
      if(version!==generation)return;
      members.forEach(member=>roster.set(member.id,member));
      game.coins=rewards.reduce((sum,row)=>sum+row.amount,0);
      game.owned=[...new Set([...window.ITEMS.filter(item=>item.price===0).map(item=>item.id),...items.map(row=>row.item_id)])];
      game.rewardsClaimed=Object.fromEntries(rewards.filter(row=>row.amount>0).map(row=>[row.reward_key,true]));
      const today=new Date().toISOString().slice(0,10);
      game.minigameWinsToday={date:today,count:rewards.filter(row=>row.reward_key.startsWith('minigameWin:')&&row.created_at.startsWith(today)).length};
      applyAvatar();publish();
    });
    return reads;
  }
  // 同分頁的寫入依序執行；跨分頁互斥由 Store 的資料庫交易負責。
  function enqueue(action) {
    const version=generation;
    const operation=operations.catch(()=>{}).then(async()=>{
      if(!ready||version!==generation)throw new Error('遊戲資料尚未載入，稍後再試');
      return action(version);
    });
    operations=operation;
    return operation;
  }
  // 發獎請求先保存穩定鍵；斷線或回應遺失時能安全重試。
  function pendingKey() { return 'ga_game_pending_'+owner+':'; }
  // 只保存本次帳號尚待確認的請求，不保存餘額。
  function pending() { return Object.keys(localStorage).filter(key=>key.startsWith(pendingKey())).map(key=>JSON.parse(localStorage.getItem(key))); }
  // 把獎勵寫入伺服器後才通知動畫；相同 key 的重送回傳零。
  async function claim(request, version) {
    const amount=await Store.claimReward(request.type,request.key);
    if(version!==generation)return 0;
    localStorage.removeItem(pendingKey()+request.id);
    await refresh();
    if(amount)window.dispatchEvent(new CustomEvent('ga:reward',{detail:{type:request.type,amount}}));
    return amount;
  }
  // 每次呼叫都回傳 Promise，既有呼叫端必須 await。
  function reward(type,key,once) {
    return enqueue(async version=>{
      if(!window.REWARDS[type])throw new Error('無效的獎勵');
      const stable=once?String(key ?? 'once'):crypto.randomUUID();
      const id=type+':'+stable;
      const requests=pending();
      const request=requests.find(row=>row.id===id)||{id,type,key:stable};
      if(!requests.some(row=>row.id===id))localStorage.setItem(pendingKey()+id,JSON.stringify(request));
      return claim(request,version);
    });
  }
  // 重新整理或連線恢復時重送未確認的請求，伺服器唯一鍵避免重複發放。
  function retryRewards() {
    return enqueue(async version=>{for(const request of pending())await claim(request,version);});
  }
  // 購買只接受已完成的後端交易，不做本機樂觀扣款。
  function buy(itemId) {
    return enqueue(async()=>{const bought=await Store.purchaseItem(itemId);await refresh();return bought;});
  }
  // 穿搭儲存成功才更新 Game 與畫面。
  function setAvatar(avatar) {
    return enqueue(async()=>{
      if(!memberId)throw new Error('先加入班級才能儲存穿搭');
      await Store.saveAvatar(memberId,{...game.avatar,...avatar});await refresh();
    });
  }
  // 初始化時先清快取再訂閱，避免載入期間出現前一個人的資料。
  async function initialize(user) {
    stop();if(!user)return;
    owner=user.id;const version=generation;
    try { Object.assign(game,JSON.parse(localStorage.getItem(localKey()) || '{}')); } catch (_) {}
    // 即使快取被手動改動，也不得覆蓋伺服器欄位。
    Object.assign(game,{coins:0,avatar:{...window.DEFAULT_AVATAR},avatarDone:false,owned:fresh().owned,rewardsClaimed:{}});
    try {
      for(const table of ['reward_log','owned_items','class_members']){
        const cancel=await Store.subscribe(table,{user_id:owner},()=>{void refresh().catch(report);});
        if(version!==generation){cancel();return;}
        subscriptions.push(cancel);
      }
      await refresh();
      if(version!==generation)return;
      ready=true;
      await retryRewards().catch(report);
    } catch(error) {
      if(version===generation)stop();
      throw error;
    }
  }
  // 跨畫面用已讀取的班級資料畫真人，假同學仍沿用固定造型。
  function avatarFor(userId) {
    const classId=roster.get(memberId)?.class_id;
    const member=[...roster.values()].find(member=>member.user_id===userId&&member.class_id===classId);
    return member&&!userId.startsWith('fake-')?{...window.DEFAULT_AVATAR,...member.avatar,role:member.primary_role}:null;
  }
  window.addEventListener('online',()=>{if(ready)void retryRewards().catch(report);});
  window.addEventListener('pagehide',()=>{subscriptions.forEach(cancel=>cancel());subscriptions=[];});

  // 暫用的小人畫法：Part A 完成 game/avatar.js 後會覆蓋 window.drawAvatar。
  // drawAvatar(ctx, avatar, x, y, scale, frame, facing)
  // x, y 是小人腳底中心；畫面上 16x16 像素 × scale；frame 0/1 走路動畫；facing "left"|"right"
  function fallbackDraw(ctx, avatar, x, y, scale) {
    const s = scale || 3, color = id => (window.ITEMS.find(i => i.id === id) || {}).color || "#888";
    ctx.fillStyle = color(avatar.outfit); ctx.fillRect(x - 4 * s, y - 9 * s, 8 * s, 7 * s);
    ctx.fillStyle = color(avatar.skin);   ctx.fillRect(x - 4 * s, y - 16 * s, 8 * s, 7 * s);
    ctx.fillStyle = "#222";               ctx.fillRect(x - 3 * s, y - 2 * s, 2 * s, 2 * s); ctx.fillRect(x + 1 * s, y - 2 * s, 2 * s, 2 * s);
  }

  window.Game = {
    get:()=>game, save, reward, buy, setAvatar, initialize, stop, refresh, setMembers, avatarFor,
    retryRewards, idle:()=>operations.catch(()=>{}),
    reset() { game={...fresh(),coins:game.coins,owned:game.owned,avatar:game.avatar,avatarDone:game.avatarDone};save(); }
  };
  if (!window.drawAvatar) window.drawAvatar = fallbackDraw;
})();
