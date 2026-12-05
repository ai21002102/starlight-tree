// 影片賀卡：把賀卡錄成一支 4:5 的影片檔。全程在這個分頁裡完成，沒有任何東西上傳。
// 做法：另開一張 1080×1350 的畫布，每一格把「背景 → 樹（從 WebGL 畫布裁中間一塊）→ 星塵 → 字」畫上去，交給瀏覽器的 MediaRecorder 錄。
// 因為是在寄件人自己的分頁裡錄的，放上的照片吊飾和自己選的背景圖都會進影片。
import { afterRender } from './frameHooks.js';
import { getBackdrop, getBackdropImageUrl } from './backdrop.js';
import { CAMERA_HOME } from './constants.js';

const W = 1080, H = 1350, FPS = 30;
const SERIF = `'Songti TC', 'Noto Serif TC', 'Noto Serif CJK TC', 'Source Han Serif TC', 'PMingLiU', serif`;
const MIMES = ['video/mp4;codecs=avc1.42E01E', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'];

export const pickMime = () => (window.MediaRecorder ? MIMES.find((t) => MediaRecorder.isTypeSupported(t)) || null : null);

const clamp01 = (n) => Math.max(0, Math.min(1, n));
const loadImage = (url) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = url; });

// ---- 背景：照 style.css 的 #backdrop 畫一份 ----
function blob(ctx, cx, cy, r, color, alpha) {
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, color); g.addColorStop(0.45, color); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = alpha; ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
}
function linear(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function shade(ctx, cy, stops, rx = W * 0.5, ry = H * 0.42) {
  ctx.save();
  ctx.translate(W / 2, cy); ctx.scale(rx / ry, 1);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, ry * 1.7);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  ctx.fillStyle = g; ctx.fillRect(-W * 2, -H * 2, W * 4, H * 4);
  ctx.restore();
}
const SOFT_SHADE = [[0, 'rgba(3,6,12,0.62)'], [0.6, 'rgba(3,6,12,0.34)'], [1, 'rgba(3,6,12,0.12)']];

function makeBackdropPainter(kind, img) {
  const flakes = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: 1.4 + Math.random() * 4, v: 0.018 + Math.random() * 0.05, sway: Math.random() * 6.28, a: 0.15 + Math.random() * 0.3 }));
  const treeY = H * 0.36;
  return (ctx, t, dt) => {
    if (img) {
      const s = Math.max(W / img.width, H / img.height), dw = img.width * s, dh = img.height * s;
      ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
      shade(ctx, treeY, [[0, 'rgba(4,7,14,0.5)'], [0.55, 'rgba(4,7,14,0.72)'], [1, 'rgba(2,3,8,0.9)']], W * 0.6, H * 0.5);
      return;
    }
    if (kind === 'snow') {
      linear(ctx, [[0, '#060d1c'], [0.55, '#0a172e'], [1, '#10223f']]);
      ctx.fillStyle = '#eaf4ff';
      for (const f of flakes) {
        f.y += f.v * dt; f.sway += dt * 0.8;
        if (f.y > 1.02) { f.y = -0.02; f.x = Math.random(); }
        ctx.globalAlpha = f.a;
        ctx.beginPath(); ctx.arc((f.x + Math.sin(f.sway) * 0.012) * W, f.y * H, f.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      shade(ctx, treeY, SOFT_SHADE);
    } else if (kind === 'hearth') {
      const g = ctx.createRadialGradient(W / 2, H * 0.95, 0, W / 2, H * 0.95, H);
      g.addColorStop(0, '#2e170b'); g.addColorStop(0.45, '#170c08'); g.addColorStop(1, '#0a0605');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const fl = 0.2 + 0.06 * Math.sin(t / 540), fl2 = 0.2 + 0.06 * Math.sin(t / 730 + 2);
      blob(ctx, W * 0.26, H * 1.0, W * 0.42, '#ff8a2a', fl);
      blob(ctx, W * 0.78, H * 1.04, W * 0.38, '#ffb347', fl2);
      blob(ctx, W * 0.71, H * 0.2, W * 0.16, '#ffd9a0', 0.06);
      shade(ctx, treeY, SOFT_SHADE);
    } else if (kind === 'aurora') {
      linear(ctx, [[0, '#030b12'], [0.55, '#06181d'], [1, '#081a16']]);
      const d = Math.sin(t / 5200) * W * 0.05;
      ctx.save(); ctx.scale(1, 0.5);
      blob(ctx, W * 0.3 + d, H * 0.18, W * 0.55, '#2dffb3', 0.2);
      blob(ctx, W * 0.75 - d, H * 0.42, W * 0.5, '#7a5cff', 0.2);
      blob(ctx, W * 0.5 + d * 0.6, H * 0.58, W * 0.42, '#3fd0ff', 0.12);
      ctx.restore();
      shade(ctx, treeY, SOFT_SHADE);
    } else {
      const g = ctx.createRadialGradient(W / 2, H * 0.45, 0, W / 2, H * 0.45, H * 0.8);
      g.addColorStop(0, '#0a1426'); g.addColorStop(0.52, '#050a16'); g.addColorStop(1, '#02040a');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
  };
}

// ---- 字：自己排版，每個字記一個位置，星塵掃到才亮 ----
// 這些標點不放在行首；寧可讓它稍微凸出上一行
const NO_HEAD = '，。、！？；：」』）》…～,.!?;:)';
function wrapPara(ctx, para, maxW, gap) {
  const lines = [];
  {
    // 英文單字與數字不從中間斷，中文一個字一個字斷
    const tokens = para.match(/[A-Za-z0-9'’\-]+|\s+|./gu) || [];
    let line = [], width = 0;
    for (const tok of tokens) {
      const chars = [...tok].map((ch) => ({ ch, w: ctx.measureText(ch).width + gap }));
      const tw = chars.reduce((a, c) => a + c.w, 0);
      if (width + tw > maxW && line.length && tok.trim() && !NO_HEAD.includes(tok)) { lines.push(line); line = []; width = 0; }
      if (!line.length && !tok.trim()) continue; // 行首不留空白
      for (const c of chars) {
        if (width + c.w > maxW && line.length && !NO_HEAD.includes(c.ch)) { lines.push(line); line = []; width = 0; }
        line.push(c); width += c.w;
      }
    }
    lines.push(line);
  }
  return lines;
}

/** 分行。一段要折成好幾行時，讓每行長短差不多，不留一兩個字孤零零掛在最後一行。 */
function wrap(ctx, text, maxW, gap) {
  const out = [];
  for (const para of text.split('\n')) {
    let best = wrapPara(ctx, para, maxW, gap);
    if (best.length > 1) {
      let lo = maxW * 0.45, hi = maxW;
      for (let i = 0; i < 9; i++) {
        const mid = (lo + hi) / 2, tryLines = wrapPara(ctx, para, mid, gap);
        if (tryLines.length <= best.length) { best = tryLines; hi = mid; } else lo = mid;
      }
    }
    out.push(...best);
  }
  return out;
}

function layoutText(ctx, card) {
  const to = card.to ? `給 ${card.to}` : '給你的一棵樹';
  const from = card.from ? `— ${card.from}` : '';
  const left = 120, boxW = W - left * 2, top = H * 0.665, bottom = H - 64;
  let out = null;
  for (const size of [42, 38, 34, 31, 28, 25, 22]) {
    const glyphs = [];
    const put = (line, y, font, color, gap, align) => {
      const width = line.reduce((a, c) => a + c.w, 0) - gap;
      let x = align === 'right' ? left + boxW - width : left + (boxW - width) / 2;
      for (const c of line) { if (c.ch.trim()) glyphs.push({ ch: c.ch, x, y, font, color }); x += c.w; }
    };
    let y = top;
    const toSize = Math.round(size * 1.28), toFont = `${toSize}px ${SERIF}`, toGap = toSize * 0.18;
    ctx.font = toFont;
    for (const line of wrap(ctx, to, boxW, toGap)) { y += toSize * 0.6; put(line, y, toFont, '#ffe3a0', toGap, 'center'); y += toSize * 0.6; }
    const ruleY = y + size * 0.45;
    y = ruleY + size * 0.75;
    const msgFont = `${size}px ${SERIF}`, msgGap = size * 0.08, lh = size * 1.85;
    ctx.font = msgFont;
    if (card.msg) for (const line of wrap(ctx, card.msg, boxW, msgGap)) { y += lh / 2; put(line, y, msgFont, '#fdf6e3', msgGap, 'center'); y += lh / 2; }
    if (from) {
      const fs = Math.round(size * 0.8), fFont = `${fs}px ${SERIF}`, fGap = fs * 0.14;
      ctx.font = fFont;
      y += size * 0.5 + fs * 0.6;
      put(wrap(ctx, from, boxW, fGap)[0], y, fFont, 'rgba(253,246,227,0.9)', fGap, 'right');
      y += fs * 0.6;
    }
    out = { glyphs, ruleY, height: y - top };
    if (y <= bottom) break;
  }
  // 沒寫滿就把整塊字往下挪一點，在樹腳和畫面底之間置中
  const slack = Math.max(0, (bottom - top - out.height) * 0.4);
  out.glyphs.forEach((g) => { g.y += slack; });
  out.ruleY += slack;
  return out;
}

/**
 * 錄一支影片賀卡。回傳 { promise, cancel }；promise 給 { blob, mime, ext, seconds }，取消或失敗則 reject。
 * stage：錄的時候把正在錄的畫布放進去給人看。onProgress(0..1)。
 */
export function recordCardVideo(interaction, card, { stage, onProgress } = {}) {
  const mime = pickMime();
  if (!mime) return { promise: Promise.reject(new Error('unsupported')), cancel() {} };

  const tree = interaction.tree;
  const gl = interaction.renderer?.domElement || document.querySelector('#canvas-container canvas');
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  stage?.replaceChildren(canvas);

  // 從視窗正中央裁一塊 4:5。視窗太窄就以寬為準，樹跟著等比縮小。
  const vw = window.innerWidth, vh = window.innerHeight;
  const cropH = Math.min(vh, vw / 0.8), cropW = cropH * 0.8;
  const cropX = (vw - cropW) / 2, cropY = (vh - cropH) / 2;
  const f = cropH / vh, toVideo = W / cropW;

  // 錄的時候鏡頭一律回到正中（手機版平常把鏡頭往下移過，這裡的裁切是照「樹在畫面正中」算的）
  const cam = interaction.camera;
  const camSaved = cam.position.clone();
  cam.position.set(0, CAMERA_HOME.y, CAMERA_HOME.z);
  cam.lookAt(0, CAMERA_HOME.y, 0);
  cam.updateMatrixWorld();

  // 記下現況，錄完還原
  const g = tree.group;
  const saved = { x: g.position.x, y: g.position.y, s: g.scale.x, rot: g.rotation.y, hideUI: interaction.hideUI, ui: interaction.uiGroup.visible };
  const mine = [...interaction.placedOrnaments];
  interaction.hideUI = true;
  interaction.uiGroup.visible = false;
  g.position.x = 0; g.position.y = 1.15 * f; g.scale.setScalar(0.68 * f);
  g.rotation.y = saved.rot - 0.5;
  mine.forEach((o) => { o.visible = false; });

  const restore = () => {
    afterRender.delete(frame);
    cam.position.copy(camSaved);
    cam.lookAt(0, camSaved.y, 0);
    mine.forEach((o) => { o.visible = true; });
    g.position.x = saved.x; g.position.y = saved.y; g.scale.setScalar(saved.s); g.rotation.y = saved.rot;
    interaction.hideUI = saved.hideUI;
    interaction.uiGroup.visible = saved.ui;
    interaction.layoutUI?.();
  };

  let settle, fail;
  const promise = new Promise((res, rej) => { settle = res; fail = rej; });
  let recorder = null, cancelled = false, done = false, started = 0, last = 0, painter = null, text = null;
  const chunks = [];

  // 時間表（毫秒）
  const n = mine.length;
  const popStep = n ? Math.min(140, 4500 / n) : 0;
  const POP_AT = 500, FLY = 950, HOLD = 2800;
  let writeAt = 0, perChar = 0, endAt = 0, popped = 0;
  const parts = [];
  let head = null, startPt = null, ctrl = null, lit = -1, burst = false;

  const emit = (x, y, count, spread) => {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, v = Math.random() * spread;
      parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 14, life: 1, decay: 0.7 + Math.random() * 1.3, r: 1 + Math.random() * 3, warm: Math.random() < 0.7 });
    }
  };

  function frame() {
    if (done || cancelled) return;
    const now = performance.now();
    const t = now - started, dt = Math.min(0.05, (now - last) / 1000); last = now;
    g.rotation.y += dt * 0.16;

    // 裝飾一個一個掛上
    while (popped < n && t >= POP_AT + popped * popStep) { const o = mine[popped++]; o.visible = true; o.userData.popProgress = 0; }

    painter(ctx, t, dt);
    const k = gl.width / vw;
    ctx.drawImage(gl, cropX * k, cropY * k, cropW * k, cropH * k, 0, 0, W, H);

    // 星塵與字
    const gl2 = text.glyphs;
    if (t >= writeAt && gl2.length) {
      const el = t - writeAt;
      if (!head) {
        const sp = interaction.worldToScreen(g.localToWorld(tree.getTopPosition()));
        startPt = { x: (sp.x - cropX) * toVideo, y: (sp.y - cropY) * toVideo };
        head = { ...startPt };
        ctrl = { x: (startPt.x + gl2[0].x) / 2 + W * 0.22, y: (startPt.y + gl2[0].y) / 2 - H * 0.06 };
      }
      if (el < FLY) {
        const q = el / FLY, e = q * q * (3 - 2 * q), u = 1 - e;
        head.x = u * u * startPt.x + 2 * u * e * ctrl.x + e * e * gl2[0].x;
        head.y = u * u * startPt.y + 2 * u * e * ctrl.y + e * e * gl2[0].y;
        emit(head.x, head.y, 3, 44);
      } else if (lit < gl2.length - 1 || !burst) {
        const want = Math.min(gl2.length - 1, Math.floor((el - FLY) / perChar));
        while (lit < want) { lit++; gl2[lit].on = t; emit(gl2[lit].x + 14, gl2[lit].y, 5, 78); }
        const target = gl2[Math.min(gl2.length - 1, lit + 1)];
        head.x += (target.x - head.x) * Math.min(1, dt * 22);
        head.y += (target.y - head.y) * Math.min(1, dt * 22);
        emit(head.x, head.y, 2, 34);
        if (lit >= gl2.length - 1 && !burst) { burst = true; emit(head.x, head.y, 26, 150); }
      }
    }
    // 細線：字開始寫就淡入
    const ruleA = clamp01((t - writeAt - FLY) / 1200);
    if (ruleA > 0) {
      const rg = ctx.createLinearGradient(W / 2 - 70, 0, W / 2 + 70, 0);
      rg.addColorStop(0, 'rgba(255,227,160,0)'); rg.addColorStop(0.5, 'rgba(255,227,160,0.9)'); rg.addColorStop(1, 'rgba(255,227,160,0)');
      ctx.globalAlpha = ruleA; ctx.fillStyle = rg; ctx.fillRect(W / 2 - 70, text.ruleY, 140, 2); ctx.globalAlpha = 1;
    }
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 3;
    for (const c of gl2) {
      if (c.on === undefined) continue;
      ctx.globalAlpha = clamp01((t - c.on) / 500);
      ctx.font = c.font; ctx.fillStyle = c.color;
      ctx.fillText(c.ch, c.x, c.y);
    }
    ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; ctx.globalAlpha = 1;

    ctx.globalCompositeOperation = 'lighter';
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.life -= p.decay * dt; if (p.life <= 0) { parts.splice(i, 1); continue; }
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 38 * dt;
      ctx.globalAlpha = p.life * 0.9;
      ctx.fillStyle = p.warm ? '#ffdf8a' : '#ffffff';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (0.5 + p.life * 0.7), 0, Math.PI * 2); ctx.fill();
    }
    if (head && !burst) {
      const hg = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, 38);
      hg.addColorStop(0, 'rgba(255,250,225,0.95)'); hg.addColorStop(0.35, 'rgba(255,220,130,0.5)'); hg.addColorStop(1, 'rgba(255,220,130,0)');
      ctx.globalAlpha = 1; ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(head.x, head.y, 38, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;

    onProgress?.(clamp01(t / endAt));
    if (t >= endAt) { done = true; recorder.stop(); }
  }

  (async () => {
    try {
      const url = getBackdropImageUrl();
      const img = url ? await loadImage(url) : null;
      try { await document.fonts?.load(`40px ${SERIF}`, card.msg || '給'); } catch { /* 沒有也照錄 */ }
      if (cancelled) return;
      painter = makeBackdropPainter(getBackdrop(), img);
      text = layoutText(ctx, card);
      const len = text.glyphs.length;
      perChar = len ? Math.max(24, Math.min(70, 3600 / len)) : 0;
      writeAt = POP_AT + n * popStep + 700;
      endAt = writeAt + (len ? FLY + len * perChar : 0) + HOLD;

      recorder = new MediaRecorder(canvas.captureStream(FPS), { mimeType: mime, videoBitsPerSecond: 5_000_000 });
      recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
      recorder.onerror = (e) => { restore(); fail(e.error || new Error('recorder')); };
      recorder.onstop = () => {
        restore();
        if (cancelled) { fail(new Error('cancelled')); return; }
        const type = mime.split(';')[0];
        settle({ blob: new Blob(chunks, { type }), mime: type, ext: type === 'video/mp4' ? 'mp4' : 'webm', seconds: endAt / 1000 });
      };
      started = last = performance.now();
      afterRender.add(frame);
      recorder.start();
    } catch (err) { restore(); fail(err); }
  })();

  return {
    promise,
    cancel() {
      if (done || cancelled) return;
      cancelled = true;
      if (recorder && recorder.state !== 'inactive') recorder.stop(); else { restore(); fail(new Error('cancelled')); }
    },
  };
}
