import * as THREE from 'three';

let nextOrnamentUid = 1;

function createStarGeometry(outerRadius = 0.27, innerRadius = 0.115, depth = 0.11, points = 5) {
  const vertices = [];
  const totalRing = points * 2;
  const frontApex = [0, 0, depth];
  const backApex = [0, 0, -depth];
  const ring = [];

  for (let i = 0; i < totalRing; i++) {
    const angle = (i * Math.PI) / points + Math.PI / 2;
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    ring.push([Math.cos(angle) * r, Math.sin(angle) * r, 0]);
  }

  for (let i = 0; i < totalRing; i++) {
    const curr = ring[i];
    const next = ring[(i + 1) % totalRing];
    // Front face (CCW)
    vertices.push(...frontApex, ...curr, ...next);
    // Back face (CW from front -> CCW from back)
    vertices.push(...backApex, ...next, ...curr);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geo.computeVertexNormals();
  return geo;
}

function createBowGroup(primaryMaterial, accentMaterial) {
  const group = new THREE.Group();

  // Left & right sculpted ribbon loops using closed CatmullRom curves
  for (const sign of [-1, 1]) {
    const loopCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(sign * 0.13, 0.115, 0.035),
        new THREE.Vector3(sign * 0.24, 0.055, 0.01),
        new THREE.Vector3(sign * 0.21, -0.075, -0.02),
        new THREE.Vector3(sign * 0.09, -0.045, -0.01),
        new THREE.Vector3(0, 0, 0),
      ],
      false
    );
    const loopGeo = new THREE.TubeGeometry(loopCurve, 28, 0.044, 12, false);
    loopGeo.scale(1.0, 1.0, 0.52);
    const loopMesh = new THREE.Mesh(loopGeo, primaryMaterial);
    loopMesh.userData.tintable = true;
    group.add(loopMesh);

    // Graceful draped ribbon tail
    const tailCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sign * 0.025, -0.02, 0.005),
      new THREE.Vector3(sign * 0.075, -0.13, 0.022),
      new THREE.Vector3(sign * 0.125, -0.245, 0.005),
    ]);
    const tailGeo = new THREE.TubeGeometry(tailCurve, 16, 0.032, 10, false);
    tailGeo.scale(1.0, 1.0, 0.36);
    const tailMesh = new THREE.Mesh(tailGeo, primaryMaterial);
    tailMesh.userData.tintable = true;
    group.add(tailMesh);
  }

  // Center knot
  const knotGeo = new THREE.SphereGeometry(0.068, 20, 16);
  knotGeo.scale(1.15, 0.92, 0.78);
  const knot = new THREE.Mesh(knotGeo, accentMaterial);
  knot.userData.tintable = true;
  group.add(knot);

  // Subtle top hanging loop
  const ringGeo = new THREE.TorusGeometry(0.036, 0.008, 10, 20);
  const ring = new THREE.Mesh(ringGeo, createGoldTrimMaterial());
  ring.position.set(0, 0.095, -0.01);
  group.add(ring);

  return group;
}

let sharedGoldTrimMat = null;
export function createGoldTrimMaterial() {
  if (!sharedGoldTrimMat) {
    sharedGoldTrimMat = new THREE.MeshStandardMaterial({
      color: '#f5d26b',
      metalness: 0.92,
      roughness: 0.2,
      emissive: '#4d3600',
      emissiveIntensity: 0.35,
    });
  }
  return sharedGoldTrimMat;
}

function createBaubleGroup(primaryMaterial) {
  const group = new THREE.Group();

  // Main glossy ornament sphere
  const sphereGeo = new THREE.SphereGeometry(0.215, 32, 28);
  const sphere = new THREE.Mesh(sphereGeo, primaryMaterial);
  sphere.userData.tintable = true;
  group.add(sphere);

  // Delicate metallic waist accent band
  const bandGeo = new THREE.TorusGeometry(0.214, 0.009, 10, 42);
  bandGeo.rotateX(Math.PI / 2);
  const band = new THREE.Mesh(bandGeo, createGoldTrimMaterial());
  group.add(band);

  // Crown cap
  const capGeo = new THREE.CylinderGeometry(0.048, 0.062, 0.065, 16);
  const cap = new THREE.Mesh(capGeo, createGoldTrimMaterial());
  cap.position.y = 0.215;
  group.add(cap);

  // Hanging eyelet ring
  const ringGeo = new THREE.TorusGeometry(0.036, 0.009, 10, 20);
  const ring = new THREE.Mesh(ringGeo, createGoldTrimMaterial());
  ring.position.y = 0.268;
  group.add(ring);

  return group;
}

function createStarGroup(primaryMaterial) {
  const group = new THREE.Group();
  const starGeo = createStarGeometry(0.285, 0.122, 0.105, 5);
  const starMesh = new THREE.Mesh(starGeo, primaryMaterial);
  starMesh.userData.tintable = true;
  group.add(starMesh);

  // Subtle luminous inner gem core on both front and back
  const gemGeo = new THREE.OctahedronGeometry(0.068, 1);
  const gemMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: primaryMaterial.color.clone(),
    emissiveIntensity: 0.75,
    metalness: 0.3,
    roughness: 0.1,
  });
  const gem = new THREE.Mesh(gemGeo, gemMat);
  gem.userData.gemCore = true;
  group.add(gem);

  return group;
}

function createSnowflakeGroup(primaryMaterial) {
  const group = new THREE.Group();

  // 6 symmetric crystalline arms with delicate angled side V-branches
  const armGeo = new THREE.BoxGeometry(0.036, 0.5, 0.036);
  const twigGeo = new THREE.BoxGeometry(0.026, 0.135, 0.028);
  const tipGeo = new THREE.OctahedronGeometry(0.038, 0);

  for (let i = 0; i < 3; i++) {
    const arm = new THREE.Mesh(armGeo, primaryMaterial);
    arm.rotation.z = (i * Math.PI) / 3;
    arm.userData.tintable = true;
    group.add(arm);
  }

  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3;
    const armHolder = new THREE.Group();
    armHolder.rotation.z = angle;

    // Pair of V-twigs near outer half of each arm
    for (const sign of [-1, 1]) {
      const twig = new THREE.Mesh(twigGeo, primaryMaterial);
      twig.position.set(sign * 0.048, 0.155, 0);
      twig.rotation.z = -sign * 0.72;
      twig.userData.tintable = true;
      armHolder.add(twig);
    }

    // Diamond crystal tip
    const tip = new THREE.Mesh(tipGeo, primaryMaterial);
    tip.position.set(0, 0.255, 0);
    tip.scale.set(0.8, 1.15, 0.7);
    tip.userData.tintable = true;
    armHolder.add(tip);

    group.add(armHolder);
  }

  // Faceted hexagonal crystal center gem
  const centerGem = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.082, 0),
    new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: primaryMaterial.color.clone(),
      emissiveIntensity: 0.8,
      metalness: 0.45,
      roughness: 0.1,
    })
  );
  centerGem.scale.set(1, 1, 0.65);
  centerGem.userData.gemCore = true;
  group.add(centerGem);

  return group;
}

function createBellGroup(primaryMaterial) {
  const group = new THREE.Group();

  // Sculpted flared Christmas bell silhouette via LatheGeometry
  const pts = [
    new THREE.Vector2(0.001, 0.22),
    new THREE.Vector2(0.065, 0.21),
    new THREE.Vector2(0.115, 0.15),
    new THREE.Vector2(0.145, 0.04),
    new THREE.Vector2(0.185, -0.09),
    new THREE.Vector2(0.23, -0.175),
    new THREE.Vector2(0.215, -0.195),
    new THREE.Vector2(0.17, -0.165),
  ];
  const bellGeo = new THREE.LatheGeometry(pts, 32);
  bellGeo.computeVertexNormals();
  const bellMesh = new THREE.Mesh(bellGeo, primaryMaterial);
  bellMesh.userData.tintable = true;
  group.add(bellMesh);

  // Decorative gold rim band
  const rimGeo = new THREE.TorusGeometry(0.218, 0.012, 10, 36);
  rimGeo.rotateX(Math.PI / 2);
  const rim = new THREE.Mesh(rimGeo, createGoldTrimMaterial());
  rim.position.y = -0.17;
  group.add(rim);

  // Golden clapper ball peeking out underneath
  const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.056, 18, 14), createGoldTrimMaterial());
  clapper.position.y = -0.205;
  group.add(clapper);

  // Crown eyelet ring
  const topRing = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.011, 10, 20), createGoldTrimMaterial());
  topRing.position.y = 0.245;
  group.add(topRing);

  // Slight festive tilt
  group.rotation.z = -0.16;
  return group;
}

function createGiftGroup(primaryMaterial) {
  const group = new THREE.Group();

  // Main wrapped box
  const boxGeo = new THREE.BoxGeometry(0.32, 0.3, 0.32);
  const boxMesh = new THREE.Mesh(boxGeo, primaryMaterial);
  boxMesh.position.y = -0.03;
  boxMesh.userData.tintable = true;
  group.add(boxMesh);

  // Slightly overhanging lid
  const lidGeo = new THREE.BoxGeometry(0.345, 0.075, 0.345);
  const lidMesh = new THREE.Mesh(lidGeo, primaryMaterial);
  lidMesh.position.y = 0.12;
  lidMesh.userData.tintable = true;
  group.add(lidMesh);

  // Crisp metallic gold cross-ribbons around all sides
  const ribbonMat = createGoldTrimMaterial();
  const bandA = new THREE.Mesh(new THREE.BoxGeometry(0.358, 0.345, 0.058), ribbonMat);
  bandA.position.y = -0.008;
  group.add(bandA);

  const bandB = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.345, 0.358), ribbonMat);
  bandB.position.y = -0.008;
  group.add(bandB);

  // Petite gold ribbon bow loops on top of the lid
  for (const sign of [-1, 1]) {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.016, 10, 20), ribbonMat);
    loop.position.set(sign * 0.055, 0.2, 0);
    loop.rotation.y = sign * 0.4;
    loop.rotation.z = sign * 0.35;
    group.add(loop);
  }

  // Slight isometric turn so box depth reads crisply
  group.rotation.y = 0.42;
  group.rotation.x = 0.12;
  return group;
}

// ── 公用小工具（額外的裝飾模組也會用到）───────────────────────────────────────────────
export const fixedMat = (color, opts = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.05, ...opts });
export const topRing = (y) => {
  const r = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.008, 10, 20), createGoldTrimMaterial());
  r.position.y = y;
  return r;
};

// 額外的裝飾種類在這裡登記：type → { make(primaryMat, ctx) 回一個 Group；onColor?(mat, colorDef, root) 換色時的特別處理 }
// ctx＝{ isPreview, includeHitProxy, colorDef, options }。src/private/ 底下的模組與「放上照片」都走這裡。
const extraFactories = {};
export function registerOrnament(type, def) {
  extraFactories[type] = def;
}
const BUILTIN_TYPES = ['bauble', 'star', 'bow', 'snowflake', 'bell', 'gift'];
/** 這棵樹認不認得這種裝飾（賀卡裡可能有對方那邊才有的種類）。 */
export const isKnownOrnament = (type) => BUILTIN_TYPES.includes(type) || !!extraFactories[type];

function buildOrnamentMaterial(colorDef, isPreview = false) {
  if (isPreview) {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(colorDef.hex),
      emissive: new THREE.Color(colorDef.glow || colorDef.hex),
      emissiveIntensity: 0.65,
      metalness: 0.25,
      roughness: 0.25,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    });
  }

  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(colorDef.hex),
    emissive: new THREE.Color(colorDef.emissive),
    emissiveIntensity: 0.42,
    metalness: colorDef.metalness,
    roughness: colorDef.roughness,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    reflectivity: 1.0,
  });
}

let softHaloTexture = null;
export function getSoftGlowTexture() {
  if (softHaloTexture) return softHaloTexture;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.28, 'rgba(255, 255, 255, 0.55)');
  grad.addColorStop(0.65, 'rgba(255, 255, 255, 0.12)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  softHaloTexture = new THREE.CanvasTexture(canvas);
  return softHaloTexture;
}

/**
 * Create a 3D ornament group with its own independent material & color state.
 */
export function createOrnamentMesh(type, colorDef, options = {}) {
  const { isPreview = false, includeHitProxy = true, scale = 1.0 } = options;
  const root = new THREE.Group();
  const primaryMat = buildOrnamentMaterial(colorDef, isPreview);

  let visualGroup;
  if (type === 'bauble') {
    visualGroup = createBaubleGroup(primaryMat);
  } else if (type === 'star') {
    visualGroup = createStarGroup(primaryMat);
  } else if (type === 'snowflake') {
    visualGroup = createSnowflakeGroup(primaryMat);
  } else if (type === 'bell') {
    visualGroup = createBellGroup(primaryMat);
  } else if (type === 'gift') {
    visualGroup = createGiftGroup(primaryMat);
  } else if (extraFactories[type]) {
    visualGroup = extraFactories[type].make(primaryMat, { isPreview, includeHitProxy, colorDef, options });
  } else {
    visualGroup = createBowGroup(primaryMat, primaryMat);
  }
  root.add(visualGroup);

  // Soft additive glow sprite behind the ornament for festive radiance
  const haloMat = new THREE.SpriteMaterial({
    map: getSoftGlowTexture(),
    color: new THREE.Color(colorDef.glow || colorDef.hex),
    transparent: true,
    opacity: isPreview ? 0.55 : 0.34,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const haloSprite = new THREE.Sprite(haloMat);
  haloSprite.scale.set(0.78, 0.78, 1);
  haloSprite.userData.isHalo = true;
  root.add(haloSprite);

  // Hover highlight ring (shown only when hovered on tree or tray)
  const ringGeo = new THREE.TorusGeometry(0.32, 0.015, 10, 36);
  const ringMat = new THREE.MeshBasicMaterial({
    color: '#ffffff',
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const hoverRing = new THREE.Mesh(ringGeo, ringMat);
  hoverRing.userData.isHoverRing = true;
  root.add(hoverRing);

  // Precise hit sphere matching ornament silhouette (prevents accidentally snagging nearby placed ornaments)
  if (includeHitProxy && !isPreview) {
    const hitGeo = new THREE.SphereGeometry(0.21, 12, 10);
    const hitMat = new THREE.MeshBasicMaterial({
      colorWrite: false,
      depthWrite: false,
      transparent: true,
      opacity: 0,
    });
    const hitProxy = new THREE.Mesh(hitGeo, hitMat);
    hitProxy.userData.isHitProxy = true;
    hitProxy.userData.ornamentRoot = root;
    root.add(hitProxy);
  }

  // Placement preview target ring
  if (isPreview) {
    const targetGeo = new THREE.TorusGeometry(0.34, 0.018, 12, 40);
    const targetMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(colorDef.glow || colorDef.hex),
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const targetRing = new THREE.Mesh(targetGeo, targetMat);
    targetRing.userData.isPreviewRing = true;
    root.add(targetRing);
  }

  root.scale.setScalar(scale);
  root.userData = {
    uid: isPreview ? `preview_${type}` : `orn_${nextOrnamentUid++}`,
    type,
    colorDef: { ...colorDef },
    primaryMat,
    haloSprite,
    hoverRing,
    isPreview,
    baseScale: scale,
    popProgress: 1,
  };

  return root;
}

/**
 * Updates the color of a tray preview or placement preview ornament.
 * NEVER call this on already-placed ornaments.
 */
export function updateOrnamentColor(root, colorDef) {
  if (!root || !root.userData) return;
  root.userData.colorDef = { ...colorDef };

  const mat = root.userData.primaryMat;
  if (mat) {
    mat.color.set(colorDef.hex);
    if (root.userData.isPreview) {
      mat.emissive.set(colorDef.glow || colorDef.hex);
    } else {
      mat.emissive.set(colorDef.emissive);
      mat.metalness = colorDef.metalness;
      mat.roughness = colorDef.roughness;
    }
  }

  if (root.userData.haloSprite) {
    root.userData.haloSprite.material.color.set(colorDef.glow || colorDef.hex);
  }
  extraFactories[root.userData.type]?.onColor?.(mat, colorDef, root);

  root.traverse((child) => {
    if (child.userData?.gemCore && child.material) {
      child.material.emissive.set(colorDef.hex);
    }
    if (child.userData?.isPreviewRing && child.material) {
      child.material.color.set(colorDef.glow || colorDef.hex);
    }
  });
}

export function setOrnamentHighlight(root, highlighted, ringColor = '#ffffff') {
  if (!root?.userData?.hoverRing) return;
  const ring = root.userData.hoverRing;
  ring.material.color.set(ringColor);
  ring.material.opacity = highlighted ? 0.85 : 0;
}
