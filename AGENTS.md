# AGENTS.md — 給 AI（Codex / ChatGPT / Claude Code）的開發規則

本專案是「互補分組 App」：純網頁前端、Supabase 後端，以及像素風的多人分工遊戲。
開始工作前完整讀 `docs/GAME_SPEC.md`、`docs/SYSTEM.md`，再讀本次功能相關程式與 `data/*.js`；畫圖時另讀 `docs/PIXEL_STYLE.md`。
現行依據是 GAME_SPEC、SYSTEM 與既有程式介面。`docs/SPEC.md`、`docs/DESIGN.md`、`docs/PROMPTS.md` 是第一版資料；其中 file://、三分頁、無後端及全畫面黑白灰等限制已不適用。使用者明確授權的本次任務範圍優先；發現現行規格彼此衝突時先說明，不自行改動功能規則。

## A. 技術規則

1. 只用純 HTML、CSS、JavaScript，不用 React、Vue、Tailwind、jQuery、額外套件或建置工具。
2. 允許的外部資源：Google Fonts 的 Noto Sans TC，以及 jsdelivr 的 `@supabase/supabase-js@2`。不要自行新增其他 CDN 或外部圖片。
3. 後端使用 Supabase；`config.js` 的 `BACKEND` 可切成 `"local"` 做離線資料測試。暫時切換的設定不要混入功能 commit；不可提交私密金鑰。
4. 用 Live Server、`python -m http.server` 或 GitHub Pages 開啟，不要求雙擊 file://。Google 登入必須使用已加入 Supabase Redirect URLs 的 http／https 網址。
5. `index.html` 是主入口；現有四個分頁為測驗、分組、聊天、分工，捏人是獨立區塊。保持重新整理後的班級與進度恢復。
6. 遊戲部件的資料只經 `window.Game` 讀寫；金幣只透過 `Game.reward(type, key, once)` 發放，金額照 `data/items.js` 的 `REWARDS`。購買使用既有 `Game.buy`，不直接改餘額。後端存取與交易由 Game／app 的整合層經 `window.Store` 處理。
7. 題目、角色、任務、商品等沿用 `data/*.js` 的 window 資料，不在畫面程式另寫一份。
8. localStorage 與 sessionStorage 的 key 一律以 `ga_` 開頭；正式共用資料以 Store 為準，不依賴其他人的本機存檔。
9. `formGroups` 必須是確定性的：相同輸入得到相同分組，不用亂數影響計分、選種子或同分排序。破冰遊戲的隨機打亂例外；這項限制不禁止既有班級代碼、識別碼或捏人隨機搭配。
10. 不用 `alert()`、`confirm()`、`prompt()`；提示使用既有 Toast，確認操作使用頁面內元件。
11. Console 不能有錯誤；選配模組不存在時不能產生 404 或中斷必要功能。
12. `Store.subscribe` 是 async，必須 `await` 取得取消訂閱函式；離開對應畫面、登出與切換帳號時清理，避免舊帳號資料殘留。

## B. 程式與部件介面

1. 函式和變數用英文命名，畫面文字用繁體中文；函式上方用一行中文註解說明用途。
2. 計分、分組、分工檢查維持不碰畫面的純函式：`scoreQuiz(answers)`、`formGroups(students, groupSize, groupCount)`、`checkAssignments(tasks, assignments, members)`；不擅改既有規則。
3. `game/*.js` 的畫面部件對外提供既有 mount 掛載函式，由整合層呼叫，並保留原本參數、回呼與卸載介面。不要自行增加跨部件入口。
4. 共用核心 `window.Game`、資料層 `window.Store`、小人共用繪圖 `window.drawAvatar`／既有造型輔助函式，以及規格中的 `window.TILES` 是共用介面，不能因 mount 原則刪掉或改名。
5. 小人統一用 `drawAvatar(ctx, avatar, x, y, scale, frame, facing)`；canvas 維持最近鄰像素效果，`imageSmoothingEnabled = false`。
6. 修改時保留原檔 CRLF／LF 換行，不為格式化整檔重存；以本次需要的最小差異為原則。

## C. 畫面規則

1. 依 GAME_SPEC 第 0 節：遊戲畫面（canvas、小人、地圖、小遊戲）可以彩色；按鈕、卡片、文字等介面維持黑白灰。新增美術依 `docs/PIXEL_STYLE.md`，不要因舊規則把既有遊戲畫面去色。
2. 同時支援 390px 手機與電腦；手機有畫面方向按鈕，電腦支援方向鍵／WASD。
3. 可點擊操作用 `<button>` 或 `<a>`；只有圖示的按鈕要有 `aria-label`。
4. 領獎後沿用金幣數字跳動與 Toast，成功寫入後才顯示成功；不擅加規格外功能或動畫。

## D. 協作與修改範圍

- 依 `docs/GAME_SPEC.md` 第 1 節的分工修改自己的檔案；改其他人的檔案或 `game/core.js` 先取得負責人授權。
- 不擅改 `data/`、`docs/`、`supabase/`、`config.js` 或本規則；本次任務有明確授權時依授權範圍執行，資料庫改動另行說明。
- 不刪減功能、不簡化計分或分組規則，不用 TODO、假成功或占位文字冒充完成。
- 從最新 main 開功能分支；每個任務一個 commit，完成後開 Pull Request 到 main，由負責人審查合併，不直接 push main。
- 保留工作樹中既有未提交修改，不將無關變更混入本次提交。

## E. 完成前自我檢查

以 `docs/GAME_SPEC.md` 第 7 節為準，逐項實測並區分通過、失敗、未測試與受限制；不能把程式碼閱讀當作實測通過。

- [ ] 測驗、捏人、分組、破冰、認領、地圖完整流程不會卡住（操作次序依現行登入／班級流程）。
- [ ] 勾待辦、交付、交接的金幣正確，重新整理後不重複發獎。
- [ ] 買帽子後，地圖、聊天室、捏人畫面都有戴上。
- [ ] 小遊戲一天最多領三次金幣。
- [ ] 390px 畫面按鈕與電腦鍵盤都能操作。
- [ ] Console 沒有錯誤。

## F. 完成後回報格式

1. 修改了哪些檔案。
2. 每個任務與自我檢查清單的實際結果；通過、失敗、未測試、受限制分開寫，問題附重現步驟。
3. 規格沒寫清楚而自行決定的地方。附提交與 Pull Request 連結；無法推送時明確寫「尚未 push」。
