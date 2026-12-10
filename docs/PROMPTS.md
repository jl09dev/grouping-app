此為第一版指令，已過時，請以 AGENTS.md 為準

# 給 AI 的指令（直接複製貼上）

## 1. ChatGPT 電腦版 / Codex（第一次製作）

```
你是這個專案的前端工程師。請在這個資料夾裡做出「互補分組 App」的可操作 HTML demo。

開始前請依序完整讀完：AGENTS.md、docs/SPEC.md、docs/DESIGN.md、data/ 裡的 4 個 .js 檔。
AGENTS.md 是必須遵守的規則；SPEC.md 是功能規格；DESIGN.md 是視覺規範（只能用黑白灰）。

要產出的檔案只有 3 個：index.html、styles.css、app.js。
不要修改 data/、docs/、AGENTS.md。

做的順序：
1. 先做共用版面、底部分頁列、DESIGN.md 的所有元件樣式
2. 再做「測驗」分頁（含計分 scoreQuiz）
3. 再做「分組」分頁（含分組演算法 formGroups，照 SPEC 3-2 每一步做，不要自己改規則）
4. 最後做「分工」分頁的步驟 A 和步驟 B（含 checkAssignments）

完成後，照 AGENTS.md 的 E 自我檢查清單逐項確認，再用 F 的格式回報。
如果規格有不清楚的地方，選最簡單的做法，並在回報裡列出來，不要自己加功能。
```

> 如果 ChatGPT 沒辦法直接讀資料夾：把 `AGENTS.md`、`docs/SPEC.md`、`docs/DESIGN.md`、`data/` 的 4 個檔案全部上傳到對話，再貼上面的指令，並在最後加一句「請直接給我 index.html、styles.css、app.js 三個完整檔案的內容」。

## 2. 修改用（做完後想改東西）

```
請先重新讀 AGENTS.md 和 docs/SPEC.md。
我要修改的地方：<在這裡寫要改什麼>
只改跟這件事有關的程式，其他功能和樣式維持原樣。
改完後重新跑一次 AGENTS.md 的 E 自我檢查清單，並說明你改了哪些檔案的哪些部分。
```

## 3. Claude Code（在 repo 資料夾裡執行）

```
請先完整讀 AGENTS.md、docs/SPEC.md、docs/DESIGN.md 和 data/ 裡所有檔案，然後照 AGENTS.md 的規則做出 index.html、styles.css、app.js。

要求：
- 先用 3–5 行說明你的實作計畫，再開始寫
- 照 SPEC.md 3-2 的分組演算法逐步實作，不要自己改規則
- 不要修改 data/、docs/、AGENTS.md、CLAUDE.md
- 完成後用瀏覽器實際打開 index.html，逐項執行 AGENTS.md 的 E 自我檢查清單
- 最後用 AGENTS.md F 的格式回報，並 git commit，訊息寫「feat: 完成三頁 HTML demo」
```

## 4. 建立 GitHub repo（在這個資料夾裡打開終端機）

```
git init
git add .
git commit -m "docs: 規格、視覺規範與假資料"
gh repo create grouping-app --private --source=. --push
```

沒有安裝 `gh` 的話：到 GitHub 網站建立一個空的 repo，再執行
```
git remote add origin https://github.com/<你的帳號>/grouping-app.git
git branch -M main
git push -u origin main
```
也可以直接用 GitHub Desktop：File → Add local repository → 選這個資料夾 → Publish repository。
