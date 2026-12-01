// 像素小人的可換裝部件與商店商品（唯一資料來源，4 個部分共用）
// slot：部件位置。price：0 = 一開始就擁有；>0 = 要用金幣在商店買。
// colors 用於可換色的部件；像素圖由 game/avatar.js 依 id 畫出。
window.AVATAR_SLOTS = [
  { id: "skin",   name: "膚色" },
  { id: "hair",   name: "髮型" },
  { id: "outfit", name: "衣服" },
  { id: "hat",    name: "帽子" },
  { id: "acc",    name: "配件" }
];

window.ITEMS = [
  { id: "skin-1",   slot: "skin",   name: "膚色 1",   price: 0,  color: "#F2D3B3" },
  { id: "skin-2",   slot: "skin",   name: "膚色 2",   price: 0,  color: "#D9A77E" },
  { id: "skin-3",   slot: "skin",   name: "膚色 3",   price: 0,  color: "#9C6B4A" },
  { id: "hair-short", slot: "hair", name: "短髮",     price: 0,  color: "#2B2B2B" },
  { id: "hair-long",  slot: "hair", name: "長髮",     price: 0,  color: "#2B2B2B" },
  { id: "hair-bun",   slot: "hair", name: "包包頭",   price: 30, color: "#5A3A22" },
  { id: "hair-spiky", slot: "hair", name: "刺蝟頭",   price: 30, color: "#C98A2E" },
  { id: "outfit-tee",    slot: "outfit", name: "T 恤",     price: 0,  color: "#4A6FA5" },
  { id: "outfit-hoodie", slot: "outfit", name: "帽 T",     price: 0,  color: "#6B6B6B" },
  { id: "outfit-suit",   slot: "outfit", name: "報告西裝", price: 60, color: "#1F1F1F" },
  { id: "outfit-lab",    slot: "outfit", name: "工程師白袍", price: 60, color: "#EDEDED" },
  { id: "hat-none",  slot: "hat", name: "不戴",     price: 0 },
  { id: "hat-cap",   slot: "hat", name: "棒球帽",   price: 20, color: "#C0392B" },
  { id: "hat-crown", slot: "hat", name: "皇冠",     price: 120, color: "#E5B53B" },
  { id: "hat-grad",  slot: "hat", name: "學士帽",   price: 80, color: "#111111" },
  { id: "acc-none",    slot: "acc", name: "不戴",     price: 0 },
  { id: "acc-glasses", slot: "acc", name: "眼鏡",     price: 20, color: "#111111" },
  { id: "acc-laptop",  slot: "acc", name: "筆電",     price: 50, color: "#9AA3AD" },
  { id: "acc-coffee",  slot: "acc", name: "咖啡",     price: 15, color: "#7B4B2A" }
];

// 預設造型（新玩家）
window.DEFAULT_AVATAR = { skin: "skin-1", hair: "hair-short", outfit: "outfit-tee", hat: "hat-none", acc: "acc-none" };

// 金幣獎勵規則（所有部分都照這張表發金幣，不要自己訂數字）
window.REWARDS = {
  finishAvatar: 10,     // 第一次完成捏人
  icebreakerDone: 20,   // 完成破冰遊戲
  todoChecked: 5,       // 勾選一個待辦
  taskDelivered: 30,    // 在交付點交付一個任務
  stageHandoff: 50,     // 完成階段交接
  minigameWin: 15,      // 糞 game 過關（每天最多 3 次）
  chatFirstMessage: 5   // 第一次在聊天室發言
};
