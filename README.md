# 互補分組 App（期末專題 demo）

先用測驗了解每個人的團隊角色（參考 Belbin 9 種團隊角色），再把全班分成互補的組別，最後引導每組依強項分工、一起把專案做完。

## 資料夾內容

| 檔案 | 內容 |
|---|---|
| `AGENTS.md` | 給 AI（Codex／ChatGPT／Claude Code）的開發規則 |
| `CLAUDE.md` | 指向 AGENTS.md（給 Claude Code 用） |
| `docs/SPEC.md` | 功能規格：三個功能、計分、分組演算法、引導規則 |
| `docs/DESIGN.md` | 視覺規範：黑白灰顏色、字體、元件 |
| `docs/PROMPTS.md` | 直接複製給 ChatGPT／Codex／Claude Code 的指令 |
| `data/*.js` | 角色、測驗題目、假學生、任務範本 |

## 怎麼打開 demo
做好之後，直接雙擊 `index.html` 用瀏覽器打開即可，不需要安裝任何東西。

## 修改題目或資料
- 測驗題目：改 `data/questions.js`（每個角色出現的次數要一樣）
- 假學生：改 `data/students.js`
- 任務範本：改 `data/tasks.js`

## 分支規則

| 分支 | 負責人 | 負責的部分 |
|---|---|---|
| `dev1-avatar` | A | 捏小人、商店 |
| `dev2-street` | B | 地圖素材包 |
| `dev3-chat` | C | 破冰遊戲 |
| `dev4-minigame` | D | 糞 game |
| `main` | 芊禕 | 後端、聊天室、像素街道、整合、上線 |

1. 每個人只在自己的分支工作，只改 `docs/GAME_SPEC.md` 第 1 節規定的檔案
2. 開始工作前先執行 `git pull origin main`
3. 做完一個功能就發 Pull Request 到 `main`，由芊禕合併
4. 不准直接 push 到 `main`
