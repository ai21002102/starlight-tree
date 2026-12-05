// 「放上照片」：使用者從自己的裝置選照片，變成拍立得吊飾掛上樹。
// 照片只在這個瀏覽器分頁的記憶體裡（畫成一張小貼圖），不上傳、不存檔，重新整理就沒了。
import * as THREE from 'three';
import { registerOrnament, fixedMat, topRing } from './ornaments.js';
import { TRAY_SETS, ALL_ORNAMENT_TYPES } from './constants.js';
import { BAKED_PHOTOS } from './baked.js';

const PER_TRAY = 6;
let photoCount = 0;

/** 把任何比例的照片裁成置中的正方形，縮到 512（吊飾很小，再大沒有意義）。 */
async function toSquareTexture(file) {
  const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const side = Math.min(bmp.width, bmp.height);
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  c.getContext('2d').drawImage(bmp, (bmp.width - side) / 2, (bmp.height - side) / 2, side, side, 0, 0, 512, 512);
  bmp.close?.();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** 拍立得：卡片顏色跟調色盤走（選銀白就是白邊），照片在正面偏上，底下留白邊。 */
function polaroid(mat, tex, isPreview) {
  const g = new THREE.Group();
  const card = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.44, 0.022), mat);
  card.userData.tintable = true;
  g.add(card);
  const photo = new THREE.Mesh(
    new THREE.PlaneGeometry(0.32, 0.32),
    new THREE.MeshBasicMaterial({ map: tex, transparent: isPreview, opacity: isPreview ? 0.75 : 1 })
  );
  photo.position.set(0, 0.035, 0.0125);
  g.add(photo);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.32), fixedMat('#2a2f3a'));
  back.position.set(0, 0.035, -0.0125);
  back.rotation.y = Math.PI;
  g.add(back);
  g.add(topRing(0.255));
  g.rotation.z = (photoCount % 2 ? 1 : -1) * 0.05;       // 每張歪一點點，像真的夾上去的
  return g;
}

/** 寫進 custom.config.js 的照片：編號固定（baked-photo-1…），所以賀卡連結認得它們。 */
export async function loadBakedPhotos(interaction) {
  if (!BAKED_PHOTOS.length) return;
  const added = [];
  for (let i = 0; i < BAKED_PHOTOS.length; i++) {
    let tex;
    try {
      const blob = await (await fetch(`${import.meta.env.BASE_URL}${BAKED_PHOTOS[i]}`)).blob();
      tex = await toSquareTexture(blob);
    } catch { continue; }
    const typeDef = { id: `baked-photo-${i + 1}`, name: `相簿 ${i + 1}` };
    registerOrnament(typeDef.id, { make: (mat, ctx) => polaroid(mat, tex, ctx.isPreview) });
    let set = TRAY_SETS.filter((t) => t.id.startsWith('album-')).pop();
    if (!set || set.types.length >= PER_TRAY) {
      const n = TRAY_SETS.filter((t) => t.id.startsWith('album-')).length + 1;
      set = { id: `album-${n}`, label: `📷 相簿${n > 1 ? ' ' + n : ''}`, types: [] };
      TRAY_SETS.push(set);
    }
    set.types.push(typeDef);
    ALL_ORNAMENT_TYPES.push(typeDef);
    added.push(typeDef);
  }
  if (added.length) interaction.addOrnamentTypes(added);
}

export function setupPhotoButton(interaction, showHint) {
  const btn = document.getElementById('photo-btn');
  const input = document.getElementById('photo-input');
  if (!btn || !input) return;
  btn.addEventListener('click', (e) => { e.stopPropagation(); input.click(); });
  input.addEventListener('change', async () => {
    const files = [...input.files].filter((f) => f.type.startsWith('image/'));
    input.value = '';
    if (!files.length) return;
    const added = [];
    for (const file of files) {
      let tex;
      try { tex = await toSquareTexture(file); } catch { continue; }      // 瀏覽器開不了的格式就跳過
      photoCount++;
      const typeDef = { id: `photo-${photoCount}`, name: `照片 ${photoCount}` };
      registerOrnament(typeDef.id, { make: (mat, ctx) => polaroid(mat, tex, ctx.isPreview) });
      // 放進最後一盤照片盤，滿六張就開新的一盤
      let set = TRAY_SETS.filter((s) => s.id.startsWith('photos-')).pop();
      if (!set || set.types.length >= PER_TRAY) {
        const n = TRAY_SETS.filter((s) => s.id.startsWith('photos-')).length + 1;
        set = { id: `photos-${n}`, label: `📷 照片${n > 1 ? ' ' + n : ''}`, types: [] };
        TRAY_SETS.push(set);
      }
      set.types.push(typeDef);
      ALL_ORNAMENT_TYPES.push(typeDef);
      added.push(typeDef);
    }
    if (!added.length) { showHint?.('這幾個檔案瀏覽器打不開，換 JPG 或 PNG 試試'); return; }
    interaction.addOrnamentTypes(added);
    const last = TRAY_SETS.findIndex((s) => s.types.includes(added[added.length - 1]));
    interaction.setTraySet(last);
    showHint?.(`放上 ${added.length} 張照片了，在「📷 照片」那一盤。照片只留在這個分頁裡，不會上傳`);
  });
}
