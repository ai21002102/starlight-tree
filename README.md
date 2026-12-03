# 星光聖誕樹 ✨🎄

用一隻手在空中裝飾一棵由光點組成的 3D 聖誕樹。開鏡頭、捏住星光往上拉，樹就長出來；再捏起裝飾掛上去。
沒有鏡頭也可以用滑鼠玩。

*A 3D Christmas tree made of light that you decorate in mid-air with hand gestures (or a mouse). Runs entirely in your browser.*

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

內建兩盤裝飾：球飾、星星、蝴蝶結、雪花、聖誕鈴、小禮物；拐杖糖、聖誕襪、薑餅人、花圈、愛心、雪人。

## 隱私

- 鏡頭畫面只在你的瀏覽器裡用來認手勢，**不會上傳、不會儲存**。
- 你放上去的照片也只留在這個分頁的記憶體裡，重新整理就沒了。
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
