// 背景：四種預設＋自己的圖。畫布本來就是透明的，背景只是墊在畫布後面的一層。
import { BAKED_BACKDROPS } from './baked.js';

export const BACKDROPS = [
  { id: 'starry', name: '✨ 星空', fog: '#070d1d' },
  { id: 'snow', name: '❄️ 雪夜', fog: '#0b1730' },
  { id: 'hearth', name: '🔥 壁爐邊', fog: '#1a0d08' },
  { id: 'aurora', name: '🌌 極光', fog: '#06141a' },
  ...BAKED_BACKDROPS.map((b) => ({ id: `baked-${b.id}`, name: `🖼 ${b.name}`, fog: '#0a0c12', image: b.src })),
];

let layer, fx, fxCtx, flakes = [], rafId = 0, current = 'starry', sceneRef = null, customUrl = null;

function ensureLayer() {
  if (layer) return;
  layer = document.createElement('div');
  layer.id = 'backdrop';
  layer.innerHTML = '<div class="bd-image"></div><div class="bd-blob bd-a"></div><div class="bd-blob bd-b"></div><div class="bd-blob bd-c"></div><canvas id="backdrop-fx"></canvas><div class="bd-shade"></div>';
  document.body.prepend(layer);
  fx = layer.querySelector('#backdrop-fx');
  fxCtx = fx.getContext('2d');
  const fit = () => { fx.width = window.innerWidth; fx.height = window.innerHeight; };
  fit();
  window.addEventListener('resize', fit);
}

function startSnow() {
  flakes = Array.from({ length: 80 }, () => ({
    x: Math.random(), y: Math.random(), r: 0.8 + Math.random() * 2.4,
    v: 0.018 + Math.random() * 0.05, sway: Math.random() * Math.PI * 2, a: 0.15 + Math.random() * 0.3,
  }));
  let last = performance.now();
  const tick = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const w = fx.width, h = fx.height;
    fxCtx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.v * dt; f.sway += dt * 0.8;
      if (f.y > 1.02) { f.y = -0.02; f.x = Math.random(); }
      fxCtx.globalAlpha = f.a;
      fxCtx.fillStyle = '#eaf4ff';
      fxCtx.beginPath();
      fxCtx.arc((f.x + Math.sin(f.sway) * 0.012) * w, f.y * h, f.r, 0, Math.PI * 2);
      fxCtx.fill();
    }
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);
}

function stopFx() {
  cancelAnimationFrame(rafId); rafId = 0;
  fxCtx?.clearRect(0, 0, fx.width, fx.height);
}

export function setBackdrop(id, { imageUrl } = {}) {
  ensureLayer();
  const def = BACKDROPS.find((b) => b.id === id);
  const isCustom = id === 'custom' && (imageUrl || customUrl);
  if (!def && !isCustom) return false;
  if (imageUrl) { if (customUrl && customUrl !== imageUrl) URL.revokeObjectURL(customUrl); customUrl = imageUrl; }
  stopFx();
  const img = isCustom ? customUrl : def.image ? `${import.meta.env.BASE_URL}${def.image}` : null;
  layer.dataset.kind = img ? 'image' : id;
  layer.querySelector('.bd-image').style.backgroundImage = img ? `url("${img}")` : '';
  if (id === 'snow') startSnow();
  if (sceneRef?.fog) sceneRef.fog.color.set(img ? '#0a0c12' : def.fog);
  current = id;
  document.dispatchEvent(new CustomEvent('backdrop-change', { detail: { id } }));
  return true;
}

export const getBackdrop = () => current;
/** 現在這張背景如果是圖（自己選的或寫進設定的），回傳它的網址；不是圖就回 null。影片賀卡要把它畫進去。 */
export const getBackdropImageUrl = () => {
  if (current === 'custom') return customUrl;
  const def = BACKDROPS.find((b) => b.id === current);
  return def?.image ? `${import.meta.env.BASE_URL}${def.image}` : null;
};

export function setupBackdropUI(scene, showHint) {
  sceneRef = scene;
  ensureLayer();
  const btn = document.getElementById('backdrop-btn');
  const panel = document.getElementById('backdrop-panel');
  const input = document.getElementById('backdrop-input');
  if (!btn || !panel) return;
  const paint = () => panel.querySelectorAll('[data-bd]').forEach((b) => b.classList.toggle('is-active', b.dataset.bd === current));
  for (const b of BACKDROPS) {
    const el = document.createElement('button');
    el.type = 'button'; el.className = 'theme-pill'; el.dataset.bd = b.id; el.textContent = b.name;
    el.addEventListener('click', (e) => { e.stopPropagation(); setBackdrop(b.id); paint(); });
    panel.insertBefore(el, panel.querySelector('#backdrop-own'));
  }
  panel.querySelector('#backdrop-own')?.addEventListener('click', (e) => { e.stopPropagation(); input.click(); });
  input?.addEventListener('change', () => {
    const file = [...input.files].find((f) => f.type.startsWith('image/'));
    input.value = '';
    if (!file) return;
    setBackdrop('custom', { imageUrl: URL.createObjectURL(file) });
    paint();
    showHint?.('背景換成你的圖了。圖只留在這個分頁裡，不會上傳；做成影片賀卡時會錄進去');
  });
  btn.addEventListener('click', (e) => { e.stopPropagation(); panel.classList.toggle('is-open'); paint(); });
  document.addEventListener('pointerdown', (e) => { if (!e.target.closest('#backdrop-panel, #backdrop-btn')) panel.classList.remove('is-open'); });
  document.addEventListener('backdrop-change', paint);
  paint();
}

