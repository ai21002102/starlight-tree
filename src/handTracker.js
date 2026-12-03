import { FilesetResolver, GestureRecognizer, HandLandmarker } from '@mediapipe/tasks-vision';
import { INTERACTION_CONFIG } from './constants.js';
import { GestureEngine } from './kit/engine.ts';
import { smooth } from './kit/features.ts';
import { OneEuroFilter2D } from './kit/oneEuro.ts';

// Crisp, responsive One Euro filter: rock-steady when still, near-zero lag when steering across tray slots
const STEADY_CURSOR_FILTER = { minCutoff: 1.35, beta: 8.5, dCutoff: 1.4 };

function dist2D(a, b, aspect) {
  return Math.hypot((a.x - b.x) * aspect, a.y - b.y);
}

// Active Comfort Zone Remapping:
// Maps the comfortable inner region of the webcam frame to the full 0..1 screen so
// left/right docks & bottom tree-theme buttons are easily reachable without your hand leaving the camera!
const REACH_ZONE = {
  xMin: 0.13,
  xMax: 0.87,
  yMin: 0.1,
  yMax: 0.82,
};

function mapComfortPos(rawX, rawY) {
  const mirroredX = 1 - rawX;
  return {
    x: THREE_CLAMP((mirroredX - REACH_ZONE.xMin) / (REACH_ZONE.xMax - REACH_ZONE.xMin), 0, 1),
    y: THREE_CLAMP((rawY - REACH_ZONE.yMin) / (REACH_ZONE.yMax - REACH_ZONE.yMin), 0, 1),
  };
}

const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

const GESTURE_MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task';
const LANDMARKER_MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

function wrapPi(angle) {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function toPhysicalHand(rawCategoryName) {
  if (rawCategoryName === 'Left' || rawCategoryName === 'Right') {
    return rawCategoryName;
  }
  return 'Right';
}

export class HandTracker {
  constructor({ videoEl, canvasEl, onFrame, onStatusChange, getDecorateHand }) {
    this.videoEl = videoEl;
    this.canvasEl = canvasEl;
    this.ctx = canvasEl.getContext('2d');
    this.onFrame = onFrame;
    this.onStatusChange = onStatusChange;
    this.getDecorateHand = getDecorateHand || (() => 'Right');

    this.recognizer = null;
    this.fallbackLandmarker = null;
    this.stream = null;
    this.running = false;
    this.lastVideoTime = -1;

    // Integrate open-source-hands GestureEngine (One Euro 63-axis filtering, 3D joint curl, two-hand zoom & clap)
    this.engine = new GestureEngine({
      pose: { enter: 0.58, exit: 0.4, debounceMs: 55, experimental: true },
      smoothing: { minCutoff: 2.0, beta: 7.5 },
    });

    // Register custom 3-finger Salt Sprinkle (撮鹽灑粉 🤌) pose directly into open-source-hands engine!
    this.engine.registerPose({
      id: 'salt-sprinkle',
      name: 'Salt sprinkle',
      emoji: '🤌',
      hint: 'Cluster thumb, index, and middle fingertips together and rub/shake like sprinkling salt',
      fingers: ['any', 'notcurl', 'notcurl', 'any', 'any'],
      extra: (f) => {
        const indexClose = 1 - smooth(0.22, 0.44, f.tipGap[0]);
        const middleClose = 1 - smooth(0.24, 0.46, f.tipGap[1]);
        // Not a tightly clenched full fist (at least ring or pinky relaxed or thumb/index/middle extended forward)
        const notFist = 1 - 0.55 * smooth(0.72, 0.96, (f.curl[3] + f.curl[4]) * 0.5);
        return Math.min(indexClose, middleClose) * notFist;
      },
    });

    // Per-hand tracked states keyed by stable physical hand ('Right' | 'Left')
    this.handStates = new Map();
  }

  async _ensureModel() {
    if (this.recognizer || this.fallbackLandmarker) return;

    let vision;
    try {
      // 跟著網站放在哪一層走（GitHub Pages 會在子路徑底下）
      vision = await FilesetResolver.forVisionTasks(`${import.meta.env.BASE_URL}wasm`);
    } catch {
      vision = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm'   // 要跟 package.json 鎖的版本一致
      );
    }

    const commonOpts = {
      runningMode: 'VIDEO',
      numHands: 2,
      minHandDetectionConfidence: 0.52,
      minHandPresenceConfidence: 0.48,
      minTrackingConfidence: 0.48,
    };

    for (const delegate of ['GPU', 'CPU']) {
      try {
        this.recognizer = await GestureRecognizer.createFromOptions(vision, {
          ...commonOpts,
          baseOptions: {
            modelAssetPath: GESTURE_MODEL_URL,
            delegate,
          },
        });
        return;
      } catch {
        // try next delegate
      }
    }

    for (const delegate of ['GPU', 'CPU']) {
      try {
        this.fallbackLandmarker = await HandLandmarker.createFromOptions(vision, {
          ...commonOpts,
          baseOptions: {
            modelAssetPath: LANDMARKER_MODEL_URL,
            delegate,
          },
        });
        return;
      } catch {
        // try next delegate
      }
    }
    throw new Error('Unable to initialize MediaPipe hand model');
  }

  async start() {
    if (this.running) return true;
    this.onStatusChange?.('loading', '正在啟動手勢引擎（open-source-hands + MediaPipe）…');

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      this.onStatusChange?.('no-camera', '未偵測到攝影機，已啟用滑鼠模式');
      return false;
    }

    try {
      const [stream] = await Promise.all([
        navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'user',
            // HD 720p gives MediaPipe 4x sharper finger pixel detail than 480p
            width: { ideal: 1280 },
            height: { ideal: 720 },
            frameRate: { ideal: 30 },
          },
          audio: false,
        }),
        this._ensureModel(),
      ]);

      this.stream = stream;
      this.videoEl.srcObject = stream;
      await this.videoEl.play();

      this.canvasEl.width = this.videoEl.videoWidth || 320;
      this.canvasEl.height = this.videoEl.videoHeight || 240;

      this.running = true;
      this.lastVideoTime = -1;
      this.handStates.clear();
      this.engine.reset();

      this.onStatusChange?.('ready', this._buildReadyStatusText());
      return true;
    } catch (err) {
      const name = err?.name || '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        this.onStatusChange?.('denied', '鏡頭權限未開啟，目前為滑鼠模式');
      } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        this.onStatusChange?.('no-camera', '找不到攝影機，目前為滑鼠模式');
      } else {
        this.onStatusChange?.('error', '鏡頭啟動失敗，已切換滑鼠模式');
      }
      this.stop(true);
      return false;
    }
  }

  _buildReadyStatusText() {
    const decor = this.getDecorateHand();
    return decor === 'Right'
      ? '右手 🤏 裝飾 · 🤌 撮鹽灑粉 · 左手 ✊ 旋樹 / 🤏 雙手縮放'
      : '左手 🤏 裝飾 · 🤌 撮鹽灑粉 · 右手 ✊ 旋樹 / 🤏 雙手縮放';
  }

  refreshStatusLabel() {
    if (this.running) {
      this.onStatusChange?.('ready', this._buildReadyStatusText());
    }
  }

  stop(silent = false) {
    this.running = false;
    if (this.stream) {
      for (const track of this.stream.getTracks()) {
        track.stop();
      }
      this.stream = null;
    }
    if (this.videoEl) {
      this.videoEl.srcObject = null;
    }
    if (this.ctx && this.canvasEl) {
      this.ctx.clearRect(0, 0, this.canvasEl.width, this.canvasEl.height);
    }
    this.handStates.clear();
    this.engine.reset();

    if (!silent) {
      this.onStatusChange?.('stopped', '已切換至滑鼠模式');
    }
  }

  _getOrCreateHandState(id) {
    let st = this.handStates.get(id);
    if (!st) {
      st = {
        id,
        indexFilter: new OneEuroFilter2D(STEADY_CURSOR_FILTER),
        pinchFilter: new OneEuroFilter2D(STEADY_CURSOR_FILTER),
        palmFilter: new OneEuroFilter2D(STEADY_CURSOR_FILTER),
        sprinkleFilter: new OneEuroFilter2D(STEADY_CURSOR_FILTER),
        isPinching: false,
        isGrabbing: false,
        isSaltSprinkling: false,
        pinchStartFrames: 0,
        releaseFrames: 0,
        // Short 90ms index-tip ring buffer to compensate for slight finger squeeze drift without stale locks
        indexHistory: [],
        prevRoll: null,
        prevTwist: null,
        prevPalmX: null,
        prevGap0: null,
        prevGap1: null,
        rubEnergy: 0,
        smoothWristDelta: 0,
        lastSeenMs: 0,
      };
      this.handStates.set(id, st);
    }
    return st;
  }

  _processOneHand(id, physicalHand, landmarks, worldLandmarks, kitHand, gestureCat, aspect, nowMs) {
    const st = this._getOrCreateHandState(id);
    const isFresh = nowMs - st.lastSeenMs > 260;
    st.lastSeenMs = nowMs;
    const tSec = nowMs / 1000;

    const f = kitHand.features;
    const thumb = landmarks[4];
    const indexMcp = landmarks[5];
    const index = landmarks[8];
    const middleMcp = landmarks[9];
    const middle = landmarks[12];
    const pinkyMcp = landmarks[17];
    const wrist = landmarks[0];

    // Use pixel-accurate aspect-corrected 2D normalized gaps for pinch (eliminates noisy monocular Z jitter!)
    const handScale2D = Math.max(0.055, dist2D(wrist, middleMcp, aspect));
    const indexGap = dist2D(thumb, index, aspect) / handScale2D;
    const middleGap = dist2D(thumb, middle, aspect) / handScale2D;

    // 1) One Euro Filtered mirrored positions remapped from inner comfort zone to full screen!
    // Anatomical pinch meeting point: index bends ~60% of the gap while thumb lifts ~40%,
    // so weighting 0.58 * thumb + 0.42 * index stays virtually STATIONARY as the fingers close
    // instead of dropping downward onto the ornament below!
    const rawIndex = mapComfortPos(index.x, index.y);
    const rawPinch = mapComfortPos(
      thumb.x * 0.58 + index.x * 0.42,
      thumb.y * 0.58 + index.y * 0.42
    );
    const rawPalm = mapComfortPos(
      (wrist.x + indexMcp.x + middleMcp.x + pinkyMcp.x) * 0.25,
      (wrist.y + indexMcp.y + middleMcp.y + pinkyMcp.y) * 0.25
    );
    const rawSprinkle = mapComfortPos(
      (thumb.x + index.x + middle.x) / 3,
      (thumb.y + index.y + middle.y) / 3
    );

    let smoothIndex, smoothPinch, smoothPalm, smoothSprinkle;
    if (isFresh || !st.indexFilter.ready) {
      st.indexFilter.snap(rawIndex.x, rawIndex.y, tSec);
      st.pinchFilter.snap(rawPinch.x, rawPinch.y, tSec);
      st.palmFilter.snap(rawPalm.x, rawPalm.y, tSec);
      st.sprinkleFilter.snap(rawSprinkle.x, rawSprinkle.y, tSec);
      smoothIndex = rawIndex;
      smoothPinch = rawPinch;
      smoothPalm = rawPalm;
      smoothSprinkle = rawSprinkle;
      st.indexHistory = [{ t: nowMs, x: smoothPinch.x, y: smoothPinch.y }];
    } else {
      smoothIndex = st.indexFilter.filter(rawIndex.x, rawIndex.y, tSec);
      smoothPinch = st.pinchFilter.filter(rawPinch.x, rawPinch.y, tSec);
      smoothPalm = st.palmFilter.filter(rawPalm.x, rawPalm.y, tSec);
      smoothSprinkle = st.sprinkleFilter.filter(rawSprinkle.x, rawSprinkle.y, tSec);
      // Track pinch meeting-point history (~110ms) to cancel any tiny wrist dip during squeeze
      st.indexHistory.push({ t: nowMs, x: smoothPinch.x, y: smoothPinch.y });
      while (st.indexHistory.length > 1 && nowMs - st.indexHistory[0].t > 140) {
        st.indexHistory.shift();
      }
    }

    // Sample the stationary pinch meeting point from ~90ms ago (before fingers finished squeezing)
    let preSqueezePinch = smoothPinch;
    for (let i = st.indexHistory.length - 1; i >= 0; i--) {
      if (nowMs - st.indexHistory[i].t >= 85) {
        preSqueezePinch = st.indexHistory[i];
        break;
      }
    }

    // 2) Fist / Grab detection combining MediaPipe ML Closed_Fist + open-source-hands 3D joint-angle fist score
    const gestureName = gestureCat?.categoryName || 'None';
    const gestureScore = gestureCat?.score || 0;
    const kitFistScore = kitHand.scores?.fist ?? 0;
    const kitOpenScore = kitHand.scores?.open ?? 0;

    const mlClosedFistStart = gestureName === 'Closed_Fist' && gestureScore >= 0.44;
    const mlClosedFistKeep = gestureName === 'Closed_Fist' && gestureScore >= 0.3;
    const mlOpenPalm = (gestureName === 'Open_Palm' && gestureScore >= 0.45) || kitOpenScore > 0.72;

    const prevGrabbing = st.isGrabbing;
    if (!st.isGrabbing) {
      if (mlClosedFistStart || (kitFistScore > 0.68 && !mlOpenPalm)) {
        st.isGrabbing = true;
      }
    } else {
      if (mlOpenPalm || (!mlClosedFistKeep && kitFistScore < 0.42)) {
        st.isGrabbing = false;
      }
    }
    const grabJustStarted = !prevGrabbing && st.isGrabbing;
    const grabJustEnded = prevGrabbing && !st.isGrabbing;

    // 3) 3-Finger Salt Sprinkle (撮鹽灑粉 🤌) detection + micro-rub/shake intensity!
    // NEVER trigger salt-sprinkle over Left Palette or Right Tray so selecting colors & picking ornaments is 100% rock-solid!
    const isOverSideDock = smoothIndex.x < 0.22 || smoothIndex.x > 0.76;
    const saltPoseScore = kitHand.scores?.['salt-sprinkle'] ?? 0;
    const fingersClusteredStart =
      !isOverSideDock &&
      indexGap < INTERACTION_CONFIG.saltGapThreshold &&
      middleGap < INTERACTION_CONFIG.saltGapThreshold &&
      !st.isGrabbing &&
      (f.curl[3] < 0.85 || f.curl[4] < 0.85 || saltPoseScore > 0.6);
    const fingersClusteredKeep =
      !isOverSideDock &&
      indexGap < INTERACTION_CONFIG.saltReleaseThreshold &&
      middleGap < INTERACTION_CONFIG.saltReleaseThreshold &&
      !st.isGrabbing;

    // Measure micro finger-rub oscillation + gentle hand shake speed ("像在菜上灑鹽")
    if (!isFresh && st.prevGap0 !== null) {
      const gapRub = Math.abs(indexGap - st.prevGap0) + Math.abs(middleGap - st.prevGap1);
      const velSpeed = Math.hypot(kitHand.velocity.x, kitHand.velocity.y);
      const instantEnergy = gapRub * 8.5 + velSpeed * 0.9;
      st.rubEnergy = st.rubEnergy * 0.72 + Math.min(2.2, instantEnergy) * 0.28;
    } else {
      st.rubEnergy = 0;
    }
    st.prevGap0 = indexGap;
    st.prevGap1 = middleGap;

    if (!st.isSaltSprinkling) {
      // Require active rubbing/shaking OR very clear 3-finger salt-pinch over the tree (never steals normal 2-finger pinch!)
      if (
        fingersClusteredStart &&
        !st.isPinching &&
        (st.rubEnergy > INTERACTION_CONFIG.saltMinRubEnergy || saltPoseScore > 0.72)
      ) {
        st.isSaltSprinkling = true;
      }
    } else {
      if (!fingersClusteredKeep) {
        st.isSaltSprinkling = false;
      }
    }

    // Also allow Victory (✌️) over the tree as secondary effortless sprinkle pose
    const isVictory =
      !isOverSideDock &&
      ((gestureName === 'Victory' && gestureScore >= 0.45) || (kitHand.scores?.victory ?? 0) > 0.76);
    const isSprinkling = st.isSaltSprinkling || isVictory;
    const sprinkleIntensity = THREE_CLAMP(0.75 + st.rubEnergy * 1.15, 0.75, 2.4);

    // 4) 2-Finger Pinch (🤏) hysteresis with 2-frame onset confirmation (prevents motion-blur false grabs!)
    const pinchStrength = THREE_CLAMP(
      1 - (indexGap - INTERACTION_CONFIG.pinchStartRatio) / (0.62 - INTERACTION_CONFIG.pinchStartRatio),
      0,
      1
    );
    let pinchJustStarted = false;
    let pinchJustEnded = false;

    if (!st.isPinching) {
      if (indexGap < INTERACTION_CONFIG.pinchStartRatio && !st.isSaltSprinkling) {
        st.pinchStartFrames += 1;
        if (st.pinchStartFrames >= INTERACTION_CONFIG.pinchStartConfirmFrames) {
          st.isPinching = true;
          st.pinchStartFrames = 0;
          st.releaseFrames = 0;
          pinchJustStarted = true;
        }
      } else {
        st.pinchStartFrames = 0;
      }
    } else {
      st.pinchStartFrames = 0;
      if (indexGap > INTERACTION_CONFIG.pinchReleaseRatio) {
        st.releaseFrames += 1;
        if (st.releaseFrames >= INTERACTION_CONFIG.releaseConfirmFrames) {
          st.isPinching = false;
          st.releaseFrames = 0;
          pinchJustEnded = true;
        }
      } else {
        st.releaseFrames = 0;
      }
    }

    // 5) Orthogonal 3D wrist rotation using worldLandmarks (true metric 3D)
    const lm3d = worldLandmarks && worldLandmarks.length >= 18 ? worldLandmarks : landmarks;
    const useWorld = lm3d === worldLandmarks;
    const kx = useWorld
      ? lm3d[5].x - lm3d[17].x
      : (1 - pinkyMcp.x - (1 - indexMcp.x)) * aspect;
    const ky = lm3d[17].y - lm3d[5].y;
    const kz = useWorld ? lm3d[17].z - lm3d[5].z : (pinkyMcp.z - indexMcp.z) * 1.4;
    const kScale = useWorld ? 0.045 : 0.12;

    const rollAngle = Math.atan2(ky, kx);
    const twistAngle = Math.atan2(kz, kx);

    let wristDelta = 0;
    if (st.isGrabbing && !grabJustStarted && !isFresh && st.prevRoll !== null) {
      const rollConf = Math.min(1, Math.hypot(kx, ky) / Math.max(0.01, kScale));
      const twistConf = Math.min(1, Math.hypot(kx, kz) / Math.max(0.01, kScale));

      let dRoll = wrapPi(rollAngle - st.prevRoll);
      let dTwist = wrapPi(twistAngle - st.prevTwist);
      const dPalmX = smoothPalm.x - st.prevPalmX;

      if (Math.abs(dRoll) > 0.45) dRoll = 0;
      if (Math.abs(dTwist) > 0.45) dTwist = 0;

      const rawDelta = dRoll * rollConf * 1.45 + dTwist * twistConf * 1.4 + dPalmX * 3.5;
      st.smoothWristDelta = st.smoothWristDelta * 0.4 + rawDelta * 0.6;
      wristDelta = st.smoothWristDelta;
    } else {
      st.smoothWristDelta = 0;
    }

    st.prevRoll = rollAngle;
    st.prevTwist = twistAngle;
    st.prevPalmX = smoothPalm.x;

    return {
      id,
      physicalHand,
      gestureName,
      gestureScore,
      kitPose: kitHand.pose,
      landmarks,
      indexPos: { ...smoothIndex },
      preSqueezeIndexPos: { x: preSqueezePinch.x, y: preSqueezePinch.y },
      pinchPos: { ...smoothPinch },
      palmPos: { ...smoothPalm },
      sprinklePos: { ...smoothSprinkle },
      isPinching: st.isPinching,
      pinchJustStarted,
      pinchJustEnded,
      pinchRatio: indexGap,
      pinchStrength,
      isSprinkling,
      isSaltSprinkling: st.isSaltSprinkling,
      sprinkleIntensity,
      isGrabbing: st.isGrabbing,
      grabJustStarted,
      grabJustEnded,
      wristDelta,
    };
  }

  tick(nowMs) {
    if (!this.running || (!this.recognizer && !this.fallbackLandmarker) || !this.videoEl) return;
    if (this.videoEl.readyState < 2) return;

    const videoTime = this.videoEl.currentTime;
    if (videoTime === this.lastVideoTime) return;
    this.lastVideoTime = videoTime;

    let results;
    try {
      results = this.recognizer
        ? this.recognizer.recognizeForVideo(this.videoEl, nowMs)
        : this.fallbackLandmarker.detectForVideo(this.videoEl, nowMs);
    } catch {
      return;
    }

    const landmarkList = results?.landmarks || [];
    const worldList = results?.worldLandmarks || [];
    const handednessList = results?.handedness || [];
    const gestureList = results?.gestures || [];

    const vw = this.videoEl.videoWidth || 640;
    const vh = this.videoEl.videoHeight || 480;
    const aspect = vw / vh;

    // Build inputs for open-source-hands GestureEngine
    const engineInputs = [];
    const metaPerIdx = [];
    const usedIds = new Set();

    for (let i = 0; i < landmarkList.length; i++) {
      const rawName = handednessList[i]?.[0]?.categoryName;
      const physicalHand = toPhysicalHand(rawName);
      let id = physicalHand;
      if (usedIds.has(id)) id = `${physicalHand}_${i}`;
      usedIds.add(id);

      const numericId = physicalHand === 'Right' ? 0 : 1;
      engineInputs.push({
        id: numericId,
        handedness: physicalHand,
        landmarks: landmarkList[i],
        world: worldList[i],
        aspect,
      });
      metaPerIdx.push({
        id,
        numericId,
        physicalHand,
        landmarks: landmarkList[i],
        worldLandmarks: worldList[i],
        gestureCat: gestureList[i]?.[0] || null,
      });
    }

    const kitFrame = this.engine.update(engineInputs, nowMs);
    const clapFired = kitFrame.events.some((e) => e.kind === 'two-hand' && e.name === 'clap');

    const hands = [];
    for (const meta of metaPerIdx) {
      const kitHand = kitFrame.hands.find((kh) => kh.id === meta.numericId);
      if (!kitHand) continue;
      hands.push(
        this._processOneHand(
          meta.id,
          meta.physicalHand,
          meta.landmarks,
          meta.worldLandmarks,
          kitHand,
          meta.gestureCat,
          aspect,
          nowMs
        )
      );
    }

    for (const [id, st] of this.handStates.entries()) {
      if (nowMs - st.lastSeenMs > 1200) {
        this.handStates.delete(id);
      }
    }

    this._drawPreview(hands);

    this.onFrame?.({
      detected: hands.length > 0,
      hands,
      twoHand: {
        present: kitFrame.twoHand.present,
        distance: kitFrame.twoHand.distance,
        clapFired,
      },
      nowMs,
    });
  }

  _drawPreview(hands) {
    const ctx = this.ctx;
    const w = this.canvasEl.width;
    const h = this.canvasEl.height;
    if (!ctx || !w || !h) return;

    ctx.save();
    ctx.clearRect(0, 0, w, h);

    ctx.translate(w, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(this.videoEl, 0, 0, w, h);
    ctx.restore();

    // Draw subtle dashed Comfort Reach Zone so user sees that staying inside this frame reaches ALL screen edges!
    ctx.save();
    ctx.strokeStyle = 'rgba(160, 214, 255, 0.28)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(
      REACH_ZONE.xMin * w,
      REACH_ZONE.yMin * h,
      (REACH_ZONE.xMax - REACH_ZONE.xMin) * w,
      (REACH_ZONE.yMax - REACH_ZONE.yMin) * h
    );
    ctx.restore();

    const decorateHand = this.getDecorateHand();

    for (const hand of hands) {
      const landmarks = hand.landmarks;
      const isDecorRole = hand.physicalHand === decorateHand;

      ctx.save();
      ctx.lineWidth = 2;
      if (isDecorRole) {
        ctx.strokeStyle = hand.isSprinkling
          ? 'rgba(255, 168, 224, 0.96)'
          : hand.isPinching
            ? 'rgba(255, 214, 102, 0.95)'
            : 'rgba(130, 224, 255, 0.82)';
      } else {
        ctx.strokeStyle = hand.isGrabbing
          ? 'rgba(107, 242, 198, 0.96)'
          : hand.isPinching
            ? 'rgba(255, 214, 102, 0.9)'
            : 'rgba(154, 228, 206, 0.55)';
      }

      for (const [a, b] of HAND_CONNECTIONS) {
        const pa = landmarks[a];
        const pb = landmarks[b];
        ctx.beginPath();
        ctx.moveTo((1 - pa.x) * w, pa.y * h);
        ctx.lineTo((1 - pb.x) * w, pb.y * h);
        ctx.stroke();
      }

      // Compute raw mirrored palm position for drawing directly on top of the video feed
      const rawPalmX =
        1 -
        (landmarks[0].x + landmarks[5].x + landmarks[9].x + landmarks[17].x) * 0.25;
      const rawPalmY =
        (landmarks[0].y + landmarks[5].y + landmarks[9].y + landmarks[17].y) * 0.25;

      if (isDecorRole) {
        const thumb = landmarks[4];
        const index = landmarks[8];
        const middle = landmarks[12];
        const pts = hand.isSaltSprinkling ? [thumb, index, middle] : [thumb, index];
        for (const p of pts) {
          ctx.beginPath();
          ctx.arc((1 - p.x) * w, p.y * h, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = hand.isSprinkling ? '#ffa8e0' : hand.isPinching ? '#ffd54f' : '#7ae7ff';
          ctx.fill();
        }
      } else if (hand.isGrabbing) {
        const px = rawPalmX * w;
        const py = rawPalmY * h;
        ctx.beginPath();
        ctx.arc(px, py, 16, 0, Math.PI * 1.65);
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#6bf2c6';
        ctx.stroke();
      }

      const labelX = Math.max(42, Math.min(w - 42, rawPalmX * w));
      const labelY = Math.max(16, rawPalmY * h - 28);
      const handZh = hand.physicalHand === 'Right' ? '右手' : '左手';
      const roleText = isDecorRole
        ? hand.isSaltSprinkling
          ? `${handZh} 撮鹽灑粉 ✨`
          : hand.isSprinkling
            ? `${handZh} 灑粉 ✨`
            : `${handZh} 裝飾`
        : hand.isGrabbing
          ? `${handZh} 旋樹中`
          : hand.isPinching
            ? `${handZh} 縮放 🤏`
            : `${handZh} 握拳旋樹`;

      ctx.font = '600 11px -apple-system, BlinkMacSystemFont, sans-serif';
      const tw = ctx.measureText(roleText).width;
      ctx.fillStyle = 'rgba(6, 12, 26, 0.78)';
      ctx.beginPath();
      ctx.roundRect(labelX - tw / 2 - 6, labelY - 9, tw + 12, 18, 9);
      ctx.fill();
      ctx.fillStyle = isDecorRole
        ? hand.isSprinkling
          ? '#ffb8e8'
          : hand.isPinching
            ? '#ffe07d'
            : '#a8e6ff'
        : hand.isGrabbing
          ? '#7bf5cc'
          : hand.isPinching
            ? '#ffe07d'
            : '#c7e8dd';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(roleText, labelX, labelY);

      ctx.restore();
    }
  }
}

function THREE_CLAMP(v, min, max) {
  return v < min ? min : v > max ? max : v;
}
