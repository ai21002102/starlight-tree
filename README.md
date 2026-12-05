# 星光聖誕樹 ✨🎄

用一隻手在空中裝飾一棵由光點組成的 3D 聖誕樹。開鏡頭、捏住星光往上拉，樹就長出來；再捏起裝飾掛上去。
沒有鏡頭也可以用滑鼠玩。

**▶ 線上試玩：<https://ai21002102.github.io/starlight-tree/>**（不用安裝。電腦用手勢或滑鼠；手機直拿用手指點和拖，也可以開鏡頭用手勢）

*A 3D Christmas tree made of light that you decorate in mid-air with hand gestures (or a mouse). Runs entirely in your browser.* **[Try it live](https://ai21002102.github.io/starlight-tree/).**

## 怎麼玩

| 動作 | 效果 |
|---|---|
| 捏住星光往上拉（或滑鼠往上拖） | 把樹喚醒 |
| 捏調色盤的珠子／拖右邊的彩虹直條 | 選顏色 |
| 從裝飾盤捏起一個、拖到樹上放開 | 掛上去 |
| 捏裝飾盤上方的 ◀ ▶ | 換一盤裝飾 |
| 另一隻手握拳、轉手腕 | 旋轉樹 |
| 三指撮在一起搓一搓 | 撒亮粉 |
| 📷 放上照片 | 選自己的照片，變成拍立得吊飾 |
| 🌌 背景 | 星空、雪夜、壁爐邊、極光，或選一張自己的圖 |
| 💌 做成賀卡 | 把整棵樹和一句話錄成一支可以傳給別人的影片 |
| 用手捏右上角的按鈕 | 換背景、清除、重播都可以不碰滑鼠 |
| 滑鼠：按住空白處左右拖 | 旋轉樹 |
| 手機：用手指 | 從下方的盤子拖裝飾到樹上、按住空白處左右拖轉樹；右上「☰ 選單」裡有鏡頭、照片、背景、賀卡 |

內建兩盤裝飾：球飾、星星、蝴蝶結、雪花、聖誕鈴、小禮物；拐杖糖、聖誕襪、薑餅人、花圈、愛心、雪人。

## 影片賀卡

掛好之後按「💌 做成賀卡」，填收件人、一句話和署名，按「🎬 錄成影片」。

瀏覽器會當場把這棵樹錄成一支直式影片（4:5、十秒左右、沒有聲音）：裝飾一個一個掛上去，一道星塵從樹頂飛下來，把你寫的字帶到樹的下面。錄完可以先看，滿意再存檔，傳給誰都可以。

- 影片是在你自己的瀏覽器裡錄的。**沒有伺服器，沒有任何東西被上傳。**
- 用「放上照片」放的照片吊飾、用「自己的圖」選的背景，都會錄進影片。
- 錄的時候請留在這個分頁，切到別的分頁會停住。
- 需要瀏覽器支援錄影（新版的 Chrome、Edge、Safari 可以）。不支援的瀏覽器不會出現這顆按鈕。
- 選檔案（照片、背景圖）和打字一定要用滑鼠、觸控或鍵盤，這是瀏覽器的規定，手勢叫不出選檔視窗。

### 想讓自己的照片和背景每次打開都在？自己架一份

把圖放進 `public/`，再把路徑寫進 `src/custom.config.js`：

```js
export const BAKED_PHOTOS = ['photos/us.jpg'];
export const BAKED_BACKDROPS = [{ id: 'home', name: '我家客廳', src: 'backdrops/home.jpg' }];
```

這些圖就成了你那個網站的一部分，會出現在「📷 相簿」盤和背景選單裡。
注意：寫在這裡的圖會跟著你的網站公開，任何拿到網址的人都看得到。

## 隱私

- 鏡頭畫面只在你的瀏覽器裡用來認手勢，**不會上傳、不會儲存**。
- 你放上去的照片、自己選的背景圖也只留在這個分頁的記憶體裡，重新整理就沒了。
- 影片賀卡只存在你存下來的那個檔案裡；照片和背景會在影片裡，傳出去之前自己看一遍。
- 手部辨識模型會從 Google 的公開網址下載（見 `src/handTracker.js`）。

## 在自己電腦上跑

需要 Node.js 18 以上。

```bash
npm install
npm run dev
```

然後開 http://localhost:5173 。鏡頭需要 `localhost` 或 https 才開得起來。

## 加自己的裝飾

`src/classicMore.js` 是最短的範例：寫一個回傳 `THREE.Group` 的函式，用 `registerOrnament(id, { make })` 登記，
再把它放進一盤 `TRAY_SETS`。想要顏色跟著調色盤走的零件，設 `mesh.userData.tintable = true`。

放在 `src/private/` 底下的模組會被自動載入（那個資料夾已經在 `.gitignore` 裡），適合放只給自己玩的裝飾。

## 製作

- 程式：與 **Gemini**（Google）和 **Claude**（Anthropic）一起寫的
- 企劃、設計、配色與手感調校：**ai21002102**

*Built together with Gemini and Claude. Concept, design and tuning by ai21002102.*

## 致謝

- 手勢引擎來自 [abouchedidxcode/open-source-hands](https://github.com/abouchedidxcode/open-source-hands)（MIT）。
- 手部辨識用的是 Google 的 [MediaPipe](https://github.com/google-ai-edge/mediapipe)（Apache-2.0）。
- 3D 繪圖用的是 [three.js](https://threejs.org/)（MIT）。

完整清單與授權全文見 `THIRD-PARTY.md` 與 `licenses/`。

## 授權

程式以 MIT 授權釋出，見 `LICENSE`。用到的第三方元件見 `THIRD-PARTY.md`。
