import * as THREE from 'three';

const DUST_VERTEX_SHADER = `
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aAlpha;
  attribute float aPhase;
  attribute float aSettled;

  uniform float uTime;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vSparkle;

  void main() {
    vColor = aColor;

    // Crisp glittering sequin flash (like real micro-glitter catching light at sharp angles)
    float wave = 0.5 + 0.5 * sin(uTime * (2.6 + 2.4 * fract(aPhase)) + aPhase * 6.2831);
    float glint = pow(wave, 4.5);
    vSparkle = glint;
    vAlpha = aAlpha * mix(0.62, 1.35, glint);

    vec3 pos = position;
    // Tiny breathing shimmer even after landing on branches
    pos.y += sin(uTime * 1.8 + aPhase * 5.0) * 0.005 * aSettled;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float pulse = 1.0 + 0.42 * glint;
    gl_PointSize = clamp(aSize * pulse * uPixelRatio * (88.0 / max(1.0, -mvPosition.z)), 1.5 * uPixelRatio, 10.5 * uPixelRatio);
  }
`;

const DUST_FRAGMENT_SHADER = `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSparkle;

  void main() {
    if (vAlpha <= 0.005) discard;
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Tiny diamond cross-star glint on bright flashes + crisp sequin core
    float core = smoothstep(0.32, 0.04, d);
    float crossX = exp(-abs(uv.y) * 26.0) * exp(-abs(uv.x) * 6.0);
    float crossY = exp(-abs(uv.x) * 26.0) * exp(-abs(uv.y) * 6.0);
    float starGlint = (crossX + crossY) * vSparkle * 0.75;
    float halo = exp(-d * d * 18.0) * 0.38;

    float glow = core * 0.95 + halo + starGlint;
    vec3 col = mix(vColor, vec3(1.0, 0.99, 0.96), clamp(core * 0.45 + starGlint * 0.85, 0.0, 1.0));
    gl_FragColor = vec4(col * (0.85 + 0.45 * vSparkle), clamp(glow * vAlpha, 0.0, 1.0));
  }
`;

/**
 * Persistent + airborne Fairy Dust / Glitter Powder system attached to `tree.group`.
 * Settled glitter stays stuck to the exact 3D branches and rotates 360° with the tree!
 */
export class FairyDustSystem {
  constructor(treeGroup, maxParticles = 4500) {
    this.treeGroup = treeGroup;
    this.maxParticles = maxParticles;
    this.cursor = 0;
    this.settledCount = 0;

    this.positions = new Float32Array(maxParticles * 3);
    this.colors = new Float32Array(maxParticles * 3);
    this.sizes = new Float32Array(maxParticles);
    this.alphas = new Float32Array(maxParticles);
    this.phases = new Float32Array(maxParticles);
    this.settledFlags = new Float32Array(maxParticles);

    this.meta = [];
    for (let i = 0; i < maxParticles; i++) {
      this.meta.push({
        active: false,
        kind: 'air', // 'cling' | 'air'
        age: 0,
        flightDur: 0.4,
        life: 1.2,
        startX: 0,
        startY: 0,
        startZ: 0,
        targetX: 0,
        targetY: 0,
        targetZ: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        swirlPhase: 0,
        swirlAmp: 0,
        settled: false,
      });
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.sizes, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alphas, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(this.phases, 1));
    geo.setAttribute('aSettled', new THREE.BufferAttribute(this.settledFlags, 1));

    this.uniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    };

    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: DUST_VERTEX_SHADER,
      fragmentShader: DUST_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 15;
    this.treeGroup.add(this.points);

    this._tmpColor = new THREE.Color();
    this._tmpHSL = { h: 0, s: 0, l: 0 };
  }

  _pickGlitterColor(colorDef) {
    // Rich micro-glitter palette around the selected swatch color (slight iridescent shift + occasional bright highlight)
    this._tmpColor.set(colorDef.glow || colorDef.hex);
    this._tmpColor.getHSL(this._tmpHSL);
    const r = Math.random();
    if (r < 0.16) {
      // Bright sparkling champagne/white highlight flake
      this._tmpColor.setHSL(
        this._tmpHSL.h,
        Math.max(0.1, this._tmpHSL.s * 0.35),
        Math.min(0.96, this._tmpHSL.l + 0.25)
      );
    } else {
      const hueJitter = (Math.random() - 0.5) * 0.055;
      const lightJitter = (Math.random() - 0.5) * 0.16;
      this._tmpColor.setHSL(
        (this._tmpHSL.h + hueJitter + 1) % 1,
        Math.min(1, this._tmpHSL.s * (0.9 + Math.random() * 0.25)),
        THREE.MathUtils.clamp(this._tmpHSL.l + lightJitter, 0.45, 0.92)
      );
    }
    return this._tmpColor;
  }

  _allocIndex() {
    const idx = this.cursor;
    this.cursor = (this.cursor + 1) % this.maxParticles;
    if (this.meta[idx].settled) {
      this.settledCount = Math.max(0, this.settledCount - 1);
      this.meta[idx].settled = false;
    }
    return idx;
  }

  /**
   * Sprinkles colored fairy dust from a world-space fingertip/cursor point onto the tree surface.
   * Particles flutter gracefully in mid-air and then cling & glitter on the tree branches!
   */
  sprinkleOnTree(worldOrigin, worldHitPos, worldNormal, colorDef, count = 14) {
    const localOrigin = this.treeGroup.worldToLocal(worldOrigin.clone());
    const localHit = this.treeGroup.worldToLocal(worldHitPos.clone());
    const invTreeQuat = this.treeGroup.quaternion.clone().invert();
    const localNormal = worldNormal.clone().applyQuaternion(invTreeQuat).normalize();

    const up = Math.abs(localNormal.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const tangentA = new THREE.Vector3().crossVectors(up, localNormal).normalize();
    const tangentB = new THREE.Vector3().crossVectors(localNormal, tangentA).normalize();

    for (let i = 0; i < count; i++) {
      const idx = this._allocIndex();
      const i3 = idx * 3;
      const m = this.meta[idx];

      // Sprinkle mostly clinging flakes (~72%) plus delicate drifting fall-off fairy dust (~28%)
      const willCling = Math.random() < 0.72;
      const spreadR = Math.pow(Math.random(), 0.65) * 0.58;
      const angle = Math.random() * Math.PI * 2;

      const startJitter = 0.14;
      const sx = localOrigin.x + (Math.random() - 0.5) * startJitter;
      const sy = localOrigin.y + (Math.random() - 0.5) * startJitter + 0.08;
      const sz = localOrigin.z + (Math.random() - 0.5) * startJitter;

      m.active = true;
      m.age = 0;
      m.settled = false;
      m.swirlPhase = Math.random() * Math.PI * 2;
      m.swirlAmp = 0.04 + Math.random() * 0.08;

      if (willCling) {
        m.kind = 'cling';
        m.flightDur = 0.24 + Math.random() * 0.34;
        m.startX = sx;
        m.startY = sy;
        m.startZ = sz;

        // Scatter naturally across the pine boughs around the hit point
        const tx =
          localHit.x +
          tangentA.x * Math.cos(angle) * spreadR +
          tangentB.x * Math.sin(angle) * spreadR +
          localNormal.x * (0.015 + Math.random() * 0.075);
        const ty =
          localHit.y +
          tangentA.y * Math.cos(angle) * spreadR +
          tangentB.y * Math.sin(angle) * spreadR -
          Math.random() * 0.14; // slight downward gravity scatter
        const tz =
          localHit.z +
          tangentA.z * Math.cos(angle) * spreadR +
          tangentB.z * Math.sin(angle) * spreadR +
          localNormal.z * (0.015 + Math.random() * 0.075);

        m.targetX = tx;
        m.targetY = ty;
        m.targetZ = tz;
      } else {
        m.kind = 'air';
        m.life = 0.85 + Math.random() * 0.75;
        m.vx = (Math.random() - 0.5) * 0.65;
        m.vy = -0.35 - Math.random() * 0.65;
        m.vz = (Math.random() - 0.5) * 0.65;
      }

      this.positions[i3] = sx;
      this.positions[i3 + 1] = sy;
      this.positions[i3 + 2] = sz;

      const c = this._pickGlitterColor(colorDef);
      this.colors[i3] = c.r;
      this.colors[i3 + 1] = c.g;
      this.colors[i3 + 2] = c.b;

      this.sizes[idx] = willCling ? 0.26 + Math.random() * 0.34 : 0.22 + Math.random() * 0.26;
      this.alphas[idx] = 0.95;
      this.phases[idx] = Math.random() * 6.2831;
      this.settledFlags[idx] = 0;
    }

    this._markDirty();
  }

  /**
   * Sprinkles floating fairy dust motes in open air when waving outside the tree.
   */
  sprinkleInAir(worldOrigin, colorDef, count = 6) {
    const localOrigin = this.treeGroup.worldToLocal(worldOrigin.clone());
    for (let i = 0; i < count; i++) {
      const idx = this._allocIndex();
      const i3 = idx * 3;
      const m = this.meta[idx];

      m.active = true;
      m.kind = 'air';
      m.age = 0;
      m.settled = false;
      m.life = 0.75 + Math.random() * 0.65;
      m.vx = (Math.random() - 0.5) * 0.65;
      m.vy = -0.35 - Math.random() * 0.6;
      m.vz = (Math.random() - 0.5) * 0.5;
      m.swirlPhase = Math.random() * Math.PI * 2;
      m.swirlAmp = 0.25 + Math.random() * 0.3;

      this.positions[i3] = localOrigin.x + (Math.random() - 0.5) * 0.14;
      this.positions[i3 + 1] = localOrigin.y + (Math.random() - 0.5) * 0.14;
      this.positions[i3 + 2] = localOrigin.z + (Math.random() - 0.5) * 0.14;

      const c = this._pickGlitterColor(colorDef);
      this.colors[i3] = c.r;
      this.colors[i3 + 1] = c.g;
      this.colors[i3 + 2] = c.b;

      this.sizes[idx] = 0.24 + Math.random() * 0.28;
      this.alphas[idx] = 0.92;
      this.phases[idx] = Math.random() * 6.2831;
      this.settledFlags[idx] = 0;
    }
    this._markDirty();
  }

  clear() {
    for (let i = 0; i < this.maxParticles; i++) {
      this.meta[i].active = false;
      this.meta[i].settled = false;
      this.alphas[i] = 0;
      this.sizes[i] = 0;
      this.settledFlags[i] = 0;
    }
    this.settledCount = 0;
    this.cursor = 0;
    this._markDirty();
  }

  _markDirty() {
    const g = this.points.geometry;
    g.attributes.position.needsUpdate = true;
    g.attributes.aColor.needsUpdate = true;
    g.attributes.aSize.needsUpdate = true;
    g.attributes.aAlpha.needsUpdate = true;
    g.attributes.aPhase.needsUpdate = true;
    g.attributes.aSettled.needsUpdate = true;
  }

  update(dt, elapsed) {
    this.uniforms.uTime.value = elapsed;
    let movedAny = false;

    for (let i = 0; i < this.maxParticles; i++) {
      const m = this.meta[i];
      if (!m.active || m.settled) continue;

      movedAny = true;
      m.age += dt;
      const i3 = i * 3;

      if (m.kind === 'cling') {
        const t = Math.min(1, m.age / m.flightDur);
        const eased = 1 - Math.pow(1 - t, 3);
        const flutter = Math.sin(t * Math.PI) * m.swirlAmp;

        this.positions[i3] =
          THREE.MathUtils.lerp(m.startX, m.targetX, eased) +
          Math.cos(elapsed * 8.0 + m.swirlPhase) * flutter;
        this.positions[i3 + 1] =
          THREE.MathUtils.lerp(m.startY, m.targetY, eased) +
          Math.sin(t * Math.PI) * 0.08;
        this.positions[i3 + 2] =
          THREE.MathUtils.lerp(m.startZ, m.targetZ, eased) +
          Math.sin(elapsed * 8.0 + m.swirlPhase) * flutter;

        if (t >= 1) {
          this.positions[i3] = m.targetX;
          this.positions[i3 + 1] = m.targetY;
          this.positions[i3 + 2] = m.targetZ;
          m.settled = true;
          this.settledFlags[i] = 1;
          this.alphas[i] = 0.92;
          this.settledCount++;
        }
      } else {
        // Free-falling shimmering fairy dust
        if (m.age >= m.life) {
          m.active = false;
          this.alphas[i] = 0;
          this.sizes[i] = 0;
          continue;
        }
        const t = m.age / m.life;
        m.vx *= Math.pow(0.95, dt * 60);
        m.vz *= Math.pow(0.95, dt * 60);
        this.positions[i3] += (m.vx + Math.sin(elapsed * 5.0 + m.swirlPhase) * m.swirlAmp) * dt;
        this.positions[i3 + 1] += m.vy * dt;
        this.positions[i3 + 2] += (m.vz + Math.cos(elapsed * 5.0 + m.swirlPhase) * m.swirlAmp) * dt;
        this.alphas[i] = Math.pow(1 - t, 1.4) * 0.92;
      }
    }

    if (movedAny) {
      const g = this.points.geometry;
      g.attributes.position.needsUpdate = true;
      g.attributes.aAlpha.needsUpdate = true;
      g.attributes.aSize.needsUpdate = true;
      g.attributes.aSettled.needsUpdate = true;
    }
  }

  onResize() {
    this.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
  }
}
