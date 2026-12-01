// 9 種團隊角色（參考 Belbin 團隊角色理論，描述為本組自行撰寫）
// 這是唯一的角色資料來源。不要在其他檔案重新定義角色。
window.ROLES = [
  { id: "PL",  name: "智多星", en: "Plant",               category: "think",  short: "想新點子",   desc: "常有別人沒想到的點子，擅長發想主題和解決卡關的問題。", watchOut: "點子很多，記得確認做不做得完。" },
  { id: "ME",  name: "審議者", en: "Monitor Evaluator",   category: "think",  short: "客觀判斷",   desc: "冷靜比較各種方案的優缺點，幫團隊做出合理的決定。",     watchOut: "分析時也要給出建議，不要只挑毛病。" },
  { id: "SP",  name: "專家",   en: "Specialist",          category: "think",  short: "專業技術",   desc: "在某個領域特別強，能負責最需要專業的部分。",           watchOut: "記得把你懂的東西分享給組員。" },
  { id: "CO",  name: "協調者", en: "Co-ordinator",        category: "people", short: "分配協調",   desc: "看得出每個人擅長什麼，能主持討論、分配工作。",         watchOut: "分配之外，自己也要認領實際工作。" },
  { id: "RI",  name: "外交家", en: "Resource Investigator", category: "people", short: "找資源人脈", desc: "很會對外溝通、找資料和資源，能幫團隊打開新管道。",     watchOut: "一開始熱情很高，記得持續跟進。" },
  { id: "TW",  name: "凝聚者", en: "Teamworker",          category: "people", short: "團隊氣氛",   desc: "注意每個人的狀況，化解衝突，讓大家願意一起合作。",     watchOut: "需要做決定時，也要說出自己的意見。" },
  { id: "SH",  name: "鞭策者", en: "Shaper",              category: "action", short: "推動進度",   desc: "有衝勁，會推動團隊往前走，不讓進度卡住。",             watchOut: "催進度時注意語氣，避免組員壓力太大。" },
  { id: "IMP", name: "執行者", en: "Implementer",         category: "action", short: "落實執行",   desc: "能把想法變成具體計畫，穩定地一步一步完成。",           watchOut: "計畫需要調整時，試著保持彈性。" },
  { id: "CF",  name: "完成者", en: "Completer Finisher",  category: "action", short: "細節品質",   desc: "注重細節，會檢查錯誤，確保成果準時又完整。",           watchOut: "不用每件事都自己檢查，可以請組員幫忙。" }
];

window.ROLE_CATEGORIES = {
  think:  { name: "思考型", desc: "負責想法和專業" },
  people: { name: "人際型", desc: "負責溝通和合作" },
  action: { name: "行動型", desc: "負責執行和完成" }
};
