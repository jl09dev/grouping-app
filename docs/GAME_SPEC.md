# 遊戲化改版規格（GAME_SPEC）

> 目標：讓分組和分工不要那麼嚴肅。每個人有自己的 Q 版像素小人，在遊戲地圖上走動、交任務、領金幣，再加上破冰遊戲、聊天室和好笑的小遊戲。

## 0. 共同規則（4 個部分都要遵守）

1. 仍然遵守 `AGENTS.md`：純 HTML／CSS／JS、不用框架和套件、雙擊 `index.html` 就能跑
2. 像素圖一律用 `<canvas>` 程式畫出來（`ctx.imageSmoothingEnabled = false`），**不要用外部圖片**，避免授權問題
3. **顏色規則放寬**：遊戲畫面（canvas、小人、地圖、小遊戲）可以用彩色；按鈕、卡片、文字等介面仍維持黑白灰
4. 遊戲資料只能透過 `window.Game`（`game/core.js`）讀寫；金幣只能用 `Game.reward(類型, key, once)` 發，數字照 `data/items.js` 的 `REWARDS`
5. 部件和商品只能從 `window.ITEMS` 讀
6. 小人一律呼叫 `window.drawAvatar(ctx, avatar, x, y, scale, frame, facing)` 畫，不要自己另外畫
7. **每個部分只能改自己的檔案**（下表），要改別人的檔案或 `core.js`，先找 D
8. 手機和電腦都要能玩：電腦用方向鍵／WASD，手機用畫面上的方向鍵按鈕
9. 領到金幣時，畫面右上角金幣數字跳動一下，並顯示 Toast「+30 金幣：交付任務」

## 1. 檔案分工

| 負責人 | 分支 | 做的部分 | 只能改的檔案 |
|---|---|---|---|
| A | `dev1-avatar` | 捏小人＋商店 | `game/avatar.js`、`game/shop.js` |
| B | `dev2-street` | 像素街道（進度、交付、交接、吉祥物） | `game/street.js` |
| C | `dev3-chat` | 破冰遊戲＋聊天室 | `game/icebreaker.js`、`game/chat.js` |
| D | `dev4-minigame` | 糞 game＋整合＋測試 | `game/minigame.js`、`index.html`、`app.js`、`styles.css`、`game/core.js` |

`index.html` 載入順序（由 D 維護）：
`data/*.js` → `game/core.js` → `game/avatar.js` → `game/shop.js` → `game/street.js` → `game/icebreaker.js` → `game/chat.js` → `game/minigame.js` → `app.js`

每個 `game/*.js` 對外只提供一個掛載函式，由 D 在 `app.js` 呼叫：
`window.mountAvatarEditor(el)`、`window.mountShop(el)`、`window.mountStreet(el)`、`window.mountIcebreaker(el, members)`、`window.mountChat(el, members)`、`window.mountMinigame(el)`。
`el` 是一個空的 `<div>`；`members` 是組員陣列（含 `me`）。

## 2. 新的使用流程

```
測驗 → 捏小人（A）→ 分組 → 破冰遊戲（C）→ 拆任務認領 → 進度地圖（B）
                                         聊天室（C）隨時可開
                                         商店（A）、小遊戲（D）在地圖上
```

底部分頁改成 4 個：`測驗`、`分組`、`冒險`（進度地圖）、`聊天`。

---

## 3. Part A：小人捏人＋商店（A）

**捏人（`avatar.js`）**
- 實作 `window.drawAvatar`：16×16 像素的 Q 版小人，大頭（頭佔 8 格高）、身體 6 格、腳 2 格
- 依 `avatar` 物件畫出 5 個部位：膚色、髮型、衣服、帽子、配件；每個部件 id 都要有不同的像素圖
- `frame` 0/1：兩隻腳交替，做出走路動畫；`facing` 左右翻轉
- 捏人畫面 `mountAvatarEditor(el)`：
  - 上方大預覽（scale 8），小人會原地踏步
  - 下方 5 個分類頁籤，每個分類列出部件格子；沒擁有的顯示鎖頭和價格
  - 「隨機」按鈕、「完成」按鈕；第一次完成發 `finishAvatar` 金幣
- 測驗結果頁下方加「捏你的小人」按鈕進入（D 整合）

**商店（`shop.js`）**
- `mountShop(el)`：列出所有 price > 0 的商品，顯示像素預覽、價格、「購買」／「已擁有」
- 買之前預覽：點商品時，上方小人先試穿
- 金幣不夠時按鈕仍可按，按下顯示「還差 N 金幣」

## 4. Part B：像素街道（B）

`game/street.js` 已經有 Codex 做的第一版，從這版繼續改。完整畫面規則見 `docs/PIXEL_STYLE.md` 第 1、2、4、6、7 節。

- `mountStreet(el)`：橫向捲動的像素街道，填滿整個淺色區域；分成 4 段：發想、設計、開發、報告，目前階段以外的路段蓋霧
- 📜 **任務看板**（起點）：拆任務、依強項認領、智慧建議、分工檢查（沿用 app.js 原本的邏輯）
- 📋 **待辦看板**（每段一個）：勾我在這階段的待辦，每勾一個得 1 份飼料，並發 `todoChecked` 金幣（每個待辦只發一次）
- 📦 **交付箱**（每段一個）：我的待辦全部勾完才能交付 → 發光＋星星粒子 → 發 `taskDelivered` 金幣
- **交接**：這階段任務全部交付 → 接力棒動畫交給下一位負責人的小人 → 鏡頭跟過去 → 霧散開 → 發 `stageHandoff` 金幣 → 對話框「{名字}，換你了！」
- 🐣 **吉祥物**：在街上走動，靠近按 A 餵飼料；每次交接進化一次（蛋 → 幼年 → 成長期 → 完全體）
- **組員 NPC**：在自己負責的路段走動，靠近 3 格內才顯示名字牌、不能重疊，靠近按 A 說一句話（`ROLE_REMINDERS`）
- 右上「求助」按鈕：沒問題／有點卡／需要幫忙
- 街上放 🕹️ 遊戲機（呼叫 D 的 `mountMinigame`）和 🏪 商店（呼叫 A 的 `mountShop`）的入口；函式不存在時顯示「即將開放」
- 報告階段交付完 → 全組小人和吉祥物在終點跳舞「專案完成！」

## 5. Part C：破冰遊戲＋聊天室（C）

**破冰遊戲（`icebreaker.js`）**：分組完成後第一次進「冒險」前出現，3 個小關卡，全部完成發 `icebreakerDone`
1. **自我介紹**：組員的小人依序上台，顯示名字和角色卡
2. **猜猜誰是誰**：顯示一個角色的描述（例如「常常有新點子」），選是哪位組員 → 答對組員小人跳一下
3. **兩真一假**：我輸入關於自己的 3 句話並標出假的那句；示範資料中其他組員的回答用預先寫好的句子（寫在 `icebreaker.js` 開頭的常數）

**聊天室（`chat.js`）**
- `mountChat(el, members)`：上方一個小 canvas「聊天廣場」，所有組員的小人站在一起；誰說話，誰的頭上冒對話泡泡
- 下方是一般的訊息列表＋輸入框，訊息左邊顯示說話者的小人頭像
- 表情按鈕（👍😂🔥🙏）：按了之後自己的小人做對應動作（跳、轉圈）
- demo 用假組員：我發訊息後 1–2 秒，隨機一位組員依角色回一句預先寫好的話（寫在 `chat.js` 常數，每個角色至少 3 句）
- 第一次發言發 `chatFirstMessage`
- 訊息存在 `Game.get().chat`，最多保留 50 則

## 6. Part D：糞 game 小遊戲＋整合（D）

**小遊戲（`minigame.js`）**：做成手機廣告那種「看起來很簡單但很好笑」的小遊戲，**畫面和名字都要原創**，不要抄任何現有遊戲的角色或美術
- 建議題材：**「Deadline 大逃亡」**：組員小人被困在冰凍的教室，玩家拔掉正確的插銷，讓咖啡（暖流）流向組員、讓作業怪物掉進陷阱；選錯就爆笑失敗動畫（小人變冰塊）
- 至少 3 關，難度遞增；每關過關發 `minigameWin`（core.js 已限制一天最多 3 次）
- 失敗畫面要好笑，並有「再來一次」

**整合**
- 在 `index.html` 依上面的順序載入所有檔案，`app.js` 呼叫各部分的 `mount` 函式
- 底部分頁改 4 個，右上角顯示金幣數（監聽 `ga:game` 事件更新）
- 原本「分工」分頁的步驟 A（拆任務認領）保留；按「開始專案」後進入「冒險」地圖
- 「重設 demo」要一併呼叫 `Game.reset()`
- 每天整合一次，照第 7 節測試

## 7. 整合測試清單（D 負責）

- [ ] 從測驗 → 捏人 → 分組 → 破冰 → 認領 → 地圖，一路走完不會卡住
- [ ] 在地圖勾待辦、交付任務、交接階段，金幣數字都正確增加，而且重新整理後不會重複發
- [ ] 商店買帽子後，地圖、聊天室、捏人畫面上的小人都戴著
- [ ] 小遊戲一天最多拿 3 次金幣
- [ ] 手機寬度（390px）可以用畫面按鈕操作；電腦可以用鍵盤
- [ ] Console 沒有錯誤

## 8. 給每個人的 Codex 指令（換掉 {} 裡的字）

```
請先完整讀 AGENTS.md、docs/GAME_SPEC.md、data/items.js、game/core.js。
你負責 docs/GAME_SPEC.md 的「{Part X：名稱}」。

規則：
- 只能新增或修改這些檔案：{你的檔案}，其他檔案一律不准動
- 遊戲資料只能用 window.Game 讀寫，金幣只能用 Game.reward 發
- 小人一律用 window.drawAvatar 畫（Part A 除外，Part A 負責實作它）
- 對外只提供 GAME_SPEC 第 1 節規定的 mount 函式
- 不准用外部圖片、套件或框架；像素圖用 canvas 畫

另外做一個測試頁 test-{part}.html：只載入 data/*.js、game/core.js 和你的檔案，開起來就能單獨測試你的功能。

完成後：
1. 照 GAME_SPEC 你那一節的每一條逐項確認
2. 列出你做了哪些檔案、對外提供哪些函式
3. 列出你自己決定、規格沒寫清楚的地方
```
