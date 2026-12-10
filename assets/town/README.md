# 小鎮像素素材規格（B：地圖素材）

這份清單給 B 用：每一張要畫的圖、尺寸、檔名、要不要透明，以及可以直接貼給 **PixelLab** 和 **Codex** 的指令。
畫好的 PNG 直接放進這個資料夾（`assets/town/`），檔名照下表，程式就能照 `manifest.json` 找到它們。

> 為什麼放在這裡而不是 `docs/`：`AGENTS.md` 規定 AI 不能改 `docs/`，所以規格跟素材放在一起。

---

## 1. 共同規則（每張圖都要遵守）

| 項目 | 規則 |
|---|---|
| 視角 | 俯視 3/4 視角（看得到屋頂和正面牆），跟現在的街道一樣 |
| 比例 | **圖片 2px = 現在世界 1 格**。一塊地磚從 16×16 變成 **32×32**，所有東西都是現在的 2 倍大、細節也多一倍 |
| 輪廓 | 1px 深色外框（`#3B2615` ink，或該物件的深色） |
| 光源 | 左上；陰影落在右下 |
| 顏色 | 以 `docs/PIXEL_STYLE.md` 色票為主，可以加同色系的亮／暗一階，但不要漸層、不要模糊、不要抗鋸齒 |
| 背景 | 地磚（`tile_*`）**不透明、四邊要能無縫拼接**；其他所有物件**透明背景 PNG** |
| 文字 | 圖上**不要畫字**。「任務告示牌」「繳交任務」等提示文字由程式用 HTML 疊上去，這樣才看得清楚、也能改 |
| 檔案 | PNG、尺寸要剛好等於下表（PixelLab 產出若不同，用 Piskel / Aseprite 裁切，不要縮放） |

**主要色票**：草 `#8CC56B`、草陰影 `#5E9E4B`、葉 `#3F7A3A`、土路 `#E8D7A8`、路邊 `#CDB67E`、木 `#A0643C`、深木 `#6B3F24`、屋頂紅 `#C9503A`、深紅 `#8E3324`、石 `#B8B2A7`、水 `#5BB4D9`、羊皮紙 `#F6E7C1`、墨 `#3B2615`、金 `#FFD45C`、夜紫 `#4B3F72`。

---

## 2. 素材清單

優先度：**P0 = 星期一 demo 前一定要有**，P1 = 有時間再做（沒有的話程式繼續用色塊畫）。

| # | 檔名 | 尺寸 (px) | 透明 | 優先 | 用途 |
|---|---|---|---|---|---|
| 1 | `tile_grass_1.png` | 32×32 | 否 | P0 | 一般草地 |
| 2 | `tile_grass_2.png` | 32×32 | 否 | P0 | 草地變化款（幾根草叢），和 1 交錯避免重複感 |
| 3 | `tile_grass_flower.png` | 32×32 | 否 | P1 | 草地＋黃白小花 |
| 4 | `tile_path.png` | 32×32 | 否 | P0 | 土路中間 |
| 5 | `tile_path_edge_top.png` | 32×32 | 否 | P0 | 上半是草、下半是土路的接邊 |
| 6 | `tile_path_edge_bottom.png` | 32×32 | 否 | P0 | 上半是土路、下半是草的接邊 |
| 7 | `obj_notice_board.png` | 64×64 | 是 | P0 | **任務告示牌**：走過去認領任務 |
| 8 | `obj_house_submit.png` | 160×144 | 是 | P0 | **第一間小房子：繳交任務**（像郵局） |
| 9 | `obj_house_wardrobe.png` | 160×144 | 是 | P0 | **第二間小房子：換裝＋寵物零食店** |
| 10 | `obj_arcade.png` | 48×64 | 是 | P0 | 遊戲機（小遊戲入口） |
| 11 | `obj_tree.png` | 64×80 | 是 | P0 | 樹 |
| 12 | `obj_bush.png` | 48×32 | 是 | P0 | 樹叢 |
| 13 | `obj_gate.png` | 48×48 | 是 | P1 | 兩章之間的木頭拱門 |
| 14 | `obj_pond.png` | 128×48 | 是 | P1 | 小池塘 |
| 15 | `obj_fence.png` | 32×32 | 是 | P1 | 一段木籬笆（可左右重複） |
| 16 | `obj_lamp.png` | 32×64 | 是 | P1 | 路燈 |
| 17 | `obj_flowers.png` | 32×32 | 是 | P1 | 一小叢花 |
| 18 | `ui_name_plate.png` | 96×24 | 是 | P1 | 空白木頭名牌，程式在上面寫「任務告示牌」等字 |
| 19 | `icon_pet_snack.png` | 32×32 | 是 | P1 | 寵物零食道具圖示（道具欄、商店用） |

`manifest.json` 裡每個物件都有 `anchor`：物件「踩在地上」的那一點（通常是底部中間）。畫的時候讓物件底部貼齊圖片底部、左右置中，程式才會擺對位置。

---

## 3. 怎麼用 PixelLab 畫

1. 地磚（1–6）：用 PixelLab 的**俯視地圖 tileset** 功能（tile size 選 32），一次產出草地↔土路的接邊組；或用一般生圖、尺寸設 32×32，再自己檢查四邊能不能接。
2. 物件（7–19）：用一般生圖，**寬高填下表尺寸**，打開透明背景（no background），視角選 high top-down / 3/4。
3. 每次都把下面的「共同風格」接在指令後面。產出 2–4 張挑最好的一張。

**共同風格（每個指令最後都貼上）：**

```
cozy farming-village pixel art, top-down 3/4 view, crisp 1px dark brown outline, light from top-left, shadow bottom-right, limited warm palette (grass #8CC56B, leaf #3F7A3A, dirt path #E8D7A8, wood #A0643C, roof red #C9503A, cream #F6E7C1, outline #3B2615), no text, no letters, no anti-aliasing, no gradients
```

### 各圖的 PixelLab 指令

| # | 指令（再接上共同風格） |
|---|---|
| 1 | `seamless grass ground tile, soft green with a few darker grass strokes, very subtle pattern` |
| 2 | `seamless grass ground tile, green with two small grass tufts, slightly different from plain grass` |
| 3 | `seamless grass ground tile with three tiny yellow and white flowers` |
| 4 | `seamless dirt path ground tile, light sandy beige with a few small pebbles` |
| 5 | `seamless ground tile, top half green grass, bottom half sandy dirt path, wavy natural border with a darker beige edge line` |
| 6 | `seamless ground tile, top half sandy dirt path, bottom half green grass, wavy natural border with a darker beige edge line` |
| 7 | `wooden village quest notice board on two posts, small roof on top, several pinned paper notes and one gold pin, transparent background` |
| 8 | `small cozy post office house, cream walls, red tiled roof, wooden door, a big wooden mail drop box with a gold slot next to the door, a small envelope sign above the door with no letters, transparent background` |
| 9 | `small cozy boutique shop house, cream walls, purple roof, red and white striped awning, shop window showing a shirt and a hat, a small basket of pet treats and a bone-shaped sign by the door with no letters, transparent background` |
| 10 | `retro arcade cabinet, dark purple body, glowing blue screen, red control panel with joystick and gold buttons, transparent background` |
| 11 | `round leafy tree with brown trunk and soft shadow at the base, transparent background` |
| 12 | `small round green bush with a few lighter leaves, transparent background` |
| 13 | `small wooden archway gate made of two posts and a crossbeam, transparent background` |
| 14 | `small blue pond with stone edges and a lily pad, transparent background` |
| 15 | `short horizontal wooden fence segment, two posts and two rails, tileable left to right, transparent background` |
| 16 | `old wooden street lamp post with a warm yellow lantern, transparent background` |
| 17 | `small cluster of yellow and white flowers with green leaves, transparent background` |
| 18 | `blank horizontal wooden name plate sign, plain light wood face with darker frame, no letters, transparent background` |
| 19 | `pet treat icon, small bone-shaped biscuit, transparent background` |

---

## 4. 怎麼用 Codex 畫

Codex 不擅長直接「生圖」，但很會**寫程式一格一格畫像素**，而且尺寸、顏色會剛好。做法：把下面的共同開頭＋單張描述一起貼給 Codex，讓它寫一支 Python 腳本產出 PNG。

**共同開頭（每次都貼）：**

```
在 jl09dev/grouping-app repo 裡新增 tools/draw-town/draw_<名稱>.py（Python 3 + Pillow），
執行後輸出 assets/town/<檔名>，尺寸剛好 <寬>×<高> px。規則：
- 逐像素畫（用 2D 陣列或 putpixel/rectangle），不准縮放、不准抗鋸齒、不准漸層
- 只用這些顏色（可加同色系亮/暗一階）：#8CC56B #5E9E4B #3F7A3A #E8D7A8 #CDB67E #A0643C #6B3F24 #C9503A #8E3324 #B8B2A7 #5BB4D9 #F6E7C1 #3B2615 #FFD45C #4B3F72
- 俯視 3/4 視角，1px #3B2615 外框，光從左上、陰影在右下
- 地磚不透明且四邊無縫；其他物件 RGBA 透明背景，物件底部貼齊圖片底部、左右置中
- 圖上不要有文字
- 不要改 game/ 底下任何檔案
畫完把結果放大 8 倍另存 /tmp/preview.png 給我看。
要畫的東西：
```

**再接上單張描述**（用中文就好）：

| # | 檔名 / 尺寸 | 描述 |
|---|---|---|
| 1 | `tile_grass_1.png` 32×32 | 草地底色 #8CC56B，散落 5–6 道 #5E9E4B 短草紋 |
| 2 | `tile_grass_2.png` 32×32 | 同上，再加兩叢 #3F7A3A 小草叢 |
| 3 | `tile_grass_flower.png` 32×32 | 草地＋三朵 2×2 的黃 #F4E04D／白 #F6F6F6 小花 |
| 4 | `tile_path.png` 32×32 | 土路 #E8D7A8，散落幾顆 #CDB67E 小石子 |
| 5 | `tile_path_edge_top.png` 32×32 | 上 12px 草地、下方土路，交界是 2px #CDB67E 波浪邊 |
| 6 | `tile_path_edge_bottom.png` 32×32 | 上方土路、下 12px 草地，交界 2px #CDB67E 波浪邊 |
| 7 | `obj_notice_board.png` 64×64 | 兩根木柱撐起的告示牌，上有小屋簷，板面貼 3 張羊皮紙便條、一顆金色圖釘 |
| 8 | `obj_house_submit.png` 160×144 | 郵局小屋：米色牆、紅屋頂（有瓦片紋）、木門、門旁一個有金色投遞口的大木箱、兩扇藍窗 |
| 9 | `obj_house_wardrobe.png` 160×144 | 服飾＋寵物零食店：米色牆、紫屋頂、紅白條紋遮雨棚、櫥窗裡有衣服和帽子、門邊一籃骨頭餅乾 |
| 10 | `obj_arcade.png` 48×64 | 復古遊戲機台：深紫機身、藍色螢幕、紅色操作台、搖桿和金色按鈕 |
| 11 | `obj_tree.png` 64×80 | 圓樹冠（三層綠：亮、中、暗）、棕色樹幹、腳下橢圓陰影 |
| 12 | `obj_bush.png` 48×32 | 圓樹叢，左上有亮綠高光 |
| 13–19 | 見第 2 節尺寸 | 照 PixelLab 指令的描述畫 |

Codex 適合畫：地磚、樹叢、籬笆、名牌、告示牌這類規則形狀。房子細節多，建議優先給 PixelLab，再用 Codex 或 Piskel 修顏色和尺寸。

---

## 5. 放進 repo 的步驟

1. 從 `main` 開一個分支，例如 `dev2-street-assets`。
2. 把 PNG 照第 2 節檔名放進 `assets/town/`（檔名全小寫、底線，跟表格一字不差）。
3. 確認尺寸：在終端機跑 `file assets/town/*.png`，每張的寬高要跟表格一樣。
4. 開啟 `assets/town/` 的圖片確認背景真的透明（地磚除外）。
5. commit、push、開 PR 到 `main`，PR 說明列出這次放了哪幾張。

### 程式怎麼接（給負責 `game/street.js` 的人）

- 讀 `assets/town/manifest.json`（或把它的內容直接寫成 `window.TOWN_ASSETS`，因為 `file://` 不能 fetch），用 `new Image()` 預載每個 `file`。
- 圖片載入成功就用 `ctx.drawImage(img, x - anchor[0]/scale, y - anchor[1]/scale, w/scale, h/scale)` 畫；**載入失敗（檔案還沒交）就退回現在的色塊畫法**，所以素材可以一張一張交，不會讓畫面壞掉。
- 世界放大後，畫布要用至少 2 倍解析度畫，32px 地磚的細節才不會被縮掉。
- 每個可互動建築上方由程式畫 HTML 文字提示（例如「任務告示牌」「繳交任務」「換裝・寵物零食」），不要畫在圖上。
