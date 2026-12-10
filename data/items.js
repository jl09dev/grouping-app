// 像素小人的可換裝部件與商店商品（唯一資料來源，4 個部分共用）
// slot：部件位置。price：0 = 一開始就擁有；>0 = 要用金幣在商店買。
// colors 用於可換色的部件；像素圖由 game/avatar.js 依 id 畫出。
window.AVATAR_SLOTS = [
  { id: "skin",   name: "膚色" },
  { id: "hair",   name: "髮型" },
  { id: "outfit", name: "衣服" },
  { id: "shoes", name: "鞋子" },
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
  { id: "hair-imp-navy-casual", slot: "hair", name: "銀灰往後梳短髮", price: 0, color: "#AEB3C0", lookRole: "IMP", lookPair: "outfit-imp-navy-casual" },
  { id: "hair-sh-pixel-look", slot: "hair", name: "紅色高馬尾", price: 0, color: "#B54449", lookRole: "SH", lookPair: "outfit-sh-pixel-look" },
  { id: "hair-imp-pixel-look", slot: "hair", name: "銀灰低馬尾", price: 0, color: "#ADB2BF", lookRole: "IMP", lookPair: "outfit-imp-pixel-look" },
  { id: "hair-cf-pixel-look", slot: "hair", name: "紫色短碎髮", price: 0, color: "#8E69AC", lookRole: "CF", lookPair: "outfit-cf-pixel-look" },
  { id: "hair-pl-pixel-look", slot: "hair", name: "深綠鮑伯短髮", price: 0, color: "#486B45", lookRole: "PL", lookPair: "outfit-pl-pixel-look" },
  { id: "hair-me-pixel-look", slot: "hair", name: "深藍低馬尾", price: 0, color: "#2E416E", lookRole: "ME", lookPair: "outfit-me-pixel-look" },
  { id: "hair-sp-pixel-look", slot: "hair", name: "淺棕側分短髮", price: 0, color: "#94715F", lookRole: "SP", lookPair: "outfit-sp-pixel-look" },
  { id: "hair-co-pixel-look", slot: "hair", name: "橘色低馬尾", price: 0, color: "#DF7F49", lookRole: "CO", lookPair: "outfit-co-pixel-look" },
  { id: "hair-tw-pixel-look", slot: "hair", name: "粉色波浪短髮", price: 0, color: "#C97091", lookRole: "TW", lookPair: "outfit-tw-pixel-look" },
  { id: "hair-ri-pixel-look", slot: "hair", name: "金色及肩捲髮", price: 0, color: "#D4AF65", lookRole: "RI", lookPair: "outfit-ri-pixel-look" },
  { id: "outfit-tee",    slot: "outfit", name: "T 恤",     price: 0,  color: "#4A6FA5" },
  { id: "outfit-hoodie", slot: "outfit", name: "帽 T",     price: 0,  color: "#6B6B6B" },
  { id: "outfit-suit",   slot: "outfit", name: "報告西裝", price: 60, color: "#1F1F1F" },
  { id: "outfit-lab",    slot: "outfit", name: "工程師白袍", price: 60, color: "#EDEDED" },
  { id: "outfit-imp-navy-casual", slot: "outfit", name: "深藍休閒服", price: 0, color: "#263954", lookRole: "IMP", lookPair: "hair-imp-navy-casual" },
  { id: "outfit-sh-pixel-look", slot: "outfit", name: "酒紅滾邊休閒外套", price: 0, color: "#45404A", lookRole: "SH", lookPair: "hair-sh-pixel-look" },
  { id: "outfit-imp-pixel-look", slot: "outfit", name: "深青休閒襯衫", price: 0, color: "#387579", lookRole: "IMP", lookPair: "hair-imp-pixel-look" },
  { id: "outfit-cf-pixel-look", slot: "outfit", name: "紫襯裡深灰外套", price: 0, color: "#474456", lookRole: "CF", lookPair: "hair-cf-pixel-look" },
  { id: "outfit-pl-pixel-look", slot: "outfit", name: "鼠尾草綠短外套", price: 0, color: "#91A881", lookRole: "PL", lookPair: "hair-pl-pixel-look" },
  { id: "outfit-me-pixel-look", slot: "outfit", name: "深藍巡邏套裝", price: 0, color: "#28375A", lookRole: "ME", lookPair: "hair-me-pixel-look" },
  { id: "outfit-sp-pixel-look", slot: "outfit", name: "米色工作外套", price: 0, color: "#B7A78A", lookRole: "SP", lookPair: "hair-sp-pixel-look" },
  { id: "outfit-co-pixel-look", slot: "outfit", name: "奶油色休閒外套", price: 0, color: "#DBBA93", lookRole: "CO", lookPair: "hair-co-pixel-look" },
  { id: "outfit-tw-pixel-look", slot: "outfit", name: "玫瑰粉針織套裝", price: 0, color: "#B07686", lookRole: "TW", lookPair: "hair-tw-pixel-look" },
  { id: "outfit-ri-pixel-look", slot: "outfit", name: "赭黃色戶外外套", price: 0, color: "#A77939", lookRole: "RI", lookPair: "hair-ri-pixel-look" },
  { id: "shoes-default", slot: "shoes", name: "原版鞋子", price: 0 },
  { id: "SH-shoes", slot: "shoes", name: "休閒鞋", price: 0 },
  { id: "IMP-shoes", slot: "shoes", name: "皮鞋", price: 0 },
  { id: "PL-shoes", slot: "shoes", name: "瑪莉珍鞋", price: 0 },
  { id: "CO-shoes", slot: "shoes", name: "高筒帆布鞋", price: 0 },
  { id: "TW-shoes", slot: "shoes", name: "靴子", price: 0 },
  { id: "hat-none",  slot: "hat", name: "不戴",     price: 0 },
  { id: "hat-cap",   slot: "hat", name: "棒球帽",   price: 20, color: "#C0392B" },
  { id: "hat-crown", slot: "hat", name: "皇冠",     price: 120, color: "#E5B53B" },
  { id: "hat-grad",  slot: "hat", name: "學士帽",   price: 80, color: "#111111" },
  { id: "hat-beanie", slot: "hat", name: "毛帽",     price: 30, color: "#E57373" },
  { id: "hat-beret",  slot: "hat", name: "貝雷帽",   price: 40, color: "#8E2C3A" },
  { id: "hat-straw",  slot: "hat", name: "草帽",     price: 40, color: "#E8C872" },
  { id: "hat-flower", slot: "hat", name: "花冠",     price: 50, color: "#F28DB2" },
  { id: "hat-bunny",  slot: "hat", name: "兔耳髮箍", price: 60, color: "#F5F5F5" },
  { id: "hat-witch",  slot: "hat", name: "巫師帽",   price: 100, color: "#5B3F8C" },
  { id: "acc-pixel-camera", slot: "acc", name: "復古相機", price: 0, color: "#574B41" },
  { id: "acc-pixel-thermos", slot: "acc", name: "保溫瓶", price: 0, color: "#668F84" },
  { id: "acc-pixel-plant", slot: "acc", name: "小盆栽", price: 0, color: "#63854C" },
  { id: "acc-none",    slot: "acc", name: "不戴",     price: 0 },
  { id: "acc-glasses", slot: "acc", name: "眼鏡",     price: 20, color: "#111111" },
  { id: "acc-laptop",  slot: "acc", name: "筆電",     price: 50, color: "#9AA3AD" },
  { id: "acc-coffee",  slot: "acc", name: "咖啡",     price: 15, color: "#7B4B2A" },
  { id: "acc-boba",    slot: "acc", name: "珍珠奶茶", price: 20, color: "#C8A27A" },
  { id: "acc-book",    slot: "acc", name: "課本",     price: 25, color: "#3F7CAC" },
  { id: "acc-sunglasses", slot: "acc", name: "墨鏡",  price: 30, color: "#111111" },
  { id: "acc-balloon", slot: "acc", name: "氣球",     price: 35, color: "#E74C3C" },
  { id: "acc-wand",    slot: "acc", name: "星星魔杖", price: 70, color: "#F4C542" }
];

// 預設造型（新玩家）
window.DEFAULT_AVATAR = { skin: "skin-1", hair: "hair-short", hairColor: "brown", outfit: "outfit-tee", outfitColor: "sky", hat: "hat-none", acc: "acc-none", shoes: "shoes-default" };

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

// ===== 換裝規則（v2）=====
// 1. 每個人的「主要角色」決定一個招牌記號（signature），永遠畫在小人身上、不能拿掉，
//    用角色代表色畫；就算換了衣服帽子，也看得出他是哪個角色。
// 2. 髮型、衣服是「款式 × 顏色」：同一張像素圖，用下面的色票換色，不用另外畫。
// 3. 帽子和招牌記號在同一個位置時，招牌記號要移到帽子上或帽子旁邊，不能被蓋住。
window.ROLE_LOOKS = {
  PL:  { color: "#F4C542", mark: "bulb",      markName: "頭上的小燈泡" },
  ME:  { color: "#6C8EBF", mark: "monocle",   markName: "單邊眼鏡" },
  SP:  { color: "#7E57C2", mark: "headphone", markName: "耳機" },
  CO:  { color: "#2E9E8F", mark: "whistle",   markName: "胸前哨子" },
  RI:  { color: "#E8833A", mark: "scarf",     markName: "圍巾" },
  TW:  { color: "#E57399", mark: "heartclip", markName: "愛心髮夾" },
  SH:  { color: "#D64545", mark: "headband",  markName: "頭帶" },
  IMP: { color: "#8D6E4A", mark: "toolbelt",  markName: "工具腰包" },
  CF:  { color: "#4CAF6A", mark: "pencil",    markName: "耳後鉛筆" }
};

// 髮色、衣服顏色的色票（每個顏色：主色、暗色），免費全部可選
window.HAIR_COLORS = {
  black:  { name: "黑",   main: "#2B2B2B", dark: "#151515" },
  brown:  { name: "棕",   main: "#7A4B2A", dark: "#4E2E18" },
  blonde: { name: "金",   main: "#E3B54A", dark: "#B0852A" },
  pink:   { name: "粉紅", main: "#F2A6C2", dark: "#C77594" },
  blue:   { name: "藍",   main: "#6FA8DC", dark: "#3F78AC" },
  silver: { name: "銀",   main: "#C9CDD2", dark: "#8E949B" }
};
window.OUTFIT_COLORS = {
  sky:   { name: "天空藍", main: "#8EC5EA", dark: "#5A93BA" },
  lemon: { name: "檸檬黃", main: "#F6DE7A", dark: "#C9AE4A" },
  mint:  { name: "薄荷綠", main: "#9ED9B5", dark: "#68A982" },
  peach: { name: "蜜桃粉", main: "#F7B9A6", dark: "#C98672" },
  lilac: { name: "淡紫",   main: "#C6B3E6", dark: "#957FB8" },
  cream: { name: "奶油白", main: "#F3EBDD", dark: "#C9BCA6" }
};

// ===== 小組吉祥物（全組一起養一隻）=====
// 型態跟著階段進化；顏色依「全組最多的角色類型」自動決定（換色，不用另外畫）；
// 可以用金幣幫牠買 1 個配件。
window.MASCOT = {
  forms: [
    { id: "egg",   name: "蛋",     stage: "plan" },
    { id: "baby",  name: "幼年期", stage: "design" },
    { id: "teen",  name: "成長期", stage: "build" },
    { id: "adult", name: "完全體", stage: "report" }
  ],
  palettes: {
    think:  { name: "思考系", main: "#B9A6E8", dark: "#7E69B5", belly: "#EFE8FF" },
    people: { name: "人際系", main: "#F5B3A0", dark: "#C47A66", belly: "#FFF0E8" },
    action: { name: "行動系", main: "#9ED38C", dark: "#5F9E4E", belly: "#F0FBE8" }
  },
  accessories: [
    { id: "pet-none",   name: "不戴",   price: 0 },
    { id: "pet-ribbon", name: "蝴蝶結", price: 30 },
    { id: "pet-cap",    name: "小帽子", price: 40 },
    { id: "pet-scarf",  name: "小圍巾", price: 40 }
  ]
};
