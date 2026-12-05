// 把 MediaPipe 的 wasm 從 node_modules 拷到 public/wasm（那 32MB 是別人的二進位檔，不放進版本庫）。
// npm run dev／build 之前會自動跑。沒拷到也沒關係，程式會退回去用 CDN。
import { cpSync, existsSync, mkdirSync } from 'node:fs';
const from = 'node_modules/@mediapipe/tasks-vision/wasm';
const to = 'public/wasm';
if (existsSync(from)) {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
  console.log('[copy-wasm] ok');
} else {
  console.log('[copy-wasm] 找不到', from, '（先 npm install）；執行時會改用 CDN');
}

// 授權與來源：打包出來的網站裡含有 three.js 與 MediaPipe 的程式，所以把授權文件也一起放進去（public/legal/，不進版本庫）。
import { copyFileSync } from 'node:fs';
mkdirSync('public/legal', { recursive: true });
for (const f of ['LICENSE', 'THIRD-PARTY.md']) if (existsSync(f)) copyFileSync(f, `public/legal/${f}${f === 'LICENSE' ? '.txt' : ''}`);
if (existsSync('licenses')) cpSync('licenses', 'public/legal/licenses', { recursive: true });
mkdirSync('public/legal/licenses', { recursive: true });   // 私人版沒有 licenses/ 資料夾，上一行不會建它
if (existsSync('src/kit/LICENSE')) copyFileSync('src/kit/LICENSE', 'public/legal/licenses/open-source-hands-MIT.txt');
