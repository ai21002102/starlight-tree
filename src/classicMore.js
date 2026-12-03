// 經典款第二盤：拐杖糖、聖誕襪、薑餅人、花圈、愛心、雪人。
// 全部用基本形狀拼的；有 tintable 的部分跟著調色盤走，其餘是固定色。
import * as THREE from 'three';
import { registerOrnament, fixedMat, topRing } from './ornaments.js';
import { TRAY_SETS, ALL_ORNAMENT_TYPES } from './constants.js';

const tint = (mesh) => { mesh.userData.tintable = true; return mesh; };
const white = () => fixedMat('#fbfbff', { roughness: 0.4 });

// 拐杖糖：沿著一根彎鉤，一段跟色、一段白
function candyCane(mat) {
  const g = new THREE.Group();
  const pts = [];
  for (let i = 0; i <= 10; i++) pts.push(new THREE.Vector3(0.07, -0.26 + i * 0.036, 0));
  for (let i = 1; i <= 12; i++) {
    const a = (i / 12) * Math.PI;
    pts.push(new THREE.Vector3(0.07 * Math.cos(a), 0.1 + 0.07 * Math.sin(a), 0));
  }
  pts.push(new THREE.Vector3(-0.07, 0.06, 0));
  const curve = new THREE.CatmullRomCurve3(pts);
  const N = 11;
  for (let k = 0; k < N; k++) {
    const seg = [];
    for (let j = 0; j <= 6; j++) seg.push(curve.getPoint((k + j / 6) / N));
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(seg), 8, 0.036, 12, false);
    const m = new THREE.Mesh(geo, k % 2 ? white() : mat);
    if (k % 2 === 0) tint(m);
    g.add(m);
  }
  for (const t of [0, 1]) {                              // 兩端收圓
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), t ? white() : mat);
    cap.position.copy(curve.getPoint(t));
    if (!t) tint(cap);
    g.add(cap);
  }
  g.add(topRing(0.21));
  g.rotation.z = -0.18;
  return g;
}

// 聖誕襪
function stocking(mat) {
  const g = new THREE.Group();
  const leg = tint(new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.25, 20), mat));
  leg.position.y = 0.0;
  g.add(leg);
  const heel = tint(new THREE.Mesh(new THREE.SphereGeometry(0.1, 18, 14), mat));
  heel.position.set(0, -0.135, 0);
  g.add(heel);
  const foot = tint(new THREE.Mesh(new THREE.SphereGeometry(0.1, 18, 14), mat));
  foot.scale.set(1.75, 0.92, 1);
  foot.position.set(0.085, -0.15, 0);
  g.add(foot);
  const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.09, 20), white());
  cuff.position.y = 0.155;
  g.add(cuff);
  g.add(topRing(0.235));
  g.rotation.z = 0.12;
  return g;
}

// 薑餅人：扁扁的，白色糖霜的眼睛和鈕扣
function gingerbread(mat) {
  const g = new THREE.Group();
  const flat = 0.38;
  const part = (rx, ry, x, y, rot = 0) => {
    const m = tint(new THREE.Mesh(new THREE.SphereGeometry(1, 18, 14), mat));
    m.scale.set(rx, ry, 0.1 * flat * 2.2);
    m.position.set(x, y, 0);
    m.rotation.z = rot;
    g.add(m);
  };
  part(0.1, 0.1, 0, 0.15);                               // 頭
  part(0.1, 0.13, 0, -0.03);                             // 身體
  part(0.045, 0.1, -0.13, 0.0, 1.0);                     // 手
  part(0.045, 0.1, 0.13, 0.0, -1.0);
  part(0.05, 0.11, -0.065, -0.2, 0.25);                  // 腳
  part(0.05, 0.11, 0.065, -0.2, -0.25);
  const icing = white();
  const dot = (x, y, r = 0.016) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), icing);
    m.position.set(x, y, 0.075);
    g.add(m);
  };
  dot(-0.035, 0.17); dot(0.035, 0.17);                   // 眼睛
  dot(0, 0.02, 0.018); dot(0, -0.045, 0.018);            // 鈕扣
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.007, 8, 16, Math.PI), icing);
  smile.position.set(0, 0.135, 0.078);
  smile.rotation.z = Math.PI;
  g.add(smile);
  g.add(topRing(0.285));
  return g;
}

// 花圈：一圈跟色，紅果子，底下一個金蝴蝶結的結
function wreath(mat) {
  const g = new THREE.Group();
  g.add(tint(new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.062, 16, 40), mat)));
  for (let i = 0; i < 12; i++) {                         // 表面一顆顆的，才不像甜甜圈
    const a = (i / 12) * Math.PI * 2;
    const bump = tint(new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), mat));
    bump.position.set(Math.cos(a) * 0.17, Math.sin(a) * 0.17, i % 2 ? 0.035 : -0.02);
    g.add(bump);
  }
  const berry = fixedMat('#d81f3a', { roughness: 0.3, metalness: 0.2 });
  for (const a of [0.5, 1.2, 2.3, 3.4, 4.3, 5.4]) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 10), berry);
    b.position.set(Math.cos(a) * 0.17, Math.sin(a) * 0.17, 0.068);
    g.add(b);
  }
  g.add(topRing(0.27));
  return g;
}

// 愛心
function heart(mat) {
  const g = new THREE.Group();
  const s = new THREE.Shape();
  s.moveTo(0, -0.2);
  s.bezierCurveTo(-0.32, 0.02, -0.2, 0.26, 0, 0.1);
  s.bezierCurveTo(0.2, 0.26, 0.32, 0.02, 0, -0.2);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4, curveSegments: 24 });
  geo.translate(0, 0, -0.035);
  g.add(tint(new THREE.Mesh(geo, mat)));
  g.add(topRing(0.215));
  return g;
}

// 雪人：身體是白的，圍巾跟色
function snowman(mat) {
  const g = new THREE.Group();
  const snow = white();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.15, 22, 18), snow);
  body.position.y = -0.1;
  g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.105, 22, 18), snow);
  head.position.y = 0.105;
  g.add(head);
  const scarf = tint(new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.028, 12, 28), mat));
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 0.02;
  g.add(scarf);
  const tail = tint(new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.11, 0.025), mat));
  tail.position.set(0.06, -0.035, 0.085);
  tail.rotation.z = -0.2;
  g.add(tail);
  const dark = fixedMat('#1b1b22', { roughness: 0.4 });
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.016, 20), dark);
  brim.position.y = 0.19;
  g.add(brim);
  const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.1, 20), dark);
  hat.position.y = 0.245;
  g.add(hat);
  for (const x of [-0.035, 0.035]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), dark);
    eye.position.set(x, 0.13, 0.095);
    g.add(eye);
  }
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.075, 10), fixedMat('#ff8a2a'));
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 0.105, 0.135);
  g.add(nose);
  for (const y of [-0.05, -0.11]) {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.015, 10, 8), dark);
    btn.position.set(0, y, 0.145 - Math.abs(y + 0.1) * 0.25);
    g.add(btn);
  }
  g.add(topRing(0.32));
  return g;
}

const MORE = [
  ['candycane', '拐杖糖', candyCane],
  ['stocking', '聖誕襪', stocking],
  ['gingerbread', '薑餅人', gingerbread],
  ['wreath', '花圈', wreath],
  ['heart', '愛心', heart],
  ['snowman', '雪人', snowman],
];
const types = [];
for (const [id, name, make] of MORE) {
  registerOrnament(id, { make: (mat) => make(mat) });
  types.push({ id, name });
}
TRAY_SETS.push({ id: 'classic2', label: '🎁 經典二', types });
ALL_ORNAMENT_TYPES.push(...types);
