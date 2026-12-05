# 第三方元件與來源 / Third-party notices

本專案自己的程式以 MIT 授權釋出（見 `LICENSE`）。它使用或散布了下列別人的作品。

## 手勢引擎：open-source-hands（MIT）

- 來源：<https://github.com/abouchedidxcode/open-source-hands>
- `src/kit/` 底下六個檔（`engine.ts`、`features.ts`、`motions.ts`、`oneEuro.ts`、`poses.ts`、`types.ts`）
  是從該專案的 `src/kit/` **原封不動**拿來的。`src/handTracker.js` 是照它的用法接上去的。
- Copyright (c) 2026 abouchedidxcode。授權全文：`src/kit/LICENSE`。

## MediaPipe（Google LLC，Apache License 2.0）

- **`@mediapipe/tasks-vision`**（npm 套件）：手部與手勢辨識的 JavaScript API 與 WebAssembly 執行檔。
  wasm 檔不放在這個倉庫裡，`npm run dev`／`npm run build` 時由 `tools/copy-wasm.mjs` 從 `node_modules`
  拷到 `public/wasm/`，所以**打包出來的網站會包含它們**。
- **模型**：`hand_landmarker.task` 與 `gesture_recognizer.task`，執行時直接從 Google 的公開網址下載，
  本倉庫不含模型檔（網址在 `src/handTracker.js`）。用途與限制見 Google 的
  [Hand Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker) 與
  [Gesture Recognizer](https://ai.google.dev/edge/mediapipe/solutions/vision/gesture_recognizer) 文件。
- Copyright Google LLC。授權全文：`licenses/APACHE-2.0.txt`。原始碼：<https://github.com/google-ai-edge/mediapipe>。

## three.js（MIT）

- <https://threejs.org/>，3D 繪圖；打包出來的網站會包含它（含 `examples/jsm` 的 `RoomEnvironment`）。
- Copyright © 2010-2024 three.js authors。授權全文：`licenses/three-MIT.txt`。

## 演算法

- **One Euro filter**（`src/kit/oneEuro.ts`，open-source-hands 的實作）：Géry Casiez, Nicolas Roussel, Daniel Vogel,
  "1€ Filter: A Simple Speed-based Low-pass Filter for Noisy Input in Interactive Systems", CHI 2012.
  <https://gery.casiez.net/1euro/>

## 開發工具（不隨網站散布）

- [Vite](https://vite.dev/)（MIT）：開發伺服器與打包。

## 沒有用到的東西

沒有外部字型（只用系統字型）、沒有圖片、音效或 3D 模型素材；所有裝飾都是程式用基本形狀即時畫出來的。
畫面上的 emoji 是你的作業系統自己的字型。
