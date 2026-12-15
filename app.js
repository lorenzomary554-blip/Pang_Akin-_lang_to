import { CATEGORIES, OVERLAYS } from './overlays.js';
import { generateSobelEdgeDataUrl } from './sobel.js';

const ASPECT_RATIOS = [
  { id: '4:3', className: 'ratio-4-3' },
  { id: '16:9', className: 'ratio-16-9' },
  { id: '2.39:1', className: 'ratio-239-1' },
  { id: '1:1', className: 'ratio-1-1' }
];

const TIMER_STEPS = [0, 3, 5, 10];
const DIAL_ITEM_WIDTH = 96;

const state = {
  aspectIndex: 0,
  facingMode: 'environment',
  stream: null,
  videoTrack: null,
  torchSupported: false,
  torchOn: false,
  simulatedFeed: false,
  simRafId: null,

  timerIndex: 0,
  countdownTimerId: null,
  countdownRemaining: 0,

  levelVisible: true,
  rollDeg: 0,
  hasMotionGravity: false,

  cueVisible: true,
  hudCollapsed: false,

  activeCategory: 'SOLO',
  categorySelection: {
    SOLO: 0,
    SEATED: 0,
    DUO: 0,
    SCENERY: 0,
    GHOST: 0
  },
  lastOverlayId: null,
  overlayEnabled: true,
  programmaticScroll: false,
  lastSnappedIndex: 0,

  transform: {
    x: 0,
    y: 0,
    scale: 1,
    flipX: false,
    rotate: 0,
    opacity: 75
  },

  ghost: {
    rawUrl: null,
    edgeUrl: null,
    sourceImg: null,
    edgeMode: false
  }
};

// DOM References
const dom = {
  aspectBtn: document.getElementById('aspectBtn'),
  aspectLabel: document.getElementById('aspectLabel'),
  aspectFrame: document.getElementById('aspectFrame'),

  levelBtn: document.getElementById('levelBtn'),
  levelReadout: document.getElementById('levelReadout'),
  horizonLevel: document.getElementById('horizonLevel'),
  spiritBar: document.getElementById('spiritBar'),

  torchBtn: document.getElementById('torchBtn'),
  torchLabel: document.getElementById('torchLabel'),
  timerBtn: document.getElementById('timerBtn'),
  timerLabel: document.getElementById('timerLabel'),
  cueToggleBtn: document.getElementById('cueToggleBtn'),

  cameraVideo: document.getElementById('cameraVideo'),
  fallbackCanvas: document.getElementById('fallbackCanvas'),
  cameraErrorOverlay: document.getElementById('cameraErrorOverlay'),
  cameraErrorTitle: document.getElementById('cameraErrorTitle'),
  cameraErrorMsg: document.getElementById('cameraErrorMsg'),
  retryCameraBtn: document.getElementById('retryCameraBtn'),
  simFeedBtn: document.getElementById('simFeedBtn'),

  overlayViewport: document.getElementById('overlayViewport'),
  overlayTransform: document.getElementById('overlayTransform'),
  svgOverlayHost: document.getElementById('svgOverlayHost'),
  ghostImage: document.getElementById('ghostImage'),
  ghostPrompt: document.getElementById('ghostPrompt'),
  ghostPromptImportBtn: document.getElementById('ghostPromptImportBtn'),
  ghostFileInput: document.getElementById('ghostFileInput'),

  countdownOverlay: document.getElementById('countdownOverlay'),
  countdownValue: document.getElementById('countdownValue'),
  shutterFlash: document.getElementById('shutterFlash'),

  cueStrip: document.getElementById('cueStrip'),
  cueCode: document.getElementById('cueCode'),
  cueText: document.getElementById('cueText'),

  overlayHud: document.getElementById('overlayHud'),
  hudCollapseBtn: document.getElementById('hudCollapseBtn'),
  hudCollapseIcon: document.getElementById('hudCollapseIcon'),
  opacitySlider: document.getElementById('opacitySlider'),
  opacityValue: document.getElementById('opacityValue'),
  scaleReadoutBtn: document.getElementById('scaleReadoutBtn'),
  scaleValue: document.getElementById('scaleValue'),
  flipBtn: document.getElementById('flipBtn'),
  rotateBtn: document.getElementById('rotateBtn'),
  rotateValue: document.getElementById('rotateValue'),
  ghostImportBtn: document.getElementById('ghostImportBtn'),
  ghostEdgeBtn: document.getElementById('ghostEdgeBtn'),
  resetTransformBtn: document.getElementById('resetTransformBtn'),

  categoryTabs: document.getElementById('categoryTabs'),
  dialTrack: document.getElementById('dialTrack'),
  clearOverlayBtn: document.getElementById('clearOverlayBtn'),
  activeGuideCode: document.getElementById('activeGuideCode'),
  clearOverlaySub: document.getElementById('clearOverlaySub'),
  shutterBtn: document.getElementById('shutterBtn'),
  flipCameraBtn: document.getElementById('flipCameraBtn'),
  cameraFacingLabel: document.getElementById('cameraFacingLabel')
};

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
function init() {
  renderCategoryTabs();
  selectCategory(state.activeCategory, false);
  applyAspectRatio();
  applyOverlayTransform();
  bindEvents();
  initSensors();
  startCamera();
  registerServiceWorker();
}

function vibrate(ms) {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(ms);
    } catch {
      // Ignore vibration errors on unsupported platforms
    }
  }
}

/* ==========================================================================
   CAMERA ENGINE
   ========================================================================== */
async function startCamera() {
  stopSimulatedFeed();
  stopCameraStream();
  dom.cameraErrorOverlay.classList.add('is-hidden');

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showCameraError('API UNAVAILABLE', 'HTTPS OR LOCALHOST CONTEXT REQUIRED');
    return;
  }

  const constraintTiers = [
    {
      audio: false,
      video: {
        facingMode: { ideal: state.facingMode },
        width: { ideal: 4096 },
        height: { ideal: 3072 }
      }
    },
    {
      audio: false,
      video: { facingMode: { ideal: state.facingMode } }
    },
    {
      audio: false,
      video: true
    }
  ];

  let stream = null;
  let lastError = null;

  for (const constraints of constraintTiers) {
    try {
      stream = await navigator.mediaDevices.getUserMedia(constraints);
      break;
    } catch (err) {
      lastError = err;
    }
  }

  if (!stream) {
    const code = lastError?.name === 'NotAllowedError'
      ? 'ACCESS DENIED'
      : lastError?.name === 'NotFoundError'
        ? 'NO CAMERA FOUND'
        : 'SENSOR OFFLINE';
    showCameraError(code, (lastError?.message || 'CAMERA PERMISSION REQUIRED').toUpperCase());
    return;
  }

  state.stream = stream;
  state.videoTrack = stream.getVideoTracks()[0] || null;
  dom.cameraVideo.srcObject = stream;
  dom.cameraVideo.classList.remove('is-hidden');
  dom.cameraVideo.classList.toggle('is-mirrored', state.facingMode === 'user');
  dom.cameraFacingLabel.textContent = state.facingMode === 'user' ? 'FRONT' : 'REAR';

  try {
    await dom.cameraVideo.play();
  } catch {
    // Autoplay policy handled via muted + playsinline
  }

  evaluateTorchCapability();
}

function stopCameraStream() {
  if (state.stream) {
    state.stream.getTracks().forEach((track) => track.stop());
    state.stream = null;
  }
  state.videoTrack = null;
  state.torchOn = false;
  state.torchSupported = false;
  updateTorchUi();
}

function evaluateTorchCapability() {
  let supported = false;
  if (state.videoTrack && typeof state.videoTrack.getCapabilities === 'function') {
    try {
      const caps = state.videoTrack.getCapabilities();
      supported = Boolean(caps && caps.torch);
    } catch {
      supported = false;
    }
  }
  state.torchSupported = supported;
  state.torchOn = false;
  updateTorchUi();
}

async function toggleTorch() {
  if (!state.torchSupported || !state.videoTrack) return;
  const next = !state.torchOn;
  try {
    await state.videoTrack.applyConstraints({ advanced: [{ torch: next }] });
    state.torchOn = next;
    vibrate(10);
  } catch {
    state.torchOn = false;
  }
  updateTorchUi();
}

function updateTorchUi() {
  dom.torchBtn.disabled = !state.torchSupported;
  if (!state.torchSupported) {
    dom.torchLabel.textContent = 'N/A';
    dom.torchBtn.classList.remove('is-active', 'is-accent');
    return;
  }
  dom.torchLabel.textContent = state.torchOn ? 'ON' : 'OFF';
  dom.torchBtn.classList.toggle('is-active', state.torchOn);
  dom.torchBtn.classList.toggle('is-accent', state.torchOn);
}

function showCameraError(title, detail) {
  dom.cameraErrorTitle.textContent = title;
  dom.cameraErrorMsg.textContent = detail;
  dom.cameraErrorOverlay.classList.remove('is-hidden');
}

function startSimulatedFeed() {
  stopCameraStream();
  state.simulatedFeed = true;
  dom.cameraErrorOverlay.classList.add('is-hidden');
  dom.cameraVideo.classList.add('is-hidden');
  dom.fallbackCanvas.classList.remove('is-hidden');

  const canvas = dom.fallbackCanvas;
  canvas.width = 1080;
  canvas.height = 1440;
  const ctx = canvas.getContext('2d');
  let tick = 0;

  const drawFrame = () => {
    if (!state.simulatedFeed) return;
    tick += 1;
    ctx.fillStyle = '#09090B';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Technical calibration grid
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 1;
    const step = 90;
    for (let x = 0; x <= canvas.width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y <= canvas.height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Subtle moving focus sweep line
    const scanY = (tick * 3) % canvas.height;
    ctx.strokeStyle = '#242427';
    ctx.beginPath();
    ctx.moveTo(0, scanY);
    ctx.lineTo(canvas.width, scanY);
    ctx.stroke();

    ctx.fillStyle = '#3F3F46';
    ctx.font = '20px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('POSEFRAME PRO // CALIBRATION SIGNAL 1080x1440', canvas.width / 2, canvas.height - 80);

    state.simRafId = requestAnimationFrame(drawFrame);
  };

  drawFrame();
}

function stopSimulatedFeed() {
  state.simulatedFeed = false;
  if (state.simRafId) {
    cancelAnimationFrame(state.simRafId);
    state.simRafId = null;
  }
  dom.fallbackCanvas.classList.add('is-hidden');
}

/* ==========================================================================
   DIGITAL HORIZON LEVEL (DeviceOrientationEvent + DeviceMotionEvent)
   ========================================================================== */
function initSensors() {
  window.addEventListener('deviceorientation', handleDeviceOrientation, true);
  window.addEventListener('devicemotion', handleDeviceMotion, true);
  renderHorizonLevel(0);
}

function handleDeviceMotion(event) {
  const acc = event.accelerationIncludingGravity;
  if (!acc || acc.x === null || acc.y === null) return;

  const planarMag = Math.hypot(acc.x, acc.y);
  if (planarMag < 2.2) {
    state.hasMotionGravity = false;
    return;
  }

  state.hasMotionGravity = true;
  // Upright portrait normal force is (0, +9.8). Clockwise tilt -> negative x.
  const rawRoll = Math.atan2(-acc.x, acc.y) * (180 / Math.PI);
  updateRollSmooth(rawRoll);
}

function handleDeviceOrientation(event) {
  if (state.hasMotionGravity) return;
  if (event.beta === null || event.gamma === null) return;

  const betaRad = (event.beta * Math.PI) / 180;
  const gammaRad = (event.gamma * Math.PI) / 180;

  let rawRoll;
  // Avoid Euler singularity near vertical 90 deg if cos(beta) is tiny
  if (Math.abs(Math.cos(betaRad)) > 0.18 && Math.abs(event.beta) > 15) {
    rawRoll = Math.atan2(-Math.cos(betaRad) * Math.sin(gammaRad), Math.sin(betaRad)) * (180 / Math.PI);
  } else {
    rawRoll = event.gamma;
  }

  updateRollSmooth(rawRoll);
}

function updateRollSmooth(targetDeg) {
  let clamped = targetDeg;
  if (clamped > 90) clamped -= 180;
  if (clamped < -90) clamped += 180;
  state.rollDeg = state.rollDeg * 0.72 + clamped * 0.28;
  renderHorizonLevel(state.rollDeg);
}

function renderHorizonLevel(deg) {
  const absDeg = Math.abs(deg);
  const displayVal = absDeg < 0.05 ? 0 : absDeg;
  const locked = absDeg <= 1.0;

  dom.levelReadout.textContent = `${displayVal.toFixed(1)}°`;
  dom.levelBtn.classList.toggle('is-level-locked', locked);
  dom.horizonLevel.classList.toggle('is-locked', locked);
  dom.horizonLevel.classList.toggle('is-hidden', !state.levelVisible);
  dom.spiritBar.style.transform = `translate(-50%, -50%) rotate(${(-deg).toFixed(2)}deg)`;
}

/* ==========================================================================
   CATEGORY TABS & MECHANICAL SNAP RULER DIAL
   ========================================================================== */
function renderCategoryTabs() {
  dom.categoryTabs.innerHTML = '';
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cat-tab';
    btn.textContent = cat.label;
    btn.dataset.category = cat.id;
    btn.addEventListener('click', () => {
      if (state.activeCategory !== cat.id) {
        vibrate(10);
        selectCategory(cat.id, true);
      }
    });
    dom.categoryTabs.appendChild(btn);
  });
}

function selectCategory(categoryId, enableOverlay = true) {
  state.activeCategory = categoryId;
  if (enableOverlay) {
    state.overlayEnabled = true;
  }

  Array.from(dom.categoryTabs.children).forEach((tab) => {
    tab.classList.toggle('is-active', tab.dataset.category === categoryId);
  });

  renderDialItems(categoryId);
  const targetIdx = state.categorySelection[categoryId] ?? 0;
  state.lastSnappedIndex = targetIdx;

  state.programmaticScroll = true;
  dom.dialTrack.scrollLeft = targetIdx * DIAL_ITEM_WIDTH;
  requestAnimationFrame(() => {
    state.programmaticScroll = false;
  });

  applyActiveOverlay();
}

function renderDialItems(categoryId) {
  const items = OVERLAYS[categoryId] || [];
  dom.dialTrack.innerHTML = '';

  items.forEach((item, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dial-item';
    btn.role = 'option';
    btn.dataset.index = String(index);

    const label = document.createElement('span');
    label.className = 'dial-item-label';
    label.textContent = item.name;

    const ticks = document.createElement('span');
    ticks.className = 'dial-ticks';
    ticks.setAttribute('aria-hidden', 'true');
    for (let t = 0; t < 5; t++) {
      const tick = document.createElement('span');
      tick.className = t === 2 ? 'dial-tick major' : 'dial-tick';
      ticks.appendChild(tick);
    }

    btn.appendChild(label);
    btn.appendChild(ticks);

    btn.addEventListener('click', () => {
      const alreadyCentered = state.categorySelection[state.activeCategory] === index && state.overlayEnabled;
      if (!alreadyCentered) {
        state.overlayEnabled = true;
        state.categorySelection[state.activeCategory] = index;
        state.lastSnappedIndex = index;
        vibrate(10);
        dom.dialTrack.scrollTo({ left: index * DIAL_ITEM_WIDTH, behavior: 'smooth' });
        applyActiveOverlay();
      } else if (state.activeCategory === 'GHOST' && !state.ghost.rawUrl) {
        dom.ghostFileInput.click();
      }
    });

    dom.dialTrack.appendChild(btn);
  });
}

function handleDialScroll() {
  if (state.programmaticScroll) return;
  const items = OVERLAYS[state.activeCategory] || [];
  if (!items.length) return;

  const idx = Math.max(0, Math.min(items.length - 1, Math.round(dom.dialTrack.scrollLeft / DIAL_ITEM_WIDTH)));
  if (idx !== state.lastSnappedIndex) {
    state.lastSnappedIndex = idx;
    state.categorySelection[state.activeCategory] = idx;
    state.overlayEnabled = true;
    vibrate(10);
    applyActiveOverlay();
  }
}

/* ==========================================================================
   OVERLAY RENDERING & GHOST MODE
   ========================================================================== */
function getActiveItem() {
  const items = OVERLAYS[state.activeCategory] || [];
  const idx = state.categorySelection[state.activeCategory] ?? 0;
  return items[idx] || null;
}

function applyActiveOverlay() {
  const items = OVERLAYS[state.activeCategory] || [];
  const activeIdx = state.categorySelection[state.activeCategory] ?? 0;
  const item = items[activeIdx] || null;

  Array.from(dom.dialTrack.children).forEach((el, idx) => {
    const selected = state.overlayEnabled && idx === activeIdx;
    el.classList.toggle('is-selected', selected);
    el.setAttribute('aria-selected', selected ? 'true' : 'false');
  });

  const isGhostMode = state.activeCategory === 'GHOST';
  const hasGhostImage = Boolean(state.ghost.rawUrl);
  const showGuide = state.overlayEnabled && item && (!isGhostMode || hasGhostImage);

  // Ghost empty prompt
  dom.ghostPrompt.classList.toggle('is-hidden', !(state.overlayEnabled && isGhostMode && !hasGhostImage));

  // Toggle SVG vs Ghost image
  if (!state.overlayEnabled || !item) {
    dom.svgOverlayHost.innerHTML = '';
    dom.ghostImage.classList.add('is-hidden');
  } else if (isGhostMode) {
    dom.svgOverlayHost.innerHTML = '';
    if (hasGhostImage) {
      dom.ghostImage.src = state.ghost.edgeMode && state.ghost.edgeUrl
        ? state.ghost.edgeUrl
        : state.ghost.rawUrl;
      dom.ghostImage.classList.remove('is-hidden');
    } else {
      dom.ghostImage.classList.add('is-hidden');
    }
  } else {
    dom.ghostImage.classList.add('is-hidden');
    const preserveAspect = item.fitMode === 'frame' ? 'none' : 'xMidYMid meet';
    dom.svgOverlayHost.innerHTML = `<svg viewBox="${item.viewBox}" preserveAspectRatio="${preserveAspect}" aria-hidden="true">${item.svg}</svg>`;
  }

  // Secondary HUD visibility: appears only when an overlay (or ghost ref) is active
  const showHud = state.overlayEnabled && (isGhostMode || Boolean(item));
  dom.overlayHud.classList.toggle('is-hidden', !showHud);
  dom.ghostImportBtn.classList.toggle('is-hidden', !isGhostMode);
  dom.ghostEdgeBtn.classList.toggle('is-hidden', !isGhostMode || !hasGhostImage);
  dom.ghostEdgeBtn.classList.toggle('is-active', state.ghost.edgeMode);

  // Director Cue & Bottom-Left Clear Status
  if (!state.overlayEnabled || !item) {
    dom.activeGuideCode.textContent = '--';
    dom.clearOverlaySub.textContent = 'NONE';
    dom.clearOverlayBtn.classList.remove('is-active');
    dom.cueCode.textContent = '--';
    dom.cueText.textContent = 'PURE VIEWFINDER · SELECT GUIDE ON DIAL';
  } else {
    dom.activeGuideCode.textContent = item.code;
    dom.clearOverlaySub.textContent = 'CLR';
    dom.clearOverlayBtn.classList.add('is-active');
    dom.cueCode.textContent = item.code;
    dom.cueText.textContent = item.cue;
  }

  dom.cueStrip.classList.toggle('is-hidden', !state.cueVisible);
  dom.cueToggleBtn.classList.toggle('is-active', state.cueVisible);

  // Reset transform when switching onto a frame-locked Scenery overlay
  if (showGuide && item && item.id !== state.lastOverlayId && item.fitMode === 'frame') {
    resetOverlayTransform();
  }
  state.lastOverlayId = item ? item.id : null;

  // Apply transform
  if (showGuide) {
    applyOverlayTransform();
  }
}

function handleGhostFileSelected(file) {
  if (!file) return;
  if (state.ghost.rawUrl) {
    URL.revokeObjectURL(state.ghost.rawUrl);
  }
  const objectUrl = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    state.ghost.rawUrl = objectUrl;
    state.ghost.sourceImg = img;
    state.ghost.edgeUrl = null;
    if (state.ghost.edgeMode) {
      state.ghost.edgeUrl = generateSobelEdgeDataUrl(img);
    }
    state.overlayEnabled = true;
    resetOverlayTransform();
    applyActiveOverlay();
  };
  img.src = objectUrl;
}

function toggleGhostEdgeOutline() {
  if (!state.ghost.sourceImg) return;
  state.ghost.edgeMode = !state.ghost.edgeMode;
  if (state.ghost.edgeMode && !state.ghost.edgeUrl) {
    state.ghost.edgeUrl = generateSobelEdgeDataUrl(state.ghost.sourceImg);
  }
  vibrate(10);
  applyActiveOverlay();
}

/* ==========================================================================
   INTERACTIVE OVERLAY MANIPULATION (DRAG, PINCH-TO-ZOOM, HUD)
   ========================================================================== */
function applyOverlayTransform() {
  const { x, y, scale, flipX, rotate, opacity } = state.transform;
  const sx = flipX ? -scale : scale;
  const sy = scale;

  dom.overlayTransform.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rotate}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
  dom.overlayTransform.style.opacity = (opacity / 100).toFixed(2);

  dom.opacitySlider.value = String(opacity);
  dom.opacityValue.textContent = `${opacity}%`;
  dom.scaleValue.textContent = `${scale.toFixed(1)}×`;
  dom.rotateValue.textContent = `${rotate}°`;
  dom.flipBtn.classList.toggle('is-active', flipX);
  dom.rotateBtn.classList.toggle('is-active', rotate !== 0);
}

function resetOverlayTransform() {
  state.transform.x = 0;
  state.transform.y = 0;
  state.transform.scale = 1;
  state.transform.flipX = false;
  state.transform.rotate = 0;
  applyOverlayTransform();
}

function setupTouchGestures() {
  const pointers = new Map();
  let lastSingle = null;
  let lastPinchDist = null;
  let lastMid = null;

  const getTwoPointers = () => Array.from(pointers.values());

  dom.overlayViewport.addEventListener('pointerdown', (e) => {
    if (!state.overlayEnabled) return;
    dom.overlayViewport.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.size === 1) {
      lastSingle = { x: e.clientX, y: e.clientY };
      lastPinchDist = null;
      lastMid = null;
    } else if (pointers.size === 2) {
      const [p1, p2] = getTwoPointers();
      lastPinchDist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      lastMid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
      lastSingle = null;
    }
  });

  dom.overlayViewport.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.size === 1 && lastSingle) {
      const dx = e.clientX - lastSingle.x;
      const dy = e.clientY - lastSingle.y;
      state.transform.x += dx;
      state.transform.y += dy;
      lastSingle = { x: e.clientX, y: e.clientY };
      applyOverlayTransform();
    } else if (pointers.size === 2) {
      const [p1, p2] = getTwoPointers();
      const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };

      if (lastPinchDist && lastPinchDist > 4) {
        const ratio = dist / lastPinchDist;
        state.transform.scale = Math.max(0.25, Math.min(3.5, state.transform.scale * ratio));
      }
      if (lastMid) {
        state.transform.x += mid.x - lastMid.x;
        state.transform.y += mid.y - lastMid.y;
      }

      lastPinchDist = dist;
      lastMid = mid;
      applyOverlayTransform();
    }
  });

  const endPointer = (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size === 1) {
      const [rem] = getTwoPointers();
      lastSingle = { x: rem.x, y: rem.y };
      lastPinchDist = null;
      lastMid = null;
    } else if (pointers.size === 0) {
      lastSingle = null;
      lastPinchDist = null;
      lastMid = null;
    }
  };

  dom.overlayViewport.addEventListener('pointerup', endPointer);
  dom.overlayViewport.addEventListener('pointercancel', endPointer);

  // Desktop mouse wheel zoom fallback
  dom.overlayViewport.addEventListener('wheel', (e) => {
    if (!state.overlayEnabled) return;
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.06 : 0.94;
    state.transform.scale = Math.max(0.25, Math.min(3.5, state.transform.scale * factor));
    applyOverlayTransform();
  }, { passive: false });
}

/* ==========================================================================
   SHUTTER, TIMER & CLEAN NATIVE-RESOLUTION CAPTURE
   ========================================================================== */
function handleShutterPress() {
  if (state.countdownTimerId !== null) {
    cancelCountdown();
    return;
  }

  const delay = TIMER_STEPS[state.timerIndex];
  if (delay === 0) {
    performCapture();
    return;
  }

  state.countdownRemaining = delay;
  dom.countdownValue.textContent = String(state.countdownRemaining);
  dom.countdownOverlay.classList.remove('is-hidden');
  dom.shutterBtn.classList.add('is-armed');
  vibrate(10);

  state.countdownTimerId = window.setInterval(() => {
    state.countdownRemaining -= 1;
    if (state.countdownRemaining <= 0) {
      cancelCountdown();
      performCapture();
    } else {
      dom.countdownValue.textContent = String(state.countdownRemaining);
      vibrate(10);
    }
  }, 1000);
}

function cancelCountdown() {
  if (state.countdownTimerId !== null) {
    clearInterval(state.countdownTimerId);
    state.countdownTimerId = null;
  }
  dom.countdownOverlay.classList.add('is-hidden');
  dom.shutterBtn.classList.remove('is-armed');
}

function performCapture() {
  const useSim = state.simulatedFeed;
  const sourceEl = useSim ? dom.fallbackCanvas : dom.cameraVideo;
  const width = useSim ? dom.fallbackCanvas.width : dom.cameraVideo.videoWidth;
  const height = useSim ? dom.fallbackCanvas.height : dom.cameraVideo.videoHeight;

  if (!width || !height) {
    return;
  }

  // Off-screen canvas strictly matched to native stream resolution
  const captureCanvas = document.createElement('canvas');
  captureCanvas.width = width;
  captureCanvas.height = height;
  const ctx = captureCanvas.getContext('2d');

  // Render clean camera frame only (no overlays, crosshairs, or UI lines)
  ctx.drawImage(sourceEl, 0, 0, width, height);

  vibrate(30);
  triggerShutterFlash();

  captureCanvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = buildFilename();
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }, 'image/jpeg', 0.95);
}

function triggerShutterFlash() {
  dom.shutterFlash.classList.remove('is-flashing');
  void dom.shutterFlash.offsetWidth;
  dom.shutterFlash.classList.add('is-flashing');
}

function buildFilename() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `PoseFrame_${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}.jpg`;
}

/* ==========================================================================
   CONTROLS & EVENT BINDINGS
   ========================================================================== */
function applyAspectRatio() {
  const ar = ASPECT_RATIOS[state.aspectIndex];
  dom.aspectFrame.className = `aspect-frame ${ar.className}`;
  dom.aspectLabel.textContent = ar.id;
}

function bindEvents() {
  // Top HUD
  dom.aspectBtn.addEventListener('click', () => {
    state.aspectIndex = (state.aspectIndex + 1) % ASPECT_RATIOS.length;
    applyAspectRatio();
    vibrate(10);
  });

  dom.levelBtn.addEventListener('click', async () => {
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      try {
        await DeviceOrientationEvent.requestPermission();
      } catch {
        // Ignore if denied
      }
    }
    state.levelVisible = !state.levelVisible;
    dom.levelBtn.classList.toggle('is-active', state.levelVisible);
    renderHorizonLevel(state.rollDeg);
    vibrate(10);
  });

  dom.torchBtn.addEventListener('click', toggleTorch);

  dom.timerBtn.addEventListener('click', () => {
    cancelCountdown();
    state.timerIndex = (state.timerIndex + 1) % TIMER_STEPS.length;
    const secs = TIMER_STEPS[state.timerIndex];
    dom.timerLabel.textContent = secs === 0 ? 'OFF' : `${secs}S`;
    dom.timerBtn.classList.toggle('is-active', secs > 0);
    dom.timerBtn.classList.toggle('is-accent', secs > 0);
    vibrate(10);
  });

  dom.cueToggleBtn.addEventListener('click', () => {
    state.cueVisible = !state.cueVisible;
    dom.cueStrip.classList.toggle('is-hidden', !state.cueVisible);
    dom.cueToggleBtn.classList.toggle('is-active', state.cueVisible);
    vibrate(10);
  });

  // Error fallback controls
  dom.retryCameraBtn.addEventListener('click', startCamera);
  dom.simFeedBtn.addEventListener('click', startSimulatedFeed);

  // Dial scrolling (rAF throttled)
  let scrollScheduled = false;
  dom.dialTrack.addEventListener('scroll', () => {
    if (scrollScheduled) return;
    scrollScheduled = true;
    requestAnimationFrame(() => {
      scrollScheduled = false;
      handleDialScroll();
    });
  }, { passive: true });

  // Secondary Overlay HUD
  dom.hudCollapseBtn.addEventListener('click', () => {
    state.hudCollapsed = !state.hudCollapsed;
    dom.overlayHud.classList.toggle('is-collapsed', state.hudCollapsed);
    dom.hudCollapseIcon.textContent = state.hudCollapsed ? 'ADJ ▴' : 'ADJ ▾';
  });

  dom.opacitySlider.addEventListener('input', (e) => {
    state.transform.opacity = Number(e.target.value);
    applyOverlayTransform();
  });

  dom.scaleReadoutBtn.addEventListener('click', () => {
    state.transform.scale = 1;
    applyOverlayTransform();
    vibrate(10);
  });

  dom.flipBtn.addEventListener('click', () => {
    state.transform.flipX = !state.transform.flipX;
    applyOverlayTransform();
    vibrate(10);
  });

  dom.rotateBtn.addEventListener('click', () => {
    state.transform.rotate = (state.transform.rotate + 90) % 360;
    applyOverlayTransform();
    vibrate(10);
  });

  dom.resetTransformBtn.addEventListener('click', () => {
    resetOverlayTransform();
    vibrate(10);
  });

  // Ghost Mode file import & Sobel edge toggle
  const openGhostPicker = () => dom.ghostFileInput.click();
  dom.ghostPromptImportBtn.addEventListener('click', openGhostPicker);
  dom.ghostImportBtn.addEventListener('click', openGhostPicker);
  dom.ghostEdgeBtn.addEventListener('click', toggleGhostEdgeOutline);
  dom.ghostFileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) {
      handleGhostFileSelected(file);
    }
    e.target.value = '';
  });

  // Bottom Deck actions
  dom.clearOverlayBtn.addEventListener('click', () => {
    state.overlayEnabled = !state.overlayEnabled;
    vibrate(10);
    applyActiveOverlay();
  });

  dom.shutterBtn.addEventListener('click', handleShutterPress);

  dom.flipCameraBtn.addEventListener('click', () => {
    state.facingMode = state.facingMode === 'environment' ? 'user' : 'environment';
    vibrate(10);
    startCamera();
  });

  setupTouchGestures();
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Ignore registration errors in restricted contexts
      });
    });
  }
}

init();
