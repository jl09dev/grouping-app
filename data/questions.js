// 強項測驗題目（自編，參考 Belbin 理論；不是 Belbin 官方問卷）
// 12 題，每題 3 個選項，每個選項對應 1 個角色，選到 +1 分。
// 每個角色剛好出現 4 次，所以每個角色最高 4 分，總分固定 12 分。
// 題目內容之後可以改，但必須維持「每個角色出現次數相同」。
window.QUESTIONS = [
  { id: 1, text: "專案剛開始、要決定題目時，你通常會…", options: [
    { role: "PL",  text: "丟出好幾個別人沒想過的點子" },
    { role: "IMP", text: "先確認這個題目能不能在期限內做完" },
    { role: "CO",  text: "引導大家輪流發言，最後整理出共識" } ] },
  { id: 2, text: "討論卡住、大家意見很多的時候，你會…", options: [
    { role: "SH",  text: "推大家趕快做決定，不想再拖" },
    { role: "ME",  text: "把每個方案的優缺點列出來比較" },
    { role: "TW",  text: "注意有沒有人不開心，幫忙緩和氣氛" } ] },
  { id: 3, text: "遇到自己不會的東西，你通常會…", options: [
    { role: "RI",  text: "去問學長姐、朋友，或上網找資源" },
    { role: "CF",  text: "先把已經會的部分做到沒有錯" },
    { role: "SP",  text: "自己研究到完全弄懂為止" } ] },
  { id: 4, text: "看到組員交上來的成果，你第一個反應是…", options: [
    { role: "PL",  text: "想到可以怎麼做得更特別" },
    { role: "ME",  text: "客觀判斷這樣做行不行得通" },
    { role: "CF",  text: "抓出錯字、格式和小錯誤" } ] },
  { id: 5, text: "分配工作的時候，你比較常…", options: [
    { role: "CO",  text: "看每個人擅長什麼來分配" },
    { role: "TW",  text: "主動接下大家不想做的部分" },
    { role: "SP",  text: "負責自己最專業的那一塊" } ] },
  { id: 6, text: "離截止日只剩三天，你會…", options: [
    { role: "RI",  text: "找外部工具或資源來加快速度" },
    { role: "SH",  text: "催進度，請大家今晚先交初稿" },
    { role: "IMP", text: "排出每天的待辦，照計畫完成" } ] },
  { id: 7, text: "組員最常稱讚你的是…", options: [
    { role: "PL",  text: "常常有新點子" },
    { role: "SP",  text: "某個領域特別強" },
    { role: "TW",  text: "很好相處，大家都願意跟你合作" } ] },
  { id: 8, text: "需要跟老師或其他組溝通時，你會…", options: [
    { role: "CO",  text: "代表全組把問題整理好再去問" },
    { role: "RI",  text: "很自然就能聊開，順便交到朋友" },
    { role: "ME",  text: "先想清楚要問什麼，避免浪費時間" } ] },
  { id: 9, text: "團隊合作時，你最受不了的是…", options: [
    { role: "SH",  text: "進度一直沒有往前推" },
    { role: "IMP", text: "計畫一直變來變去" },
    { role: "CF",  text: "交出去的東西有錯" } ] },
  { id: 10, text: "如果可以自由選，你最想負責…", options: [
    { role: "PL",  text: "發想主題和創意" },
    { role: "RI",  text: "對外訪談、蒐集資料" },
    { role: "IMP", text: "把企劃變成實際的成品" } ] },
  { id: 11, text: "開會的時候，你通常…", options: [
    { role: "CO",  text: "主持會議、控制時間" },
    { role: "ME",  text: "先安靜聽完，再提出關鍵問題" },
    { role: "CF",  text: "記下待辦事項和期限" } ] },
  { id: 12, text: "有組員沒做好自己的部分，你會…", options: [
    { role: "SH",  text: "直接跟他說清楚哪裡要改" },
    { role: "TW",  text: "私下關心他是不是遇到困難" },
    { role: "SP",  text: "如果是我擅長的部分，我會幫忙補上" } ] }
];
