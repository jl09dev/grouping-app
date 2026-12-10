window.CONFIG = {
  BACKEND: "supabase",     // "local" = 本機假後端；"supabase" = Supabase
  ALLOW_GUEST: true,       // 正式版改成 false，關閉訪客／測試登入
  ALLOWED_DOMAIN: "",      // 空字串 = 任何帳號都能登入；正式版填 "g.nccu.edu.tw"
  TEST_CLASS_CODE: "TEST01", // 測試用課程代碼：輸入後自動建立只有自己＋假同學的測試班；正式版改成空字串關閉
  SUPABASE_URL: "https://oefvjspdvqiwmcawfddl.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_zT35OYMmeQ0o1wJOUGfvNg_jIBUKLMv",  // 公開金鑰，可以放在前端
  // 選配零件合併進 main 後加到這裡，正式網站（GitHub Pages）才會載入，例如 "game/icebreaker.js"、"game/tiles.js"
  OPTIONAL_MODULES: ["game/icebreaker.js"]
};
