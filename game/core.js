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

  // 讀取遊戲資料。
  function load() {
    try { return Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || "{}")); }
    catch (e) { return fresh(); }
  }

  let game = load();

  // 儲存並通知其他畫面更新。
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(game)); } catch (e) {}
    window.dispatchEvent(new CustomEvent("ga:game", { detail: game }));
  }

  // 發金幣。once=true 時，同一個 key 只會發一次；回傳實際發了多少。
  function reward(type, key, once) {
    const amount = window.REWARDS[type] || 0;
    const id = key ? type + ":" + key : type;
    if (once && game.rewardsClaimed[id]) return 0;
    if (type === "minigameWin") {
      const today = new Date().toISOString().slice(0, 10);
      if (game.minigameWinsToday.date !== today) game.minigameWinsToday = { date: today, count: 0 };
      if (game.minigameWinsToday.count >= 3) return 0;
      game.minigameWinsToday.count++;
    }
    if (once) game.rewardsClaimed[id] = true;
    game.coins += amount;
    save();
    window.dispatchEvent(new CustomEvent("ga:reward", { detail: { type, amount } }));
    return amount;
  }

  // 買商品；金幣不夠或已擁有回傳 false。
  function buy(itemId) {
    const item = window.ITEMS.find(i => i.id === itemId) || ((window.MASCOT || {}).accessories || []).find(i => i.id === itemId);
    if (!item || game.owned.includes(itemId) || game.coins < item.price) return false;
    game.coins -= item.price;
    game.owned.push(itemId);
    save();
    return true;
  }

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
    get: () => game,
    save,
    reward,
    buy,
    setAvatar(avatar) { game.avatar = Object.assign({}, game.avatar, avatar); save(); },
    reset() { game = fresh(); save(); }
  };
  if (!window.drawAvatar) window.drawAvatar = fallbackDraw;
})();
