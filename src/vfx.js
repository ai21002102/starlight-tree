import * as THREE from 'three';

const SPARK_VERTEX_SHADER = `
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;

  uniform float uPixelRatio;

  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vAlpha = aAlpha;
    vColor = aColor;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp(aSize * uPixelRatio * (118.0 / max(1.0, -mvPosition.z)), 1.5 * uPixelRatio, 10.0 * uPixelRatio);
  }
`;

const SPARK_FRAGMENT_SHADER = `
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    if (vAlpha <= 0.005) discard;
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float core = smoothstep(0.32, 0.04, d);
    float halo = exp(-d * d * 20.0) * 0.45;
    float glow = core + halo;
    vec3 col = mix(vColor, vec3(1.0), core * 0.55);
    gl_FragColor = vec4(col * (0.85 + 0.3 * core), clamp(glow * vAlpha, 0.0, 1.0));
  }
`;

/**
 * Manages:
 * 1) Short light tail behind dragged ornaments (光尾)
 * 2) Same-colored sparkle ring bursts on placement (散出一小圈同色光屑)
 * 3) Ambient drifting winter snow/starlight particles
 */
export class VFXManager {
  constructor(scene) {
    this.scene = scene;
    this.maxParticles = 900;
    this.particles = [];
    this.cursor = 0;

    this._initDynamicParticles();
    this._initAmbientSnow();
  }

  _initDynamicParticles() {
    const n = this.maxParticles;
    this.positions = new Float32Array(n * 3);
    this.colors = new Float32Array(n * 3);
    this.sizes = new Float32Array(n);
    this.alphas = new Float32Array(n);

    for (let i = 0; i < n; i++) {
      this.particles.push({
        active: false,
        age: 0,
        life: 1,
        vx: 0,
        vy: 0,
        vz: 0,
        drag: 0.94,
        gravity: 0,
        baseSize: 0.5,
      });
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.sizes, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alphas, 1));

    this.uniforms = {
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    };

    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: SPARK_VERTEX_SHADER,
      fragmentShader: SPARK_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 20;
    this.scene.add(this.points);
  }

  _initAmbientSnow() {
    const snowCount = 260;
    const positions = new Float32Array(snowCount * 3);
    const colors = new Float32Array(snowCount * 3);
    const sizes = new Float32Array(snowCount);
    const alphas = new Float32Array(snowCount);
    this.snowSpeeds = new Float32Array(snowCount);
    this.snowPhases = new Float32Array(snowCount);

    for (let i = 0; i < snowCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 18;
      positions[i3 + 1] = (Math.random() - 0.5) * 11;
      positions[i3 + 2] = -6 + Math.random() * 8;

      colors[i3] = 0.85;
      colors[i3 + 1] = 0.92;
      colors[i3 + 2] = 1.0;

      sizes[i] = 0.22 + Math.random() * 0.32;
      alphas[i] = 0.16 + Math.random() * 0.34;
      this.snowSpeeds[i] = 0.14 + Math.random() * 0.24;
      this.snowPhases[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: SPARK_VERTEX_SHADER,
      fragmentShader: SPARK_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.snowPoints = new THREE.Points(geo, mat);
    this.snowPoints.frustumCulled = false;
    this.scene.add(this.snowPoints);
  }

  _spawn(x, y, z, vx, vy, vz, colorHex, size, life, drag = 0.94, gravity = 0) {
    const idx = this.cursor;
    this.cursor = (this.cursor + 1) % this.maxParticles;

    const p = this.particles[idx];
    p.active = true;
    p.age = 0;
    p.life = life;
    p.vx = vx;
    p.vy = vy;
    p.vz = vz;
    p.drag = drag;
    p.gravity = gravity;
    p.baseSize = size;

    const i3 = idx * 3;
    this.positions[i3] = x;
    this.positions[i3 + 1] = y;
    this.positions[i3 + 2] = z;

    const c = new THREE.Color(colorHex);
    this.colors[i3] = c.r;
    this.colors[i3 + 1] = c.g;
    this.colors[i3 + 2] = c.b;
    this.sizes[idx] = size;
    this.alphas[idx] = 1.0;
  }

  /**
   * Short, delicate luminous tail emitted behind a dragged ornament.
   */
  emitDragTrail(pos, colorHex, intensity = 1) {
    const count = Math.max(1, Math.round(2 * intensity));
    for (let i = 0; i < count; i++) {
      const jitter = 0.045;
      this._spawn(
        pos.x + (Math.random() - 0.5) * jitter,
        pos.y + (Math.random() - 0.5) * jitter,
        pos.z + (Math.random() - 0.5) * jitter,
        (Math.random() - 0.5) * 0.22,
        (Math.random() - 0.5) * 0.22 + 0.08,
        (Math.random() - 0.5) * 0.16,
        colorHex,
        0.38 + Math.random() * 0.34,
        0.3 + Math.random() * 0.16,
        0.92,
        -0.08
      );
    }
  }

  /**
   * Crisp ring + gentle radial scatter of same-colored light sparks on placement.
   */
  emitPlacementBurst(pos, normal, colorHex) {
    const n = (normal ? normal.clone() : new THREE.Vector3(0, 0, 1)).normalize();
    const up = Math.abs(n.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const tangentA = new THREE.Vector3().crossVectors(up, n).normalize();
    const tangentB = new THREE.Vector3().crossVectors(n, tangentA).normalize();

    // Expanding luminous ring (26 particles)
    const ringCount = 26;
    for (let i = 0; i < ringCount; i++) {
      const angle = (i / ringCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
      const speed = 1.15 + Math.random() * 0.55;
      const dir = tangentA
        .clone()
        .multiplyScalar(Math.cos(angle))
        .addScaledVector(tangentB, Math.sin(angle))
        .addScaledVector(n, 0.25 + Math.random() * 0.22)
        .normalize();

      this._spawn(
        pos.x + dir.x * 0.08,
        pos.y + dir.y * 0.08,
        pos.z + dir.z * 0.08,
        dir.x * speed,
        dir.y * speed,
        dir.z * speed,
        colorHex,
        0.52 + Math.random() * 0.42,
        0.55 + Math.random() * 0.28,
        0.91,
        -0.45
      );
    }

    // Soft inner glitter dust (16 particles)
    for (let i = 0; i < 16; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = 0.4 + Math.random() * 0.85;
      this._spawn(
        pos.x,
        pos.y,
        pos.z,
        Math.sin(phi) * Math.cos(theta) * speed,
        Math.cos(phi) * speed + 0.25,
        Math.sin(phi) * Math.sin(theta) * speed,
        colorHex,
        0.34 + Math.random() * 0.36,
        0.65 + Math.random() * 0.35,
        0.94,
        -0.35
      );
    }
  }

  /**
   * Subtle ring burst when a color swatch is selected or the tree finishes forming.
   */
  emitRingPulse(pos, colorHex, radiusSpeed = 1.0, count = 18) {
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const vx = Math.cos(angle) * radiusSpeed;
      const vy = Math.sin(angle) * radiusSpeed;
      this._spawn(
        pos.x,
        pos.y,
        pos.z,
        vx,
        vy,
        (Math.random() - 0.5) * 0.2,
        colorHex,
        0.44 + Math.random() * 0.26,
        0.42 + Math.random() * 0.18,
        0.9,
        0
      );
    }
  }

  update(dt, elapsed) {
    let dirty = false;
    for (let i = 0; i < this.maxParticles; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      dirty = true;
      p.age += dt;
      if (p.age >= p.life) {
        p.active = false;
        this.alphas[i] = 0;
        this.sizes[i] = 0;
        continue;
      }

      const t = p.age / p.life;
      const damp = Math.pow(p.drag, dt * 60);
      p.vx *= damp;
      p.vy = p.vy * damp + p.gravity * dt;
      p.vz *= damp;

      const i3 = i * 3;
      this.positions[i3] += p.vx * dt;
      this.positions[i3 + 1] += p.vy * dt;
      this.positions[i3 + 2] += p.vz * dt;

      // Smooth fade out & slight shrink
      this.alphas[i] = Math.pow(1 - t, 1.5);
      this.sizes[i] = p.baseSize * (1 - t * 0.48);
    }

    if (dirty) {
      this.points.geometry.attributes.position.needsUpdate = true;
      this.points.geometry.attributes.aColor.needsUpdate = true;
      this.points.geometry.attributes.aSize.needsUpdate = true;
      this.points.geometry.attributes.aAlpha.needsUpdate = true;
    }

    // Update ambient gentle snowfall
    const snowPos = this.snowPoints.geometry.attributes.position.array;
    const count = this.snowSpeeds.length;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      snowPos[i3] += Math.sin(elapsed * 0.45 + this.snowPhases[i]) * dt * 0.12;
      snowPos[i3 + 1] -= this.snowSpeeds[i] * dt;
      if (snowPos[i3 + 1] < -5.5) {
        snowPos[i3 + 1] = 5.5;
        snowPos[i3] = (Math.random() - 0.5) * 18;
      }
    }
    this.snowPoints.geometry.attributes.position.needsUpdate = true;
  }

  onResize() {
    this.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
  }
}
