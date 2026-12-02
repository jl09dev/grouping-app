# 遊戲化改版規格（GAME_SPEC）

> 目標：讓分組和分工不要那麼嚴肅。每個人有自己的 Q 版像素小人，在遊戲地圖上走動、交任務、領金幣，再加上破冰遊戲、聊天室和好笑的小遊戲。

## 0. 共同規則（4 個部分都要遵守）

1. 仍然遵守 `AGENTS.md`：純 HTML／CSS／JS、不用框架和套件、雙擊 `index.html` 就能跑
2. 像素圖一律用 `<canvas>` 程式畫出來（`ctx.imageSmoothingEnabled = false`），**不要用外部圖片**，避免授權問題
3. **顏色規則放寬**：遊戲畫面（canvas、小人、地圖、小遊戲）可以用彩色；按鈕、卡片、文字等介面仍維持黑白灰
4. 遊戲資料只能透過 `window.Game`（`game/core.js`）讀寫；金幣只能用 `Game.reward(類型, key, once)` 發，數字照 `data/items.js` 的 `REWARDS`
5. 部件和商品只能從 `window.ITEMS` 讀
6. 小人一律呼叫 `window.drawAvatar(ctx, avatar, x, y, scale, frame, facing)` 畫，不要自己另外畫
7. **每個部分只能改自己的檔案**（下表），要改別人的檔案或 `core.js`，先找芊禕
8. 手機和電腦都要能玩：電腦用方向鍵／WASD，手機用畫面上的方向鍵按鈕
9. 領到金幣時，畫面右上角金幣數字跳動一下，並顯示 Toast「+30 金幣：交付任務」

## 1. 檔案分工

| 負責人 | 分支 | 做的部分 | 只能改的檔案 |
|---|---|---|---|
| A | `dev1-avatar` | 捏小人＋商店 | `game/avatar.js`、`game/shop.js`、`test-a.html` |
| B | `dev2-street` | 地圖素材包（地圖格子、建築、互動物件、吉祥物） | `game/tiles.js`、`test-b.html` |
| C | `dev3-chat` | 破冰遊戲 | `game/icebreaker.js`、`test-c.html` |
| D | `dev4-minigame` | 糞 game | `game/minigame.js`、`test-d.html` |
| 芊禕 | `main` | 後端、登入、聊天室、像素街道、整合、上線 | 其他所有檔案 |

（組員只做獨立零件，不用跟彼此溝通；全部串接由芊禕負責。要改 `data/` 或 `core.js` 請找芊禕。）

`index.html` 載入順序（由芊禕維護）：
`data/*.js` → `game/core.js` → `game/avatar.js` → `game/shop.js` → `game/tiles.js` → `game/street.js` → `game/icebreaker.js` → `game/chat.js` → `game/minigame.js` → `app.js`

每個 `game/*.js` 對外只提供一個掛載函式，由芊禕在 `app.js` 呼叫：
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

## 3. Part A：捏小人＋商店（A）

**換裝範圍（照 `data/items.js` 的 v2 規則）**

| 部位 | 可以選什麼 | 怎麼做 |
|---|---|---|
| 膚色 | 3 種 | 換色 |
| 髮型 | 4 種款式（2 種免費、2 種要買） | 每種畫一次 |
| 髮色 | `HAIR_COLORS` 6 色，全部免費 | 換色，不用另外畫 |
| 衣服 | 4 種款式（2 種免費、2 種要買） | 每種畫一次 |
| 衣服顏色 | `OUTFIT_COLORS` 6 色，全部免費 | 換色，不用另外畫 |
| 帽子 | 不戴＋3 種 | 每種畫一次 |
| 配件 | 不戴＋3 種 | 每種畫一次 |
| **角色招牌記號** | 依主要角色自動決定，**不能拿掉** | `ROLE_LOOKS`，用角色代表色畫 |

- **保留角色特色**：每個人的主要角色有一個招牌記號（例：智多星頭上的小燈泡、審議者的單邊眼鏡），不管怎麼換裝都會畫出來；帽子會擋到時，招牌記號要移到帽子上或旁邊
- **換色做法**：每種髮型、衣服只畫一次，用「主色、暗色」兩個顏色畫；換色時把這兩個顏色換成色票裡的顏色
- **風格**：Q 版，頭和身體 1:1；眼睛 2 格高加白色亮點、粉紅腮紅；外框用深咖啡色 `#3B2615`；預設正面；站著時每 0.5 秒上下彈 1 格
- `drawAvatar(ctx, avatar, x, y, scale, frame, facing)` 的 `avatar` 物件多了 `hairColor`、`outfitColor`，另外用 `avatar.role`（主要角色 id）決定招牌記號；沒有 role 就不畫
- 捏人畫面 `mountAvatarEditor(el, onFinish)`：上方大預覽；分類頁籤（膚色、髮型、衣服、帽子、配件）；髮型和衣服頁籤裡，下面多一排顏色圓點可以選；預覽旁顯示「你的招牌：{markName}」
- 商店 `mountShop(el)`：只賣要付錢的款式和帽子、配件；顏色全部免費不用賣

## 4. Part B：地圖素材包（B）

只做「畫圖的函式」，不做遊戲邏輯。全部畫在 canvas 上，16×16 為一格，顏色只用 `docs/PIXEL_STYLE.md` 的色票。

- `window.TILES.draw(ctx, name, x, y, scale)`：畫一格地圖，`name` 至少有：`grass`、`grass-flower`、`path`、`path-edge`、`water`、`tree`（16×32）、`bush`、`fence`、`fog`
- `window.TILES.drawObject(ctx, name, x, y, scale, frame)`：畫互動物件，至少有：`house`（48×48）、`board-task`（任務看板）、`board-todo`（待辦看板）、`box-delivery`（交付箱，`frame` 1 = 發光）、`arcade`（遊戲機）、`shop`（商店）、`mascot-nest`（吉祥物的窩）、`baton`（接力棒）
- `window.TILES.drawMascot(ctx, form, palette, accessory, x, y, scale, frame)`：吉祥物
  - `form`：`egg`、`baby`、`teen`、`adult`（照 `data/items.js` 的 `MASCOT.forms`），每種 2 格待機動畫
  - `palette`：`think`、`people`、`action`，用 `MASCOT.palettes` 換色，每種型態只畫一次
  - `accessory`：`pet-none`、`pet-ribbon`、`pet-cap`、`pet-scarf`
- 測試頁 `test-b.html`：把所有格子、物件、4 種型態 × 3 種顏色的吉祥物排成一張展示圖

## 5. Part C：破冰遊戲＋聊天室（C）

**破冰遊戲（`icebreaker.js`）**：分組完成後第一次進「冒險」前出現，3 個小關卡，全部完成發 `icebreakerDone`，並呼叫 `mountIcebreaker(el, members, onDone)` 的 `onDone()`
1. **自我介紹**：組員的小人依序上台，顯示名字和角色卡
2. **猜猜誰是誰**：顯示一個角色的描述（例如「常常有新點子」），選是哪位組員 → 答對組員小人跳一下
3. **兩真一假**：我輸入關於自己的 3 句話並標出假的那句；示範資料中其他組員的回答用預先寫好的句子（寫在 `icebreaker.js` 開頭的常數）

（聊天室改由芊禕負責，因為要接後端。）

## 6. Part D：糞 game（D）

`mountMinigame(el, onWin)`：原創的「Deadline 大逃亡」，手機廣告那種好笑的拔插銷小遊戲，**畫面和名字都要原創**，不要抄任何現有遊戲。
- 組員小人被困在冰凍的教室，玩家拔掉正確的插銷，讓咖啡（暖流）流向組員、讓作業怪物掉進陷阱；選錯就爆笑失敗動畫（小人變冰塊）
- 先做 1 關，有時間再做到 3 關；每關過關呼叫 `Game.reward("minigameWin")` 和 `onWin()`
- 失敗畫面要好笑，並有「再來一次」
- 小人用 `window.drawAvatar` 畫
- 測試頁 `test-d.html`

## 7. 整合測試清單（芊禕負責）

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
