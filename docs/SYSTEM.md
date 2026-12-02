# 系統規格（SYSTEM）：後端、登入、多人同步

> 負責人：芊禕。組員的零件（A～D）都不需要讀這份文件。
> 後端使用 **Supabase**（PostgreSQL＋即時同步＋Google 登入），前端仍是純 HTML／JS，部署在 GitHub Pages。

## 1. 專案邊界

**做**：Google 登入、老師開班、學生加入、測驗、湊滿人數自動互補分組、捏小人、破冰、即時聊天室、像素街道（任務認領／待辦／交付／交接同步）、吉祥物、金幣、商店、糞 game、app 內通知（小鈴鐺）、GitHub Pages 上線。

**不做**（報告列為未來規劃）：組員互評、真的檔案上傳、手機推播、街上即時看到別人走動、老師手動調整組別。

## 2. 角色與權限

| 角色 | 誰 | 能做什麼 |
|---|---|---|
| 老師 | 建立班級的人 | 設定班級人數、組數；看準備人數；人數不夠時可按「提前開始分組」 |
| 學生 | 用班級代碼加入的人 | 做測驗、按「準備分組」、之後的所有功能 |

- 登入：Google 帳號。**測試期間任何 Google 帳號都能登入**；正式版只允許政大網域（只要改 `config.js` 的 `ALLOWED_DOMAIN` 一行）
- 每個人只能讀寫自己班級的資料（Supabase Row Level Security）

## 3. 分組流程

```
老師建立班級（班級名稱、人數 N、組數 G）→ 得到 6 碼班級代碼
學生登入 → 輸入代碼加入 → 做測驗 → 按「準備分組」
系統顯示「已準備 n / N」
n = N 時 → 自動執行互補分組（沿用 app.js 的 formGroups，組數改用 G）
→ 每個人的畫面自動跳到「你的組別」
```

- **只會分一次**：第一個發現人數到齊的人，先把班級狀態從 `collecting` 改成 `grouping`（只有一個人改得成功），由他執行分組並寫回結果
- 老師可以按「提前開始分組」，用目前已準備的人分組
- **demo 模式**：老師建立班級時可勾選「用假同學補滿人數」，用 `data/students.js` 的假資料補到 N 人（因為 demo 只有上台的人操作）

## 4. 資料表（也是報告裡的 ER 圖）

| 資料表 | 主要欄位 | 說明 |
|---|---|---|
| `profiles` | id（=登入帳號）、email、display_name | 使用者 |
| `classes` | id、code、name、teacher_id、class_size、group_count、status（collecting／grouping／grouped）、demo_fill | 班級 |
| `class_members` | class_id、user_id、answers、roles、primary_role、ready、group_id、avatar（json）、coins | 學生在班上的資料、測驗結果、小人造型、金幣 |
| `groups` | id、class_id、group_no、current_stage、mascot_form、mascot_palette、mascot_accessory、mascot_food | 組別與吉祥物 |
| `tasks` | id、group_id、name、stage、fit_roles、effort、steps（json）、assignee_id、delivered_at | 任務、認領、交付 |
| `todo_checks` | task_id、step_index、checked_by、checked_at | 待辦勾選 |
| `messages` | id、group_id、user_id、text、created_at | 聊天室 |
| `notifications` | id、user_id、type、text、read、created_at | 小鈴鐺通知 |
| `reward_log` | user_id、reward_key（唯一）、amount、created_at | 發過的金幣；同一個 key 只能發一次，防止重複領 |
| `owned_items` | user_id、item_id | 買過的商品 |

## 5. 同步範圍與做的順序

| 順序 | 同步的東西 | 做法 |
|---|---|---|
| 1 | 登入、開班、加入、準備人數、分組結果 | 資料表＋即時訂閱 `classes`、`class_members` |
| 2 | 聊天室訊息 | 即時訂閱 `messages` |
| 3 | 任務認領、待辦、交付、交接、目前階段 | 即時訂閱 `tasks`、`todo_checks`、`groups` |
| 4 | 小人造型、金幣、商店、吉祥物 | 存在 `class_members`、`groups`、`owned_items`、`reward_log` |
| 5 | 通知 | 有人交接給你、聊天室有新訊息 → 寫一筆 `notifications` |

- 每做完一個順序就上線測一次，**做到哪裡都能 demo**
- `game/core.js` 的 `window.Game` 介面不變，只把裡面的 localStorage 換成 Supabase，組員的零件不用改

## 6. demo 方式

上台的人準備 **2～3 台裝置**（例：老師筆電＋2 支手機）：
1. 筆電當老師建班（勾假同學補滿）→ 手機兩人加入、做測驗、按準備 → 自動分組
2. 兩支手機在聊天室互傳訊息
3. 手機 A 交付任務 → 手機 B 跳出通知、街道上輪到 B 接手 → 吉祥物進化
