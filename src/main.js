import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { TREE_THEMES, CAMERA_HOME, CAMERA_NARROW, isNarrowScreen } from './constants.js';
import './extras.js';
import { loadBakedPhotos, setupPhotoButton } from './photos.js';
import { setupBackdropUI } from './backdrop.js';
import { setupCardUI } from './card.js';
import { afterRender } from './frameHooks.js';
import { FairyDustSystem } from './fairyDust.js';
import { HandTracker } from './handTracker.js';
import { InteractionManager } from './interaction.js';
import { ParticleChristmasTree } from './tree.js';
import { VFXManager } from './vfx.js';
import './style.css';

// ==================== SCENE & RENDERER ====================

const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2('#070d1d', 0.042);

const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  60
);
// Keep camera looking straight horizontally at (0, 0.1, 0) so UI plane maps 1:1 to screen
function applyViewMode() {
  const narrow = isNarrowScreen();
  const c = narrow ? CAMERA_NARROW : CAMERA_HOME;
  camera.position.set(0, c.y, c.z);
  camera.lookAt(0, c.y, 0);
  document.body.classList.toggle('is-narrow', narrow);
  if (!narrow) document.body.classList.remove('menu-open');
}
applyViewMode();
if (isNarrowScreen()) { const il = document.getElementById('intro-label'); if (il) il.textContent = '按住星光往上拖（開了鏡頭也可以用手捏住往上拉）'; }

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance',
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;
container.appendChild(renderer.domElement);

// Studio environment reflections so gold stars & glossy baubles sparkle richly
const pmremGenerator = new THREE.PMREMGenerator(renderer);
const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environment = envTexture;
pmremGenerator.dispose();

// Festive studio lights
const hemiLight = new THREE.HemisphereLight('#c8e4ff', '#1b2038', 0.85);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight('#fff2d6', 2.2);
keyLight.position.set(4.5, 6.0, 7.0);
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight('#7cc7ff', 1.25);
rimLight.position.set(-5.0, 3.5, -4.5);
scene.add(rimLight);

const warmCoreLight = new THREE.PointLight('#ffd479', 2.4, 10, 1.5);
warmCoreLight.position.set(0, 0.4, 2.2);
scene.add(warmCoreLight);

// ==================== CORE SYSTEMS ====================

const tree = new ParticleChristmasTree(TREE_THEMES[0]);
scene.add(tree.group);

const vfx = new VFXManager(scene);
const fairyDust = new FairyDustSystem(tree.group);

const dom = {
  introOverlay: document.getElementById('intro-overlay'),
  introOrbHint: document.getElementById('intro-orb-hint'),
  introLabel: document.getElementById('intro-label'),
  introProgressFill: document.getElementById('intro-progress-fill'),
  decoratingUI: document.getElementById('decorating-ui'),
  dockBackdrops: document.getElementById('dock-backdrops'),
  leftDock: document.getElementById('left-dock'),
  rightDock: document.getElementById('right-dock'),
  swatchLabels: document.getElementById('swatch-labels'),
  trayLabels: document.getElementById('tray-labels'),
  paletteSpectrumDock: document.getElementById('palette-spectrum-dock'),
  hueSpectrumBar: document.getElementById('hue-spectrum-bar'),
  spectrumThumb: document.getElementById('spectrum-thumb'),
  paletteColorDot: document.getElementById('palette-color-dot'),
  paletteColorName: document.getElementById('palette-color-name'),
  fairyDustDock: document.getElementById('fairy-dust-dock'),
  fairyDustBtn: document.getElementById('fairy-dust-btn'),
  scaleBadge: document.getElementById('scale-badge'),
  themeBar: document.getElementById('tree-theme-bar'),
  selectedColorDot: document.getElementById('selected-color-dot'),
  selectedColorName: document.getElementById('selected-color-name'),
  handCursor: document.getElementById('hand-cursor'),
  cursorTargetTag: document.getElementById('cursor-target-tag'),
  rotateCursor: document.getElementById('rotate-cursor'),
  toast: document.getElementById('toast'),
  statusDot: document.getElementById('status-dot'),
  statusText: document.getElementById('status-text'),
  cameraBtn: document.getElementById('camera-btn'),
  handednessBtn: document.getElementById('handedness-btn'),
  cameraPip: document.getElementById('camera-pip'),
  webcamVideo: document.getElementById('webcam-video'),
  handCanvas: document.getElementById('hand-canvas'),
  clearBtn: document.getElementById('clear-btn'),
  replayBtn: document.getElementById('replay-btn'),
};

// Build Tree Theme Switcher buttons (independent from ornament colors)
TREE_THEMES.forEach((theme) => {
  const btn = document.createElement('button');
  btn.className = 'theme-pill';
  btn.type = 'button';
  btn.dataset.themeId = theme.id;
  btn.innerHTML = `<span class="theme-dot" style="background:${theme.swatch}"></span><span>${theme.name}</span>`;
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    interaction.selectTreeTheme(theme);
  });
  dom.themeBar.appendChild(btn);
});

const interaction = new InteractionManager({
  scene,
  camera,
  tree,
  vfx,
  fairyDust,
  dom,
});

dom.fairyDustBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  interaction.toggleFairyDustMode();
});

// Continuous Rainbow Spectrum Bar mouse drag support
let spectrumPointerDown = false;
function pickSpectrumFromEvent(e, silent) {
  const rect = dom.hueSpectrumBar.getBoundingClientRect();
  if (!rect.height) return;
  const hue = THREE.MathUtils.clamp((e.clientY - rect.top) / rect.height, 0, 1);   // 彩虹條是直的
  interaction.selectCustomHue(hue, silent);
}
dom.hueSpectrumBar.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  spectrumPointerDown = true;
  dom.hueSpectrumBar.setPointerCapture?.(e.pointerId);
  pickSpectrumFromEvent(e, false);
});
dom.hueSpectrumBar.addEventListener('pointermove', (e) => {
  if (!spectrumPointerDown) return;
  e.stopPropagation();
  pickSpectrumFromEvent(e, true);
});
dom.hueSpectrumBar.addEventListener('pointerup', (e) => {
  if (!spectrumPointerDown) return;
  e.stopPropagation();
  spectrumPointerDown = false;
});
dom.hueSpectrumBar.addEventListener('pointercancel', () => {
  spectrumPointerDown = false;
});

// ==================== HAND TRACKER ====================

let cameraActive = false;

const handTracker = new HandTracker({
  videoEl: dom.webcamVideo,
  canvasEl: dom.handCanvas,
  getDecorateHand: () => interaction.getDecorateHand(),
  onFrame: (frame) => {
    interaction.handleHandFrame(frame);
  },
  onStatusChange: (state, message) => {
    dom.statusText.textContent = message;
    dom.statusDot.dataset.state = state;
    cameraActive = state === 'ready';
    dom.cameraPip.classList.toggle('is-visible', cameraActive);
    dom.cameraBtn.textContent =
      state === 'loading'
        ? '啟動中…'
        : cameraActive
          ? '關閉手勢鏡頭'
          : '開啟手勢鏡頭';
    dom.cameraBtn.disabled = state === 'loading';
  },
});

dom.cameraBtn.addEventListener('click', async (e) => {
  e.stopPropagation();
  if (cameraActive) {
    handTracker.stop();
  } else {
    await handTracker.start();
  }
});

dom.handednessBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const next = interaction.toggleDecorateHand();
  dom.handednessBtn.textContent = next === 'Right' ? '右手裝飾 ⇄ 左手' : '左手裝飾 ⇄ 右手';
  handTracker.refreshStatusLabel();
});

// 窄螢幕：右上那排按鈕收進「☰」選單，點了任何一顆就收起來
document.getElementById('menu-btn')?.addEventListener('click', (e) => {
  e.stopPropagation();
  document.body.classList.toggle('menu-open');
});
// 用捕獲階段聽：每顆按鈕自己都會 stopPropagation，等冒泡上來就聽不到了
document.querySelector('.top-actions')?.addEventListener('click', () => document.body.classList.remove('menu-open'), true);
document.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('.top-actions, #menu-btn')) document.body.classList.remove('menu-open');
});

// 換盤。裝飾盤上方的 ◀ ▶（滑鼠點；用手捏的那條路在 interaction.js 的 _hitTestTrayArrows）。
for (const [id, dir] of [['trayset-prev', -1], ['trayset-next', 1]]) {
  document.getElementById(id)?.addEventListener('click', (e) => {
    e.stopPropagation();
    interaction.stepTraySet(dir);
  });
}
interaction._paintTraySetName();
setupPhotoButton(interaction, (msg) => interaction._showHint(msg, 2600));
setupBackdropUI(scene, (msg) => interaction._showHint(msg, 3200));
setupCardUI(interaction);
loadBakedPhotos(interaction);

dom.clearBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  interaction.clearOrnaments();
});

dom.replayBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  interaction.replayIntro();
});

// ==================== MOUSE FALLBACK (UNIFIED PIPELINE) ====================

let mouseDown = false;

function isEventOnControl(e) {
  return !!e.target.closest(
    'button, .top-bar, #camera-pip, #tree-theme-bar, #fairy-dust-dock, #palette-spectrum-dock, #trayset-nav, #backdrop-panel, #card-modal, #video-rec'
  );
}

window.addEventListener(
  'wheel',
  (e) => {
    if (isEventOnControl(e)) return;
    e.preventDefault();
    interaction.handleMouseWheel(e.deltaY);
  },
  { passive: false }
);

function getNormalizedPointer(e) {
  return {
    nx: THREE.MathUtils.clamp(e.clientX / window.innerWidth, 0, 1),
    ny: THREE.MathUtils.clamp(e.clientY / window.innerHeight, 0, 1),
  };
}

window.addEventListener('contextmenu', (e) => {
  if (!isEventOnControl(e)) e.preventDefault();
});

window.addEventListener('pointerdown', (e) => {
  if ((e.button !== 0 && e.button !== 2) || isEventOnControl(e)) return;
  mouseDown = true;
  const { nx, ny } = getNormalizedPointer(e);
  interaction.handleMouseDown(nx, ny, performance.now(), e.button === 2);
});

window.addEventListener('pointermove', (e) => {
  if (!mouseDown && isEventOnControl(e)) return;
  const { nx, ny } = getNormalizedPointer(e);
  interaction.handleMouseMove(nx, ny, mouseDown, performance.now());
});

window.addEventListener('pointerup', (e) => {
  if (!mouseDown) return;
  mouseDown = false;
  const { nx, ny } = getNormalizedPointer(e);
  interaction.handleMouseUp(nx, ny, performance.now());
});

window.addEventListener('pointercancel', (e) => {
  if (!mouseDown) return;
  mouseDown = false;
  const { nx, ny } = getNormalizedPointer(e);
  interaction.handleMouseUp(nx, ny, performance.now());
});

// ==================== RESIZE & RENDER LOOP ====================

window.addEventListener('resize', () => {
  applyViewMode();
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  tree.onResize();
  vfx.onResize();
  fairyDust.onResize();
  interaction.layoutUI();
});

const clock = new THREE.Clock();

function animate(nowMs) {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  handTracker.tick(nowMs);
  tree.update(dt, elapsed);
  vfx.update(dt, elapsed);
  fairyDust.update(dt, elapsed);
  interaction.update(dt, elapsed, nowMs);

  renderer.render(scene, camera);
  for (const fn of afterRender) fn(nowMs);
}

requestAnimationFrame(animate);

// Auto-attempt camera startup gently; gracefully falls back to mouse mode if unavailable
setTimeout(() => {
  if (navigator.mediaDevices?.getUserMedia) {
    handTracker.start();
  }
}, 400);

// Expose clean diagnostic/inspection API for verification
window.__TREE_APP__ = {
  interaction,      // 測試與除錯用
  getState: () => interaction.getStateSnapshot(),
  simulateHandFrame: (frame) => interaction.handleHandFrame({ nowMs: performance.now(), ...frame }),
};
