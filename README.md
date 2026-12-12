# 互補分組 App（期末專題 demo）

以 Belbin 九種團隊角色測驗分成互補組別，再透過像素小人、破冰遊戲、聊天室與街道上的任務認領、待辦、交付和交接完成專案。前端是純 HTML／CSS／JavaScript，後端是 Supabase，部署在 GitHub Pages。

## 資料夾內容

| 檔案／目錄 | 內容 |
|---|---|
| `index.html`、`app.js`、`styles.css` | 主入口、登入／班級與畫面整合、樣式 |
| `config.js` | BACKEND（supabase／local）、Google 網域、訪客登入與選配模組設定 |
| `game/` | Store、Game 核心、小人、商店、街道、破冰、聊天與小遊戲 |
| `supabase/` | 資料表、RLS 與交易等資料庫 SQL；依負責人確認的部署狀態執行，不重複套用 |
| `data/*.js` | 角色、測驗題目、假學生、任務範本與商品／獎勵資料 |
| `docs/GAME_SPEC.md` | 現行遊戲規格、組員分工與第 7 節整合測試清單 |
| `docs/SYSTEM.md` | 後端、登入、班級流程與多人同步規格 |
| `docs/PIXEL_STYLE.md` | 像素畫風與色票 |
| `AGENTS.md`、`CLAUDE.md` | 現行 AI 開發規則，以及 Claude 的規則入口 |
| `test-a.html`、`test-c.html`、`test-d.html` | 小人、破冰與小遊戲的獨立測試頁 |
| `docs/SPEC.md`、`docs/DESIGN.md`、`docs/PROMPTS.md` | 第一版文件，部分已過時；開發請以現行規格與 AGENTS.md 為準 |

## 在本機執行

不需 npm 或建置。以 VS Code Live Server 開啟 `index.html`，或在專案根目錄執行：

```sh
python -m http.server 5500 --bind 127.0.0.1
```

再開啟 <http://127.0.0.1:5500/>。不要用雙擊 file:// 驗收；Google 登入需要 http／https 網址，且該網址必須列在 Supabase 的 Redirect URLs。本機其他埠可用於 local 測試，Google 登入則需先確認允許的轉址設定。

`config.js` 預設使用 Supabase。離線資料驗收可暫時將 `BACKEND` 設成 `"local"`，用訪客暱稱登入；測完還原，不提交測試設定。local 的資料在同來源瀏覽器 localStorage 共用，登入狀態在各分頁 sessionStorage；不會同步到其他裝置，也不支援 Google 登入。Supabase 模式使用已設定的 Google provider，並可由 `ALLOW_GUEST` 控制是否顯示訪客登入。

只載入現有選配模組；目前 `game/icebreaker.js` 和 `game/tiles.js`（小鎮街道素材）都已提供，兩者都列在 `config.js` 的 `OPTIONAL_MODULES`。

## 修改題目或資料

須先取得負責人授權：測驗在 `data/questions.js`（各角色出現次數須一致）、假學生在 `data/students.js`、任務範本在 `data/tasks.js`、商品和獎勵在 `data/items.js`。遊戲狀態透過 `window.Game`，金幣只用 `Game.reward`，不直接修改餘額。

## 分支與交付狀態

| 分支 | 負責人 | 工作與目前狀態 |
|---|---|---|
| `dev1-avatar` | A | 小人、換裝、商店；main 已有小人與商店整合及 PixelLab 轉向圖，分支後續仍有換裝更新，依 PR 審查合併 |
| `dev2-street` | B | 地圖素材包；`game/tiles.js` 使用 Sunnyside World 素材畫地面、道路、房子、樹和小擺設，告示牌、遊戲機、閘門仍用 street.js 既有繪圖 |
| `dev3-chat` | C | 破冰遊戲；`game/icebreaker.js` 已合併與接入 main，聊天室由負責人維護 |
| `dev4-minigame` | D | Deadline 大逃亡小遊戲；`game/minigame.js`、`test-d.html` 已合併與接入 main |
| `main` | 芊禕 | 後端、登入、聊天室、像素街道與整合部署 |

1. 工作前取得最新 main，從 main 開功能分支；保留既有未提交修改。
2. 只改 GAME_SPEC 第 1 節或本次明確授權的檔案；跨分工改動先找負責人。
3. 每個任務一個 commit，完成後開 Pull Request 到 main，由芊禕審查合併；不直接 push main。
4. 依 GAME_SPEC 第 7 節，在 390px 和電腦寬測試；逐項記錄通過／失敗及重現步驟，不宣稱未執行的測試通過。

## 素材來源

小鎮街道的地面、道路、房子、樹和小擺設來自 [Sunnyside World](https://danieldiggle.itch.io/sunnyside)，作者 Daniel Diggle。只放用到的裁切圖（`assets/town/sunnyside/`），依作者條款可修改、可商用，不可單獨轉售或重新打包素材，也不可拿去訓練 AI。
