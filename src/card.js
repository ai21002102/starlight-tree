// 電子賀卡：把樹上的佈置、背景、樹色和一句話編進一條連結裡。沒有伺服器，資料全在連結的 # 後面。
// 帶不走的：分頁裡臨時放上的照片、臨時選的背景圖（它們只存在你的瀏覽器裡）。
import { ORNAMENT_COLORS, TREE_THEMES, createCustomColorDef } from './constants.js';
import { isKnownOrnament } from './ornaments.js';
import { BACKDROPS, getBackdrop, isShareableBackdrop, setBackdrop } from './backdrop.js';

const MAX_ORNAMENTS = 200;
const LIMITS = { to: 24, from: 24, msg: 140 };
const r3 = (n) => Math.round(n * 1000) / 1000;
const isSessionPhoto = (type) => /^photo-\d+$/.test(type);

const toB64url = (str) => btoa(String.fromCharCode(...new TextEncoder().encode(str))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64url = (b64) => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)));

/** 樹的現況 → 連結裡的那串字。回傳 { data, skippedPhotos, skippedBackdrop }。 */
export function encodeCard(interaction, { to = '', from = '', msg = '' } = {}) {
  const all = interaction.exportOrnaments();
  const keep = all.filter((o) => !isSessionPhoto(o.type)).slice(0, MAX_ORNAMENTS);
  const bg = getBackdrop();
  const card = {
    v: 1,
    th: interaction.selectedTheme.id,
    bg: isShareableBackdrop(bg) ? bg : 'starry',
    to: to.trim().slice(0, LIMITS.to),
    from: from.trim().slice(0, LIMITS.from),
    msg: msg.trim().slice(0, LIMITS.msg),
    o: keep.map((o) => [
      o.type,
      o.colorDef.hue !== undefined ? `~${r3(o.colorDef.hue)}` : o.colorDef.id,
      ...o.p.map(r3), ...o.q.map(r3), r3(o.s), o.top ? 1 : 0,
    ]),
  };
  return { data: toB64url(JSON.stringify(card)), skippedPhotos: all.length - keep.length, skippedBackdrop: !isShareableBackdrop(bg) };
}

/** 連結裡的那串字 → 檢查過的賀卡。任何一項不對就丟掉那一項；整串壞掉回傳 null。 */
export function decodeCard(data) {
  let raw;
  try { raw = JSON.parse(fromB64url(data)); } catch { return null; }
  if (!raw || raw.v !== 1 || !Array.isArray(raw.o)) return null;
  const text = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
  const ornaments = [];
  let unknown = 0;
  for (const row of raw.o.slice(0, MAX_ORNAMENTS)) {
    if (!Array.isArray(row) || row.length !== 11) continue;
    const [type, color, ...nums] = row;
    if (typeof type !== 'string' || !nums.every((n) => typeof n === 'number' && Number.isFinite(n))) continue;
    if (!isKnownOrnament(type)) { unknown++; continue; }
    let colorDef;
    if (typeof color === 'string' && color[0] === '~') {
      const hue = Number(color.slice(1));
      if (!Number.isFinite(hue)) continue;
      colorDef = createCustomColorDef(hue);
    } else {
      colorDef = ORNAMENT_COLORS.find((c) => c.id === color);
    }
    if (!colorDef) continue;
    const [x, y, z, qx, qy, qz, qw, s, top] = nums;
    if ([x, y, z].some((n) => Math.abs(n) > 8)) continue;
    ornaments.push({ type, colorDef: { ...colorDef }, p: [x, y, z], q: [qx, qy, qz, qw], s: Math.min(2, Math.max(0.55, s)), top: !!top });
  }
  return {
    theme: TREE_THEMES.find((t) => t.id === raw.th) || TREE_THEMES[0],
    backdrop: BACKDROPS.some((b) => b.id === raw.bg) ? raw.bg : 'starry',
    to: text(raw.to, LIMITS.to), from: text(raw.from, LIMITS.from), msg: text(raw.msg, LIMITS.msg),
    ornaments, unknown,
  };
}

export const cardFromLocation = () => {
  const m = location.hash.match(/^#card=([A-Za-z0-9_-]+)$/);
  return m ? decodeCard(m[1]) : null;
};

// ---- 收到賀卡的人看到的 ----
// 樹往旁邊讓出位置 → 星光聚成樹 → 裝飾一個一個掛上 → 一道星塵從樹頂的星星出發，把字一個一個帶到旁邊。

const isTall = () => window.innerWidth / Math.max(1, window.innerHeight) < 21 / 20;
const HOME = { x: 0, y: 0, s: 1 };
const seat = () => (isTall() ? { x: 0, y: 1.15, s: 0.68 } : { x: -1.5, y: 0, s: 1 });

function moveTree(tree, to, ms = 0) {
  const g = tree.group;
  const from = { x: g.position.x, y: g.position.y, s: g.scale.x };
  if (!ms) { g.position.x = to.x; g.position.y = to.y; g.scale.setScalar(to.s); return; }
  const t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / ms), e = k * k * (3 - 2 * k);
    g.position.x = from.x + (to.x - from.x) * e;
    g.position.y = from.y + (to.y - from.y) * e;
    g.scale.setScalar(from.s + (to.s - from.s) * e);
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** 把一段文字拆成一個字一個 span（先透明），回傳這些 span。 */
function layChars(el, text) {
  el.textContent = '';
  const spans = [];
  for (const ch of [...text]) {
    if (ch === '\n') { el.appendChild(document.createElement('br')); continue; }
    const sp = document.createElement('span');
    sp.className = 'ch';
    sp.textContent = ch;
    el.appendChild(sp);
    if (ch.trim()) spans.push(sp);
  }
  return spans;
}

/** 星塵：一顆發亮的頭沿路撒光點。run() 回傳一個可以取消的把手。 */
function stardust(canvas, getStart, spans, onDone) {
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const fit = () => { canvas.width = window.innerWidth * dpr; canvas.height = window.innerHeight * dpr; };
  fit();
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !spans.length) { spans.forEach((s) => s.classList.add('on')); onDone(); return () => {}; }

  const parts = [];
  const perChar = Math.max(24, Math.min(70, 3600 / spans.length));
  const FLY = 950;
  const start = getStart();
  const centerOf = (sp) => { const r = sp.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  const first = centerOf(spans[0]);
  // 從星星出發，先往上繞一個弧再落到第一個字
  const ctrl = { x: (start.x + first.x) / 2, y: Math.min(start.y, first.y) - window.innerHeight * 0.16 };
  let head = { ...start }, idx = -1, alive = true, finished = false, t0 = performance.now(), last = t0, raf = 0;

  const emit = (x, y, n, spread) => {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = Math.random() * spread;
      parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 8, life: 1, decay: 0.7 + Math.random() * 1.3, r: 0.6 + Math.random() * 1.8, warm: Math.random() < 0.7 });
    }
  };

  const tick = (now) => {
    if (!alive) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const el = now - t0;
    if (el < FLY) {
      const k = el / FLY, e = k * k * (3 - 2 * k), u = 1 - e;
      head = { x: u * u * start.x + 2 * u * e * ctrl.x + e * e * first.x, y: u * u * start.y + 2 * u * e * ctrl.y + e * e * first.y };
      emit(head.x, head.y, 3, 26);
    } else if (!finished) {
      const want = Math.min(spans.length - 1, Math.floor((el - FLY) / perChar));
      while (idx < want) { idx++; spans[idx].classList.add('on'); const c = centerOf(spans[idx]); emit(c.x, c.y, 5, 46); }
      const target = centerOf(spans[Math.min(spans.length - 1, idx + 1)]);
      head.x += (target.x - head.x) * Math.min(1, dt * 22);
      head.y += (target.y - head.y) * Math.min(1, dt * 22);
      emit(head.x, head.y, 2, 20);
      if (idx >= spans.length - 1) { finished = true; emit(head.x, head.y, 26, 90); setTimeout(onDone, 500); }
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.life -= p.decay * dt; if (p.life <= 0) { parts.splice(i, 1); continue; }
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 22 * dt;
      ctx.globalAlpha = p.life * 0.9;
      ctx.fillStyle = p.warm ? '#ffdf8a' : '#ffffff';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (0.5 + p.life * 0.7), 0, Math.PI * 2); ctx.fill();
    }
    if (!finished) {
      const g = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, 22);
      g.addColorStop(0, 'rgba(255,250,225,0.95)'); g.addColorStop(0.35, 'rgba(255,220,130,0.5)'); g.addColorStop(1, 'rgba(255,220,130,0)');
      ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(head.x, head.y, 22, 0, Math.PI * 2); ctx.fill();
    }
    if (finished && !parts.length) { ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); return; }
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return () => { alive = false; cancelAnimationFrame(raf); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); };
}

export function playCard(interaction, card, { preview = false, onBack } = {}) {
  const view = document.getElementById('card-view');
  const $ = (id) => document.getElementById(id);
  const tree = interaction.tree;
  let timers = [], cancelDust = () => {}, spinning = false, spinRaf = 0;
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  const prevBackdrop = getBackdrop();
  setBackdrop(card.backdrop);
  if (!preview) interaction.selectTreeTheme(card.theme);
  $('card-view-mine').textContent = preview ? '回去修改' : '我也來掛';
  interaction.hideUI = true;
  interaction.uiGroup.visible = false;
  document.body.classList.add('card-viewing');
  view.classList.add('is-open');
  moveTree(tree, seat());

  // 看的時候樹自己慢慢轉，背面掛的也看得到
  const spin = () => {
    let last = performance.now();
    const step = (now) => { if (!spinning) return; tree.group.rotation.y += Math.min(0.05, (now - last) / 1000) * 0.16; last = now; spinRaf = requestAnimationFrame(step); };
    spinning = true; spinRaf = requestAnimationFrame(step);
  };
  const stopAll = () => { timers.forEach(clearTimeout); timers = []; cancelDust(); spinning = false; cancelAnimationFrame(spinRaf); };

  // 預覽：不動使用者樹上的東西，只是先藏起來再照收件人會看到的順序亮出來（分頁裡的照片不會寄出去，所以預覽裡也不出現）
  const mine = preview ? [...interaction.placedOrnaments] : [];
  const showMine = () => mine.forEach((o) => { o.visible = true; });

  const run = () => {
    stopAll();
    if (preview) mine.forEach((o) => { o.visible = false; }); else interaction.clearOrnaments();
    view.dataset.stage = 'opening';
    const spans = [
      ...layChars($('card-view-to'), card.to ? `給 ${card.to}` : '給你的一棵樹'),
      ...layChars($('card-view-msg'), card.msg),
      ...layChars($('card-view-from'), card.from ? `— ${card.from}` : ''),
    ];
    const write = () => {
      view.dataset.stage = 'writing';
      const starAt = () => { const w = tree.group.localToWorld(tree.getTopPosition()); return interaction.worldToScreen(w); };
      cancelDust = stardust($('card-fx'), starAt, spans, () => { view.dataset.stage = 'message'; });
    };
    const begin = () => {
      spin();
      let n = 0;
      if (preview) {
        for (const o of mine) {
          if (isSessionPhoto(o.userData.type)) continue;
          later(() => { o.visible = true; o.userData.popProgress = 0; }, n * 140);
          n++;
        }
      } else {
        n = interaction.importOrnaments(card.ornaments, 140);
      }
      later(write, Math.min(7000, 700 + n * 140));
    };
    if (interaction.phase === 'DECORATING') { interaction.uiGroup.visible = false; begin(); return; }
    later(() => interaction.autoBloom(), 1100);
    const wait = setInterval(() => { if (interaction.phase === 'DECORATING') { clearInterval(wait); later(begin, 500); } }, 120);
    timers.push(wait);
  };

  $('card-view-again').onclick = (e) => { e.stopPropagation(); tree.group.rotation.y = 0; run(); };
  $('card-view-mine').onclick = (e) => {
    e.stopPropagation();
    stopAll();
    showMine();
    view.classList.remove('is-open');
    document.body.classList.remove('card-viewing');
    interaction.hideUI = false;
    interaction.uiGroup.visible = true;
    interaction.uiRevealProgress = 0;
    moveTree(tree, HOME, 800);
    setTimeout(() => interaction.layoutUI(), 850);
    if (preview) { setBackdrop(prevBackdrop); onBack?.(); return; }
    history.replaceState(null, '', location.pathname + location.search);
    interaction._showHint('這棵樹現在是你的了。繼續掛，或按「清除裝飾」從頭來', 3200);
  };
  if (!view._resizeBound) { view._resizeBound = true; window.addEventListener('resize', () => { if (view.classList.contains('is-open')) moveTree(tree, seat()); }); }
  run();
}

/** 「做成賀卡」的小視窗。 */
export function setupCardUI(interaction) {
  const btn = document.getElementById('card-btn');
  const modal = document.getElementById('card-modal');
  if (!btn || !modal) return;
  const $ = (id) => document.getElementById(id);
  const close = () => modal.classList.remove('is-open');
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (interaction.phase !== 'DECORATING') { interaction._showHint('先把樹拉出來、掛點東西，再做成賀卡', 2200); return; }
    $('card-result').hidden = true;
    modal.classList.add('is-open');
  });
  $('card-close').addEventListener('click', (e) => { e.stopPropagation(); close(); });
  modal.addEventListener('pointerdown', (e) => { if (e.target === modal) close(); });
  $('card-preview').addEventListener('click', (e) => {
    e.stopPropagation();
    const { data } = encodeCard(interaction, { to: $('card-to').value, from: $('card-from').value, msg: $('card-msg').value });
    const card = decodeCard(data);
    if (!card) return;
    close();
    playCard(interaction, card, { preview: true, onBack: () => modal.classList.add('is-open') });
  });
  $('card-make').addEventListener('click', (e) => {
    e.stopPropagation();
    const { data, skippedPhotos, skippedBackdrop } = encodeCard(interaction, { to: $('card-to').value, from: $('card-from').value, msg: $('card-msg').value });
    const url = `${location.origin}${location.pathname}#card=${data}`;
    $('card-link').value = url;
    const notes = [];
    if (skippedPhotos) notes.push(`有 ${skippedPhotos} 個照片吊飾沒有放進賀卡（照片只在你的分頁裡）。`);
    if (skippedBackdrop) notes.push('背景是你自己選的圖，賀卡會改用星空。');
    $('card-note').textContent = notes.join(' ');
    $('card-share').hidden = !navigator.share;
    $('card-result').hidden = false;
  });
  $('card-copy').addEventListener('click', async (e) => {
    e.stopPropagation();
    const link = $('card-link');
    try { await navigator.clipboard.writeText(link.value); } catch { link.select(); document.execCommand('copy'); }
    $('card-copy').textContent = '複製好了';
    setTimeout(() => { $('card-copy').textContent = '複製連結'; }, 1600);
  });
  $('card-share').addEventListener('click', (e) => {
    e.stopPropagation();
    navigator.share({ title: '給你的聖誕樹', url: $('card-link').value }).catch(() => {});
  });
}
