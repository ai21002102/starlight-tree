import * as THREE from 'three';

export const ORNAMENT_COLORS = [
  // Row 1: Warm Golds
  {
    id: 'gold',
    name: '暖金',
    hex: '#f6c844',
    emissive: '#8f5d00',
    glow: '#ffe484',
    metalness: 0.86,
    roughness: 0.16,
  },
  {
    id: 'champagne',
    name: '香檳',
    hex: '#f4ddb2',
    emissive: '#785d30',
    glow: '#fff0cf',
    metalness: 0.78,
    roughness: 0.16,
  },
  // Row 2: Festive Reds
  {
    id: 'red',
    name: '聖誕紅',
    hex: '#e53848',
    emissive: '#6b0a14',
    glow: '#ff707d',
    metalness: 0.54,
    roughness: 0.18,
  },
  {
    id: 'burgundy',
    name: '酒紅',
    hex: '#9e1f45',
    emissive: '#4d081e',
    glow: '#e85884',
    metalness: 0.62,
    roughness: 0.18,
  },
  // Row 3: Pinks & Purples
  {
    id: 'rose',
    name: '莓粉',
    hex: '#f071a7',
    emissive: '#6e1740',
    glow: '#ffa4cf',
    metalness: 0.58,
    roughness: 0.18,
  },
  {
    id: 'violet',
    name: '星紫',
    hex: '#9b72f2',
    emissive: '#3b1c7d',
    glow: '#cfb5ff',
    metalness: 0.62,
    roughness: 0.18,
  },
  // Row 4: Whites & Frost Blues
  {
    id: 'pearl',
    name: '銀白',
    hex: '#edf3ff',
    emissive: '#3e5275',
    glow: '#ffffff',
    metalness: 0.65,
    roughness: 0.15,
  },
  {
    id: 'ice',
    name: '冰藍',
    hex: '#55ccf4',
    emissive: '#0c4e6b',
    glow: '#9ee8ff',
    metalness: 0.62,
    roughness: 0.18,
  },
  // Row 5: Aqua & Emerald
  {
    id: 'aurora',
    name: '極光青',
    hex: '#3de0d0',
    emissive: '#0b5954',
    glow: '#98fff4',
    metalness: 0.6,
    roughness: 0.18,
  },
  {
    id: 'emerald',
    name: '翡翠',
    hex: '#2bc47d',
    emissive: '#084a2a',
    glow: '#7ff2bc',
    metalness: 0.6,
    roughness: 0.2,
  },
  // Row 6: Warm Sunset & Midnight Indigo
  {
    id: 'coral',
    name: '暖橘',
    hex: '#ff8a5b',
    emissive: '#782c0e',
    glow: '#ffbe9e',
    metalness: 0.58,
    roughness: 0.18,
  },
  {
    id: 'indigo',
    name: '夜藍',
    hex: '#4c7ef3',
    emissive: '#142c75',
    glow: '#96b7ff',
    metalness: 0.68,
    roughness: 0.17,
  },
];

/**
 * Generates a rich jewel-like ornament/glitter color definition from any hue [0..1]
 * on the continuous artist rainbow spectrum picker.
 */
export function createCustomColorDef(hue01) {
  const h = ((hue01 % 1) + 1) % 1;
  const main = new THREE.Color().setHSL(h, 0.84, 0.6);
  const emissive = new THREE.Color().setHSL(h, 0.85, 0.22);
  const glow = new THREE.Color().setHSL(h, 0.92, 0.78);
  const hex = `#${main.getHexString()}`;
  return {
    id: `custom_${Math.round(h * 360)}`,
    name: `調色 ${Math.round(h * 360)}°`,
    hex,
    emissive: `#${emissive.getHexString()}`,
    glow: `#${glow.getHexString()}`,
    metalness: 0.64,
    roughness: 0.17,
    hue: h,
  };
}

export const TREE_THEMES = [
  {
    id: 'pine',
    name: '經典松綠',
    swatch: '#2db37a',
    primary: '#1f9e6b',
    secondary: '#76e8b5',
    accent: '#ffd875',
    coreGlow: '#176e4b',
  },
  {
    id: 'frost',
    name: '霜雪銀藍',
    swatch: '#7ec8f7',
    primary: '#3f95d9',
    secondary: '#d6f2ff',
    accent: '#a9e4ff',
    coreGlow: '#1e4f7a',
  },
  {
    id: 'champagne',
    name: '暖金香檳',
    swatch: '#eab962',
    primary: '#c98b34',
    secondary: '#ffe8a8',
    accent: '#fff5d6',
    coreGlow: '#784c14',
  },
];

export const ORNAMENT_TYPES = [
  { id: 'bauble', name: '球飾' },
  { id: 'star', name: '星星' },
  { id: 'bow', name: '蝴蝶結' },
  { id: 'snowflake', name: '雪花' },
  { id: 'bell', name: '聖誕鈴' },
  { id: 'gift', name: '小禮物' },
];

// 裝飾盤一次六格，用面板上方的 ◀ ▶（滑鼠點或用手捏）在幾盤之間換。
// 這兩個陣列在啟動時會被 src/extras.js 加長（額外的裝飾模組、使用者放上的照片）。
export const TRAY_SETS = [{ id: 'classic', label: '🎄 經典', types: ORNAMENT_TYPES }];
export const ALL_ORNAMENT_TYPES = [...ORNAMENT_TYPES];

export const TREE_CONFIG = {
  baseY: -2.45,
  height: 5.15,
  baseRadius: 1.92,
  topY: 2.7, // baseY + height
  topSnapRadius: 0.62,
  particleCount: 16500,
};

export const INTERACTION_CONFIG = {
  // Aspect-corrected 2D pixel-space pinch ratio: dist2D(thumb, index) / dist2D(wrist, middleMCP)
  // Much more accurate & stable than monocular 3D Z estimation!
  pinchStartRatio: 0.34,
  pinchReleaseRatio: 0.48,
  pinchStartConfirmFrames: 2,
  releaseConfirmFrames: 1,
  positionSmoothAlpha: 0.55,
  hoverSwitchHysteresisPx: 6,
  // 3-finger Salt Sprinkle (撮鹽灑粉 🤌): thumb + index + middle clustered & actively rubbing/shaking over tree
  saltGapThreshold: 0.33,
  saltReleaseThreshold: 0.45,
  saltMinRubEnergy: 0.24,
  // Ornament scale range
  minOrnamentScale: 0.55,
  maxOrnamentScale: 2.0,
  // Grab / fist detection for rotating the tree with the other hand
  grabCurlStartRatio: 1.24,
  grabCurlReleaseRatio: 1.42,
  grabPalmDistStart: 0.72,
  grabPalmDistRelease: 0.88,
  // Freeze ornament when hand tracking briefly drops
  trackingFreezeMs: 1200,
  trackingCancelMs: 2600,
  // Intro pull-up threshold (in normalized screen Y units)
  introPullThreshold: 0.14,
  introPullTriggerRatio: 0.35,
  introFormDurationSec: 1.55,
};

// 鏡頭的位置。直的螢幕（手機）把鏡頭往下、往後移：樹看起來變小、往上靠，下面空出來放裝飾盤與調色盤。
// 動的是鏡頭不是樹，所以掛裝飾的計算、特效的位置全部不用改。
export const CAMERA_HOME = { y: 0.1, z: 9.2 };
export const CAMERA_NARROW = { y: -1.85, z: 13.3 };
/** 直的螢幕才用窄版排法（寬高比小於 0.8，手機直拿與直放的平板）。 */
export const isNarrowScreen = () => window.innerWidth / Math.max(1, window.innerHeight) < 0.8;
// 窄版：裝飾一排六個，調色珠兩排各六顆，都在畫面下方
export const UI_LAYOUT_NARROW = {
  colsNx: [0.1, 0.26, 0.42, 0.58, 0.74, 0.9],
  trayNy: 0.69,
  swatchRowsNy: [0.795, 0.86],
};

/** 調色珠與裝飾盤所在的那個平面。窄版鏡頭退得比較遠，平面跟著往前挪，東西才不會變太小不好點。 */
export const uiPlaneZ = () => (isNarrowScreen() ? CAMERA_NARROW.z - 7.0 : UI_LAYOUT.uiPlaneZ);

export const UI_LAYOUT = {
  uiPlaneZ: 2.4,
  swatchColsNx: [0.058, 0.146],
  swatchRowsNy: [0.24, 0.335, 0.43, 0.525, 0.62, 0.715],
  trayColsNx: [0.818, 0.922],
  trayRowsNy: [0.31, 0.5, 0.69],
};
