# 互補分組 App｜12/15 報告前測試

正式站兩種寬度均可由 TEST 完成測驗、由 GROUP 完成破冰並發言。登出及立即發送第一則訊息仍有間歇問題。

## 環境與計時

- 基準 main：`6c4526808d7658950251d7b2aab3a26c300f204d`。正式站 app.js 與基準忽略行尾差異後相同。日期依台北時間。
- 正式站：[GitHub Pages](https://jl09dev.github.io/grouping-app/)，正式 Supabase；Chrome 159.0.8154.58，Windows，Playwright 1.66.0。1280×900、390×844；獨立重進測試為 900px 高。390 是桌機瀏覽器窄視窗，實機欄位留給 Muse。
- 本機：Node 24.15.0 載入基準的 data 與 app 函式。Game 使用 Chrome、本機 Store、獨立瀏覽器儲存與真正的重新整理。這些結果不涵蓋正式資料庫交易。
- 依 [一起搭測試計畫](https://github.com/jl09dev/yiqida/blob/main/docs/test-plan.md) 分 System、Security、Performance、Recovery。計時值僅代表本次裝置與網路。離線案例測試送出前已斷線。
- 重跑方式見 docs/tests 各 .mjs 檔頭。Playwright 安裝在 repo 外。browser.mjs 的 `--fresh-group` 每個寬度僅用一次 GROUP；加 `--after-guest` 先以訪客登入、登出。正式站本輪各批次建班嘗試合計保守上限 13 次（6＋2＋2＋3，含可能未送出的點擊），上限 15。勿整套重跑。

## 案例

| 編號 | 分類 | 步驟 | 預期 |
|---|---|---|---|
| E2E-1 | System | TEST → 開始測驗 → 逐題作答 12 次 → 確認角色 → 準備分組 | 顯示角色並進入有組員的分組頁。 |
| E2E-2 | System | GROUP → 聊天 → 回答三題 → 查看角色介紹 → 等一般聊天室載入 → 發言 | 畫面列出成員角色，聊天紀錄顯示本人訊息。 |
| E2E-3 | System | 完成分組後登出，再分別測 TEST、GROUP、訪客登入並計時 | 能重進，失敗時看得到原因與重試入口。 |
| E2E-4 | System | GROUP 分好組後記錄班級識別碼、各組人員及順序 → 重新整理 | 仍在同一班分組頁，各組成員相同。 |
| U1 | System | 20 名學生分 3 或 4 組，各重跑 20 次並比對全體 ID | 分組穩定，人數為 7/7/6 或 5/5/5/5，每人剛好出現一次。 |
| U2 | System | 輸入空答案、全部第一選項與輪選答案，依題庫獨立計票 | 九項得分與前二／前三角色的順序吻合。 |
| U3 | System | 四階段各設一項適配任務，分別指派給唯一組員及全部取消 | 完整分派無警告；空分派指出未認領任務和閒置組員。 |
| G1 | System | 同 key 領兩次 → 重新整理並還原帳號 → 再領一次 | 只有第一次加幣。 |
| G2 | System | 同帳號同 UTC 日以四個相異 key 領過關獎勵 | 前三次各 15，第四次 0。 |
| G3 | System | 分別呼叫待辦、交付、交接獎勵並比對 data/items.js | 回傳金額與 REWARDS 一致。 |
| S0 | Security | 聊天室送出含無作用排版標籤的文字；本機以同類文字作破冰組員名 | 畫面顯示角括號與標籤文字。 |
| S1 | Security | 驗收聊天及破冰顯示不可信文字時的腳本執行隔離 | 使用者文字無法執行腳本。 |
| S2 | Security | 核對訪客對不同班級的訊息與任務存取邊界 | 其他班級的資料不可讀寫。 |
| P1 | Performance | 每寬開新 context，依序導覽首頁三次，計時至測試代碼欄可輸入 | 取得三筆及其算術平均。 |
| P2 | Performance | 每寬取前三次成功 GROUP 操作，從送出至看到自己的組員 | 三筆有效樣本及平均；無規定門檻。 |
| P3 | Performance | 以 Lighthouse 手機預設模式載入正式首頁 | 取得 Performance 分數。 |
| R1 | Recovery | 進簡潔模式、認領首階段任務、勾完待辦 → 離線繳交 → 復線再按繳交 | 顯示錯誤、復線可交；每個已交任務只有一筆 30 金幣獎勵。 |
| R2 | Recovery | 一般聊天頁離線發言 → 看錯誤 → 復線重送 → 重新整理並數同文訊息 | 提示傳送失敗；復線成功，重新整理後同文只有一則。 |
| ERR | System | 全程收集 console.error、pageerror、HTTP 錯誤及失敗請求 | 正常流程無未處理例外或資源錯誤。 |

## 測試結果

| 編號 | 日期 | 測試者 | 裝置／瀏覽器／寬度 | 結果 | 數據或備註 | 截圖 |
|---|---|---|---|---|---|---|
| E2E-1 | 2026-12-13 | Codex | 正式站 Chrome，1280／390 | 通過 | 兩寬均完成；首次 TEST 進入測驗分別 8.06、8.56 秒。 | — |
| E2E-2 | 2026-12-13 | Codex | 正式站 Chrome，1280／390 | 通過 | 兩寬複測完成。初次在破冰結束立即送出，25 秒內未見該訊息；等待歷史訊息載入後成功。 | [桌機](tests/chat-1280.png) · [窄版](tests/chat-390.png) |
| E2E-3 | 2026-12-13 | Codex | 正式站 Chrome，1280／390 | 失敗 | 首次 1280 按登出後 25 秒仍等不到入口。390 登出重進 TEST 曾見「找不到這個班級」，下一次 GROUP 未能完成點擊。獨立複測成功秒數（TEST／GROUP／訪客）：1280 為 5.94／9.51／1.87；390 為 6.97／9.54／1.88。 | — |
| E2E-4 | 2026-12-13 | Codex | 正式站 Chrome，1280／390 | 通過 | 兩寬皆通過；聊天的重新整理證據另見 R2。 | — |
| U1 | 2026-12-13 | Codex | 本機 Node | 通過 | 兩組案例各 20 次。 | — |
| U2 | 2026-12-13 | Codex | 本機 Node | 通過 | 三組輸入皆吻合。 | — |
| U3 | 2026-12-13 | Codex | 本機 Node | 通過 | 兩種配置均命中預期。 | — |
| G1 | 2026-12-13 | Codex | 本機 Chrome | 通過 | 5、0、0；刷新後餘額 5。 | — |
| G2 | 2026-12-13 | Codex | 本機 Chrome | 通過 | 15、15、15、0。 | — |
| G3 | 2026-12-13 | Codex | 本機 Chrome | 通過 | 5／30／50；僅驗 Game 介面。R1 另驗正式站交付。 | — |
| S0 | 2026-12-13 | Codex | 正式站及本機 Chrome | 通過 | 聊天兩寬正式站實測；破冰在本機掛載元件驗證角色名稱顯示原字串、沒有新增粗體元素。 | [桌機](tests/chat-1280.png) · [窄版](tests/chat-390.png) |
| S1 | 2026-12-13 | Codex | 正式站 | 受限制 | 未向正式站送入可執行內容；S0 僅涵蓋純文字呈現。破冰一般介面只有選項，沒有自由輸入欄。 | — |
| S2 | 2026-12-13 | Codex | 原始碼 | 受限制 | 僅審閱 supabase/schema.sql：tasks 與 messages 政策以 my_group_ids() 限定。正式部署權限未實測。 | — |
| P1 | 2026-12-13 | Codex | 正式站 Chrome，1280／390 | 通過 | 1280：1.08／0.10／0.09，平均 0.42 秒。390：1.00／0.10／0.08，平均 0.39 秒。首筆新工作階段，後兩筆沿用快取。 | — |
| P2 | 2026-12-13 | Codex | 正式站 Chrome，1280／390 | 通過 | 1280：11.73／9.97／9.51，平均 10.40 秒。390：10.51／10.67／11.20，平均 10.79 秒。涵蓋新工作階段與登出後重進。 | — |
| P3 | 2026-12-13 | Codex | Lighthouse 手機 | 通過 | Lighthouse 13.8.0，68/100，單次量測；未設及格線。 | — |
| R1 | 2026-12-13 | Codex | 正式站 Chrome，1280／390 | 通過 | 兩寬皆顯示「讀取 groups失敗：TypeError: Failed to fetch」。390 複測亦曾顯示「讀取 reward_log失敗：TypeError: Failed to fetch；獎勵尚未領取時會在重新整理後重試」。復線成功，該帳號的交付獎勵紀錄只有一筆 30。 | — |
| R2 | 2026-12-13 | Codex | 正式站 Chrome，1280／390 | 通過 | 兩寬皆顯示「新增 messages失敗：TypeError: Failed to fetch」，重新整理後只看到一則。 | — |
| ERR | 2026-12-13 | Codex | 正式站 Chrome，1280／390 | 失敗 | 登出附近反覆出現 Maximum call stack size exceeded；另有未定位的 404。原文見下表。 | — |
| M1 |  | Muse |  | 未測 | 桌機完整 TEST |  |
| M2 |  | Muse |  | 未測 | 實體手機完整 TEST |  |
| M3 |  | Muse |  | 未測 | 桌機 GROUP 與分組名單 |  |
| M4 |  | Muse |  | 未測 | 實體手機 GROUP 與分組名單 |  |
| M5 |  | Muse |  | 未測 | 登出後 TEST |  |
| M6 |  | Muse |  | 未測 | 登出後 GROUP |  |
| M7 |  | Muse |  | 未測 | 登出後訪客登入 |  |
| M8 |  | Muse |  | 未測 | 重新整理恢復進度 |  |
| M9 |  | Muse |  | 未測 | 破冰角色與分組名單一致 |  |
| M10 |  | Muse |  | 未測 | 破冰逾時後進角色介紹 |  |
| M11 |  | Muse |  | 未測 | 一般聊天與重新整理 |  |
| M12 |  | Muse |  | 未測 | 簡潔模式離線繳交及復線 |  |
| M13 |  | Muse |  | 未測 | 聊天離線重送 |  |
| M14 |  | Muse |  | 未測 | 換裝、小鎮與遊戲幣 |  |

## 問題與重現

**Demo 前必修**

1. TEST 完成分組後按登出，立即用學生測試入口重進。桌機曾等候 25 秒仍無入口，手機曾顯示「找不到這個班級」。登出附近另反覆收到 `Maximum call stack size exceeded`。獨立工作階段可重進三個入口，故屬間歇問題。上述觀察尚不足以判定共同根因。
2. GROUP → 聊天 → 完成破冰 → 一出現輸入框就傳第一則訊息。首次兩種寬度皆在 25 秒內未見該訊息；等歷史訊息載入再傳，兩寬皆成功。驗收時應能保留首則輸入並看見送出結果或可操作的重試提示。

**Demo 後再改**

- 排查正常導覽時的 404。只有瀏覽器 Console 訊息，未取得對應資源 URL。手機 Lighthouse Performance 68，可作後續比較基準。
- Slack 已知、此次未另驗：換裝屋部分商品顯示「失敗：找不到商品」（回報線上少 11 項）；一般班級代碼要求 Google 登入；小人不能往回走；小鎮回換裝屋的路不易找到。

## 錯誤與網路紀錄

下表保留 Console 與例外的原文，以及失敗請求的路徑及瀏覽器錯誤碼。相同項目合併。重整取消與刻意斷網皆可能產生失敗請求，不能據此判定伺服器故障。此次未觀察到 HTTP 500。

| 類型 | 原文或路徑 | 次數 |
|---|---|---:|
| console | `Failed to load resource: net::ERR_INTERNET_DISCONNECTED` | 81 |
| console | `Failed to load resource: the server responded with a status of 404 ()` | 4 |
| network | `/rest/v1/class_members net::ERR_ABORTED` | 5 |
| network | `/rest/v1/class_members net::ERR_INTERNET_DISCONNECTED` | 12 |
| network | `/rest/v1/classes net::ERR_ABORTED` | 4 |
| network | `/rest/v1/groups net::ERR_ABORTED` | 4 |
| network | `/rest/v1/groups net::ERR_INTERNET_DISCONNECTED` | 15 |
| network | `/rest/v1/messages net::ERR_ABORTED` | 1 |
| network | `/rest/v1/messages net::ERR_INTERNET_DISCONNECTED` | 5 |
| network | `/rest/v1/owned_items net::ERR_INTERNET_DISCONNECTED` | 12 |
| network | `/rest/v1/profiles net::ERR_ABORTED` | 5 |
| network | `/rest/v1/reward_log net::ERR_INTERNET_DISCONNECTED` | 13 |
| network | `/rest/v1/rpc/ga_claim_reward net::ERR_ABORTED` | 3 |
| network | `/rest/v1/tasks net::ERR_INTERNET_DISCONNECTED` | 12 |
| network | `/rest/v1/todo_checks net::ERR_INTERNET_DISCONNECTED` | 12 |
| network | `/s/notosanstc/v40/-nF7OG829Oofr2wohFbTp9i1OCEK.woff2 net::ERR_ABORTED` | 2 |
| network | `/s/notosanstc/v40/-nF7OG829Oofr2wohFbTp9iFOkMQAewlpbGXhhyYs0QF3kPVyLylzU95vTq1Ltj5xQez1g.108.woff2 net::ERR_ABORTED` | 1 |
| network | `/s/notosanstc/v40/-nF7OG829Oofr2wohFbTp9iFOkMQAewlpbGXhhyYs0QF3kPVyLylzU95vTq1Ltj5xQez1g.111.woff2 net::ERR_ABORTED` | 1 |
| network | `/s/notosanstc/v40/-nF7OG829Oofr2wohFbTp9iFOkMQAewlpbGXhhyYs0QF3kPVyLylzU95vTq1Ltj5xQez1g.113.woff2 net::ERR_ABORTED` | 2 |
| network | `/s/notosanstc/v40/-nF7OG829Oofr2wohFbTp9iFOkMQAewlpbGXhhyYs0QF3kPVyLylzU95vTq1Ltj5xQez1g.114.woff2 net::ERR_ABORTED` | 2 |
| network | `/s/notosanstc/v40/-nF7OG829Oofr2wohFbTp9iFOkMQAewlpbGXhhyYs0QF3kPVyLylzU95vTq1Ltj5xQez1g.115.woff2 net::ERR_ABORTED` | 1 |
| network | `/s/notosanstc/v40/-nF7OG829Oofr2wohFbTp9iFOkMQAewlpbGXhhyYs0QF3kPVyLylzU95vTq1Ltj5xQez1g.116.woff2 net::ERR_ABORTED` | 2 |
| network | `/s/notosanstc/v40/-nF7OG829Oofr2wohFbTp9iFOkMQAewlpbGXhhyYs0QF3kPVyLylzU95vTq1Ltj5xQez1g.117.woff2 net::ERR_ABORTED` | 2 |
| network | `/s/notosanstc/v40/-nF7OG829Oofr2wohFbTp9iFOkMQAewlpbGXhhyYs0QF3kPVyLylzU95vTq1Ltj5xQez1g.118.woff2 net::ERR_ABORTED` | 1 |
| network | `/s/notosanstc/v40/-nF7OG829Oofr2wohFbTp9iFOkMQAewlpbGXhhyYs0QF3kPVyLylzU95vTq1Ltj5xQez1g.119.woff2 net::ERR_ABORTED` | 2 |
| network | `/s/notosanstc/v40/-nF7OG829Oofr2wohFbTp9iFOkMQAewlpbGXhhyYs0QF3kPVyLylzU95vTq1Ltj5xQez1g.120.woff2 net::ERR_ABORTED` | 2 |
| network | `/s/notosanstc/v40/-nF7OG829Oofr2wohFbTp9iFOkMQAewlpbGXhhyYs0QF3kPVyLylzU95vTq1Ltj5xQez1g.121.woff2 net::ERR_ABORTED` | 2 |
| network | `/s/notosanstc/v40/-nF7OG829Oofr2wohFbTp9iFOkMQAewlpbGXhhyYs0QF3kPVyLylzU95vTq1Ltj5xQez1g.122.woff2 net::ERR_ABORTED` | 2 |
| network | `/s/notosanstc/v40/-nF7OG829Oofr2wohFbTp9iFOkMQAewlpbGXhhyYs0QF3kPVyLylzU95vTq1Ltj5xQez1g.123.woff2 net::ERR_ABORTED` | 2 |
| pageerror | `Maximum call stack size exceeded` | 154 |
