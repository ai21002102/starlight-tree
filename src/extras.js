// 載入額外的裝飾模組：src/private/ 底下有就載，沒有（公開版）就什麼都不做。
import { TRAY_SETS, ALL_ORNAMENT_TYPES } from './constants.js';
import './classicMore.js';      // 經典款第二盤（公開版也有）

const mods = import.meta.glob('./private/*.js', { eager: true });
for (const m of Object.values(mods)) {
  for (const set of m.sets || []) {
    TRAY_SETS.push(set);
    ALL_ORNAMENT_TYPES.push(...set.types);
  }
  if (m.title) {
    document.title = m.title;
    const h = document.querySelector('.brand-title');
    if (h) h.textContent = m.title;
  }
}
