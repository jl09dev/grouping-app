# AGENTS.md — 給 AI（Codex / ChatGPT / Claude Code）的開發規則

你要做的是「互補分組 App」的**可操作 HTML demo**。開始寫任何程式之前，先完整讀完下面這些檔案：

1. `docs/SPEC.md`：功能規格（要做什麼、每個規則）
2. `docs/DESIGN.md`：視覺規範（黑白灰風格、元件）
3. `data/roles.js`、`data/questions.js`、`data/students.js`、`data/tasks.js`：所有資料

規格和這份規則衝突時，以這份規則為準。規格沒寫到的地方，選**最簡單**的做法，並在最後的回報裡列出來。

## A. 技術規則（必須遵守）

1. 只用純 HTML + CSS + JavaScript（ES2020）。**不要**用 React、Vue、Tailwind、jQuery、任何 npm 套件、任何建置工具
2. 唯一允許的外部資源：Google Fonts 的 Noto Sans TC
3. 檔案結構固定如下，不要新增其他檔案（除非下面有列出）：
   ```
   index.html      ← 唯一的頁面
   styles.css      ← 所有樣式
   app.js          ← 所有邏輯
   data/*.js       ← 已經寫好的資料，不要改內容
   ```
4. `index.html` 依序載入：`data/roles.js`、`data/questions.js`、`data/students.js`、`data/tasks.js`、`app.js`（用一般 `<script src>`，不要用 `type="module"`，也不要用 `fetch` 讀資料）
5. **必須能直接雙擊 `index.html` 用瀏覽器打開就正常運作**（file:// 協定），不需要伺服器
6. 3 個分頁是同一個 `index.html` 裡的 3 個區塊，用 JS 切換顯示；網址加上 `#quiz`、`#group`、`#tasks`，重新整理後停在同一分頁
7. 資料只從 `window.ROLES`、`window.QUESTIONS`、`window.STUDENTS`、`window.STAGES`、`window.TASK_TEMPLATE`、`window.ROLE_REMINDERS` 讀取。**不要**把資料重新寫死在 app.js 裡
8. localStorage 的 key 一律用 `ga_` 開頭
9. 不要用 `Math.random()`；分組結果必須每次都一樣
10. 不要用 `alert()`、`confirm()`、`prompt()`；提示用 DESIGN.md 的 Toast
11. 開啟頁面後，瀏覽器 Console 不能有任何錯誤

## B. 程式風格

1. app.js 依功能分段，每段開頭用註解標題：`// ===== 共用工具 =====`、`// ===== 測驗 =====`、`// ===== 分組 =====`、`// ===== 分工 =====`
2. 計分、分組、分工檢查這三個核心邏輯，寫成**不碰畫面的純函式**（輸入資料 → 回傳結果），畫面再呼叫它們：
   - `scoreQuiz(answers)` → `{ scores, myRoles }`
   - `formGroups(students, groupSize)` → 組別陣列
   - `checkAssignments(tasks, assignments, members)` → 檢查訊息陣列
3. 函式和變數用英文命名；畫面上的文字一律繁體中文
4. 每個函式上方用一行中文註解說明它做什麼
5. 顏色、間距只能用 DESIGN.md 的 CSS 變數，不要在 JS 或 HTML 寫死色碼

## C. 畫面規則

1. 嚴格照 `docs/DESIGN.md`：**只有黑白灰**，不准出現任何彩色
2. 寬度 390px 的手機版；在電腦上置中
3. 所有可以點的東西都要用 `<button>` 或 `<a>`，不要在 `<div>` 上綁 click
4. 只有圖示的按鈕要加 `aria-label`
5. 不要加規格沒有的功能、頁面、動畫特效或說明文字

## D. 不准做的事

- 不准刪減規格裡的功能或簡化計分／分組規則
- 不准用「TODO」「之後實作」「Lorem ipsum」留空
- 不准修改 `data/` 裡的檔案（如果發現資料有問題，在回報裡說明）
- 不准修改 `docs/` 和這份 `AGENTS.md`

## E. 完成前自我檢查（每一項都要實際確認）

- [ ] 雙擊 index.html 能打開，Console 沒有錯誤
- [ ] 測驗：12 題都能作答，可以回上一題，結果頁顯示 2–3 個角色和 9 列分數長條
- [ ] 全部選每題第 1 個選項時，主要角色應該是「智多星」（4 分）
- [ ] 還沒做測驗就點「分組」，會看到空狀態
- [ ] 分組：每組人數選 5 → 4 組（6/5/5/5 人）；連按兩次「重新分組」結果完全一樣
- [ ] 「為什麼同一組」和「推薦分工方式」有依規則產生
- [ ] 分工步驟 A：「智慧建議」能填滿所有認領；有任務沒人認領時按「開始專案」會顯示錯誤
- [ ] 分工步驟 B：引導卡 3 個待辦可勾選、計數會變；「需要幫忙」會推薦組員
- [ ] 重新整理頁面後，資料和分頁都還在；「重設 demo」能清空
- [ ] 畫面上沒有任何彩色

## F. 完成後回報格式

1. 做了哪些檔案
2. 自我檢查清單的結果（每項打勾或說明問題）
3. 規格沒寫清楚、你自己做決定的地方（逐條列出）
