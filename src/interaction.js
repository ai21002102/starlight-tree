import * as THREE from 'three';
import {
  createCustomColorDef,
  INTERACTION_CONFIG,
  ORNAMENT_COLORS,
  ORNAMENT_TYPES,
  TRAY_SETS,
  ALL_ORNAMENT_TYPES,
  TREE_CONFIG,
  TREE_THEMES,
  UI_LAYOUT,
  UI_LAYOUT_NARROW,
  uiPlaneZ,
  isNarrowScreen,
} from './constants.js';
import {
  createOrnamentMesh,
  getSoftGlowTexture,
  setOrnamentHighlight,
  updateOrnamentColor,
} from './ornaments.js';

export class InteractionManager {
  constructor({ scene, camera, tree, vfx, fairyDust, dom }) {
    this.scene = scene;
    this.camera = camera;
    this.tree = tree;
    this.vfx = vfx;
    this.fairyDust = fairyDust;
    this.dom = dom;

    this.raycaster = new THREE.Raycaster();
    this.phase = 'INTRO_SCATTERED'; // INTRO_SCATTERED | INTRO_PULLING | INTRO_FORMING | DECORATING

    // Intro state
    this.introPullStartNy = 0.5;
    this.introPullProgress = 0;
    this.visualPullLift = 0;
    this.introReleaseLift = 0;
    this.introFormElapsed = 0;
    this.introSource = null;
    this.introHandId = null;
    this.introFrozen = false;
    this.introFrozenSince = 0;

    // Two-hand / mouse tree rotation state
    this.decorateHand = 'Right'; // Physical hand for decorating ('Right' | 'Left'); opposite hand rotates tree
    this.rotateHandId = null;
    this.lastHandTickMs = 0;
    this.mouseRotating = false;
    this.mouseRotateLastNx = 0.5;
    this.rotatePointerState = {
      visible: false,
      x: 0.5,
      y: 0.5,
      angle: 0,
    };

    // Color & theme state (strictly independent!)
    // Default ornament color starts as silver/pearl so selecting Gold clearly updates preview
    this.selectedColor = ORNAMENT_COLORS.find((c) => c.id === 'pearl') || ORNAMENT_COLORS[0];
    this.selectedTheme = TREE_THEMES[0];

    // 3D UI groups (hidden until tree finishes forming)
    this.uiGroup = new THREE.Group();
    this.uiGroup.visible = false;
    this.scene.add(this.uiGroup);
    this.uiRevealProgress = 0;

    this.swatchItems = [];
    this.trayItems = [];
    this.placedOrnaments = [];
    this.returningOrnaments = [];

    // Placement preview meshes (one cached per ornament type)
    this.previewMeshes = {};
    this.activePreviewMesh = null;

    // Hover & drag state (with magnetic hysteresis + pre-pinch target freeze)
    this.hoveredSwatch = null;
    this.lastHoveredSwatch = null;
    this.lastHoveredSwatchAt = 0;
    this.hoveredTray = null;
    this.hoveredPlaced = null;
    this.lockedHover = null; // { kind: 'swatch' | 'tray' | 'placed', item, screenPos, at }
    this.recentHover = null;
    this.activeDrag = null;

    // Two-hand ornament scaling state
    this.twoHandScaleActive = false;
    this.twoHandScaleStartDist = 0.2;
    this.twoHandScaleStartValue = 1.0;

    // Fairy dust sprinkle mode
    this.fairyDustMode = false;
    this.lastDustEmitMs = 0;

    // Continuous rainbow palette drag state
    this.spectrumDragging = false;

    // Last pointer state for UI cursor rendering
    this.pointerState = {
      visible: false,
      x: 0.5,
      y: 0.5,
      isPinching: false,
      isSprinkling: false,
      pinchStrength: 0,
      lockedTarget: false,
      source: 'mouse',
      frozen: false,
    };

    this._buildSwatches3D();
    this._buildTray3D();
    this._buildPreviews3D();
    this._buildDOMLabels();
    this.layoutUI();
    this._syncHUD();
  }

  _buildSwatches3D() {
    this.swatchGroup = new THREE.Group();
    this.uiGroup.add(this.swatchGroup);

    const sphereGeo = new THREE.SphereGeometry(0.095, 24, 20);
    const ringGeo = new THREE.TorusGeometry(0.132, 0.013, 12, 32);

    ORNAMENT_COLORS.forEach((colorDef, index) => {
      const itemGroup = new THREE.Group();

      const orbMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(colorDef.hex),
        emissive: new THREE.Color(colorDef.emissive),
        emissiveIntensity: 0.52,
        metalness: colorDef.metalness * 0.85,
        roughness: colorDef.roughness,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      });
      const orb = new THREE.Mesh(sphereGeo, orbMat);
      itemGroup.add(orb);

      const haloMat = new THREE.SpriteMaterial({
        map: getSoftGlowTexture(),
        color: new THREE.Color(colorDef.glow || colorDef.hex),
        transparent: true,
        opacity: 0.32,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.scale.set(0.46, 0.46, 1);
      itemGroup.add(halo);

      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(colorDef.glow || '#ffffff'),
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      itemGroup.add(ring);

      this.swatchGroup.add(itemGroup);
      this.swatchItems.push({
        index,
        colorDef,
        group: itemGroup,
        orb,
        halo,
        ring,
        basePos: new THREE.Vector3(),
        screenPos: { x: 0, y: 0 },
        currentScale: 1,
        labelEl: null,
      });
    });
  }

  /** 在幾盤裝飾之間切換（樹上已掛的不動）。index 對 TRAY_SETS。 */
  setTraySet(index) {
    if (this.activeDrag) return false;
    this.traySetIndex = ((index % TRAY_SETS.length) + TRAY_SETS.length) % TRAY_SETS.length;
    if (this.trayGroup) this.uiGroup.remove(this.trayGroup);
    this.trayItems = [];
    this.hoveredTray = null;
    this.lockedHover = null;
    this._buildTray3D();
    this._buildDOMLabels();
    this.layoutUI();
    this._paintTraySetName();
    return true;
  }

  _paintTraySetName() {
    const el = document.getElementById('trayset-name');
    const i = this.traySetIndex || 0;
    if (el) el.textContent = `${TRAY_SETS[i].label}　${i + 1}/${TRAY_SETS.length}`;
  }

  /** 手勢換盤：捏的位置落在哪顆箭頭上（+1 下一盤、-1 上一盤、0 都不是）。箭頭周圍多給 16px。 */
  /** 手勢游標底下有沒有看得見的網頁按鈕（右上那排、背景選單、賀卡的按鈕）。 */
  _hitTestDomButton(nx, ny) {
    const px = nx * window.innerWidth;
    const py = ny * window.innerHeight;
    const pad = 8;
    const list = document.querySelectorAll(
      '#menu-btn, .top-actions button, #backdrop-panel.is-open button, #card-modal.is-open button, #video-rec.is-open button'
    );
    for (const el of list) {
      if (el.disabled || el.hidden) continue;
      const r = el.getBoundingClientRect();
      if (r.width > 0 && px >= r.left - pad && px <= r.right + pad && py >= r.top - pad && py <= r.bottom + pad) return el;
    }
    return null;
  }

  /** 游標移到按鈕上就亮框；捏下去就按。回傳 true＝這次捏被按鈕吃掉了。 */
  _handleDomButtons(nx, ny, pinchJustStarted) {
    const el = this.activeDrag ? null : this._hitTestDomButton(nx, ny);
    if (this._hoverBtn && this._hoverBtn !== el) this._hoverBtn.classList.remove('hand-hover');
    this._hoverBtn = el;
    clearTimeout(this._hoverBtnTimer);
    if (!el) return false;
    el.classList.add('hand-hover');
    this._hoverBtnTimer = setTimeout(() => el.classList.remove('hand-hover'), 500);      // 手離開鏡頭時框不會卡著
    if (!pinchJustStarted) return false;
    const now = performance.now();
    if (now - (this._domPressAt || 0) < 600) return true;      // 一次捏只按一下
    this._domPressAt = now;
    if (el.id === 'photo-btn' || el.id === 'backdrop-own') {
      // 瀏覽器規定：選檔案的視窗只有真的點擊（滑鼠、觸控、鍵盤）才打得開，手勢叫不出來
      this._showHint('選檔案要用滑鼠或手指點一下（瀏覽器的規定，手勢打不開）', 3200);
      return true;
    }
    el.click();
    return true;
  }

  _hitTestTrayArrows(nx, ny) {
    const px = nx * window.innerWidth;
    const py = ny * window.innerHeight;
    for (const [id, dir] of [['trayset-next', 1], ['trayset-prev', -1]]) {
      const r = document.getElementById(id)?.getBoundingClientRect();
      if (r && r.width > 0 && px >= r.left - 16 && px <= r.right + 16 && py >= r.top - 16 && py <= r.bottom + 16) return dir;
    }
    return 0;
  }

  stepTraySet(dir) {
    const now = performance.now();
    if (now - (this._traySetAt || 0) < 450) return false;      // 一次捏只換一盤
    if (!this.setTraySet((this.traySetIndex || 0) + dir)) return false;
    this._traySetAt = now;
    this._showHint(`裝飾盤：${TRAY_SETS[this.traySetIndex].label}`, 1200);
    return true;
  }

  _buildTray3D() {
    this.trayGroup = new THREE.Group();
    this.uiGroup.add(this.trayGroup);

    const pedestalGeo = new THREE.TorusGeometry(0.185, 0.009, 10, 32);
    pedestalGeo.rotateX(Math.PI / 2.6);

    TRAY_SETS[this.traySetIndex || 0].types.forEach((typeDef, index) => {
      const slotGroup = new THREE.Group();

      const ornamentPreview = createOrnamentMesh(typeDef.id, this.selectedColor, {
        isPreview: false,
        includeHitProxy: false,
        scale: 0.66,
      });
      slotGroup.add(ornamentPreview);

      const pedestalMat = new THREE.MeshBasicMaterial({
        color: '#a7d8ff',
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
      pedestal.position.y = -0.195;
      slotGroup.add(pedestal);

      this.trayGroup.add(slotGroup);
      this.trayItems.push({
        index,
        typeDef,
        group: slotGroup,
        ornament: ornamentPreview,
        pedestal,
        basePos: new THREE.Vector3(),
        screenPos: { x: 0, y: 0 },
        currentScale: 1,
        labelEl: null,
      });
    });
  }

  _buildPreviews3D() {
    for (const typeDef of ALL_ORNAMENT_TYPES) {
      const preview = createOrnamentMesh(typeDef.id, this.selectedColor, {
        isPreview: true,
        includeHitProxy: false,
        scale: 1.04,
      });
      preview.visible = false;
      this.scene.add(preview);
      this.previewMeshes[typeDef.id] = preview;
    }
  }

  /** 執行中新增的裝飾種類（例如使用者放上的照片）：補上拖曳時用的半透明預覽。 */
  addOrnamentTypes(types) {
    for (const typeDef of types) {
      if (this.previewMeshes[typeDef.id]) continue;
      const preview = createOrnamentMesh(typeDef.id, this.selectedColor, {
        isPreview: true,
        includeHitProxy: false,
        scale: 1.04,
      });
      preview.visible = false;
      this.scene.add(preview);
      this.previewMeshes[typeDef.id] = preview;
    }
  }

  _buildDOMLabels() {
    // Swatch hover tooltip labels (clean artist palette: label illuminates cleanly on hover/selection)
    this.dom.swatchLabels.innerHTML = '';
    for (const item of this.swatchItems) {
      const el = document.createElement('div');
      el.className = 'floating-item-label palette-tip-label';
      el.dataset.colorId = item.colorDef.id;
      el.textContent = item.colorDef.name;
      this.dom.swatchLabels.appendChild(el);
      item.labelEl = el;
    }

    // Tray labels
    this.dom.trayLabels.innerHTML = '';
    for (const item of this.trayItems) {
      const el = document.createElement('div');
      el.className = 'floating-item-label tray-label';
      el.dataset.typeId = item.typeDef.id;
      el.textContent = item.typeDef.name;
      this.dom.trayLabels.appendChild(el);
      item.labelEl = el;
    }

    this._refreshSwatchStyles();
  }

  /**
   * Maps normalized screen coordinates (nx in [0,1], ny in [0,1]) to exact 3D world point on zPlane.
   */
  screenToPlane(nx, ny, zPlane = uiPlaneZ()) {
    const dist = this.camera.position.z - zPlane;
    const halfH = Math.tan(THREE.MathUtils.degToRad(this.camera.fov * 0.5)) * dist;
    const halfW = halfH * this.camera.aspect;
    return new THREE.Vector3(
      (nx * 2 - 1) * halfW,
      this.camera.position.y - (ny * 2 - 1) * halfH,
      zPlane
    );
  }

  /**
   * Projects a 3D world point to viewport pixel coordinates { x, y, nx, ny }.
   */
  worldToScreen(vec3) {
    const v = vec3.clone().project(this.camera);
    const nx = (v.x + 1) * 0.5;
    const ny = (1 - v.y) * 0.5;
    return {
      nx,
      ny,
      x: nx * window.innerWidth,
      y: ny * window.innerHeight,
    };
  }

  layoutUI() {
    const W = window.innerWidth, H = window.innerHeight;
    const narrow = isNarrowScreen();
    this.narrow = narrow;
    // Adapt horizontal margins gently on narrower screens so UI never collides with tree
    const aspect = W / Math.max(1, H);
    const swatchCols =
      aspect < 1.15 ? [0.056, 0.148] : aspect < 1.45 ? [0.058, 0.146] : UI_LAYOUT.swatchColsNx;
    const trayCols =
      aspect < 1.15 ? [0.808, 0.922] : aspect < 1.45 ? [0.818, 0.922] : UI_LAYOUT.trayColsNx;
    const N = UI_LAYOUT_NARROW;

    // 寬螢幕：調色珠兩欄在左、裝飾兩欄在右。窄螢幕（手機直拿）：都在下方，一排六個。
    const place = (item, nx, ny, labelDy) => {
      const worldPos = this.screenToPlane(nx, ny, uiPlaneZ());
      item.basePos.copy(worldPos);
      item.group.position.copy(worldPos);
      const sp = this.worldToScreen(worldPos);
      item.screenPos = sp;
      if (item.labelEl) {
        item.labelEl.style.left = `${sp.x}px`;
        item.labelEl.style.top = `${sp.y + labelDy}px`;
      }
    };
    this.swatchItems.forEach((item, i) => {
      if (narrow) place(item, N.colsNx[i % 6] ?? 0.5, N.swatchRowsNy[Math.floor(i / 6)] ?? 0.86, 25);
      else place(item, swatchCols[i % 2] ?? 0.08, UI_LAYOUT.swatchRowsNy[Math.floor(i / 2)] ?? 0.5, 25);
    });
    this.trayItems.forEach((item, i) => {
      if (narrow) place(item, N.colsNx[i % 6] ?? 0.5, N.trayNy, 44);
      else place(item, trayCols[i % 2] ?? 0.9, UI_LAYOUT.trayRowsNy[Math.floor(i / 2)] ?? 0.5, 44);
    });

    const box = (items) => {
      const xs = items.map((it) => it.screenPos.x), ys = items.map((it) => it.screenPos.y);
      return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
    };
    const setRect = (el, left, top, width, height) => {
      if (!el) return;
      el.style.left = `${left}px`; el.style.top = `${top}px`;
      el.style.width = width == null ? '' : `${width}px`;
      el.style.height = height == null ? '' : `${height}px`;
    };
    const nav = document.getElementById('trayset-nav');

    if (narrow) {
      // ---- 窄版：玻璃底板貼著兩排東西，換盤箭頭與亮粉鈕在裝飾那排的正上方，彩虹條立在左邊緣
      if (this.trayItems.length) {
        const b = box(this.trayItems);
        const top = b.y0 - 40;
        setRect(this.dom.rightDock, 8, top, W - 16, b.y1 - b.y0 + 80);
        setRect(nav, 10, top - 46, Math.round(W * 0.54), null);
        setRect(this.dom.fairyDustDock, Math.round(W * 0.58), top - 44, Math.round(W * 0.42) - 10, null);
      }
      if (this.swatchItems.length) {
        const b = box(this.swatchItems);
        setRect(this.dom.leftDock, 8, b.y0 - 26, W - 16, b.y1 - b.y0 + 52);
      }
      if (this.dom.paletteSpectrumDock) {
        this.dom.paletteSpectrumDock.style.left = '6px';
        this.dom.paletteSpectrumDock.style.top = `${Math.round(H * 0.16)}px`;
        this.dom.paletteSpectrumDock.style.height = `${Math.round(H * 0.36)}px`;
      }
      return;
    }

    // Align glass backdrop panels cleanly to the 3D items
    if (this.swatchItems.length && this.dom.leftDock) {
      const topLeft = this.swatchItems[0].screenPos;
      const topRight = this.swatchItems[1]?.screenPos || topLeft;
      const bottomLast = this.swatchItems[this.swatchItems.length - 1].screenPos;
      const leftEdge = Math.max(12, topLeft.x - 36);
      const rightEdge = topRight.x + 36;
      const dockWidth = Math.max(142, rightEdge - leftEdge);
      const dockTop = Math.max(72, topLeft.y - 78);
      const dockHeight = bottomLast.y - topLeft.y + 186;
      setRect(this.dom.leftDock, leftEdge, dockTop, dockWidth, dockHeight);

      // 自由調色的彩虹條：立在調色盤右邊的直條，跟調色盤一樣高、比較粗，捏住之後手偏出去也不會斷。
      if (this.dom.paletteSpectrumDock) {
        this.dom.paletteSpectrumDock.style.left = `${leftEdge + dockWidth + 10}px`;
        this.dom.paletteSpectrumDock.style.top = `${dockTop + 8}px`;
        this.dom.paletteSpectrumDock.style.height = `${Math.max(180, dockHeight - 16)}px`;
      }
    }
    if (this.trayItems.length && this.dom.rightDock) {
      const topLeft = this.trayItems[0].screenPos;
      const topRight = this.trayItems[1]?.screenPos || topLeft;
      const bottomLast = this.trayItems[this.trayItems.length - 1].screenPos;
      const leftEdge = Math.max(18, topLeft.x - 48);
      const rightEdge = Math.min(W - 18, topRight.x + 48);
      const dockWidth = Math.max(184, rightEdge - leftEdge);
      const dockTop = Math.max(72, topLeft.y - 102);
      const dockHeight = bottomLast.y - topLeft.y + 228;
      setRect(this.dom.rightDock, leftEdge, dockTop, dockWidth, dockHeight);
      setRect(nav, leftEdge, Math.max(58, dockTop - 54), dockWidth, null);   // 換盤箭頭貼在面板正上方
      // Position Fairy Dust magic tool button cleanly inside the bottom of the right dock!
      setRect(this.dom.fairyDustDock, leftEdge, bottomLast.y + 66, dockWidth, null);
    }
  }

  _refreshSwatchStyles() {
    for (const item of this.swatchItems) {
      const selected = item.colorDef.id === this.selectedColor.id;
      item.ring.material.opacity = selected ? 0.96 : 0;
      item.halo.material.opacity = selected ? 0.72 : 0.28;
      item.orb.material.emissiveIntensity = selected ? 0.95 : 0.42;
      if (item.labelEl) {
        item.labelEl.classList.toggle('is-selected', selected);
      }
    }

    // Update ONLY the tray preview ornaments to reflect the next ornament color
    // Placed ornaments keep their own original color!
    for (const trayItem of this.trayItems) {
      updateOrnamentColor(trayItem.ornament, this.selectedColor);
    }

    // Update selected color indicator on BOTH Left Artist Palette & Right Tray
    if (this.dom.selectedColorDot && this.dom.selectedColorName) {
      this.dom.selectedColorDot.style.background = this.selectedColor.hex;
      this.dom.selectedColorDot.style.boxShadow = `0 0 12px ${this.selectedColor.glow || this.selectedColor.hex}`;
      this.dom.selectedColorName.textContent = this.selectedColor.name;
    }
    if (this.dom.paletteColorDot && this.dom.paletteColorName) {
      this.dom.paletteColorDot.style.background = this.selectedColor.hex;
      this.dom.paletteColorDot.style.boxShadow = `0 0 12px ${this.selectedColor.glow || this.selectedColor.hex}`;
      this.dom.paletteColorName.textContent = this.selectedColor.name;
    }
    if (this.dom.spectrumThumb) {
      if (typeof this.selectedColor.hue === 'number') {
        this.dom.spectrumThumb.style.top = `${(this.selectedColor.hue * 100).toFixed(1)}%`;
        this.dom.spectrumThumb.style.background = this.selectedColor.hex;
        this.dom.spectrumThumb.classList.add('is-active');
      } else {
        this.dom.spectrumThumb.classList.remove('is-active');
      }
    }
  }

  selectCustomHue(hue01, silent = false) {
    const customDef = createCustomColorDef(hue01);
    this.selectedColor = customDef;
    this._refreshSwatchStyles();
    if (!silent) {
      this._showHint(`已調出「${customDef.name}」— 下一個裝飾與亮粉將使用此色`, 1600);
    }
  }

  _hitTestSpectrumBar(nx, ny) {
    if (!this.dom.hueSpectrumBar) return null;
    const rect = this.dom.hueSpectrumBar.getBoundingClientRect();
    if (rect.width <= 0) return null;
    const px = nx * window.innerWidth;
    const py = ny * window.innerHeight;
    if (px >= rect.left - 24 && px <= rect.right + 24 && py >= rect.top - 12 && py <= rect.bottom + 12) {
      return THREE.MathUtils.clamp((py - rect.top) / rect.height, 0, 1);
    }
    return null;
  }

  /** 已經捏住彩虹條在拖的時候：不管手左右偏到哪，只看高度。 */
  _spectrumHueAtY(ny) {
    if (!this.dom.hueSpectrumBar) return null;
    const rect = this.dom.hueSpectrumBar.getBoundingClientRect();
    if (rect.height <= 0) return null;
    return THREE.MathUtils.clamp((ny * window.innerHeight - rect.top) / rect.height, 0, 1);
  }

  _triggerClapCelebration() {
    const colors = ['#ffe484', '#ff94c8', '#8ae8ff', '#7ff2bc'];
    for (let i = 0; i < 4; i++) {
      const y = TREE_CONFIG.baseY + 0.6 + i * 1.25;
      setTimeout(() => {
        this.vfx.emitRingPulse(new THREE.Vector3(0, y, 0.25), colors[i % colors.length], 1.7 - i * 0.22, 24);
      }, i * 110);
    }
    this._showHint('👏 拍手點亮星光波浪！', 1800);
  }

  _showScaleBadge(ornament, scale) {
    if (!this.dom.scaleBadge) return;
    const wp = new THREE.Vector3();
    ornament.getWorldPosition(wp);
    const sp = this.worldToScreen(wp);
    this.dom.scaleBadge.textContent = `${scale.toFixed(2)}×`;
    this.dom.scaleBadge.style.left = `${sp.x}px`;
    this.dom.scaleBadge.style.top = `${Math.max(52, sp.y - 46)}px`;
    this.dom.scaleBadge.classList.add('is-visible');
    clearTimeout(this._scaleBadgeTimer);
    this._scaleBadgeTimer = setTimeout(() => {
      this.dom.scaleBadge?.classList.remove('is-visible');
    }, 900);
  }

  /**
   * Scales an ornament smoothly (used by both Two-Hand Pinch Zoom and Mouse Scroll Wheel).
   */
  applyOrnamentScale(ornament, nextScale) {
    if (!ornament) return;
    const clamped = THREE.MathUtils.clamp(
      nextScale,
      INTERACTION_CONFIG.minOrnamentScale,
      INTERACTION_CONFIG.maxOrnamentScale
    );
    ornament.userData.baseScale = clamped;
    ornament.scale.setScalar(clamped);
    if (this.activeDrag?.mesh === ornament && this.activePreviewMesh) {
      this.activePreviewMesh.userData.baseScale = clamped;
    }
    this._showScaleBadge(ornament, clamped);
  }

  handleMouseWheel(deltaY) {
    if (this.phase !== 'DECORATING') return;
    const target = this.activeDrag?.mesh || this.hoveredPlaced;
    if (!target) return;
    const factor = deltaY < 0 ? 1.1 : 0.91;
    const cur = target.userData.baseScale || 1.0;
    this.applyOrnamentScale(target, cur * factor);
  }

  selectOrnamentColor(colorDef) {
    this.selectedColor = colorDef;
    this._refreshSwatchStyles();
    const swatch = this.swatchItems.find((s) => s.colorDef.id === colorDef.id);
    if (swatch) {
      this.vfx.emitRingPulse(swatch.group.position, colorDef.glow || colorDef.hex, 0.95, 16);
    }
    this._showHint(`已選擇「${colorDef.name}」— 下一個裝飾將使用此顏色`, 1800);
  }

  selectTreeTheme(themeDef) {
    this.selectedTheme = themeDef;
    this.tree.setTheme(themeDef);
    this._syncThemeButtons();
    this._showHint(`樹體已切換為「${themeDef.name}」（已掛裝飾維持原色）`, 2000);
  }

  _syncThemeButtons() {
    if (!this.dom.themeBar) return;
    const buttons = this.dom.themeBar.querySelectorAll('[data-theme-id]');
    buttons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.themeId === this.selectedTheme.id);
    });
  }

  getDecorateHand() {
    return this.decorateHand;
  }

  toggleDecorateHand() {
    this.decorateHand = this.decorateHand === 'Right' ? 'Left' : 'Right';
    if (this.rotateHandId) {
      this.rotateHandId = null;
      this.tree.endRotation();
      this.rotatePointerState.visible = false;
      this._updateRotateCursorDOM();
    }
    const msg =
      this.decorateHand === 'Right'
        ? '已切換：右手 🤏 裝飾 · 左手 ✊ 握拳轉腕旋樹'
        : '已切換：左手 🤏 裝飾 · 右手 ✊ 握拳轉腕旋樹';
    this._showHint(msg, 2400);
    return this.decorateHand;
  }

  setFairyDustMode(enabled) {
    this.fairyDustMode = !!enabled;
    if (this.dom.fairyDustBtn) {
      this.dom.fairyDustBtn.classList.toggle('is-active', this.fairyDustMode);
    }
    if (this.fairyDustMode) {
      this._showHint(`✨ 仙子粉模式已開啟（目前顏色：${this.selectedColor.name}）— 揮手或拖曳即可灑粉！`, 2400);
    } else {
      this._showHint('已切回掛裝飾模式（比 ✌️ 仍可隨時直接灑粉）', 1800);
    }
  }

  toggleFairyDustMode() {
    this.setFairyDustMode(!this.fairyDustMode);
    return this.fairyDustMode;
  }

  _emitFairyDustAt(nx, ny, nowMs, intensity = 1.0) {
    if (!this.fairyDust) return;
    const minInterval = Math.max(16, 30 / Math.max(0.7, intensity));
    if (nowMs - this.lastDustEmitMs < minInterval) return;
    this.lastDustEmitMs = nowMs;

    const worldOrigin = this.screenToPlane(nx, ny, uiPlaneZ() - 0.35);
    const ndc = new THREE.Vector2(nx * 2 - 1, -(ny * 2 - 1));
    this.raycaster.setFromCamera(ndc, this.camera);
    const hits = this.raycaster.intersectObjects(this.tree.getSurfaceColliders(), false);

    if (hits.length > 0) {
      const hit = hits[0];
      const worldNormal = hit.face
        ? hit.face.normal.clone().transformDirection(hit.object.matrixWorld).normalize()
        : new THREE.Vector3(hit.point.x, 0.2, hit.point.z).normalize();
      const count = Math.round(THREE.MathUtils.clamp(12 * intensity, 8, 26));
      this.fairyDust.sprinkleOnTree(worldOrigin, hit.point, worldNormal, this.selectedColor, count);
    } else {
      const count = Math.round(THREE.MathUtils.clamp(5 * intensity, 4, 12));
      this.fairyDust.sprinkleInAir(worldOrigin, this.selectedColor, count);
    }
  }

  clearOrnaments() {
    if (this.activeDrag) {
      this._hidePreview();
      if (this.activeDrag.mode === 'new') {
        this.activeDrag.mesh.parent?.remove(this.activeDrag.mesh);
      }
      this.activeDrag = null;
    }
    for (const orn of this.placedOrnaments) {
      orn.parent?.remove(orn);
    }
    this.placedOrnaments = [];
    for (const ret of this.returningOrnaments) {
      ret.mesh.parent?.remove(ret.mesh);
    }
    this.returningOrnaments = [];
    this.fairyDust?.clear();
    this._showHint('已清除所有裝飾與仙子粉', 1500);
  }

  /** 把樹上每個裝飾的種類、顏色、位置交出去（目前沒有介面在用，留給想自己做存檔／讀檔的人）（位置是相對於樹的，樹轉了也不變）。 */
  exportOrnaments() {
    return this.placedOrnaments.map((orn) => ({
      type: orn.userData.type,
      colorDef: { ...orn.userData.colorDef },
      p: orn.position.toArray(),
      q: orn.quaternion.toArray(),
      s: orn.userData.baseScale || 1,
      top: !!orn.userData.isTreeTop,
    }));
  }

  /** 照清單把裝飾掛回樹上（搭配 exportOrnaments），一個一個跳出來。回傳實際掛上的數量。 */
  importOrnaments(list, staggerMs = 140) {
    let n = 0;
    for (const item of list) {
      const mesh = createOrnamentMesh(item.type, item.colorDef, { isPreview: false, includeHitProxy: true, scale: 1.0 });
      mesh.userData.baseScale = item.s;
      mesh.userData.isTreeTop = item.top;
      mesh.position.fromArray(item.p);
      mesh.quaternion.fromArray(item.q);
      mesh.scale.setScalar(0.0001);
      mesh.visible = false;
      this.tree.ornamentContainer.add(mesh);
      const reveal = () => {
        if (!mesh.parent) return;            // 這段時間被清掉了
        mesh.visible = true;
        mesh.userData.popProgress = 0;
        this.placedOrnaments.push(mesh);
      };
      if (staggerMs > 0) setTimeout(reveal, n * staggerMs); else reveal();
      n++;
    }
    return n;
  }

  /** 不用拉，讓星光自己聚成樹（測試與自動展示用）。 */
  autoBloom() {
    if (this.phase !== 'INTRO_SCATTERED') return false;
    this.phase = 'INTRO_FORMING';
    this.introFormElapsed = 0;
    this.introReleaseLift = 1.0;
    this.tree.setReleaseBoost(1.0);
    this.introSource = null;
    this.introHandId = null;
    this._syncHUD();
    return true;
  }

  replayIntro() {
    this.clearOrnaments();
    this.phase = 'INTRO_SCATTERED';
    this.introPullProgress = 0;
    this.visualPullLift = 0;
    this.introReleaseLift = 0;
    this.introFormElapsed = 0;
    this.introHandId = null;
    this.rotateHandId = null;
    this.uiRevealProgress = 0;
    this.uiGroup.visible = false;
    this.tree.resetRotation();
    this.tree.setPullLift(0);
    this.tree.setReleaseBoost(0);
    this.tree.setFormProgress(0);
    this.rotatePointerState.visible = false;
    this._updateRotateCursorDOM();
    this._syncHUD();
  }

  // ==================== UNIFIED INPUT ENTRY POINTS ====================

  /**
   * Called each frame by MediaPipe HandTracker when camera is active.
   * Supports both 2-hand payloads ({ hands: [...] }) and legacy single-hand payloads.
   */
  handleHandFrame(frame) {
    const nowMs = frame.nowMs ?? performance.now();
    const dtHand = this.lastHandTickMs ? Math.min(0.08, Math.max(0.008, (nowMs - this.lastHandTickMs) / 1000)) : 0.033;
    this.lastHandTickMs = nowMs;

    // Normalize single-hand legacy payload into hands[] array
    let hands;
    if (Array.isArray(frame.hands)) {
      hands = frame.hands.map((h) => ({
        ...h,
        physicalHand: h.physicalHand || (h.id === 'Left' || h.id === 'Right' ? h.id : this.decorateHand),
      }));
    } else if (frame.detected) {
      hands = [
        {
          id: frame.id || this.decorateHand,
          physicalHand: frame.physicalHand || this.decorateHand,
          indexPos: frame.indexPos,
          pinchPos: frame.pinchPos,
          palmPos: frame.palmPos || frame.pinchPos || frame.indexPos,
          isPinching: !!frame.isPinching,
          pinchJustStarted: !!frame.pinchJustStarted,
          pinchJustEnded: !!frame.pinchJustEnded,
          pinchRatio: frame.pinchRatio ?? 1,
          isGrabbing: !!frame.isGrabbing,
          grabJustStarted: !!frame.grabJustStarted,
          grabJustEnded: !!frame.grabJustEnded,
          wristDelta: frame.wristDelta || 0,
        },
      ];
    } else {
      hands = [];
    }

    const rotateSide = this.decorateHand === 'Right' ? 'Left' : 'Right';
    const isIntroPhase = this.phase === 'INTRO_SCATTERED' || this.phase === 'INTRO_PULLING';

    // Bonus open-source-hands two-hand Clap celebration wave!
    if (this.phase === 'DECORATING' && frame.twoHand?.clapFired && !this.activeDrag) {
      this._triggerClapCelebration();
    }

    // 1) Strict Role Separation in DECORATING mode:
    // - Opposite hand making Closed_Fist (✊) rotates the tree.
    // - Opposite hand making Pinch (🤏) while decorating hand holds an ornament scales that ornament!
    let rotateHand = null;
    const otherHand = this.phase === 'DECORATING' ? hands.find((h) => h.physicalHand === rotateSide) : null;
    if (this.phase === 'DECORATING') {
      if (otherHand && otherHand.isGrabbing) {
        rotateHand = otherHand;
        if (this.rotateHandId !== otherHand.id) {
          this.rotateHandId = otherHand.id;
          const handZh = rotateSide === 'Left' ? '左手' : '右手';
          this._showHint(`${handZh}已握拳抓樹 — 轉動手腕旋轉聖誕樹`, 1600);
        }
        if (Math.abs(rotateHand.wristDelta) > 0.0005) {
          this.tree.applyRotationDelta(rotateHand.wristDelta, dtHand);
        } else {
          this.tree.isRotating = true;
        }
        this.rotatePointerState = {
          visible: true,
          x: rotateHand.palmPos.x,
          y: rotateHand.palmPos.y,
          angle: this.tree.group.rotation.y,
        };
      } else {
        if (this.rotateHandId) {
          this.rotateHandId = null;
          this.tree.endRotation();
        } else if (this.tree.isRotating && !this.mouseRotating) {
          this.tree.endRotation();
        }
        this.rotatePointerState.visible = false;
      }
      this._updateRotateCursorDOM();
    } else {
      if (this.rotateHandId) {
        this.rotateHandId = null;
        this.tree.endRotation();
      }
      this.rotatePointerState.visible = false;
      this._updateRotateCursorDOM();
    }

    // 2) Resolve the decorating / intro hand:
    // - During intro: allow either hand to pinch & pull up the starlight effortlessly.
    // - During DECORATING: strictly ONLY the dedicated decorateHand (never the rotate hand!).
    let decorHand = null;
    if (isIntroPhase) {
      if (this.phase === 'INTRO_PULLING' && this.introSource === 'hand' && this.introHandId) {
        decorHand = hands.find((h) => h.id === this.introHandId) || hands[0] || null;
      } else {
        decorHand = hands.find((h) => h.isPinching) || hands.find((h) => h.physicalHand === this.decorateHand) || hands[0] || null;
      }
    } else if (this.phase === 'DECORATING') {
      decorHand = hands.find((h) => h.physicalHand === this.decorateHand) || null;
    }

    if (!decorHand) {
      // Brief tracking loss while dragging -> FREEZE position instead of mis-hanging!
      if (this.activeDrag && this.activeDrag.source === 'hand') {
        if (!this.activeDrag.frozen) {
          this.activeDrag.frozen = true;
          this.activeDrag.frozenSince = nowMs;
          setOrnamentHighlight(this.activeDrag.mesh, true, '#ffcb6b');
          this._showHint('暫時追蹤不到手，已凍結裝飾位置…', 2500);
        }
        this.pointerState.frozen = true;
        this._updateCursorDOM();
        return;
      }

      if (this.phase === 'INTRO_PULLING' && this.introSource === 'hand') {
        if (!this.introFrozen) {
          this.introFrozen = true;
          this.introFrozenSince = nowMs;
        }
        this.pointerState.frozen = true;
        this._updateCursorDOM();
        return;
      }

      this.pointerState.visible = false;
      this.pointerState.frozen = false;
      this._clearHoverStates();
      this._updateCursorDOM();
      return;
    }

    const {
      id: handId,
      indexPos,
      preSqueezeIndexPos,
      pinchPos,
      sprinklePos,
      isPinching,
      pinchJustStarted,
      pinchJustEnded,
      pinchStrength = 0,
      isSprinkling,
      sprinkleIntensity = 1.0,
    } = decorHand;

    // Tracking restored!
    if (this.activeDrag && this.activeDrag.source === 'hand' && this.activeDrag.frozen) {
      this.activeDrag.frozen = false;
      this.activeDrag.resumeGraceUntil = nowMs + 170;
      setOrnamentHighlight(this.activeDrag.mesh, false);
      this._showHint('已恢復手部追蹤，繼續拖曳', 1100);
    }
    if (this.phase === 'INTRO_PULLING' && this.introFrozen) {
      this.introFrozen = false;
    }

    // Two-Hand Pinch Zoom for Ornament Scaling!
    // While holding an ornament with decorateHand, pinching with the other hand smoothly enlarges/shrinks it!
    if (
      this.phase === 'DECORATING' &&
      this.activeDrag &&
      this.activeDrag.source === 'hand' &&
      otherHand &&
      otherHand.isPinching &&
      !otherHand.isGrabbing
    ) {
      const dist = Math.max(
        0.04,
        Math.hypot(pinchPos.x - otherHand.pinchPos.x, pinchPos.y - otherHand.pinchPos.y)
      );
      if (!this.twoHandScaleActive) {
        this.twoHandScaleActive = true;
        this.twoHandScaleStartDist = dist;
        this.twoHandScaleStartValue = this.activeDrag.mesh.userData.baseScale || 1.0;
        this._showHint('雙手捏拉縮放裝飾中…', 1300);
      } else {
        const ratio = dist / Math.max(0.05, this.twoHandScaleStartDist);
        this.applyOrnamentScale(this.activeDrag.mesh, this.twoHandScaleStartValue * ratio);
      }
      // Keep ornament centered at the midpoint of BOTH hands while scaling so spreading hands never drags it off the tree!
      const midX = (pinchPos.x + otherHand.pinchPos.x) * 0.5;
      const midY = (pinchPos.y + otherHand.pinchPos.y) * 0.5;
      this._updateDragPosition(midX, midY, false);
      this.pointerState = {
        visible: true,
        x: midX,
        y: midY,
        isPinching: true,
        isSprinkling: false,
        source: 'hand',
        frozen: false,
      };
      this._updateCursorDOM();
      return;
    } else if (this.twoHandScaleActive) {
      this.twoHandScaleActive = false;
    }

    // Active Fairy Dust sprinkling in DECORATING mode:
    // 1) Direct Salt-Sprinkle (🤌 3-finger rub/shake) or ✌️ gesture (ONLY outside side docks!)
    // 2) Or Fairy Dust Mode enabled while waving decorating hand over tree (not pinching UI)
    const activeSprinklePos = sprinklePos || indexPos;
    const isOverSideUI = activeSprinklePos.x < 0.21 || activeSprinklePos.x > 0.76;
    const wantSprinkle =
      this.phase === 'DECORATING' &&
      !this.activeDrag &&
      !isOverSideUI &&
      (isSprinkling || (this.fairyDustMode && !isPinching));

    // Unified Pinch-Meeting-Point cursor:
    // Hovering, selecting, and dragging ALL use the exact anatomical meeting point (pinchPos)
    // between thumb & index so closing your fingers NEVER drops the cursor downward onto the item below!
    const activePos = wantSprinkle ? activeSprinklePos : pinchPos || indexPos;

    // Show cursor at 100% HONEST pinch-meeting position + clear target badge
    const hoveredTargetName =
      this.phase === 'DECORATING' && !this.activeDrag && !wantSprinkle
        ? this.hoveredTray?.typeDef?.name || this.hoveredSwatch?.colorDef?.name || ''
        : '';

    this.pointerState = {
      visible: true,
      x: activePos.x,
      y: activePos.y,
      isPinching,
      isSprinkling: wantSprinkle,
      pinchStrength,
      lockedTarget: !!hoveredTargetName,
      targetLabel: hoveredTargetName,
      source: 'hand',
      frozen: false,
    };
    this._updateCursorDOM();

    if (wantSprinkle) {
      this._emitFairyDustAt(activePos.x, activePos.y, nowMs, sprinkleIntensity);
      this._clearHoverStates();
      return;
    }

    // Continuous rainbow spectrum bar dragging with hand pinch
    if (this._handleDomButtons(activePos.x, activePos.y, pinchJustStarted)) return;
    if (!isPinching) this.spectrumDragging = false;
    if (this.phase === 'DECORATING' && isPinching && !this.activeDrag) {
      let hue = this._hitTestSpectrumBar(pinchPos.x, pinchPos.y);
      if (hue === null && this.spectrumDragging) hue = this._spectrumHueAtY(pinchPos.y);
      if (hue !== null) {
        this.spectrumDragging = true;
        this.selectCustomHue(hue, !pinchJustStarted);
        return;
      }
    }

    if (pinchJustStarted && this.phase === 'DECORATING' && !this.activeDrag) {
      const dir = this._hitTestTrayArrows(pinchPos.x, pinchPos.y);      // 捏箭頭＝換盤
      if (dir) {
        this.stepTraySet(dir);
        return;
      }
    }

    if (pinchJustStarted) {
      // Use pre-squeeze meeting point (~90ms before pinch closed) if hand stayed within 55px
      let aimPos = pinchPos;
      if (preSqueezeIndexPos) {
        const driftPx = Math.hypot(
          (pinchPos.x - preSqueezeIndexPos.x) * window.innerWidth,
          (pinchPos.y - preSqueezeIndexPos.y) * window.innerHeight
        );
        if (driftPx <= 55) {
          aimPos = preSqueezeIndexPos;
        }
      }
      this._onPinchStart(pinchPos.x, pinchPos.y, 'hand', nowMs, aimPos, handId);
    } else if (isPinching) {
      this._onPinchMove(pinchPos.x, pinchPos.y, 'hand', nowMs);
    } else if (pinchJustEnded) {
      if (this.activeDrag && nowMs < this.activeDrag.resumeGraceUntil) {
        return;
      }
      this._onPinchEnd(pinchPos.x, pinchPos.y, 'hand', nowMs);
    } else {
      if (this.activeDrag && this.activeDrag.source === 'hand' && nowMs >= this.activeDrag.resumeGraceUntil) {
        this._onPinchEnd(pinchPos.x, pinchPos.y, 'hand', nowMs);
      } else if (this.phase === 'INTRO_PULLING' && this.introSource === 'hand') {
        this._onPinchEnd(pinchPos.x, pinchPos.y, 'hand', nowMs);
      } else {
        this._onPointerHover(pinchPos.x, pinchPos.y, 'hand', nowMs);
      }
    }
  }

  /**
   * Mouse fallback shares the EXACT same interaction methods.
   */
  handleMouseMove(nx, ny, isDown, nowMs) {
    if (this.mouseRotating && isDown) {
      const dx = nx - this.mouseRotateLastNx;
      this.mouseRotateLastNx = nx;
      this.tree.applyRotationDelta(dx * 5.2, 0.016);
      this.rotatePointerState = {
        visible: true,
        x: nx,
        y: ny,
        angle: this.tree.group.rotation.y,
      };
      this._updateRotateCursorDOM();
      return;
    }

    // Mouse Fairy Dust sprinkling when Fairy Dust Mode is active
    if (this.fairyDustMode && isDown && this.phase === 'DECORATING' && !this.activeDrag) {
      this.pointerState = {
        visible: true,
        x: nx,
        y: ny,
        isPinching: false,
        isSprinkling: true,
        source: 'mouse',
        frozen: false,
      };
      this._updateCursorDOM();
      this._emitFairyDustAt(nx, ny, nowMs);
      return;
    }

    this.pointerState = {
      visible: true,
      x: nx,
      y: ny,
      isPinching: isDown,
      isSprinkling: false,
      source: 'mouse',
      frozen: false,
    };
    this._updateCursorDOM();

    if (isDown) {
      this._onPinchMove(nx, ny, 'mouse', nowMs);
    } else {
      this._onPointerHover(nx, ny, 'mouse', nowMs);
    }
  }

  handleMouseDown(nx, ny, nowMs, isRightButton = false) {
    if (isRightButton && this.phase === 'DECORATING') {
      this.mouseRotating = true;
      this.mouseRotateLastNx = nx;
      this.tree.isRotating = true;
      return;
    }

    this.pointerState = {
      visible: true,
      x: nx,
      y: ny,
      isPinching: true,
      isSprinkling: false,
      source: 'mouse',
      frozen: false,
    };
    this._updateCursorDOM();
    const handled = this._onPinchStart(nx, ny, 'mouse', nowMs, { x: nx, y: ny }, null);

    // If Fairy Dust Mode is active and user pressed on tree/sky, start sprinkling immediately!
    if (!handled && this.fairyDustMode && this.phase === 'DECORATING' && !this.activeDrag) {
      this.pointerState.isSprinkling = true;
      this.pointerState.isPinching = false;
      this._updateCursorDOM();
      this._emitFairyDustAt(nx, ny, nowMs);
      return;
    }

    // If left-clicking in DECORATING mode on empty space / tree without grabbing an ornament, allow smooth mouse drag-to-rotate!
    if (!handled && this.phase === 'DECORATING' && !this.activeDrag) {
      this.mouseRotating = true;
      this.mouseRotateLastNx = nx;
      this.tree.isRotating = true;
    }
  }

  handleMouseUp(nx, ny, nowMs) {
    if (this.mouseRotating) {
      this.mouseRotating = false;
      this.tree.endRotation();
      this.rotatePointerState.visible = false;
      this._updateRotateCursorDOM();
      return;
    }

    this.pointerState.isPinching = false;
    this.pointerState.isSprinkling = false;
    this._updateCursorDOM();
    this._onPinchEnd(nx, ny, 'mouse', nowMs);
  }

  // ==================== CORE UNIFIED INTERACTION LOGIC ====================

  _hitTestTreeThemeButton(nx, ny) {
    if (!this.dom.themeBar) return null;
    const px = nx * window.innerWidth;
    const py = ny * window.innerHeight;
    const buttons = this.dom.themeBar.querySelectorAll('[data-theme-id]');
    for (const btn of buttons) {
      const rect = btn.getBoundingClientRect();
      if (px >= rect.left - 12 && px <= rect.right + 12 && py >= rect.top - 16 && py <= rect.bottom + 18) {
        return TREE_THEMES.find((t) => t.id === btn.dataset.themeId) || null;
      }
    }
    return null;
  }

  _hitTestSwatch(nx, ny, radiusPx = 30, stickyCurrent = null) {
    const px = nx * window.innerWidth;
    const py = ny * window.innerHeight;
    let best = null;
    let bestDist = radiusPx;
    for (const item of this.swatchItems) {
      const d = Math.hypot(px - item.screenPos.x, py - item.screenPos.y);
      if (d < bestDist) {
        bestDist = d;
        best = item;
      }
    }
    if (stickyCurrent && best && best !== stickyCurrent) {
      const curDist = Math.hypot(px - stickyCurrent.screenPos.x, py - stickyCurrent.screenPos.y);
      if (curDist <= radiusPx + 4 && bestDist > curDist - INTERACTION_CONFIG.hoverSwitchHysteresisPx) {
        return stickyCurrent;
      }
    }
    return best;
  }

  _hitTestFairyDustButton(nx, ny) {
    if (!this.dom.fairyDustBtn) return false;
    const rect = this.dom.fairyDustBtn.getBoundingClientRect();
    const px = nx * window.innerWidth;
    const py = ny * window.innerHeight;
    return px >= rect.left - 10 && px <= rect.right + 10 && py >= rect.top - 10 && py <= rect.bottom + 10;
  }

  _hitTestTray(nx, ny, radiusPx = 43, stickyCurrent = null) {
    const px = nx * window.innerWidth;
    const py = ny * window.innerHeight;
    let best = null;
    let bestDist = radiusPx;
    for (const item of this.trayItems) {
      const d = Math.hypot(px - item.screenPos.x, py - item.screenPos.y);
      if (d < bestDist) {
        bestDist = d;
        best = item;
      }
    }
    if (stickyCurrent && best && best !== stickyCurrent) {
      const curDist = Math.hypot(px - stickyCurrent.screenPos.x, py - stickyCurrent.screenPos.y);
      if (curDist <= radiusPx + 4 && bestDist > curDist - INTERACTION_CONFIG.hoverSwitchHysteresisPx) {
        return stickyCurrent;
      }
    }
    return best;
  }

  _hitTestPlacedOrnament(nx, ny) {
    if (this.placedOrnaments.length === 0) return null;

    // 1) Raycast against generous hit-proxy spheres
    const ndc = new THREE.Vector2(nx * 2 - 1, -(ny * 2 - 1));
    this.raycaster.setFromCamera(ndc, this.camera);

    const proxies = [];
    for (const orn of this.placedOrnaments) {
      orn.traverse((child) => {
        if (child.userData?.isHitProxy) proxies.push(child);
      });
    }
    const hits = this.raycaster.intersectObjects(proxies, false);
    if (hits.length > 0) {
      return hits[0].object.userData.ornamentRoot;
    }

    // 2) Tight screen-space proximity fallback (only grabs a placed ornament when fingertip is directly on it!)
    const px = nx * window.innerWidth;
    const py = ny * window.innerHeight;
    let best = null;
    let bestDist = 24;
    let bestZ = -Infinity;
    const tmpWorld = new THREE.Vector3();
    for (const orn of this.placedOrnaments) {
      orn.getWorldPosition(tmpWorld);
      const sp = this.worldToScreen(tmpWorld);
      const d = Math.hypot(px - sp.x, py - sp.y);
      if (d < bestDist && tmpWorld.z > bestZ - 0.5) {
        bestDist = d;
        bestZ = tmpWorld.z;
        best = orn;
      }
    }
    return best;
  }

  _raycastTreeSurface(nx, ny, ornamentType) {
    const ndc = new THREE.Vector2(nx * 2 - 1, -(ny * 2 - 1));
    this.raycaster.setFromCamera(ndc, this.camera);

    // Check generous screen-space proximity to tree apex for smooth tree-top star snapping
    const topWorld = this.tree.getTopPosition();
    const topScreen = this.worldToScreen(topWorld);
    const px = nx * window.innerWidth;
    const py = ny * window.innerHeight;
    const distToTopPx = Math.hypot(px - topScreen.x, py - topScreen.y);

    const topSnapPx = ornamentType === 'star' ? 54 : 30;
    if (distToTopPx <= topSnapPx) {
      return {
        position: topWorld.clone(),
        quaternion: new THREE.Quaternion(),
        normal: new THREE.Vector3(0, 0.35, 1).normalize(),
        isTreeTop: true,
      };
    }

    const hits = this.raycaster.intersectObjects(this.tree.getSurfaceColliders(), false);
    if (hits.length === 0) return null;

    // Pick closest front-facing hit
    const hit = hits[0];
    const isTopCapHit =
      hit.object.name === 'treeTopCollider' || hit.point.y >= TREE_CONFIG.topY - 0.32;

    if (isTopCapHit && (ornamentType === 'star' || hit.object.name === 'treeTopCollider')) {
      return {
        position: topWorld.clone(),
        quaternion: new THREE.Quaternion(),
        normal: new THREE.Vector3(0, 0.35, 1).normalize(),
        isTreeTop: true,
      };
    }

    // Compute world surface normal and nestle ornament slightly outward on pine bough
    const worldNormal = hit.face
      ? hit.face.normal.clone().transformDirection(hit.object.matrixWorld).normalize()
      : new THREE.Vector3(hit.point.x, 0.2, hit.point.z).normalize();

    const outwardOffset = ornamentType === 'bauble' ? 0.12 : 0.1;
    const placementPos = hit.point.clone().addScaledVector(worldNormal, outwardOffset);

    // Orient ornament upright while gently facing outward along the tree branch
    const yaw = Math.atan2(worldNormal.x, worldNormal.z);
    const pitch = ornamentType === 'bauble' ? 0 : -0.14;
    const euler = new THREE.Euler(pitch, yaw, 0, 'YXZ');
    const quat = new THREE.Quaternion().setFromEuler(euler);

    return {
      position: placementPos,
      quaternion: quat,
      normal: worldNormal,
      isTreeTop: false,
    };
  }

  _clearHoverStates() {
    if (this.hoveredPlaced) {
      setOrnamentHighlight(this.hoveredPlaced, false);
      this.hoveredPlaced = null;
    }
    this.hoveredSwatch = null;
    this.hoveredTray = null;
    this.lockedHover = null;
  }

  _onPointerHover(nx, ny, source, nowMs) {
    if (this.phase === 'INTRO_SCATTERED') {
      const dist = Math.hypot(nx - 0.5, ny - 0.52);
      const nearCluster = dist < 0.26;
      if (this.dom.introOrbHint) {
        this.dom.introOrbHint.classList.toggle('is-hovering', nearCluster);
      }
      return;
    }

    if (this.phase !== 'DECORATING' || this.activeDrag) return;

    // Always track live fingertip immediately with clean non-overlapping hit radii (zero stale target freezing!)
    const swatchRadius = 31;
    const trayRadius = 44;

    const swatch = this._hitTestSwatch(nx, ny, swatchRadius, this.hoveredSwatch);
    const tray = swatch ? null : this._hitTestTray(nx, ny, trayRadius, this.hoveredTray);
    const placed = swatch || tray ? null : this._hitTestPlacedOrnament(nx, ny);

    this.hoveredSwatch = swatch;
    this.hoveredTray = tray;

    if (this.hoveredPlaced && this.hoveredPlaced !== placed) {
      setOrnamentHighlight(this.hoveredPlaced, false);
    }
    this.hoveredPlaced = placed;
    if (placed) {
      setOrnamentHighlight(placed, true, '#ffffff');
    }
  }

  _onPinchStart(nx, ny, source, nowMs, indexPos, handId = null) {
    // 1) Intro phase: pinch near the floating starlight cluster and pull up!
    if (this.phase === 'INTRO_SCATTERED') {
      const dist = Math.hypot(nx - 0.5, ny - 0.52);
      if (dist < 0.36) {
        this.phase = 'INTRO_PULLING';
        this.introSource = source;
        this.introHandId = handId;
        this.introPullStartNy = ny;
        this.introPullProgress = 0;
        this.introFrozen = false;
        this._syncHUD();
        return true;
      }
      return false;
    }

    if (this.phase !== 'DECORATING') return false;
    // Already locked onto a dragged ornament -> never hijack!
    if (this.activeDrag) return true;

    // Always prioritize the user's exact aiming fingertip (indexPos / preSqueezeIndexPos) first,
    // with clean non-overlapping hit radii so brushing past one ornament NEVER steals a pinch on another!
    const aimX = indexPos ? indexPos.x : nx;
    const aimY = indexPos ? indexPos.y : ny;

    // 2) Check Left Color Palette (continuous rainbow spectrum bar + 12 jewel beads)
    const hitHue = this._hitTestSpectrumBar(aimX, aimY) ?? this._hitTestSpectrumBar(nx, ny);
    if (hitHue !== null) {
      this.selectCustomHue(hitHue, false);
      return true;
    }

    const swatch = this._hitTestSwatch(aimX, aimY, 32) || this._hitTestSwatch(nx, ny, 30);
    if (swatch) {
      this.selectOrnamentColor(swatch.colorDef);
      return true;
    }

    // 2b) Check Bottom Tree Theme Buttons
    if (source === 'hand' && this.dom.themeBar) {
      const hitTheme = this._hitTestTreeThemeButton(aimX, aimY) || this._hitTestTreeThemeButton(nx, ny);
      if (hitTheme) {
        this.selectTreeTheme(hitTheme);
        return true;
      }
    }

    // 2c) Check Fairy Dust button for hand pinch toggling
    if (source === 'hand' && (this._hitTestFairyDustButton(aimX, aimY) || this._hitTestFairyDustButton(nx, ny))) {
      this.toggleFairyDustMode();
      return true;
    }

    // 3) Check Right Ornament Tray -> strictly non-overlapping cell hit-test on exact aiming fingertip!
    const tray = this._hitTestTray(aimX, aimY, 44) || this._hitTestTray(nx, ny, 40);
    if (tray) {
      if (this.fairyDustMode) {
        this.setFairyDustMode(false);
      }
      const worldPos = this.screenToPlane(nx, ny, uiPlaneZ());
      const mesh = createOrnamentMesh(tray.typeDef.id, this.selectedColor, {
        isPreview: false,
        includeHitProxy: true,
        scale: 1.0,
      });
      mesh.position.copy(tray.group.position);
      this.scene.add(mesh);

      this._clearHoverStates();
      this.activeDrag = {
        mode: 'new',
        source,
        handId,
        type: tray.typeDef.id,
        colorDef: { ...this.selectedColor },
        mesh,
        trayIndex: tray.index,
        originalLocalPos: null,
        originalLocalQuat: null,
        originalIsTreeTop: false,
        validPlacement: null,
        frozen: false,
        frozenSince: 0,
        resumeGraceUntil: 0,
        lastTrailPos: worldPos.clone(),
      };
      this._updateDragPosition(nx, ny, true);
      return true;
    }

    // 4) Check Already-Placed Ornaments (skip when actively sprinkling in Fairy Dust Mode!)
    const placed = this.fairyDustMode
      ? null
      : this._hitTestPlacedOrnament(nx, ny) ||
        (indexPos ? this._hitTestPlacedOrnament(indexPos.x, indexPos.y) : null);
    if (placed) {
      const trayIndex = Math.max(
        0,
        this.trayItems.findIndex((t) => t.typeDef.id === placed.userData.type)
      );
      this._clearHoverStates();
      setOrnamentHighlight(placed, false);

      // Save local tree transform before detaching into world space for dragging
      const originalLocalPos = placed.position.clone();
      const originalLocalQuat = placed.quaternion.clone();
      this.scene.attach(placed);

      this.activeDrag = {
        mode: 'reposition',
        source,
        handId,
        type: placed.userData.type,
        colorDef: { ...placed.userData.colorDef }, // Keep its own original color!
        mesh: placed, // Lock strictly to this unique object — zero duplicates!
        trayIndex,
        originalLocalPos,
        originalLocalQuat,
        originalIsTreeTop: !!placed.userData.isTreeTop,
        validPlacement: null,
        frozen: false,
        frozenSince: 0,
        resumeGraceUntil: 0,
        lastTrailPos: placed.position.clone(),
      };
      this._showHint(`已拿起「${placed.userData.colorDef.name}」裝飾，移至新位置鬆手即可擺放`, 1800);
      this._updateDragPosition(nx, ny, false);
      return true;
    }

    return false;
  }

  _onPinchMove(nx, ny, source, nowMs) {
    if (this.phase === 'INTRO_PULLING') {
      if (this.introSource && this.introSource !== source) return;
      const pullDelta = Math.max(0, this.introPullStartNy - ny);
      const rawRatio = pullDelta / INTERACTION_CONFIG.introPullThreshold;
      // Smooth elastic lift past 1.0 so pulling higher keeps feeling alive and never clamps/freezes
      const elasticLift =
        rawRatio <= 1 ? rawRatio : 1 + Math.tanh((rawRatio - 1) * 0.65) * 0.38;
      this.introPullProgress = elasticLift;

      if (elasticLift > 0.06) {
        const sparkPos = this.screenToPlane(nx, ny, 0.5);
        this.vfx.emitDragTrail(sparkPos, '#ffe494', 0.7 + Math.min(1.2, elasticLift));
      }
      this._updateIntroProgressDOM();
      return;
    }

    if (!this.activeDrag || this.activeDrag.source !== source || this.activeDrag.frozen) return;
    this._updateDragPosition(nx, ny, false);
  }

  _updateDragPosition(nx, ny, immediate) {
    const drag = this.activeDrag;
    if (!drag) return;

    // Raycast tree surface from screen finger/cursor position
    const placement = this._raycastTreeSurface(nx, ny, drag.type);
    drag.validPlacement = placement;

    // Show/hide translucent placement preview
    const preview = this.previewMeshes[drag.type];
    if (placement) {
      updateOrnamentColor(preview, drag.colorDef);
      preview.position.copy(placement.position);
      preview.quaternion.copy(placement.quaternion);
      preview.visible = true;
      this.activePreviewMesh = preview;
    } else {
      this._hidePreview();
    }

    // Target 3D position for the held ornament following thumb-index midpoint
    const targetZ = placement ? placement.position.z + 0.58 : uiPlaneZ();
    const targetWorld = this.screenToPlane(nx, ny, targetZ);

    if (immediate) {
      drag.mesh.position.copy(targetWorld);
    } else {
      drag.mesh.position.lerp(targetWorld, 0.42);
    }

    // Emit short glowing light trail in the ornament's color as it moves
    const movedDist = drag.mesh.position.distanceTo(drag.lastTrailPos);
    if (movedDist > 0.04) {
      this.vfx.emitDragTrail(
        drag.mesh.position,
        drag.colorDef.glow || drag.colorDef.hex,
        Math.min(2.2, movedDist * 8)
      );
      drag.lastTrailPos.copy(drag.mesh.position);
    }
  }

  _onPinchEnd(nx, ny, source, nowMs) {
    if (this.phase === 'INTRO_PULLING') {
      if (this.introSource && this.introSource !== source) return;
      if (this.introPullProgress >= INTERACTION_CONFIG.introPullTriggerRatio) {
        // Immediate zero-stall transition into smooth upward starlight bloom!
        this.phase = 'INTRO_FORMING';
        this.introFormElapsed = 0;
        this.introReleaseLift = Math.max(this.visualPullLift, this.introPullProgress);
        this.tree.setReleaseBoost(Math.min(1.25, 0.45 + this.introReleaseLift * 0.65));
        this.introSource = null;
        this.introHandId = null;
        // Instant golden starlight bloom pulse on release for crisp tactile responsiveness
        this.vfx.emitRingPulse(new THREE.Vector3(0, 0.35 + this.introReleaseLift * 0.6, 0.4), '#ffe492', 1.45, 24);
        this._syncHUD();
      } else {
        // Released before pulling high enough -> gentle spring back
        this.phase = 'INTRO_SCATTERED';
        this.introSource = null;
        this.introHandId = null;
        this._showHint('再向上拉高一點並放開，就能聚合聖誕樹', 2200);
        this._syncHUD();
      }
      return;
    }

    if (!this.activeDrag || this.activeDrag.source !== source) return;

    const drag = this.activeDrag;
    this.activeDrag = null;
    this._hidePreview();
    setOrnamentHighlight(drag.mesh, false);

    if (drag.validPlacement) {
      // Hang on the tree and attach into tree.ornamentContainer so it rotates 360° with the tree!
      drag.mesh.position.copy(drag.validPlacement.position);
      drag.mesh.quaternion.copy(drag.validPlacement.quaternion);
      this.tree.ornamentContainer.attach(drag.mesh);
      drag.mesh.userData.isTreeTop = drag.validPlacement.isTreeTop;
      drag.mesh.userData.popProgress = 0;

      if (drag.mode === 'new') {
        this.placedOrnaments.push(drag.mesh);
      }

      // Scatter a small circle of same-colored light sparks!
      this.vfx.emitPlacementBurst(
        drag.validPlacement.position,
        drag.validPlacement.normal,
        drag.colorDef.glow || drag.colorDef.hex
      );

      if (drag.validPlacement.isTreeTop) {
        this._showHint('已掛上樹頂！', 1400);
      }
    } else {
      // Released outside the tree -> ornament returns to the tray!
      this._returnOrnamentToTray(drag);
    }
  }

  _returnOrnamentToTray(drag) {
    if (drag.mode === 'reposition') {
      const idx = this.placedOrnaments.indexOf(drag.mesh);
      if (idx !== -1) this.placedOrnaments.splice(idx, 1);
    }

    if (drag.mesh.parent !== this.scene) {
      this.scene.attach(drag.mesh);
    }

    const traySlot = this.trayItems[drag.trayIndex] || this.trayItems[0];
    this.returningOrnaments.push({
      mesh: drag.mesh,
      startPos: drag.mesh.position.clone(),
      targetPos: traySlot.group.position.clone(),
      progress: 0,
      removeOnFinish: true,
    });
    this._showHint('在樹外鬆手，裝飾已回到盤中', 1400);
  }

  _cancelFrozenDragSafely() {
    if (!this.activeDrag) return;
    const drag = this.activeDrag;
    this.activeDrag = null;
    this._hidePreview();
    setOrnamentHighlight(drag.mesh, false);

    if (drag.mode === 'reposition' && drag.originalLocalPos) {
      // Re-attach to tree container and smoothly glide back to its exact original branch
      this.tree.ornamentContainer.attach(drag.mesh);
      this.returningOrnaments.push({
        mesh: drag.mesh,
        startPos: drag.mesh.position.clone(),
        targetPos: drag.originalLocalPos.clone(),
        targetQuat: drag.originalLocalQuat?.clone(),
        progress: 0,
        removeOnFinish: false,
      });
      this._showHint('長時間未偵測到手部，裝飾已還原至原位', 2000);
    } else {
      this._returnOrnamentToTray(drag);
    }
  }

  _hidePreview() {
    if (this.activePreviewMesh) {
      this.activePreviewMesh.visible = false;
      this.activePreviewMesh = null;
    }
  }

  // ==================== FRAME UPDATE ====================

  update(dt, elapsed, nowMs) {
    // 1) Intro phases (liquid-smooth lift interpolation & zero-stall bloom)
    if (this.phase === 'INTRO_SCATTERED') {
      if (this.visualPullLift > 0.001 || this.introPullProgress > 0.001) {
        this.introPullProgress = Math.max(0, this.introPullProgress - dt * 3.2);
        this.visualPullLift += (this.introPullProgress - this.visualPullLift) * Math.min(1, dt * 10);
        this.tree.setPullLift(this.visualPullLift);
        this._updateIntroProgressDOM();
      }
    } else if (this.phase === 'INTRO_PULLING') {
      if (this.introFrozen) {
        if (nowMs - this.introFrozenSince > INTERACTION_CONFIG.trackingCancelMs) {
          this.introFrozen = false;
          this.phase = 'INTRO_SCATTERED';
          this.introSource = null;
          this.introHandId = null;
          this._syncHUD();
        }
      } else {
        this.visualPullLift += (this.introPullProgress - this.visualPullLift) * Math.min(1, dt * 15);
        this.tree.setPullLift(this.visualPullLift);
      }
    } else if (this.phase === 'INTRO_FORMING') {
      this.introFormElapsed += dt;
      const t = THREE.MathUtils.clamp(
        this.introFormElapsed / INTERACTION_CONFIG.introFormDurationSec,
        0,
        1
      );
      this.tree.setFormProgress(t);
      // Smoothly taper lift & release boost as particles glide into the tree
      this.visualPullLift = this.introReleaseLift * Math.pow(1 - t, 1.35);
      this.tree.setPullLift(this.visualPullLift);

      if (t >= 1) {
        this.phase = 'DECORATING';
        this.tree.setPullLift(0);
        this.tree.setReleaseBoost(0);
        this.uiGroup.visible = !this.hideUI;      // 錄影片賀卡時先不亮工具（cardVideo.js）
        this.uiRevealProgress = 0;
        this.vfx.emitRingPulse(this.tree.getTopPosition(), '#ffe492', 1.55, 26);
        this.layoutUI();
        this._syncHUD();
        this._showHint(
          this.pointerState?.source === 'mouse' || (this.narrow && !this.pointerState)
            ? (this.narrow ? '樹醒了！從下面拖裝飾到樹上；按住空白處左右拖可以轉樹' : '聖誕樹已喚醒！從右邊拖裝飾上樹；按住空白處左右拖可以旋轉樹')
            : '聖誕樹已喚醒！一手選色掛裝飾，另一手握拳轉手腕可旋轉樹體',
          4200
        );
      }
    }

    // 2) Smoothly reveal 3D Swatches & Tray after tree forms
    if (this.phase === 'DECORATING' && this.uiRevealProgress < 1) {
      this.uiRevealProgress = Math.min(1, this.uiRevealProgress + dt * 2.1);
      const eased = 1 - Math.pow(1 - this.uiRevealProgress, 3);
      for (const item of this.swatchItems) {
        item.group.position.x = item.basePos.x - (1 - eased) * 1.1;
      }
      for (const item of this.trayItems) {
        item.group.position.x = item.basePos.x + (1 - eased) * 1.1;
      }
    }

    // 3) Check tracking-loss freeze timeout during drag
    if (this.activeDrag?.frozen) {
      if (nowMs - this.activeDrag.frozenSince > INTERACTION_CONFIG.trackingCancelMs) {
        this._cancelFrozenDragSafely();
      }
    }

    // 4) Animate Swatches & Tray 3D idle motion
    if (this.uiGroup.visible) {
      for (const item of this.swatchItems) {
        const isSelected = item.colorDef.id === this.selectedColor.id;
        const isHovered = this.hoveredSwatch === item || this.lockedHover?.item === item;
        const targetScale = isSelected ? 1.2 : isHovered ? 1.18 : 1.0;
        item.currentScale += (targetScale - item.currentScale) * Math.min(1, dt * 14);
        item.group.scale.setScalar(item.currentScale);
        item.ring.rotation.z = elapsed * (isSelected ? 0.9 : 0.4);
        item.ring.material.opacity = isSelected ? 0.96 : isHovered ? 0.68 : 0;
        item.orb.rotation.y = elapsed * 0.55 + item.index * 0.6;
        if (item.labelEl) {
          item.labelEl.classList.toggle('is-hovered', isHovered);
        }
      }

      for (const item of this.trayItems) {
        const isHovered = this.hoveredTray === item || this.lockedHover?.item === item;
        const targetScale = isHovered ? 1.22 : 1.0;
        item.currentScale += (targetScale - item.currentScale) * Math.min(1, dt * 14);
        item.group.scale.setScalar(item.currentScale);
        // Keep iconic front silhouette of flat/asymmetric ornaments clearly readable with gentle sway
        if (item.typeDef.id === 'bauble' || item.typeDef.id === 'gift') {
          item.ornament.rotation.y = elapsed * 0.72 + item.index * 0.6;
        } else {
          item.ornament.rotation.y = Math.sin(elapsed * 1.05 + item.index) * 0.36;
        }
        item.ornament.position.y = Math.sin(elapsed * 2.1 + item.index * 1.5) * 0.028;
        item.pedestal.material.opacity = isHovered ? 0.9 : 0.26;
        if (item.labelEl) {
          item.labelEl.classList.toggle('is-selected', isHovered);
        }
      }
    }

    // 5) Animate translucent placement preview pulse (respecting custom ornament scale!)
    if (this.activePreviewMesh && this.activePreviewMesh.visible) {
      const previewBase = this.activeDrag?.mesh?.userData?.baseScale || 1.0;
      const pulse = previewBase * (1.0 + 0.07 * Math.sin(elapsed * 7.0));
      this.activePreviewMesh.scale.setScalar(pulse);
      this.activePreviewMesh.traverse((child) => {
        if (child.userData?.isPreviewRing) {
          child.rotation.z = elapsed * 1.8;
          child.scale.setScalar(0.92 + 0.14 * Math.sin(elapsed * 6.0));
        }
      });
    }

    // 6) Animate dragged ornament gentle sway (preserving its live custom scale!)
    if (this.activeDrag && !this.activeDrag.frozen) {
      this.activeDrag.mesh.rotation.y += dt * 1.4;
      const baseScale = this.activeDrag.mesh.userData.baseScale || 1.0;
      const targetScale = this.twoHandScaleActive ? baseScale : baseScale * 1.08;
      const cur = this.activeDrag.mesh.scale.x;
      this.activeDrag.mesh.scale.setScalar(cur + (targetScale - cur) * Math.min(1, dt * 12));
    }

    // 7) Animate placed ornaments settle pop & subtle star twinkle
    for (const orn of this.placedOrnaments) {
      if (this.activeDrag?.mesh === orn) continue;
      if (orn.userData.popProgress < 1) {
        orn.userData.popProgress = Math.min(1, orn.userData.popProgress + dt * 4.2);
        const t = orn.userData.popProgress;
        // Elastic settle overshoot
        const overshoot = 1 + Math.sin(t * Math.PI) * 0.24 * (1 - t * 0.4);
        orn.scale.setScalar(orn.userData.baseScale * overshoot);
      } else {
        const hoverBoost = this.hoveredPlaced === orn ? 1.14 : 1.0;
        const cur = orn.scale.x;
        orn.scale.setScalar(cur + (orn.userData.baseScale * hoverBoost - cur) * Math.min(1, dt * 12));
      }

      if (orn.userData.isTreeTop) {
        orn.rotation.y = Math.sin(elapsed * 0.8) * 0.22;
      }
    }

    // 8) Animate ornaments flying back to tray (or restoring after cancel)
    for (let i = this.returningOrnaments.length - 1; i >= 0; i--) {
      const item = this.returningOrnaments[i];
      item.progress = Math.min(1, item.progress + dt * 2.9);
      const eased = 1 - Math.pow(1 - item.progress, 3);
      item.mesh.position.lerpVectors(item.startPos, item.targetPos, eased);

      if (item.removeOnFinish) {
        item.mesh.scale.setScalar(Math.max(0.05, 1 - eased * 0.88));
      } else if (item.targetQuat) {
        item.mesh.quaternion.slerp(item.targetQuat, eased);
        item.mesh.scale.setScalar(1);
      }

      if (item.progress >= 1) {
        if (item.removeOnFinish) {
          item.mesh.parent?.remove(item.mesh);
        } else {
          item.mesh.position.copy(item.targetPos);
          if (item.targetQuat) item.mesh.quaternion.copy(item.targetQuat);
        }
        this.returningOrnaments.splice(i, 1);
      }
    }
  }

  // ==================== HUD / DOM HELPERS ====================

  _syncHUD() {
    const isIntro = this.phase === 'INTRO_SCATTERED' || this.phase === 'INTRO_PULLING';
    const isDecorating = this.phase === 'DECORATING';

    this.dom.introOverlay?.classList.toggle('is-hidden', !isIntro);
    this.dom.introOverlay?.classList.toggle('is-pulling', this.phase === 'INTRO_PULLING');
    this.dom.decoratingUI?.classList.toggle('is-visible', isDecorating);
    this.dom.dockBackdrops?.classList.toggle('is-visible', isDecorating);
    this._syncThemeButtons();
    this._updateIntroProgressDOM();
  }

  _updateIntroProgressDOM() {
    if (!this.dom.introProgressFill) return;
    const pct = Math.round(
      THREE.MathUtils.clamp(this.introPullProgress / INTERACTION_CONFIG.introPullTriggerRatio, 0, 1) * 100
    );
    this.dom.introProgressFill.style.height = `${pct}%`;
    if (this.dom.introLabel) {
      if (this.phase === 'INTRO_PULLING') {
        this.dom.introLabel.textContent =
          pct >= 100 ? '放開雙指，喚醒星光聖誕樹！' : '繼續向上拉高星光…';
      } else {
        this.dom.introLabel.textContent = isNarrowScreen() ? '按住星光往上拖（開了鏡頭也可以用手捏住往上拉）' : '用拇指與食指捏住星光向上拉（滑鼠亦可向上拖曳）';
      }
    }
  }

  _updateRotateCursorDOM() {
    const el = this.dom.rotateCursor;
    if (!el) return;
    el.classList.toggle('is-visible', this.rotatePointerState.visible);
    el.style.left = `${this.rotatePointerState.x * window.innerWidth}px`;
    el.style.top = `${this.rotatePointerState.y * window.innerHeight}px`;
    const deg = THREE.MathUtils.radToDeg(this.rotatePointerState.angle);
    el.style.setProperty('--rot-deg', `${deg.toFixed(1)}deg`);
  }

  _updateCursorDOM() {
    const el = this.dom.handCursor;
    if (!el) return;
    // Show custom luminous ring in hand mode, or subtle feedback when pinching/frozen in mouse mode
    const shouldShow =
      this.pointerState.visible &&
      (this.pointerState.source === 'hand' ||
        this.pointerState.isPinching ||
        this.pointerState.isSprinkling);

    el.classList.toggle('is-visible', shouldShow);
    el.classList.toggle('is-pinching', this.pointerState.isPinching);
    el.classList.toggle('is-sprinkling', !!this.pointerState.isSprinkling);
    el.classList.toggle('is-locked-target', !!this.pointerState.lockedTarget);
    el.classList.toggle('is-frozen', this.pointerState.frozen);
    el.style.left = `${this.pointerState.x * window.innerWidth}px`;
    el.style.top = `${this.pointerState.y * window.innerHeight}px`;
    el.style.setProperty('--cursor-color', this.selectedColor.glow || this.selectedColor.hex);
    el.style.setProperty('--pinch-scale', `${(1 - (this.pointerState.pinchStrength || 0) * 0.34).toFixed(3)}`);
    if (this.dom.cursorTargetTag) {
      const label = this.pointerState.targetLabel || '';
      this.dom.cursorTargetTag.textContent = label;
      this.dom.cursorTargetTag.classList.toggle('is-visible', !!label && shouldShow);
    }
  }

  _showHint(text, durationMs = 2000) {
    if (!this.dom.toast) return;
    this.dom.toast.textContent = text;
    this.dom.toast.classList.add('is-visible');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      this.dom.toast.classList.remove('is-visible');
    }, durationMs);
  }

  /**
   * Read-only state snapshot for debugging & verification.
   */
  getStateSnapshot() {
    return {
      phase: this.phase,
      decorateHand: this.decorateHand,
      fairyDustMode: this.fairyDustMode,
      settledFairyDust: this.fairyDust?.settledCount || 0,
      selectedColor: this.selectedColor.id,
      selectedTheme: this.selectedTheme.id,
      treeRotationY: this.tree.group.rotation.y,
      activeDrag: this.activeDrag
        ? {
            mode: this.activeDrag.mode,
            type: this.activeDrag.type,
            color: this.activeDrag.colorDef.id,
            uid: this.activeDrag.mesh.userData.uid,
            frozen: this.activeDrag.frozen,
            hasPreview: !!this.activeDrag.validPlacement,
          }
        : null,
      placedOrnaments: this.placedOrnaments.map((orn) => {
        const wp = new THREE.Vector3();
        orn.getWorldPosition(wp);
        return {
          uid: orn.userData.uid,
          type: orn.userData.type,
          color: orn.userData.colorDef.id,
          scale: Number((orn.userData.baseScale || 1).toFixed(2)),
          isTreeTop: !!orn.userData.isTreeTop,
          position: {
            x: Number(wp.x.toFixed(3)),
            y: Number(wp.y.toFixed(3)),
            z: Number(wp.z.toFixed(3)),
          },
          screen: this.worldToScreen(wp),
        };
      }),
      swatches: this.swatchItems.map((s) => ({
        id: s.colorDef.id,
        name: s.colorDef.name,
        screen: s.screenPos,
      })),
      tray: this.trayItems.map((t) => ({
        id: t.typeDef.id,
        name: t.typeDef.name,
        screen: t.screenPos,
      })),
      treeTopScreen: this.worldToScreen(this.tree.getTopPosition()),
    };
  }
}
