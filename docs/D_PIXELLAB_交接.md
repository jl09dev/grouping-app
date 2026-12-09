# D 交接：用 PixelLab 完成換裝（髮型、衣服、小道具）

分支：`d-pixellab-wardrobe`（已包含目前進度）。完成後開 PR 給芊禕合併，**不要直接推 main**。

## 0. 目前進度（這個分支已經有的）

- 9 個角色的左、右、背面已改用 PixelLab 生成的圖（`game/avatar.js` 裡的 `pixellabTurnArt`）。
- 換髮色、衣服色、膚色時，會用部位遮罩（`pixellabTurnMasks`）重新上色。
- 帽子和配件（`data/items.js` 的 hat-* / acc-*）用程式畫在新圖上，位置看 `gearAnchors`。
- 新增 6 頂帽子、5 個配件。上線前要在 Supabase 執行 `supabase/items-v2.sql`，由芊禕處理。
- 已知問題：程式畫的帽子和配件有點方方的、不夠精緻。換部件（穿別的角色的衣服）時，側面仍是舊圖。

## 1. 連接 PixelLab（擇一）

先到 pixellab.ai 註冊。免費試用約 40 次生成，每天另有少量獎勵。在帳號設定裡取得 **API Token**。

**Token 規則（很重要）**
- 只能放在自己電腦的環境變數，不能貼到聊天、程式碼或 GitHub。
- Windows 設定方式：開始 → 搜尋「編輯帳戶的環境變數」→ 新增：
  - 名稱：`PIXELLAB_TOKEN`
  - 值：你的 Token
- 設定完要把 Codex、VS Code、PowerShell 全部關掉再重開，才讀得到新變數。

### A. Codex

編輯 `C:\Users\<你>\.codex\config.toml`，加上：

```toml
[mcp_servers.pixellab]
url = "https://api.pixellab.ai/mcp"
bearer_token_env_var = "PIXELLAB_TOKEN"
```

重開 Codex 後，對它說：「呼叫 PixelLab 的 get_balance，回報剩餘額度，不要顯示 Token」。

### B. Claude Code

在 PowerShell 執行：

```powershell
claude mcp add --transport http pixellab https://api.pixellab.ai/mcp --header "Authorization: Bearer $env:PIXELLAB_TOKEN"
```

再請 Claude Code 呼叫 `get_balance` 確認可以連線。

### C. 直接跑腳本（不需要 AI 幫你呼叫）

`tools/pixellab/` 裡的腳本會讀 Codex 的設定檔（A 的設定）和環境變數：

| 腳本 | 用途 |
|---|---|
| `batch-rotate.cjs` | 正面圖轉成 8 個方向 |
| `run-rest.cjs` | 接續跑完批次（中斷後重跑同一行即可） |
| `walk-schema.cjs` | 只查走路動畫工具的參數，不扣額度 |

輸出都放在 `tools/pixellab/out/`，這個資料夾**不要 commit**。

## 2. 要做的事

### 範圍（每個角色）

- 髮型 2–3 種：含原本的
- 衣服 2–3 套：含原本的
- 小道具：幾個就好，可以重新生成現有道具讓它更精緻，例如帽子、珍奶、氣球

### 建議做法（最省額度）

1. **做正面**：用 PixelLab 的圖片編輯工具，改原角色正面圖（128×128）的髮型或衣服，產生新的正面圖。原角色正面圖可以用 `tools/side-review/render.cjs` 匯出。
2. **轉方向**：用 `rotate_image`（direction 填 `south`）轉成 8 方向，只取 south、west、east、north。128×128 每次 2 額度。
3. **控制組合數**：每個角色做「髮型 A×衣服 A」這類整套組合即可，大約 2–4 套，不要做到全排列。
   - 9 角色 × 3 套新造型 × 2 額度 ≈ 54 次
4. **小道具**：用小尺寸生成（例如 32×32），或整套畫進角色圖裡。

### 接進遊戲

- 參考 `pixellabTurnArt` 的格式（列段 RLE，base64）。新增「角色 × 造型」對應的 4 方向圖。
- 在換裝屋讓玩家選「造型 1／2／3」。商店價格與 `data/items.js`、`supabase/game-sync.sql` 要同步（伺服器會驗證價格）。
- 遮罩、定位點的產生方式：目前是芊禕請 Claude 寫的 Python 一次性算出來的。新圖可以先不做換色，只用原色。

## 3. 檢查清單（開 PR 前）

- [ ] `node tools/side-review/check.cjs` 全部通過
- [ ] `test-a.html` 換裝屋的試走小地圖，上下左右都正常，Console 沒有紅字
- [ ] 沒有 commit 任何 Token 或 `tools/pixellab/out/`
- [ ] PR 說明附上：每個角色的造型預覽圖、實際用掉多少額度
