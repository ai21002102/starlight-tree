import * as THREE from 'three';
import { TREE_CONFIG, TREE_THEMES } from './constants.js';

const TREE_VERTEX_SHADER = `
  attribute vec3 aScatterPos;
  attribute vec3 aTreePos;
  attribute float aPhase;
  attribute float aSize;
  attribute float aRole;
  attribute float aDelay;

  uniform float uTime;
  uniform float uFormProgress;
  uniform float uPullLift;
  uniform float uReleaseBoost;
  uniform float uPixelRatio;

  varying float vRole;
  varying float vTwinkle;
  varying float vAlpha;

  void main() {
    vRole = aRole;

    // Gentle living nebula swirl while scattered
    float orbitAngle = uTime * (0.3 + 0.14 * sin(aPhase)) + aPhase;
    float breathe = 1.0 + 0.08 * sin(uTime * 1.4 + aPhase * 2.0);
    vec3 scatter = aScatterPos * breathe;

    // Subtle swirl around Y in scattered starlight state
    float cs = cos(orbitAngle * 0.25);
    float sn = sin(orbitAngle * 0.25);
    scatter = vec3(
      scatter.x * cs - scatter.z * sn,
      scatter.y + 0.08 * sin(uTime * 1.1 + aPhase),
      scatter.x * sn + scatter.z * cs
    );

    // Pull-up energy stretch during intro pinch-and-pull (continuous elastic stretch, never clamps dead)
    if (uPullLift > 0.001) {
      float liftNoise = 0.72 + 0.56 * fract(sin(aPhase * 43.17) * 43758.5453);
      float spiralTwist = uPullLift * 2.1 * (0.5 + 0.5 * liftNoise);
      float tc = cos(spiralTwist);
      float ts = sin(spiralTwist);
      vec2 xz = vec2(scatter.x * tc - scatter.z * ts, scatter.x * ts + scatter.z * tc);
      float squeeze = mix(1.0, 0.66, min(1.0, uPullLift));
      scatter.x = xz.x * squeeze;
      scatter.z = xz.y * squeeze;
      scatter.y = scatter.y * (1.0 + uPullLift * 1.45) + uPullLift * 1.25 * liftNoise;
    }

    // Zero-stall continuous convergence: EVERY particle starts blooming on frame 0 upon release
    // Lower particles lead slightly while upper particles glide right behind in one fluid ribbon
    float p = clamp(uFormProgress, 0.0, 1.0);
    float exponent = 0.62 + aDelay * 0.52;
    float localT = pow(p, exponent);
    // Smooth quintic-out finish so arrival into the tree silhouette feels weightless
    float inv = 1.0 - localT;
    float eased = 1.0 - inv * inv * inv;

    vec3 pos = mix(scatter, aTreePos, eased);

    // Fluid upward release carry-through + helical swirl mid-flight (zero dip or pause on release)
    float midFlight = sin(eased * 3.14159265);
    if (midFlight > 0.001) {
      float swirl = midFlight * (1.35 + aDelay * 1.15);
      float sc = cos(swirl);
      float ss = sin(swirl);
      pos.xz = vec2(pos.x * sc - pos.z * ss, pos.x * ss + pos.z * sc);
      pos.y += midFlight * (0.28 + 0.36 * uReleaseBoost);
    }

    // Gentle in-place shimmer once assembled
    float treeShimmer = 0.01 * sin(uTime * 1.6 + aPhase * 3.1);
    pos.y += treeShimmer * eased;

    // Slow twinkling brightness (crisp pinpoint shimmer)
    float slowWave = 0.5 + 0.5 * sin(uTime * (1.1 + 0.9 * fract(aPhase)) + aPhase * 6.2831);
    float sparkle = pow(slowWave, 2.8);
    vTwinkle = mix(0.42, 1.35, sparkle);

    // Extra brilliance while pulling upward
    vTwinkle += uPullLift * 0.3;

    // Subtle reveal wave as tree finishes assembling
    vAlpha = mix(0.92, 1.0, eased);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Fine, crisp pinpoint starlight sizing
    float sizePulse = 1.0 + 0.16 * sparkle + uPullLift * 0.1;
    float basePointSize = aSize * sizePulse * uPixelRatio;
    gl_PointSize = clamp(basePointSize * (76.0 / max(1.0, -mvPosition.z)), 1.5 * uPixelRatio, 8.5 * uPixelRatio);
  }
`;

const TREE_FRAGMENT_SHADER = `
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  uniform vec3 uColorAccent;
  uniform float uFormProgress;

  varying float vRole;
  varying float vTwinkle;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    // Razor-crisp pinpoint star core with a tight, delicate micro-halo
    float core = smoothstep(0.32, 0.04, dist);
    float microHalo = exp(-dist * dist * 22.0) * 0.42;
    float intensity = (core * 0.95 + microHalo) * vTwinkle;

    vec3 treeColor = uColorPrimary;
    if (vRole > 1.5) {
      treeColor = uColorAccent;
    } else if (vRole > 0.5) {
      treeColor = uColorSecondary;
    }

    // In scattered starlight intro, tint everything into warm celestial gold/ivory starlight
    vec3 introStarColor = mix(vec3(1.0, 0.9, 0.64), vec3(0.84, 0.92, 1.0), clamp(vRole * 0.4, 0.0, 1.0));
    vec3 finalColor = mix(introStarColor, treeColor, smoothstep(0.12, 0.85, uFormProgress));

    // Crisp bright center highlight
    finalColor = mix(finalColor, vec3(1.0, 0.99, 0.95), core * 0.58);

    float alpha = clamp((core * 0.92 + microHalo * 0.65) * vAlpha * min(1.15, vTwinkle), 0.0, 1.0);
    gl_FragColor = vec4(finalColor * (0.78 + 0.28 * vTwinkle), alpha * 0.88);
  }
`;

/**
 * Computes the outer radius of the Christmas tree silhouette at normalized height h in [0, 1].
 * Includes soft tiered pine bough scalloping so it looks like a lush multi-tiered tree.
 */
export function getTreeRadiusAtHeight(h) {
  const clamped = THREE.MathUtils.clamp(h, 0, 1);
  // Slight concave taper toward top
  const baseProfile = Math.pow(1 - clamped, 0.92) * TREE_CONFIG.baseRadius;
  // 7 gentle layered bough tiers
  const tierFreq = 7.0;
  const tierPhase = (clamped * tierFreq) % 1.0;
  const tierFlare = (1.0 - tierPhase) * 0.16 * (1.0 - clamped * 0.65);
  return Math.max(0.06, baseProfile * (0.9 + tierFlare));
}

export class ParticleChristmasTree {
  constructor(initialTheme = TREE_THEMES[0]) {
    this.group = new THREE.Group();
    this.ornamentContainer = new THREE.Group();
    this.group.add(this.ornamentContainer);

    this.currentTheme = initialTheme;
    this.rotationVelocity = 0;
    this.isRotating = false;

    this.targetPrimary = new THREE.Color(initialTheme.primary);
    this.targetSecondary = new THREE.Color(initialTheme.secondary);
    this.targetAccent = new THREE.Color(initialTheme.accent);

    this._buildParticles();
    this._buildColliderSurface();
    this._buildIntroHaloAndGround();
  }

  _buildParticles() {
    const count = TREE_CONFIG.particleCount;
    const scatterPos = new Float32Array(count * 3);
    const treePos = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const sizes = new Float32Array(count);
    const roles = new Float32Array(count);
    const delays = new Float32Array(count);

    // Deterministic-ish seeded random for consistent aesthetic tree silhouette
    let seed = 20261225;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // 1) Scattered floating starlight cluster (intro state)
      const u = rand();
      const v = rand();
      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      // Softly concentrated glowing orb at center
      const rCluster = 0.25 + Math.pow(rand(), 0.65) * 1.08;
      scatterPos[i3] = rCluster * Math.sin(phi) * Math.cos(theta);
      scatterPos[i3 + 1] = rCluster * Math.cos(phi) * 0.85 - 0.15;
      scatterPos[i3 + 2] = rCluster * Math.sin(phi) * Math.sin(theta);

      // 2) Target 3D Christmas tree position
      const pType = rand();
      let tx, ty, tz, role, size, delay;

      if (pType < 0.76) {
        // Main pine foliage concentrated along the sculpted outer shell so contours naturally shimmer with crisp edge density
        const h = 1.0 - Math.sqrt(rand()); // Balanced surface density from wide base to narrow apex
        const maxR = getTreeRadiusAtHeight(h);
        const angle = rand() * Math.PI * 2;
        // Subtle 10-lobe scalloped pine bough ridges
        const branchWave = 1.0 + 0.09 * Math.sin(angle * 10.0 + h * 15.0);
        // Shell-biased distribution: mostly outer surface (0.82..1.0) with sparse inner starlight depth
        const isShell = rand() < 0.78;
        const radialBias = isShell
          ? 0.82 + 0.18 * Math.pow(rand(), 0.55)
          : 0.25 + 0.57 * rand();
        const r = maxR * radialBias * branchWave;
        const droop = -0.09 * radialBias * (1.0 - h);

        tx = Math.cos(angle) * r;
        ty = TREE_CONFIG.baseY + h * TREE_CONFIG.height + droop;
        tz = Math.sin(angle) * r;

        role = radialBias > 0.91 ? 1.0 : 0.0;
        size = isShell ? 0.34 + rand() * 0.34 : 0.24 + rand() * 0.24;
        delay = h * 0.85 + rand() * 0.15;
      } else if (pType < 0.9) {
        // Fine sparkling spiral garland ribbon wrapping the tree
        const h = rand();
        const turns = 5.5;
        const angle = h * Math.PI * 2 * turns + (rand() - 0.5) * 0.18;
        const r = getTreeRadiusAtHeight(h) * (1.015 + (rand() - 0.5) * 0.045);

        tx = Math.cos(angle) * r;
        ty = TREE_CONFIG.baseY + h * TREE_CONFIG.height + (rand() - 0.5) * 0.05;
        tz = Math.sin(angle) * r;

        role = 2.0; // Warm golden/accent lights
        size = 0.42 + rand() * 0.42;
        delay = h * 0.9;
      } else if (pType < 0.96) {
        // Subtle base starlight dust & trunk core
        const isTrunk = rand() < 0.35;
        if (isTrunk) {
          const h = rand() * 0.14;
          const angle = rand() * Math.PI * 2;
          const r = 0.12 + rand() * 0.18;
          tx = Math.cos(angle) * r;
          ty = TREE_CONFIG.baseY - 0.36 + h * 2.2;
          tz = Math.sin(angle) * r;
          role = 2.0;
          size = 0.3 + rand() * 0.25;
          delay = 0.08 * rand();
        } else {
          // Delicate stardust ring on the ground
          const angle = rand() * Math.PI * 2;
          const r = 0.45 + Math.pow(rand(), 0.72) * 2.25;
          tx = Math.cos(angle) * r;
          ty = TREE_CONFIG.baseY - 0.34 + (rand() - 0.5) * 0.04;
          tz = Math.sin(angle) * r;
          role = 1.0;
          size = 0.24 + rand() * 0.26;
          delay = 0.15 * rand();
        }
      } else {
        // Delicate floating fairy stardust near bough tips
        const h = 0.2 + rand() * 0.8;
        const maxR = getTreeRadiusAtHeight(h) * (1.03 + rand() * 0.16);
        const angle = rand() * Math.PI * 2;
        tx = Math.cos(angle) * maxR;
        ty = TREE_CONFIG.baseY + h * TREE_CONFIG.height + (rand() - 0.5) * 0.1;
        tz = Math.sin(angle) * maxR;
        role = 2.0;
        size = 0.3 + rand() * 0.32;
        delay = 0.75 + rand() * 0.25;
      }

      treePos[i3] = tx;
      treePos[i3 + 1] = ty;
      treePos[i3 + 2] = tz;

      phases[i] = rand() * Math.PI * 2;
      sizes[i] = size;
      roles[i] = role;
      delays[i] = delay;
    }

    const geometry = new THREE.BufferGeometry();
    // Use treePos as default bounding position so frustum culling never clips the tree
    geometry.setAttribute('position', new THREE.BufferAttribute(treePos, 3));
    geometry.setAttribute('aScatterPos', new THREE.BufferAttribute(scatterPos, 3));
    geometry.setAttribute('aTreePos', new THREE.BufferAttribute(treePos, 3));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aRole', new THREE.BufferAttribute(roles, 1));
    geometry.setAttribute('aDelay', new THREE.BufferAttribute(delays, 1));

    this.uniforms = {
      uTime: { value: 0 },
      uFormProgress: { value: 0 },
      uPullLift: { value: 0 },
      uReleaseBoost: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uColorPrimary: { value: this.targetPrimary.clone() },
      uColorSecondary: { value: this.targetSecondary.clone() },
      uColorAccent: { value: this.targetAccent.clone() },
    };

    const material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: TREE_VERTEX_SHADER,
      fragmentShader: TREE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.points = new THREE.Points(geometry, material);
    this.points.frustumCulled = false;
    this.group.add(this.points);
  }

  _buildColliderSurface() {
    // Invisible LatheGeometry matching the exact outer envelope of the particle tree
    const profilePoints = [];
    const steps = 42;
    for (let i = 0; i <= steps; i++) {
      const h = i / steps;
      // Add slight generous crown tip radius so raycasting at top never misses
      const r = h > 0.96 ? Math.max(0.18, getTreeRadiusAtHeight(h)) : getTreeRadiusAtHeight(h) * 0.98;
      const y = TREE_CONFIG.baseY + h * TREE_CONFIG.height;
      profilePoints.push(new THREE.Vector2(r, y));
    }
    // Close apex cleanly
    profilePoints.push(new THREE.Vector2(0.001, TREE_CONFIG.topY + 0.08));

    const latheGeo = new THREE.LatheGeometry(profilePoints, 36);
    latheGeo.computeVertexNormals();

    const invisibleMat = new THREE.MeshBasicMaterial({
      colorWrite: false,
      depthWrite: false,
      transparent: true,
      opacity: 0,
      side: THREE.FrontSide,
    });

    this.surfaceCollider = new THREE.Mesh(latheGeo, invisibleMat);
    this.surfaceCollider.name = 'treeSurfaceCollider';
    this.group.add(this.surfaceCollider);

    // Extra invisible pinnacle cap sphere for effortless tree-top placement (especially stars!)
    const topCapGeo = new THREE.SphereGeometry(0.46, 16, 12);
    this.topCapCollider = new THREE.Mesh(topCapGeo, invisibleMat);
    this.topCapCollider.position.set(0, TREE_CONFIG.topY + 0.08, 0);
    this.topCapCollider.name = 'treeTopCollider';
    this.group.add(this.topCapCollider);
  }

  _buildIntroHaloAndGround() {
    // Subtle glowing radial aura behind the tree/cluster
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, 'rgba(255, 224, 150, 0.35)');
    grad.addColorStop(0.45, 'rgba(100, 180, 160, 0.12)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    const glowTex = new THREE.CanvasTexture(canvas);
    const spriteMat = new THREE.SpriteMaterial({
      map: glowTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.72,
    });
    this.ambientGlow = new THREE.Sprite(spriteMat);
    this.ambientGlow.scale.set(5.2, 5.2, 1);
    this.ambientGlow.position.set(0, -0.1, 0);
    this.group.add(this.ambientGlow);

    // Subtle luminous base turntable ring shown while the user rotates the tree
    const ringGeo = new THREE.RingGeometry(2.02, 2.09, 64);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#6bf2c6',
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.rotationRing = new THREE.Mesh(ringGeo, ringMat);
    this.rotationRing.position.set(0, TREE_CONFIG.baseY - 0.34, 0);
    this.group.add(this.rotationRing);
  }

  getSurfaceColliders() {
    return [this.surfaceCollider, this.topCapCollider];
  }

  getTopPosition() {
    return new THREE.Vector3(0, TREE_CONFIG.topY + 0.2, 0.08);
  }

  setFormProgress(progress) {
    this.uniforms.uFormProgress.value = THREE.MathUtils.clamp(progress, 0, 1);
  }

  setPullLift(lift) {
    this.uniforms.uPullLift.value = THREE.MathUtils.clamp(lift, 0, 1.45);
  }

  setReleaseBoost(boost) {
    this.uniforms.uReleaseBoost.value = THREE.MathUtils.clamp(boost, 0, 1.5);
  }

  resetRotation() {
    this.group.rotation.y = 0;
    this.rotationVelocity = 0;
    this.isRotating = false;
  }

  applyRotationDelta(deltaY, dt = 0.016) {
    this.group.rotation.y += deltaY;
    this.isRotating = true;
    const instantVel = deltaY / Math.max(0.008, dt);
    this.rotationVelocity = THREE.MathUtils.lerp(
      this.rotationVelocity,
      THREE.MathUtils.clamp(instantVel, -5.5, 5.5),
      0.45
    );
  }

  endRotation() {
    this.isRotating = false;
  }

  setTheme(themeDef) {
    this.currentTheme = themeDef;
    this.targetPrimary.set(themeDef.primary);
    this.targetSecondary.set(themeDef.secondary);
    this.targetAccent.set(themeDef.accent);
  }

  update(dt, elapsed) {
    this.uniforms.uTime.value = elapsed;
    const lerpFactor = Math.min(1, dt * 4.5);
    this.uniforms.uColorPrimary.value.lerp(this.targetPrimary, lerpFactor);
    this.uniforms.uColorSecondary.value.lerp(this.targetSecondary, lerpFactor);
    this.uniforms.uColorAccent.value.lerp(this.targetAccent, lerpFactor);

    // Smooth inertia coast-to-stop after user releases rotation grab, then stays strictly fixed!
    if (!this.isRotating && Math.abs(this.rotationVelocity) > 0.001) {
      this.group.rotation.y += this.rotationVelocity * dt;
      this.rotationVelocity *= Math.pow(0.84, dt * 60);
      if (Math.abs(this.rotationVelocity) < 0.008) {
        this.rotationVelocity = 0;
      }
    }

    // Fade base rotation guide ring smoothly
    if (this.rotationRing) {
      const targetOpacity = this.isRotating ? 0.55 : Math.min(0.35, Math.abs(this.rotationVelocity) * 0.2);
      this.rotationRing.material.opacity +=
        (targetOpacity - this.rotationRing.material.opacity) * Math.min(1, dt * 10);
    }

    // Subtle breathing glow behind cluster/tree (kept restrained so fine particles stay crisp)
    const form = this.uniforms.uFormProgress.value;
    const lift = this.uniforms.uPullLift.value;
    const glowScale = THREE.MathUtils.lerp(3.2 + lift * 1.8, 5.4, form);
    this.ambientGlow.scale.set(glowScale, glowScale * 1.15, 1);
    this.ambientGlow.position.y = THREE.MathUtils.lerp(-0.1 + lift * 1.1, 0.1, form);
    this.ambientGlow.material.opacity = 0.16 + 0.05 * Math.sin(elapsed * 1.2) + lift * 0.14;
  }

  onResize() {
    this.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
  }
}
