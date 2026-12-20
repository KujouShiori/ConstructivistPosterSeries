(() => {
  'use strict';

  /*__MODEL_DEF__*/

  const W = 2560;
  const H = 1440;
  let VW = W;
  let VH = H;
  const LOOP_SECONDS = 15.0;
  const TAU = Math.PI * 2;
  const SQRT2 = Math.SQRT2;
  const THEMES = MODEL.themes;
  const ART = MODEL.art;

  function hexA(hex, a) {
    let h = String(hex || '#000000').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const n = parseInt(h, 16) || 0;
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
  }

  const canvas = document.getElementById('stage');
  const ctx = canvas.getContext('2d', { alpha: false });

  // Offscreen buffers for dual-theme compositing during 45° Constructivist diagonal wipe
  const bufLight = document.createElement('canvas');
  const ctxLight = bufLight.getContext('2d', { alpha: false });
  const bufDark = document.createElement('canvas');
  const ctxDark = bufDark.getContext('2d', { alpha: false });

  // True 1:1 physical-pixel + Zero-Crop Multi-Aspect Responsive Engine (16:9, 16:10, 3:2, 21:9)
  let stageScale = 1, stageOx = 0, stageOy = 0;
  function fitStage() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const physW = Math.max(1, Math.round(window.innerWidth * dpr));
    const physH = Math.max(1, Math.round(window.innerHeight * dpr));
    canvas.width = physW;
    canvas.height = physH;
    bufLight.width = physW;
    bufLight.height = physH;
    bufDark.width = physW;
    bufDark.height = physH;

    const aspect = physW / physH;
    if (aspect >= W / H) {
      // 16:9 or wider (e.g. 21:9): expand virtual width so nothing crops vertically
      VH = H;
      VW = Math.round(H * aspect);
    } else {
      // Taller than 16:9 (e.g. 16:10 = 2560x1600): expand virtual height so left title & right sidebar NEVER crop!
      VW = W;
      VH = Math.round(W / aspect);
    }
    stageScale = physW / VW;
    stageOx = 0;
    stageOy = 0;
    PORTRAITS.forEach((_, i) => rebuildPortraitCache(i));
    if (typeof frozenPhase !== 'undefined' && frozenPhase !== null) renderAt(frozenPhase);
  }
  window.addEventListener('resize', fitStage);

  // Pre-rendered subtle paper grain overlays (cached once for zero per-frame cost)
  function createGrainLayer(baseHex, strength) {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d');
    g.fillStyle = baseHex;
    g.fillRect(0, 0, W, H);
    const img = g.getImageData(0, 0, W, H);
    const d = img.data;
    let seed = 133791;
    for (let i = 0; i < d.length; i += 4) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const n = ((seed >>> 24) - 128) * strength;
      d[i] = Math.max(0, Math.min(255, d[i] + n));
      d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
      d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
    }
    g.putImageData(img, 0, 0);
    return c;
  }

  const grainLight = createGrainLayer(THEMES.light.bg, THEMES.light.grain ?? 0.045);
  const grainDark = createGrainLayer(THEMES.dark.bg, THEMES.dark.grain ?? 0.032);

  // Pre-rendered low-res soft radial overlays (cached ONCE instead of shading 2K radial gradients every frame)
  function createRadialCache(stops, cxFrac, cyFrac, r0Frac, r1Frac) {
    const cw = 512, ch = 288;
    const c = document.createElement('canvas');
    c.width = cw;
    c.height = ch;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(
      cw * cxFrac, ch * cyFrac, Math.min(cw, ch) * r0Frac,
      cw * cxFrac, ch * cyFrac, Math.max(cw, ch) * r1Frac
    );
    for (const [off, col] of stops) gr.addColorStop(off, col);
    g.fillStyle = gr;
    g.fillRect(0, 0, cw, ch);
    return c;
  }
  const vigLightCache = createRadialCache([
    [0, 'rgba(0, 0, 0, 0)'],
    [1, hexA(THEMES.light.ink, 0.048)]
  ], 0.52, 0.50, 0.36, 0.78);
  const vigDarkCache = createRadialCache([
    [0, 'rgba(0, 0, 0, 0)'],
    [1, hexA('#000000', 0.30)]
  ], 0.52, 0.50, 0.36, 0.78);
  const darkGlowCache = createRadialCache([
    [0, hexA(THEMES.dark.accent, 0.12)],
    [0.52, hexA(THEMES.dark.primary, 0.045)],
    [1, hexA(THEMES.dark.bg, 0)]
  ], 0.53, 0.49, 0.06, 0.34);

  // Load selectable muse portraits (each pre-composed on the 2060x1159 art frame)
  // + 1:1 physical-pixel caches. The active variant is switchable in Wallpaper Engine.
  const PORTRAITS = (Array.isArray(MODEL.portraits) && MODEL.portraits.length)
    ? MODEL.portraits
    : [{ file: MODEL.portrait || 'portrait.png', reticle: MODEL.reticle }];
  const portraitImgs = [];
  const portraitCaches = [];
  const portraitReadyFlags = [];
  function activePortraitIndex() {
    const i = Math.round(SETTINGS.characterVariant || 0);
    return Math.max(0, Math.min(PORTRAITS.length - 1, i));
  }
  function rebuildPortraitCache(i) {
    if (!portraitReadyFlags[i] || !stageScale) return;
    const cacheK = ART.cache ?? 1.01;
    const tw = Math.max(1, Math.round(ART.w * stageScale * cacheK));
    const th = Math.max(1, Math.round(ART.h * stageScale * cacheK));
    const cache = portraitCaches[i];
    if (cache.width === tw && cache.height === th && cache._ready) return;
    cache.width = tw;
    cache.height = th;
    const pg = cache.getContext('2d');
    pg.imageSmoothingEnabled = true;
    pg.imageSmoothingQuality = 'high';
    pg.clearRect(0, 0, tw, th);
    pg.drawImage(portraitImgs[i], 0, 0, tw, th);
    cache._ready = true;
  }
  PORTRAITS.forEach((p, i) => {
    const img = new Image();
    portraitImgs[i] = img;
    portraitReadyFlags[i] = false;
    portraitCaches[i] = document.createElement('canvas');
    img.onload = () => {
      portraitReadyFlags[i] = true;
      rebuildPortraitCache(i);
      if (frozenPhase !== null) renderAt(frozenPhase);
    };
    img.src = p.file;
  });

  // Wallpaper Engine configurable settings (with clean defaults for standalone browser & MP4 export)
  const SETTINGS = {
    themeMode: 'auto',      // 'auto' | 'realtime' | 'light' | 'dark'
    hudReadout: 'phase',    // 'phase' | 'clock' | 'both' (Wallpaper Engine overrides via project.json)
    audioReactive: true,
    audioSensitivity: 1.0,
    characterVariant: 0,
    inverseShutter: true,
    clickRipple: true,
    parallaxStrength: 1.0,
    animSpeed: 1.0,
    maxFps: 60              // Default 60fps cap (prevents 180Hz/240Hz monitors from over-rendering!)
  };

  // Real-time Day/Night state machine (07:00-18:59 Light, 19:00-06:59 Dark) with smooth 45° blade sweep
  let overrideHour = null;
  function isRealtimeDarkNow() {
    const h = overrideHour !== null ? overrideHour : new Date().getHours();
    return h < 7 || h >= 19;
  }
  let rtCurrentDark = isRealtimeDarkNow();
  let rtSweepProg = -1;     // -1 when idle; 0 -> 1 during 1.35s 45° sweep transition
  let rtSweepToDark = true;
  let rtSettleProg = 1;     // 0 -> 1 during 1.4s staggered mechanical settle after sweep lands

  function triggerThemeSweep(toDark) {
    if (rtSweepProg >= 0 && rtSweepToDark === toDark) return;
    rtSweepToDark = toDark;
    rtSweepProg = 0;
    rtSettleProg = 0;
  }

  // Minimalist Constructivist Desktop Click Ripple pool (up to 6 simultaneous ripples)
  const clickRipples = [];
  function spawnClickRipple(clientX, clientY) {
    if (!SETTINGS.clickRipple) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vx = (clientX * dpr - stageOx) / Math.max(0.0001, stageScale);
    const vy = (clientY * dpr - stageOy) / Math.max(0.0001, stageScale);
    if (clickRipples.length >= 6) clickRipples.shift();
    clickRipples.push({ x: vx, y: vy, prog: 0 });
  }
  window.addEventListener('mousedown', (e) => {
    if (e.button === 0) spawnClickRipple(e.clientX, e.clientY);
  });

  function drawClickRipples(g, theme, isDark) {
    if (clickRipples.length === 0) return;
    g.save();
    for (const rp of clickRipples) {
      const t = clamp01(rp.prog);
      const fade = 1 - t;
      const outerS = 16 + easeOutQuint(t) * 118;
      const innerT = clamp01((t - 0.08) / 0.92);
      const innerS = 8 + easeOutQuint(innerT) * 66;

      g.save();
      g.translate(rp.x, rp.y);

      // Outer razor-sharp Constructivist diamond wave
      g.strokeStyle = theme.accent;
      g.globalAlpha = fade * (isDark ? 0.92 : 0.80);
      g.lineWidth = Math.max(1, 2.4 * fade);
      g.beginPath();
      g.moveTo(0, -outerS);
      g.lineTo(outerS, 0);
      g.lineTo(0, outerS);
      g.lineTo(-outerS, 0);
      g.closePath();
      g.stroke();

      // Inner delayed rotated square echo
      if (innerT > 0) {
        g.save();
        g.rotate(Math.PI * 0.25 + innerT * 0.35);
        g.strokeStyle = theme.ink;
        g.globalAlpha = (1 - innerT) * (isDark ? 0.55 : 0.42);
        g.lineWidth = 1.4;
        g.strokeRect(-innerS * 0.65, -innerS * 0.65, innerS * 1.3, innerS * 1.3);
        g.restore();
      }

      // Crisp center crosshair + micro diamond fading cleanly in first half
      if (t < 0.52) {
        const cf = 1 - t / 0.52;
        const cr = 10 + t * 14;
        g.strokeStyle = theme.ink;
        g.globalAlpha = cf * 0.78;
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(-cr, 0); g.lineTo(cr, 0);
        g.moveTo(0, -cr); g.lineTo(0, cr);
        g.stroke();
      }

      g.restore();
    }
    g.restore();
  }

  // Wallpaper Engine real-time system audio state (AGC auto-leveling + 12 HUD bands + 48 radial background spokes + beat ripples)
  const AUDIO_BARS = 12;
  const AUDIO_RING_BARS = 48;
  const audioRawBands = new Float32Array(AUDIO_BARS);
  const audioSmoothBands = new Float32Array(AUDIO_BARS);
  const audioRingRaw = new Float32Array(AUDIO_RING_BARS);
  const audioRingSmooth = new Float32Array(AUDIO_RING_BARS);
  let audioAutoPeak = 0.22; // dynamic AGC rolling peak (keeps quiet 20% Windows volume lively without clipping!)
  let audioRawBass = 0;
  let audioSmoothBass = 0;
  let audioPrevBass = 0;
  let audioRawMid = 0;
  let audioSmoothMid = 0;
  let audioRawEnergy = 0;
  let audioSmoothEnergy = 0;
  let audioActive = 0; // 0 when silent -> smoothly fades to 1 when audio is playing
  let audioDemoMode = false;
  let audioChevronBoost = 0;
  let lastBeatTime = 0;
  const beatRipples = []; // up to 4 active concentric shockwave rings around big circle

  function pushBeatRipple(strength) {
    if (beatRipples.length >= 4) beatRipples.shift();
    beatRipples.push({ prog: 0, strength: Math.min(1, Math.max(0.35, strength)) });
  }

  if (typeof window.wallpaperRegisterAudioListener === 'function') {
    window.wallpaperRegisterAudioListener((arr) => {
      if (!arr || arr.length < 64) return;
      const half = arr.length >= 128 ? 64 : arr.length;
      const sens = SETTINGS.audioSensitivity;

      // Measure raw frame peak for smooth Automatic Gain Control (AGC)
      let frameMax = 0;
      for (let k = 0; k < half; k++) {
        const lv = arr[k] || 0;
        const rv = arr.length >= 128 ? (arr[64 + k] || 0) : lv;
        const v = (lv + rv) * 0.5;
        if (v > frameMax) frameMax = v;
      }
      if (frameMax > 0.008) {
        if (frameMax > audioAutoPeak) {
          audioAutoPeak += (frameMax - audioAutoPeak) * 0.28;
        } else {
          audioAutoPeak = Math.max(0.08, audioAutoPeak * 0.996);
        }
      }
      const agcGain = (0.95 / Math.max(0.08, audioAutoPeak)) * sens;

      let bassSum = 0, midSum = 0, totalSum = 0;
      for (let i = 0; i < AUDIO_BARS; i++) {
        const b0 = Math.floor(Math.pow(i / AUDIO_BARS, 1.45) * (half - 1));
        const b1 = Math.max(b0 + 1, Math.floor(Math.pow((i + 1) / AUDIO_BARS, 1.45) * half));
        let sum = 0, cnt = 0;
        for (let k = b0; k < b1 && k < half; k++) {
          const lv = arr[k] || 0;
          const rv = arr.length >= 128 ? (arr[64 + k] || 0) : lv;
          sum += (lv + rv) * 0.5;
          cnt++;
        }
        const rawAvg = sum / Math.max(1, cnt);
        const val = frameMax < 0.004 ? 0 : Math.min(1, Math.pow(Math.max(0, rawAvg * agcGain), 0.78));
        audioRawBands[i] = val;
        if (i < 3) bassSum += val;
        else if (i < 8) midSum += val;
        totalSum += val;
      }

      // Populate 48 symmetrically mirrored radial spectrum spokes around the big circle
      const halfRing = AUDIO_RING_BARS / 2;
      for (let i = 0; i < halfRing; i++) {
        const idx = Math.floor(Math.pow(i / halfRing, 1.35) * (half - 1));
        const lv = arr[idx] || 0;
        const rv = arr.length >= 128 ? (arr[64 + idx] || 0) : lv;
        const lNorm = frameMax < 0.004 ? 0 : Math.min(1, Math.pow(Math.max(0, lv * agcGain), 0.80));
        const rNorm = frameMax < 0.004 ? 0 : Math.min(1, Math.pow(Math.max(0, rv * agcGain), 0.80));
        audioRingRaw[i] = rNorm;
        audioRingRaw[AUDIO_RING_BARS - 1 - i] = lNorm;
      }

      audioRawBass = Math.min(1, bassSum / 3);
      audioRawMid = Math.min(1, midSum / 5);
      audioRawEnergy = Math.min(1, totalSum / AUDIO_BARS);
    });
  }

  window.wallpaperPropertyListener = {
    applyUserProperties(props) {
      if (props.theme_mode) {
        const nextMode = props.theme_mode.value;
        const prevMode = SETTINGS.themeMode;
        SETTINGS.themeMode = nextMode;
        if (nextMode === 'realtime') {
          const wantDark = isRealtimeDarkNow();
          if (prevMode !== 'realtime' && wantDark !== rtCurrentDark) {
            triggerThemeSweep(wantDark);
          } else {
            rtCurrentDark = wantDark;
          }
        } else if (nextMode === 'dark' && prevMode === 'light') {
          rtCurrentDark = false;
          triggerThemeSweep(true);
        } else if (nextMode === 'light' && prevMode === 'dark') {
          rtCurrentDark = true;
          triggerThemeSweep(false);
        }
      }
      if (props.hud_readout) SETTINGS.hudReadout = props.hud_readout.value;
      if (props.character_variant) {
        SETTINGS.characterVariant = parseInt(props.character_variant.value, 10) || 0;
        if (frozenPhase !== null) renderAt(frozenPhase);
      }
      if (props.audio_reactive) SETTINGS.audioReactive = Boolean(props.audio_reactive.value);
      if (props.audio_sensitivity) SETTINGS.audioSensitivity = parseFloat(props.audio_sensitivity.value) || 1.0;
      if (props.inverse_shutter) SETTINGS.inverseShutter = Boolean(props.inverse_shutter.value);
      if (props.click_ripple) SETTINGS.clickRipple = Boolean(props.click_ripple.value);
      if (props.parallax_strength) SETTINGS.parallaxStrength = (parseFloat(props.parallax_strength.value) || 0) / 100;
      if (props.anim_speed) SETTINGS.animSpeed = Math.max(0.1, parseFloat(props.anim_speed.value) || 1.0);
      if (props.max_fps) {
        SETTINGS.maxFps = Math.max(15, Math.min(240, parseInt(props.max_fps.value, 10) || 60));
        lastRenderTime = null;
      }
      if (frozenPhase !== null) renderAt(frozenPhase);
    }
  };

  function smoothRate(rate60, dt) {
    return 1 - Math.pow(1 - rate60, Math.min(3, Math.max(0.05, dt * 60)));
  }

  function stepAudio(p, dt = 1 / 60) {
    if (audioDemoMode && SETTINGS.audioReactive) {
      let bassSum = 0, midSum = 0, totalSum = 0;
      for (let i = 0; i < AUDIO_BARS; i++) {
        const v = 0.24 + 0.62 * Math.abs(Math.sin(TAU * (3 + (i % 4)) * p + i * 0.65)) * (1 - i * 0.03);
        audioRawBands[i] = Math.min(1, v * SETTINGS.audioSensitivity);
        if (i < 3) bassSum += audioRawBands[i];
        else if (i < 8) midSum += audioRawBands[i];
        totalSum += audioRawBands[i];
      }
      const halfRing = AUDIO_RING_BARS / 2;
      for (let i = 0; i < halfRing; i++) {
        const t = i / halfRing;
        const v = (0.18 + 0.68 * Math.abs(Math.sin(TAU * (4 + (i % 5)) * p + t * 5.2))) * (1 - t * 0.35);
        const val = Math.min(1, v * SETTINGS.audioSensitivity);
        audioRingRaw[i] = val;
        audioRingRaw[AUDIO_RING_BARS - 1 - i] = val;
      }
      audioRawBass = Math.min(1, bassSum / 3);
      audioRawMid = Math.min(1, midSum / 5);
      audioRawEnergy = Math.min(1, totalSum / AUDIO_BARS);
      if (beatRipples.length === 0) {
        beatRipples.push({ prog: 0.36, strength: 0.85 });
      }
    }

    const enabled = SETTINGS.audioReactive;
    const rBandUp = smoothRate(0.40, dt), rBandDn = smoothRate(0.14, dt);
    for (let i = 0; i < AUDIO_BARS; i++) {
      const target = enabled ? audioRawBands[i] : 0;
      audioSmoothBands[i] += (target - audioSmoothBands[i]) * (target > audioSmoothBands[i] ? rBandUp : rBandDn);
    }
    const rRingUp = smoothRate(0.42, dt), rRingDn = smoothRate(0.15, dt);
    for (let i = 0; i < AUDIO_RING_BARS; i++) {
      const target = enabled ? audioRingRaw[i] : 0;
      audioRingSmooth[i] += (target - audioRingSmooth[i]) * (target > audioRingSmooth[i] ? rRingUp : rRingDn);
    }

    const targetBass = enabled ? audioRawBass : 0;
    const targetMid = enabled ? audioRawMid : 0;
    const targetEnergy = enabled ? audioRawEnergy : 0;
    audioPrevBass = audioSmoothBass;
    audioSmoothBass += (targetBass - audioSmoothBass) * smoothRate(targetBass > audioSmoothBass ? 0.42 : 0.14, dt);
    audioSmoothMid += (targetMid - audioSmoothMid) * smoothRate(targetMid > audioSmoothMid ? 0.36 : 0.15, dt);
    audioSmoothEnergy += (targetEnergy - audioSmoothEnergy) * smoothRate(0.18, dt);

    const isPlaying = enabled && (audioSmoothEnergy > 0.016 || audioDemoMode);
    audioActive += ((isPlaying ? 1 : 0) - audioActive) * smoothRate(isPlaying ? 0.14 : 0.05, dt);

    // Beat kick detection -> concentric shockwave ring around big Constructivist circle
    if (!audioDemoMode && isPlaying) {
      const nowSec = performance.now() / 1000;
      const bassJump = audioSmoothBass - audioPrevBass;
      if (bassJump > 0.11 && audioSmoothBass > 0.42 && (nowSec - lastBeatTime) > 0.30) {
        lastBeatTime = nowSec;
        pushBeatRipple(audioSmoothBass);
      }
      // Advance active shockwave ripples smoothly
      for (let i = beatRipples.length - 1; i >= 0; i--) {
        beatRipples[i].prog += dt * 1.15;
        if (beatRipples[i].prog >= 1) beatRipples.splice(i, 1);
      }
      // Subtle chevron conveyor speed boost on mid-high rhythm
      audioChevronBoost = (audioChevronBoost + dt * audioSmoothMid * audioActive * 180) % 112;
    }
  }

  function formatSwissClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const yyyy = now.getFullYear();
    const mo = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    return `${hh}:${mm}:${ss}  //  ${yyyy}.${mo}.${dd}  //  ${days[now.getDay()]}`;
  }

  // Interactive parallax state (disabled during deterministic export or frozen preview)
  let mouseTargetX = 0, mouseTargetY = 0;
  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseTargetX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseTargetY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  // Math & easing helpers
  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function easeInOutCubic(t) {
    t = clamp01(t);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }
  function easeOutQuint(t) {
    t = clamp01(t);
    return 1 - Math.pow(1 - t, 5);
  }
  function easeOutExpo(t) {
    t = clamp01(t);
    return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }
  function staggerSettle(settleProg, delay) {
    // settleProg: 0 -> 1 over settle window; 1 when idle/settled. Returns remaining offset 1 -> 0.
    if (settleProg >= 1) return 0;
    const local = clamp01((settleProg - delay) / (1 - delay));
    return 1 - easeOutExpo(local);
  }
  function smoothWindow(p, start, end) {
    if (p < start || p > end) return 0;
    return clamp01((p - start) / (end - start));
  }

  // Drawing primitives
  function fillPoly(g, pts, color) {
    g.beginPath();
    g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
    g.closePath();
    g.fillStyle = color;
    g.fill();
  }

  function strokeLine(g, x1, y1, x2, y2, color, width = 1.5) {
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.strokeStyle = color;
    g.lineWidth = width;
    g.stroke();
  }

  // Draw a 45° diagonal bar centered along u = (x + y)/sqrt(2), or perpendicular v = (y - x)/sqrt(2)
  // Angle = -45° (bottom-left to top-right, matching Constructivist poster flow)
  function drawDiagBar(g, cx, cy, length, thickness, color, alpha = 1) {
    g.save();
    g.globalAlpha = alpha;
    g.translate(cx, cy);
    g.rotate(-Math.PI / 4);
    g.fillStyle = color;
    g.fillRect(-length * 0.5, -thickness * 0.5, length, thickness);
    g.restore();
  }

  function drawDiagLine(g, cx, cy, length, width, color, alpha = 1) {
    g.save();
    g.globalAlpha = alpha;
    g.translate(cx, cy);
    g.rotate(-Math.PI / 4);
    g.fillStyle = color;
    g.fillRect(-length * 0.5, -width * 0.5, length, width);
    g.restore();
  }

  // ---------------------------------------------------------------------------
  // Constructivist display alphabet — a compact geometric cap font used for the
  // hero wordmark of every muse in the series. Every glyph is a stroked path
  // inside a 1-em box (height = 1), so the whole wordmark scales cleanly.
  // ---------------------------------------------------------------------------
  const WM_TRACK = 0.145;
  const GLYPHS = {
    A: { w: 0.86, s: [{ d: 'M0 1 L0.43 0 L0.86 1' }, { d: 'M0.17 0.64 L0.69 0.64', t: 'acc' }] },
    B: { w: 0.595, s: [
      { d: 'M0 0 L0 1' },
      { d: 'M0 0 L0.3 0 A0.25 0.25 0 0 1 0.3 0.5 L0 0.5' },
      { d: 'M0 0.5 L0.34 0.5 A0.25 0.25 0 0 1 0.34 1 L0 1' }
    ] },
    C: { w: 0.854, s: [{ d: 'M0.854 0.146 A0.5 0.5 0 1 0 0.854 0.854' }] },
    D: { w: 0.5, s: [{ d: 'M0 0 L0 1' }, { d: 'M0 0 A0.5 0.5 0 0 1 0 1' }] },
    E: { w: 0.6, s: [
      { d: 'M0.6 0 L0 0 L0 1 L0.6 1' },
      { d: 'M0 0.5 L0.48 0.5', t: 'acc' }
    ] },
    F: { w: 0.58, s: [{ d: 'M0.58 0 L0 0 L0 1' }, { d: 'M0 0.48 L0.46 0.48', t: 'acc' }] },
    G: { w: 0.854, s: [
      { d: 'M0.854 0.146 A0.5 0.5 0 1 0 0.854 0.854' },
      { d: 'M0.854 0.854 L0.854 0.5' },
      { d: 'M0.854 0.5 L0.47 0.5', t: 'acc' }
    ] },
    H: { w: 0.68, s: [{ d: 'M0 0 L0 1' }, { d: 'M0.68 0 L0.68 1' }, { d: 'M0 0.5 L0.68 0.5' }] },
    I: { w: 0.08, s: [{ d: 'M0.04 0 L0.04 1' }] },
    J: { w: 0.54, s: [{ d: 'M0.5 0 L0.5 0.7 C0.5 0.97 0.04 0.97 0.04 0.68' }] },
    K: { w: 0.7, s: [
      { d: 'M0 0 L0 1' },
      { d: 'M0.68 0 L0.05 0.53' },
      { d: 'M0.31 0.42 L0.7 1', t: 'acc' }
    ] },
    L: { w: 0.56, s: [{ d: 'M0 0 L0 1 L0.56 1' }] },
    M: { w: 0.9, s: [{ d: 'M0 1 L0 0 L0.45 0.56 L0.9 0 L0.9 1' }] },
    N: { w: 0.74, s: [{ d: 'M0 1 L0 0 L0.74 1 L0.74 0' }] },
    O: { w: 1.0, s: [{ d: 'M0.5 0 A0.5 0.5 0 1 1 0.5 1 A0.5 0.5 0 1 1 0.5 0' }] },
    P: { w: 0.6, s: [
      { d: 'M0 1 L0 0' },
      { d: 'M0 0 L0.32 0 A0.28 0.28 0 0 1 0.32 0.56' },
      { d: 'M0.02 0.56 L0.32 0.56', t: 'acc' }
    ] },
    Q: { w: 1.0, s: [
      { d: 'M0.5 0 A0.5 0.5 0 1 1 0.5 1 A0.5 0.5 0 1 1 0.5 0' },
      { d: 'M0.62 0.6 L1.0 1.0', t: 'acc' }
    ] },
    R: { w: 0.63, s: [
      { d: 'M0 1 L0 0' },
      { d: 'M0 0 L0.32 0 A0.28 0.28 0 0 1 0.32 0.56 L0.02 0.56' },
      { d: 'M0.22 0.56 L0.63 1', t: 'acc' }
    ] },
    S: { w: 0.66, s: [{ d: 'M0.57 0.13 C0.37 -0.02 0.08 0.02 0.08 0.24 C0.08 0.44 0.28 0.48 0.36 0.5 C0.48 0.54 0.62 0.6 0.62 0.77 C0.62 0.99 0.31 1.03 0.07 0.88' }] },
    T: { w: 0.72, s: [{ d: 'M0 0 L0.72 0' }, { d: 'M0.36 0 L0.36 1' }] },
    U: { w: 0.68, s: [{ d: 'M0 0 L0 0.48 C0 0.95 0.68 0.95 0.68 0.48 L0.68 0' }] },
    V: { w: 0.82, s: [{ d: 'M0 0 L0.41 1 L0.82 0' }] },
    W: { w: 1.02, s: [{ d: 'M0 0 L0.24 1 L0.51 0.28 L0.78 1 L1.02 0' }] },
    X: { w: 0.72, s: [{ d: 'M0 0 L0.72 1' }, { d: 'M0.72 0 L0 1', t: 'acc' }] },
    Y: { w: 0.72, s: [{ d: 'M0 0 L0.36 0.5 L0.72 0' }, { d: 'M0.36 0.5 L0.36 1' }] },
    Z: { w: 0.6, s: [{ d: 'M0 0 L0.6 0 L0 1 L0.6 1' }] }
  };

  function measureWordmark(word, maxW, maxH) {
    let w1 = 0;
    for (const ch of word) w1 += ch === ' ' ? 0.34 : (GLYPHS[ch] ? GLYPHS[ch].w + WM_TRACK : 0.4);
    w1 -= WM_TRACK;
    const h = Math.min(maxH, maxW / Math.max(0.001, w1));
    return { h, w: w1 * h };
  }
  const WM = MODEL.titleMode === 'text'
    ? { h: MODEL.titleH || 150, w: 0 }
    : measureWordmark(MODEL.wordmark, MODEL.wordmarkMaxW || 820, MODEL.wordmarkH || 210);

  // Bespoke Constructivist vector wordmark, assembled from the geometric caps.
  // Accent sub-strokes breathe with the poster loop, letters snap in after each
  // 45° theme sweep, and a split-square badge marks the end of the lockup.
  function drawWordmark(g, x0, y0, theme, p, settleProg) {
    const h = WM.h;
    const sw = MODEL.wordmarkWeight || 0.092;
    const c1 = theme.titlePrimary;
    const c2 = theme.titleSecondary;
    const cAcc = theme.titleAccent;
    const tones = MODEL.wordmarkTones || '';
    const accentShift = Math.sin(TAU * 2 * p) * 0.016;
    let cursor = 0;

    g.save();
    [...MODEL.wordmark].forEach((ch, i) => {
      if (ch === ' ') { cursor += 0.34; return; }
      const glyph = GLYPHS[ch];
      if (!glyph) return;
      const tone = tones[i] || 'm';
      const settle = staggerSettle(settleProg, Math.min(0.24, 0.03 + i * 0.013));
      g.save();
      g.translate(x0 + cursor * h + settle * 30, y0 + settle * 9);
      g.scale(h, h);
      g.lineWidth = sw;
      g.lineCap = 'butt';
      g.lineJoin = 'miter';
      for (const stroke of glyph.s) {
        let col;
        if (stroke.t === 'acc') col = cAcc;
        else if (tone === 's') col = c2;
        else if (tone === 'a') col = cAcc;
        else col = c1;
        g.strokeStyle = col;
        const path = new Path2D(stroke.d);
        if (stroke.t === 'acc' && tone !== 'a') {
          g.save();
          g.translate(accentShift, 0);
          g.stroke(path);
          g.restore();
        } else {
          g.stroke(path);
        }
      }
      g.restore();
      cursor += glyph.w + WM_TRACK;
    });

    // Floating split-square badge beside the lockup (series signature)
    if (MODEL.wordmarkBadge !== false) {
      const bs = Math.max(26, h * 0.2);
      const settle = staggerSettle(settleProg, 0.2);
      const bx = x0 + WM.w + bs * 0.6 + settle * 18;
      const by = y0 - bs * 0.42 - settle * 8;
      g.fillStyle = c1;
      g.fillRect(bx, by, bs, bs);
      fillPoly(g, [
        [bx + bs, by],
        [bx + bs, by + bs],
        [bx, by + bs]
      ], cAcc);
      // micro diamond orbiting the badge
      const dm = bs * 0.13;
      g.save();
      g.translate(bx + bs * 0.5, by + bs + 22 + Math.sin(TAU * p) * 3);
      g.rotate(Math.PI * 0.25);
      g.fillStyle = c2;
      g.fillRect(-dm, -dm, dm * 2, dm * 2);
      g.restore();
    }
    g.restore();
  }

  // Model crest — each muse supplies its own mark (whale, star, twin stars...)
  function drawModelCrest(g, cx, cy, size, cMain, cAccent) {
    if (typeof MODEL.drawCrest === 'function') {
      MODEL.drawCrest(g, cx, cy, size, cMain, cAccent);
      return;
    }
    g.save();
    g.translate(cx, cy);
    g.strokeStyle = cMain;
    g.lineWidth = Math.max(1.5, size * 0.14);
    g.beginPath();
    g.moveTo(0, -size);
    g.lineTo(size * 0.78, 0);
    g.lineTo(0, size);
    g.lineTo(-size * 0.78, 0);
    g.closePath();
    g.stroke();
    fillPoly(g, [[0, -size * 0.48], [size * 0.38, 0], [0, size * 0.48], [-size * 0.38, 0]], cAccent);
    g.restore();
  }

  // Typographic hero title for muses with their own lettering voice (serif, thin,
  // heavy italic, lowercase...). Shares the same two-tone Constructivist cut as
  // the geometric wordmark: the right-hand slice switches to the accent colour.
  function drawTextTitle(g, x0, y0, theme, p, settleProg) {
    const h = WM.h;
    const text = MODEL.titleText || MODEL.wordmark;
    const font = MODEL.titleFont || '700 150px InterLocal, Arial, sans-serif';
    const ls = MODEL.titleLetterSpacing || 0;
    const settle = staggerSettle(settleProg, 0.05);
    g.save();
    g.translate(x0 + settle * 26, 0);
    g.font = font;
    g.textAlign = 'left';
    g.textBaseline = 'alphabetic';
    g.letterSpacing = ls + 'px';
    if (MODEL.titleScaleX && MODEL.titleScaleX !== 1) g.scale(MODEL.titleScaleX, 1);
    const w = g.measureText(text).width;
    const baseline = y0 + h;
    g.fillStyle = theme.titlePrimary;
    g.fillText(text, 0, baseline);
    const split = MODEL.titleSplit || 0;
    if (split > 0) {
      g.save();
      g.beginPath();
      g.rect(w * (1 - split), y0 - h * 0.25, w * split + 4, h * 1.6);
      g.clip();
      g.fillStyle = theme.titleAccent;
      g.fillText(text, 0, baseline);
      g.restore();
    }
    if (MODEL.titleTick !== false) {
      g.fillStyle = theme.titleSecondary;
      g.fillRect(w + 24, y0 + h * 0.2, Math.max(22, h * 0.2), Math.max(7, h * 0.07));
    }
    g.restore();
  }

  // Render one complete poster state (either Light or Dark) onto target context g
  function renderPosterState(g, theme, grainCanvas, p, isDark, settleProg) {
    const px = mouseX * 16 * SETTINGS.parallaxStrength;
    const py = mouseY * 10 * SETTINGS.parallaxStrength;
    const bassBoost = audioSmoothBass * audioActive;
    const midBoost = audioSmoothMid * audioActive;
    const energyBoost = audioSmoothEnergy * audioActive;

    // Responsive aspect offsets (0 on 16:9; extraH=+160 on 16:10; extraW>0 on 21:9)
    const extraW = VW - W;
    const extraH = VH - H;
    const midY = extraH * 0.5;
    const charYOff = extraH;       // Anchor the muse & lower cuts flush to bottom edge VH
    const bgYOff = extraH * 0.72;  // Keep backdrop shapes locked smoothly behind her on 16:10

    // Staggered Swiss mechanical snap-settle offsets right after each 45° sweep lands
    const sCircle = staggerSettle(settleProg, 0.00);
    const sMonolith = staggerSettle(settleProg, 0.08);
    const sRightBlock = staggerSettle(settleProg, 0.14);
    const sRule = staggerSettle(settleProg, 0.18);

    // 1. Paper / Night velvet ground covering full VW x VH with cached opaque grain (1 blit instead of 2)
    g.drawImage(grainCanvas, 0, 0, VW, VH);

    // Subtle architectural Swiss grid spanning entire VW x VH cleanly (batched into 1 stroke call!)
    g.save();
    g.strokeStyle = theme.gridLine;
    g.lineWidth = 1;
    g.beginPath();
    for (let x = 110; x <= VW - 220; x += 223) {
      g.moveTo(x, 56); g.lineTo(x, VH - 56);
    }
    for (let y = 110; y <= VH - 110; y += 204) {
      g.moveTo(56, y); g.lineTo(VW - 216, y);
    }
    g.stroke();
    if (energyBoost > 0.06) {
      g.strokeStyle = theme.accent;
      g.lineWidth = 1.2;
      let gi = 0;
      for (let x = 110; x <= VW - 220; x += 223) {
        for (let y = 110; y <= VH - 110; y += 204) {
          const bv = audioSmoothBands[gi % AUDIO_BARS];
          const ca = bv * audioActive * (isDark ? 0.42 : 0.30);
          if (ca > 0.06) {
            const cr = 4 + bv * 4.5;
            g.globalAlpha = ca;
            g.beginPath();
            g.moveTo(x - cr, y); g.lineTo(x + cr, y);
            g.moveTo(x, y - cr); g.lineTo(x, y + cr);
            g.stroke();
          }
          gi++;
        }
      }
    }
    g.restore();

    // Huge whisper-quiet editorial watermark behind typography
    g.save();
    g.font = `800 ${MODEL.watermarkSize || 320}px InterLocal, Arial, sans-serif`;
    g.fillStyle = theme.watermark;
    g.letterSpacing = '18px';
    g.fillText(MODEL.watermark || '', 74 - px * 0.15, 360 + midY * 0.65 - py * 0.1);
    g.restore();

    // 2. Background Constructivist Architecture (behind the muse)
    // Flowing 45° hairlines (strictly periodic seamless wrap + gentle audio energy breath)
    const diagPeriod = 260;
    const diagFlow = ((p * 2) % 1) * diagPeriod;
    g.save();
    for (let i = -4; i <= 14; i++) {
      const offset = i * diagPeriod + diagFlow;
      const baseAlpha = (i % 3 === 0) ? 0.35 : 0.15;
      const alpha = Math.min(0.75, baseAlpha + energyBoost * ((i % 3 === 0) ? 0.24 : 0.12));
      drawDiagLine(g, offset, VH * 0.5, Math.max(VW, VH) * 1.8, i % 3 === 0 ? 2.2 : 1.2, theme.hairline, alpha);
    }
    g.restore();

    // Large Constructivist Circle & Radial Audio Astrolabe behind shoulder/left of head
    const CCD = MODEL.circle || {};
    const circX = (CCD.x ?? 1235) + extraW * 0.85 - px * 0.35 + Math.sin(TAU * p) * 14 - sCircle * 58;
    const circY = (CCD.y ?? 740) + bgYOff - py * 0.3 + Math.cos(TAU * p) * 10 + sCircle * 28;
    const circR = (CCD.r ?? 235) + bassBoost * 14;

    // Outer thin orbital ring + beat shockwaves + 48-spoke Constructivist Radial Audio Spectrum
    g.save();
    g.translate(circX, circY);

    // Expanding concentric bass-kick shockwave rings
    if (audioActive > 0.02 && beatRipples.length > 0) {
      for (const rip of beatRipples) {
        const rr = circR + 46 + easeOutQuint(rip.prog) * 195;
        const ra = (1 - rip.prog) * rip.strength * audioActive * (isDark ? 0.72 : 0.55);
        g.strokeStyle = theme.accent;
        g.globalAlpha = ra;
        g.lineWidth = Math.max(1, 2.8 * (1 - rip.prog));
        g.beginPath();
        g.arc(0, 0, rr, 0, TAU);
        g.stroke();
      }
    }

    // 48-spoke precision Constructivist Radial Audio Ring (smoothly fades in when music plays)
    if (audioActive > 0.02) {
      const rBase = circR + 44;
      g.save();
      g.rotate(-Math.PI * 0.5 + TAU * p * 0.25);
      for (let i = 0; i < AUDIO_RING_BARS; i++) {
        const ang = (i / AUDIO_RING_BARS) * TAU;
        const amp = audioRingSmooth[i];
        const isMajor = (i % 4 === 0);
        const len = (isMajor ? 9 : 4) + amp * (isMajor ? 74 : 52);
        const c = Math.cos(ang), s = Math.sin(ang);
        const r1 = rBase;
        const r2 = rBase + len;

        g.strokeStyle = isMajor ? theme.accent : (isDark ? theme.mid : theme.primary);
        g.globalAlpha = audioActive * (isMajor ? (0.45 + amp * 0.55) : (0.28 + amp * 0.55));
        g.lineWidth = isMajor ? 3.2 : 2.0;
        g.beginPath();
        g.moveTo(c * r1, s * r1);
        g.lineTo(c * r2, s * r2);
        g.stroke();

        // Crisp 3px architectural cap dot at active peaks
        if (amp > 0.24) {
          g.fillStyle = isDark ? theme.bg : theme.ink;
          g.globalAlpha = audioActive * Math.min(1, amp * 1.15);
          g.fillRect(c * (r2 + 6) - 1.5, s * (r2 + 6) - 1.5, 3, 3);
        }
      }
      g.restore();
    }

    g.strokeStyle = theme.circleRing;
    g.globalAlpha = isDark ? 0.42 : 0.25;
    g.lineWidth = 2;
    g.beginPath();
    g.arc(0, 0, circR + 42, 0, TAU);
    g.stroke();

    // Rotating dashed outer arc
    g.rotate(TAU * p);
    g.globalAlpha = Math.min(1, (isDark ? 0.72 : 0.55) + bassBoost * 0.25);
    g.strokeStyle = theme.accent;
    g.lineWidth = 4 + bassBoost * 2.5;
    g.beginPath();
    g.arc(0, 0, circR + 54, -Math.PI * 0.65, -Math.PI * 0.15);
    g.stroke();
    g.beginPath();
    g.arc(0, 0, circR + 54, Math.PI * 0.35, Math.PI * 0.68);
    g.stroke();
    g.restore();

    // Main flat Constructivist circle (+ cached gallery moonlight atmosphere in Dark Mode)
    if (isDark) {
      g.drawImage(darkGlowCache, 0, 0, VW, VH);
    }
    g.save();
    g.beginPath();
    g.arc(circX, circY, circR, 0, TAU);
    g.fillStyle = theme.circleFill;
    g.fill();
    g.restore();

    // Per-muse emblem drawn inside the big Constructivist disc (whale, star, Q...)
    if (typeof MODEL.circleMotif === 'function') {
      g.save();
      g.beginPath();
      g.arc(circX, circY, circR, 0, TAU);
      g.clip();
      MODEL.circleMotif(g, {
        cx: circX, cy: circY, r: circR, theme, isDark, p,
        audioActive, bassBoost, midBoost, energyBoost
      });
      g.restore();
    }

    // Upgrade #1: Expanded vertical Constructivist monolith backing her LEFT white dragon horn
    // Top-left cobalt notch transforms smoothly into an architectural VU-meter bar during music!
    const blockX = 1385 + extraW - px * 0.3;
    const blockY = 205 + charYOff + Math.sin(TAU * 2 * p) * 10 - sMonolith * 54;
    g.fillStyle = theme.primary;
    g.fillRect(blockX, blockY, 215, 345);
    const monoVuH = 74 + midBoost * 155;
    g.fillStyle = theme.accent;
    g.fillRect(blockX - 10, blockY, 10, monoVuH);
    if (audioActive > 0.04) {
      g.fillStyle = theme.ink;
      g.globalAlpha = audioActive * 0.9;
      g.fillRect(blockX - 10, blockY + monoVuH + 6, 10, 5);
      g.globalAlpha = 1;
    }

    // Fine 1px Swiss architectural drafting tangent line linking the monolith & big circle
    g.save();
    const tanY = blockY + 345;
    g.strokeStyle = theme.ink;
    g.globalAlpha = isDark ? 0.28 : 0.22;
    g.lineWidth = 1.2;
    g.beginPath();
    g.moveTo(blockX - 205, tanY);
    g.lineTo(blockX + 265, tanY);
    g.moveTo(blockX, blockY - 36);
    g.lineTo(blockX, tanY + 62);
    g.stroke();
    // Crisp tiny drafting crosshair at monolith bottom-left intersection
    g.strokeStyle = theme.accent;
    g.globalAlpha = 0.85;
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(blockX - 7, tanY); g.lineTo(blockX + 7, tanY);
    g.moveTo(blockX, tanY - 7); g.lineTo(blockX, tanY + 7);
    g.stroke();
    g.restore();

    // Crucial Contrast Anchor Behind White Dragon Girl (subtly pulses in thickness on bass kicks!)
    const slabShift = Math.sin(TAU * p) * 18;
    const slabThick = (isDark ? 310 : 270) + bassBoost * 26;
    drawDiagBar(g, 1810 + extraW + slabShift - px * 0.4, 625 + charYOff - py * 0.35, 3400, slabThick, theme.slabFill, isDark ? 0.96 : 0.95);

    // Secondary crisp soft lavender/indigo broad diagonal plane behind her lower wings
    drawDiagBar(g, 1620 + extraW - slabShift * 0.6 - px * 0.25, 920 + charYOff - py * 0.2, 3200, 155 + midBoost * 12, theme.soft, 0.92);

    // Upgrade #2: Seamless 45° flowing chevron conveyor (> > >) — brightens & glides faster on mid-high rhythm!
    g.save();
    g.translate(1620 + extraW - slabShift * 0.6 - px * 0.25, 920 + charYOff - py * 0.2);
    g.rotate(-Math.PI / 4);
    const chevStep = 112;
    const chevFlow = ((((p * 6) % 1) * chevStep) + audioChevronBoost) % chevStep;
    g.strokeStyle = midBoost > 0.35 ? theme.accent : (isDark ? theme.mid : theme.primary);
    g.globalAlpha = Math.min(0.78, (isDark ? 0.26 : 0.22) + midBoost * 0.46);
    g.lineWidth = 2.4 + midBoost * 1.4;
    g.lineCap = 'square';
    g.lineJoin = 'miter';
    g.beginPath();
    for (let cx = -1500 + chevFlow; cx <= 1500; cx += chevStep) {
      g.moveTo(cx - 12, -18);
      g.lineTo(cx + 8, 0);
      g.lineTo(cx - 12, 18);
    }
    g.stroke();
    g.restore();

    // Sharp crystalline accent stripe behind wings (pulses cleanly in width on bass hits)
    drawDiagBar(g, 2005 + extraW + slabShift * 0.8 - px * 0.45, 735 + charYOff - py * 0.35, 3200, 38 + bassBoost * 20, theme.accent, 0.96);
    if (bassBoost > 0.18) {
      drawDiagBar(g, 2048 + extraW + slabShift * 0.8 - px * 0.45, 778 + charYOff - py * 0.35, 3200, 4, theme.ink, bassBoost * 0.65);
    }

    // Thin razor-sharp parallel ink/light slash across upper-right (framing left horn & head)
    drawDiagBar(g, 1740 + extraW - px * 0.35, 390 + charYOff - py * 0.3, 3000, 10, isDark ? theme.mid : theme.ink, 0.85);

    // Architectural stone/dark square + solid circle dot peeking cleanly above right wing (Yuuka motif)
    const sqX = VW - 505 - px * 0.25 + sRightBlock * 56;
    const sqY = 560 + charYOff - py * 0.2 + Math.cos(TAU * p) * 10;
    g.fillStyle = theme.stone;
    g.fillRect(sqX, sqY, 293, 286);
    g.beginPath();
    g.arc(sqX + 210, sqY + 95, 26, 0, TAU);
    g.fillStyle = theme.ink;
    g.fill();

    // Small crisp geometric floating accents around character space
    g.fillStyle = theme.accent;
    g.fillRect(1020 + extraW * 0.5 + Math.sin(TAU * 2 * p) * 10, 405 + midY, 18, 18);
    g.fillStyle = theme.primary;
    g.fillRect(1140 + extraW, VH - 330 + Math.cos(TAU * 2 * p) * 8, 92, 340);

    // 2b. Optional model-specific backdrop drawing (behind the muse)
    if (typeof MODEL.backdropExtras === 'function') {
      MODEL.backdropExtras(g, {
        theme, p, isDark, VW, VH, extraW, extraH, charYOff, midY, bgYOff,
        circX, circY, circR, audioActive, bassBoost, midBoost, energyBoost, px, py
      });
    }

    // 3. Muse portrait (pre-composed cutout, anchored flush to bottom-right)
    const pIdx = activePortraitIndex();
    if (portraitReadyFlags[pIdx]) {
      const breathY = Math.sin(TAU * 2 * p) * 7;
      const breathScale = 1 + Math.sin(TAU * 2 * p) * 0.0035;
      const drawW = ART.w * breathScale;
      const drawH = ART.h * breathScale;
      const drawX = ART.x + extraW + px * 0.55 - (drawW - ART.w) * 0.5;
      const drawY = ART.y + charYOff + breathY + py * 0.45 - (drawH - ART.h) * 0.5;

      const cache = portraitCaches[pIdx];
      g.drawImage(cache._ready ? cache : portraitImgs[pIdx], drawX, drawY, drawW, drawH);

      // 4. Refined Constructivist Focus Reticle hovering over the muse's chosen focal prop
      const RP = PORTRAITS[pIdx].reticle || MODEL.reticle || {};
      const tipX = drawX + drawW * (RP.x ?? 0.102);
      const tipY = drawY + drawH * (RP.y ?? 0.435);
      if (RP.enabled !== false) {
      const pulseCycle = (p * 4) % 1; // 4 crisp pulses per 15s loop

      g.save();
      g.translate(tipX, tipY);

      // Expanding crisp geometric diamond ripple
      const ripS = 20 + easeOutQuint(pulseCycle) * 78;
      const ripA = (1 - pulseCycle) * (isDark ? 0.85 : 0.72);
      g.strokeStyle = theme.accent;
      g.globalAlpha = ripA;
      g.lineWidth = 2.2;
      g.beginPath();
      g.moveTo(0, -ripS);
      g.lineTo(ripS, 0);
      g.lineTo(0, ripS);
      g.lineTo(-ripS, 0);
      g.closePath();
      g.stroke();

      // Slow rotating minimal geometric reticle ring
      g.globalAlpha = isDark ? 0.65 : 0.5;
      g.rotate(-TAU * p);
      g.strokeStyle = theme.ink;
      g.lineWidth = 1.6;
      const rRing = 36;
      for (let k = 0; k < 4; k++) {
        g.beginPath();
        g.arc(0, 0, rRing, k * Math.PI * 0.5 + 0.22, k * Math.PI * 0.5 + 0.85);
        g.stroke();
      }

      // Crisp central 4-point Constructivist star (flat vector, gently responds to bass beats)
      g.rotate(TAU * 3 * p);
      g.globalAlpha = 1;
      const sOut = 20 + Math.sin(TAU * 4 * p) * 2.5 + bassBoost * 9;
      const sIn = 5.5 + bassBoost * 1.4;
      fillPoly(g, [
        [0, -sOut], [sIn, -sIn], [sOut, 0], [sIn, sIn],
        [0, sOut], [-sIn, sIn], [-sOut, 0], [-sIn, -sIn]
      ], theme.accent);
      fillPoly(g, [
        [0, -sOut * 0.42], [sIn * 0.42, 0], [0, sOut * 0.42], [-sIn * 0.42, 0]
      ], isDark ? THEMES.dark.bg : THEMES.light.ink);
      g.restore();

      // Upgrade #2: 3 minimalist flat-vector diamond drifters floating along -45° from fingertip
      const drifters = [
        { offset: 0.00, perp: -24, dist: 145, size: 8.5, col: theme.accent },
        { offset: 0.34, perp: 28,  dist: 120, size: 6.5, col: theme.primary },
        { offset: 0.68, perp: -6,  dist: 165, size: 7.0, col: theme.ink }
      ];
      g.save();
      g.translate(tipX, tipY);
      g.rotate(-Math.PI / 4);
      for (const dr of drifters) {
        const dp = (p * 3 + dr.offset) % 1; // 3 full seamless cycles per 15s
        const fade = dp < 0.16 ? dp / 0.16 : (dp > 0.72 ? (1 - dp) / 0.28 : 1);
        const dx = 28 + easeOutQuint(dp) * dr.dist;
        const dy = dr.perp + Math.sin(TAU * dp) * 5;
        const ds = dr.size * (0.7 + 0.3 * fade);
        g.globalAlpha = fade * (isDark ? 0.85 : 0.72);
        fillPoly(g, [
          [dx, dy - ds], [dx + ds * 0.75, dy], [dx, dy + ds], [dx - ds * 0.75, dy]
        ], dr.col);
      }
      g.restore();
      }
    }

    // 5. Foreground Constructivist Cuts (Anchored cleanly to VH & VW — Never Covering Face or Hand!)
    const fgShift = Math.sin(TAU * p) * 10;
    g.save();
    const fgBarX = 1025 + extraW - px * 0.7;
    g.fillStyle = theme.fgCutLight;
    g.fillRect(fgBarX, VH - 230, 56, 230);
    // Crisp Yuuka-style dark anchor crossbar + hairline side trim so the vertical bar reads sharply in BOTH Light & Dark modes
    g.fillStyle = isDark ? theme.accent : theme.ink;
    g.fillRect(fgBarX, VH - 76, 56, 14);
    g.fillStyle = isDark ? theme.mid : theme.primary;
    g.fillRect(fgBarX + 54, VH - 230, 2.5, 230);

    // Crisp angled layered foreground triangle slicing bottom-right dress hem (keeps waist knots 100% clear)
    const triX = 1555 + extraW + fgShift - px * 0.8;
    fillPoly(g, [
      [triX, VH],
      [triX + 95, VH - 195],
      [triX + 315, VH]
    ], isDark ? theme.fgCutDark : theme.bg);
    // Razor-sharp accent hypotenuse + delicate parallel architectural echo hairline
    strokeLine(g,
      triX + 95, VH - 195,
      triX + 315, VH,
      theme.accent, 5
    );
    g.save();
    g.globalAlpha = isDark ? 0.52 : 0.42;
    strokeLine(g,
      triX + 109, VH - 195,
      triX + 329, VH,
      isDark ? theme.mid : theme.ink, 1.5
    );
    g.restore();

    // Signature sharp diagonal blue blade slicing across lower-right sleeve/wing edge
    drawDiagBar(g, VW - 370 - px * 0.9, VH - 175 - py * 0.5, 1400, 68, theme.accent, 0.98);
    drawDiagBar(g, VW - 315 - px * 0.95, VH - 95 - py * 0.5, 1400, 38, theme.fgCutDark, 0.96);
    drawDiagBar(g, VW - 440 - px * 0.85, VH - 260 - py * 0.45, 1050, 7, theme.ink, 0.88);

    // Subtle bottom-left framing diagonal accent bars (keeps left edge taut)
    drawDiagBar(g, 195 - px * 0.5, VH + 5, 580, 28, theme.fgCutDark, 0.95);
    drawDiagBar(g, 250 - px * 0.5, VH + 25, 560, 10, theme.accent, 0.95);
    g.restore();

    // 6. Far-Right Vertical Constructivist Sidebar (Pinned flush to right edge VW!)
    const sbW = 212;
    const sbX = VW - sbW;
    const cornerTop = VH - 410;
    // Main vertical sidebar block
    g.fillStyle = theme.sidebarBg;
    g.fillRect(sbX, 0, sbW, cornerTop);

    // Crisp accent notch strip on left edge of sidebar (doubles as sleek architectural bass VU bar during music)
    const sbNotchH = 96 + bassBoost * 150;
    const sbNotchY = 190 + midY * 0.4 + Math.sin(TAU * p) * 28 - (sbNotchH - 96) * 0.35;
    g.fillStyle = theme.accent;
    g.fillRect(sbX - 10, sbNotchY, 10, sbNotchH);
    if (audioActive > 0.04) {
      g.fillStyle = theme.ink;
      g.globalAlpha = audioActive * 0.85;
      g.fillRect(sbX - 10, sbNotchY + sbNotchH + 6, 10, 5);
      g.globalAlpha = 1;
    }

    // Mini model emblem at top of sidebar
    drawModelCrest(g, sbX + sbW * 0.5, 165, 28, theme.sidebarText, theme.accent);

    // Vertical spaced sidebar text: "—  W H I T E   D R A G O N  —"
    g.save();
    g.translate(sbX + sbW * 0.5, Math.round(cornerTop * 0.52));
    g.rotate(Math.PI / 2);
    g.font = `500 ${MODEL.sidebarFontSize || 22}px InterLocal, Arial, sans-serif`;
    g.fillStyle = theme.sidebarText;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const vText = MODEL.sidebar;
    g.fillText(vText, 0, 0);
    g.restore();

    // Right sidebar lower balance: 4-segment Constructivist micro status code bar above corner cut
    g.save();
    const codeY = cornerTop - 54;
    const codeX0 = sbX + 44;
    const segs = [
      { w: 20, col: theme.sidebarText, a: 0.38 },
      { w: 38, col: theme.accent,      a: 0.95 },
      { w: 12, col: theme.sidebarText, a: 0.78 },
      { w: 28, col: theme.mid,         a: 0.55 + midBoost * 0.4 }
    ];
    let sx = codeX0;
    for (const seg of segs) {
      g.fillStyle = seg.col;
      g.globalAlpha = Math.min(1, seg.a);
      g.fillRect(sx, codeY, seg.w, 5);
      sx += seg.w + 8;
    }
    g.fillStyle = theme.sidebarText;
    g.globalAlpha = 0.22;
    g.fillRect(codeX0, codeY + 14, 122, 1.2);
    g.restore();

    // Bottom-right corner architectural square (anchored cleanly to bottom-right of VW x VH!)
    g.fillStyle = theme.cornerBg;
    g.fillRect(sbX, cornerTop, sbW, 410);
    // Crisp dark/accent diagonal cut entering the corner square
    fillPoly(g, [
      [sbX, cornerTop],
      [VW, cornerTop],
      [sbX, cornerTop + 212]
    ], isDark ? theme.accent : theme.ink);

    g.save();
    g.textAlign = 'center';
    g.fillStyle = theme.cornerText;
    g.font = '600 26px InterLocal, Arial, sans-serif';
    g.fillText(MODEL.cornerTop || '0 1', sbX + sbW * 0.5, cornerTop + 262);
    strokeLine(g, sbX + 64, cornerTop + 282, VW - 64, cornerTop + 282, theme.accent, 2.5);
    g.font = '500 22px InterLocal, Arial, sans-serif';
    g.fillText(MODEL.cornerBottom || MODEL.name, sbX + sbW * 0.5, cornerTop + 322);
    g.restore();

    // 7. Left-Side Swiss International Typography & Micro-HUD
    // Top-left registration crosshair + vertical hairline + 3 color swatches + live phase readout
    g.save();
    const tx0 = 112;
    strokeLine(g, tx0 - 10, 68, tx0 + 10, 68, theme.ink, 2);
    strokeLine(g, tx0, 58, tx0, 78, theme.ink, 2);
    strokeLine(g, tx0, 96, tx0, 186, theme.ink, 1.5);

    // 3 small Constructivist swatches
    const swCols = [theme.primary, theme.ink, theme.accent];
    for (let i = 0; i < 3; i++) {
      g.fillStyle = swCols[i];
      g.fillRect(tx0 + 26 + i * 32, 162, 22, 22);
    }

    // Top-left telemetry: Swiss Real-Time Clock and/or Phase Readout
    const deg = Math.floor(p * 360).toString().padStart(3, '0');
    const phaseText = `PHASE ${p.toFixed(2)}  //  ${deg}°  //  ${theme.name}`;
    g.font = '500 17px InterLocal, monospace';
    g.fillStyle = theme.subText;
    if (SETTINGS.hudReadout === 'clock') {
      g.font = '600 18px InterLocal, monospace';
      g.fillStyle = theme.titlePrimary;
      g.fillText(formatSwissClock(), tx0 + 140, 179);
    } else if (SETTINGS.hudReadout === 'both') {
      g.font = '600 18px InterLocal, monospace';
      g.fillStyle = theme.titlePrimary;
      g.fillText(formatSwissClock(), tx0 + 140, 168);
      g.font = '500 13px InterLocal, monospace';
      g.fillStyle = theme.subText;
      g.fillText(phaseText, tx0 + 140, 190);
    } else {
      g.fillText(phaseText, tx0 + 140, 179);
    }
    g.restore();

    // Eyebrow
    const tyOff = midY * 0.85;
    g.save();
    g.font = '500 34px InterLocal, Arial, sans-serif';
    g.fillStyle = theme.titlePrimary;
    g.fillText(MODEL.eyebrow, 114, 386 + tyOff);
    g.restore();

    // Custom Constructivist Vector Wordmark (with staggered snap-in)
    const titleTop = MODEL.titleTop ?? 426;
    if (MODEL.titleMode === 'text') drawTextTitle(g, 114, titleTop + tyOff, theme, p, settleProg);
    else drawWordmark(g, 114, titleTop + tyOff, theme, p, settleProg);

    // Chinese Subhead
    const subheadY = titleTop + WM.h + (MODEL.titleGap ?? 84);
    g.save();
    g.font = `600 ${MODEL.cnSize || 54}px "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif`;
    g.fillStyle = theme.subText;
    g.fillText(MODEL.cn, 114, subheadY + tyOff);
    g.restore();

    // Crisp horizontal divider rule with Swiss snap-settle expansion
    const ruleY = subheadY + 44 + tyOff;
    const ruleW = (MODEL.ruleW || 686) * (1 - sRule * 0.38);
    g.fillStyle = theme.accent;
    g.fillRect(114, ruleY, ruleW, 4);
    g.fillStyle = theme.ink;
    g.fillRect(114 + sRule * 48, ruleY - 3, 92, 10);

    // Spaced English Subtitle
    g.save();
    g.font = '500 24px InterLocal, Arial, sans-serif';
    g.fillStyle = theme.titleSecondary;
    g.fillText(MODEL.subtitle, 114, ruleY + 52);
    g.restore();

    // Lower-left technical emblem + 3 micro-lines + slanted bars + 5x5 dot grid (anchored cleanly near VH)
    const botYOff = extraH * 0.88;
    drawModelCrest(g, 134, 948 + botYOff, 22, theme.ink, theme.accent);

    g.save();
    g.font = '700 16px InterLocal, Arial, sans-serif';
    g.fillStyle = theme.microText;
    g.fillText(MODEL.archive, 114, 1018 + botYOff);
    g.fillText(MODEL.modelLabel, 114, 1044 + botYOff);
    g.fillStyle = theme.titleSecondary;
    g.fillText(MODEL.tagline, 114, 1070 + botYOff);
    g.restore();

    // 3 slanted Constructivist parallelograms (exact Yuuka lower-left mark)
    const activeBar = Math.floor((p * 6) % 3);
    for (let i = 0; i < 3; i++) {
      const bx = 114 + i * 38;
      const by = 1136 + botYOff;
      const col = i === activeBar ? theme.accent : (i === 1 ? theme.ink : theme.primary);
      fillPoly(g, [
        [bx + 14, by],
        [bx + 36, by],
        [bx + 22, by + 24],
        [bx, by + 24]
      ], col);
    }

    // Minimalist Constructivist 12-band Audio Micro-Spectrum (appears smoothly beside slanted bars when music plays)
    if (audioActive > 0.02) {
      g.save();
      const eqX = 252;
      const eqBaseY = 1160 + botYOff;
      const eqW = 6;
      const eqStep = 12;
      g.globalAlpha = audioActive;
      // Subtle hairline baseline
      g.fillStyle = theme.hairline;
      g.fillRect(eqX, eqBaseY + 2, AUDIO_BARS * eqStep - 6, 1.5);
      for (let i = 0; i < AUDIO_BARS; i++) {
        const amp = audioSmoothBands[i];
        const barH = Math.max(4, Math.round(4 + amp * 34));
        const x = eqX + i * eqStep;
        g.fillStyle = i % 3 === 0 ? theme.accent : theme.primary;
        g.fillRect(x, eqBaseY - barH, eqW, barH);
        // Crisp 3px cap at peak
        g.fillStyle = theme.ink;
        g.fillRect(x, eqBaseY - barH - 4, eqW, 2.5);
      }
      g.restore();
    }

    // 5x5 Swiss Dot Matrix with subtle periodic wave (+ gentle music energy shimmer)
    g.save();
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const wave = 0.45 + 0.55 * Math.sin(TAU * 2 * p - (r + c) * 0.45);
        const audioLift = audioActive * audioSmoothBands[(r * 2 + c) % AUDIO_BARS] * 0.35;
        g.fillStyle = (audioLift > 0.16 && (r + c) % 2 === 0) ? theme.accent : theme.titleSecondary;
        g.globalAlpha = Math.min(1, 0.25 + wave * 0.55 + audioLift);
        g.beginPath();
        g.arc(120 + c * 36, 1228 + botYOff + r * 32, 3.2 + audioLift * 2.2, 0, TAU);
        g.fill();
      }
    }
    g.restore();

    // 8. Fine Swiss Exhibition Edge Rulers (batched into 2 stroke calls instead of 222!) + sliding phase cursor
    g.save();
    const rStart = 110;
    const rEnd = VW - 250;
    const rSpan = rEnd - rStart;
    g.strokeStyle = theme.ink;
    g.lineWidth = 1;
    // Major ticks
    g.globalAlpha = 0.26;
    g.beginPath();
    for (let x = rStart; x <= rEnd; x += 100) {
      g.moveTo(x, 0); g.lineTo(x, 12);
      g.moveTo(x, VH); g.lineTo(x, VH - 11);
    }
    g.stroke();
    // Minor ticks
    g.globalAlpha = 0.12;
    g.beginPath();
    for (let x = rStart; x <= rEnd; x += 20) {
      if ((x - rStart) % 100 === 0) continue;
      g.moveTo(x, 0); g.lineTo(x, 6);
      g.moveTo(x, VH); g.lineTo(x, VH - 5);
    }
    g.stroke();
    // Crisp tiny blue triangle cursor gliding seamlessly across the top ruler synced to phase
    const curX = rStart + p * rSpan;
    g.globalAlpha = 0.92;
    fillPoly(g, [
      [curX - 6, 15],
      [curX + 6, 15],
      [curX, 24]
    ], theme.accent);
    g.restore();

    // 9. Whisper-subtle fine-art exhibition edge vignette (cached radial texture)
    g.drawImage(isDark ? vigDarkCache : vigLightCache, 0, 0, VW, VH);
  }

  // Compute Constructivist 45° diagonal blade wipe between Light and Dark themes (adapts to VW + VH)
  function clipDiagonalSweep(g, progress) {
    const uMax = VW + VH;
    const cut = -200 + progress * (uMax + 400);
    g.beginPath();
    g.moveTo(-200, -200);
    g.lineTo(cut + 200, -200);
    g.lineTo(-200, cut + 200);
    g.closePath();
    g.clip();
  }

  function drawSweepBlades(g, rawT, toDark) {
    const uMax = VW + VH;
    const L = THEMES.light;
    const blades = [
      { delay: 0.00, span: 0.82, width: 240, color: toDark ? L.ink : L.bg },
      { delay: 0.09, span: 0.82, width: 390, color: toDark ? L.accent : L.primary },
      { delay: 0.18, span: 0.82, width: 155, color: toDark ? L.primary : L.accent }
    ];
    for (const b of blades) {
      const localT = clamp01((rawT - b.delay) / b.span);
      if (localT <= 0 || localT >= 1) continue;
      const e = easeInOutCubic(localT);
      const u = -500 + e * (uMax + 1000);
      const cx = u * 0.5;
      const cy = u * 0.5;
      drawDiagBar(g, cx, cy, uMax + 1200, b.width, b.color, 1);
    }
  }

  // Upgrade #4: Ultra-restrained 45° Constructivist Inverse-Shutter Scan Bar (Dark Mode highlight)
  function drawInverseShutter(g, rawT) {
    const e = easeInOutCubic(rawT);
    const uMax = VW + VH;
    const uCenter = 700 + e * (uMax - 1100);
    const cx = uCenter * 0.5;
    const cy = uCenter * 0.5;
    const mainHalf = 46;   // 92px crisp primary shutter window
    const gap = 32;
    const echoHalf = 11;   // 22px thin parallel trailing prism echo strip
    const echoOffset = mainHalf + gap + echoHalf;
    const edgeFade = rawT < 0.15 ? rawT / 0.15 : (rawT > 0.85 ? (1 - rawT) / 0.15 : 1);

    // 1A. Primary shutter strip (pure Light-Mode inverse)
    g.save();
    applyStageTransform(g);
    g.translate(cx, cy);
    g.rotate(-Math.PI / 4);
    g.beginPath();
    g.rect(-2600, -mainHalf, 5200, mainHalf * 2);
    g.clip();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.drawImage(bufLight, Math.round(14 * stageScale), 0);
    g.restore();

    // 1B. Trailing echo strip (shifted further + subtle crystalline cobalt optical prism wash)
    g.save();
    applyStageTransform(g);
    g.translate(cx, cy);
    g.rotate(-Math.PI / 4);
    g.beginPath();
    g.rect(-2600, -echoOffset - echoHalf, 5200, echoHalf * 2);
    g.clip();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.drawImage(bufLight, Math.round(28 * stageScale), 0);
    // Thin icy cobalt optical prism tint over the echo strip only
    applyStageTransform(g);
    g.translate(cx, cy);
    g.rotate(-Math.PI / 4);
    g.fillStyle = hexA(THEMES.light.accent, 0.36);
    g.fillRect(-2600, -echoOffset - echoHalf, 5200, echoHalf * 2);
    g.restore();

    // 2. Razor-sharp Constructivist laser guide rails framing both shutter strips
    g.save();
    applyStageTransform(g);
    g.translate(cx, cy);
    g.rotate(-Math.PI / 4);
    g.globalAlpha = edgeFade;
    g.fillStyle = THEMES.dark.accent;
    g.fillRect(-2600, -mainHalf - 2, 5200, 4);
    g.fillStyle = THEMES.light.bg;
    g.fillRect(-2600, mainHalf - 1.5, 5200, 3);
    g.fillStyle = THEMES.light.mid;
    g.globalAlpha = edgeFade * 0.85;
    g.fillRect(-2600, -echoOffset - echoHalf - 1.5, 5200, 2);
    g.fillRect(-2600, -echoOffset + echoHalf - 0.5, 5200, 1.5);
    g.restore();
  }

  // Master deterministic render function for any normalized phase p in [0, 1)
  function applyStageTransform(g) {
    g.setTransform(stageScale, 0, 0, stageScale, stageOx, stageOy);
  }

  function renderSweepComposite(p, rawT, toDark) {
    const e = easeInOutCubic(clamp01((rawT - 0.09) / 0.82));
    if (toDark) {
      applyStageTransform(ctxLight);
      renderPosterState(ctxLight, THEMES.light, grainLight, p, false, 1);
      applyStageTransform(ctxDark);
      renderPosterState(ctxDark, THEMES.dark, grainDark, p, true, 0);

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(bufLight, 0, 0);
      ctx.save();
      applyStageTransform(ctx);
      clipDiagonalSweep(ctx, e);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(bufDark, 0, 0);
      ctx.restore();
    } else {
      applyStageTransform(ctxDark);
      renderPosterState(ctxDark, THEMES.dark, grainDark, p, true, 1);
      applyStageTransform(ctxLight);
      renderPosterState(ctxLight, THEMES.light, grainLight, p, false, 0);

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(bufDark, 0, 0);
      ctx.save();
      applyStageTransform(ctx);
      clipDiagonalSweep(ctx, e);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(bufLight, 0, 0);
      ctx.restore();
    }
    applyStageTransform(ctx);
    drawSweepBlades(ctx, rawT, toDark);
  }

  function renderAt(phase) {
    const p = ((phase % 1) + 1) % 1;
    if (audioDemoMode) stepAudio(p);

    const tShutter = SETTINGS.inverseShutter ? smoothWindow(p, 0.64, 0.70) : 0;
    let activeThemeIsDark = false;

    // Non-auto modes: 'realtime' (07:00 Light / 19:00 Dark), 'light', 'dark'
    if (SETTINGS.themeMode === 'realtime' || SETTINGS.themeMode === 'light' || SETTINGS.themeMode === 'dark') {
      const targetDark = SETTINGS.themeMode === 'realtime'
        ? isRealtimeDarkNow()
        : (SETTINGS.themeMode === 'dark');

      if (rtSweepProg >= 0 && rtSweepProg < 1) {
        renderSweepComposite(p, rtSweepProg, rtSweepToDark);
        activeThemeIsDark = rtSweepToDark;
      } else {
        rtCurrentDark = targetDark;
        activeThemeIsDark = targetDark;
        if (targetDark) {
          if (tShutter > 0 && tShutter < 1) {
            applyStageTransform(ctxDark);
            renderPosterState(ctxDark, THEMES.dark, grainDark, p, true, rtSettleProg);
            applyStageTransform(ctxLight);
            renderPosterState(ctxLight, THEMES.light, grainLight, p, false, rtSettleProg);
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.drawImage(bufDark, 0, 0);
            drawInverseShutter(ctx, tShutter);
          } else {
            applyStageTransform(ctx);
            renderPosterState(ctx, THEMES.dark, grainDark, p, true, rtSettleProg);
          }
        } else {
          applyStageTransform(ctx);
          renderPosterState(ctx, THEMES.light, grainLight, p, false, rtSettleProg);
        }
      }
      applyStageTransform(ctx);
      drawClickRipples(ctx, activeThemeIsDark ? THEMES.dark : THEMES.light, activeThemeIsDark);
      return;
    }

    // Auto Dual-Mode 15s Seamless Sweep Loop
    const tToDark = smoothWindow(p, 0.37, 0.47);
    const tToLight = smoothWindow(p, 0.87, 0.97);

    // Staggered mechanical settle progress (0 -> 1 over 0.10 phase window = 1.5s; 1 when settled)
    const settleDark = (p >= 0.47 && p < 0.57) ? ((p - 0.47) / 0.10) : 1;
    const settleLight = (p >= 0.97 || p < 0.07)
      ? (((p >= 0.97 ? p - 0.97 : p + 0.03)) / 0.10)
      : 1;

    if (tToDark > 0 && tToDark < 1) {
      renderSweepComposite(p, tToDark, true);
      activeThemeIsDark = true;
    } else if (tToLight > 0 && tToLight < 1) {
      renderSweepComposite(p, tToLight, false);
      activeThemeIsDark = false;
    } else if (tShutter > 0 && tShutter < 1) {
      applyStageTransform(ctxDark);
      renderPosterState(ctxDark, THEMES.dark, grainDark, p, true, 1);
      applyStageTransform(ctxLight);
      renderPosterState(ctxLight, THEMES.light, grainLight, p, false, 1);

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(bufDark, 0, 0);
      drawInverseShutter(ctx, tShutter);
      activeThemeIsDark = true;
    } else if (p >= 0.47 && p <= 0.87) {
      applyStageTransform(ctx);
      renderPosterState(ctx, THEMES.dark, grainDark, p, true, settleDark);
      activeThemeIsDark = true;
    } else {
      applyStageTransform(ctx);
      renderPosterState(ctx, THEMES.light, grainLight, p, false, settleLight);
      activeThemeIsDark = false;
    }

    applyStageTransform(ctx);
    drawClickRipples(ctx, activeThemeIsDark ? THEMES.dark : THEMES.light, activeThemeIsDark);
  }

  // Expose deterministic hooks for Playwright / Edge headless 60fps MP4 rendering
  window.renderAt = renderAt;
  window.LOOP_SECONDS = LOOP_SECONDS;

  // Support URL params for quick browser testing:
  //   ?phase=0.xx | ?mode=light / ?mode=dark (freeze)
  //   ?theme=realtime / ?theme=light / ?theme=dark | ?hour=10 / ?hour=22
  //   ?clock=1 / ?clock=both | ?audio=demo | ?ripple=demo
  const params = new URLSearchParams(window.location.search);
  if (params.has('hour')) {
    const h = parseInt(params.get('hour'), 10);
    if (!Number.isNaN(h)) overrideHour = ((h % 24) + 24) % 24;
  }
  const urlTheme = params.get('theme');
  if (urlTheme === 'light' || urlTheme === 'dark' || urlTheme === 'realtime') {
    SETTINGS.themeMode = urlTheme;
    rtCurrentDark = urlTheme === 'realtime' ? isRealtimeDarkNow() : (urlTheme === 'dark');
  }
  if (params.get('clock') === '1' || params.get('clock') === 'true') {
    SETTINGS.hudReadout = 'clock';
  } else if (params.get('clock') === 'both') {
    SETTINGS.hudReadout = 'both';
  }
  if (params.get('audio') === 'demo') {
    audioDemoMode = true;
    audioActive = 1;
  }
  if (params.get('ripple') === 'demo') {
    clickRipples.push({ x: 870, y: 880, prog: 0.34 });
  }
  if (params.has('char')) {
    const cv = parseInt(params.get('char'), 10);
    if (!Number.isNaN(cv)) SETTINGS.characterVariant = Math.max(0, Math.min(PORTRAITS.length - 1, cv));
  }
  if (params.has('fps')) {
    const f = parseInt(params.get('fps'), 10);
    if (!Number.isNaN(f) && f >= 15) SETTINGS.maxFps = Math.min(240, f);
  }

  let frozenPhase = null;
  if (params.has('phase')) {
    frozenPhase = parseFloat(params.get('phase')) || 0;
  } else if (params.get('mode') === 'light') {
    frozenPhase = 0.12;
  } else if (params.get('mode') === 'dark') {
    frozenPhase = 0.65;
  }

  // Live animation loop with drift-free FPS limiter (default 60fps; user-configurable 15-180fps)
  let lastTime = null;
  let lastRenderTime = null;
  let accumPhase = 0;
  function tick(now) {
    requestAnimationFrame(tick);
    if (document.hidden) {
      lastTime = null;
      lastRenderTime = null;
      return;
    }

    // Strict frame-rate pacing so 144Hz/180Hz/240Hz monitors never over-render beyond SETTINGS.maxFps!
    const targetFps = Math.max(15, Math.min(240, SETTINGS.maxFps || 60));
    const minInterval = 1000 / targetFps;
    if (lastRenderTime !== null) {
      const sinceLast = now - lastRenderTime;
      if (sinceLast < minInterval - 0.6) return;
      // Keep steady cadence without spiral drift
      lastRenderTime = sinceLast > minInterval * 2.5 ? now : (now - (sinceLast % minInterval));
    } else {
      lastRenderTime = now;
    }

    if (lastTime === null) lastTime = now;
    const dt = Math.min(0.1, (now - lastTime) / 1000);
    lastTime = now;

    // Frame-rate independent smooth mouse parallax damping
    const mEase = smoothRate(0.06, dt);
    mouseX += (mouseTargetX - mouseX) * mEase;
    mouseY += (mouseTargetY - mouseY) * mEase;

    // Real-time day/night crossing check (07:00 <-> 19:00 triggers smooth 45° blade sweep!)
    if (SETTINGS.themeMode === 'realtime' && rtSweepProg < 0) {
      const wantDark = isRealtimeDarkNow();
      if (wantDark !== rtCurrentDark) {
        triggerThemeSweep(wantDark);
      }
    }
    if (rtSweepProg >= 0) {
      rtSweepProg += dt / 1.35;
      if (rtSweepProg >= 1) {
        rtSweepProg = -1;
        rtCurrentDark = rtSweepToDark;
        rtSettleProg = 0;
      }
    } else if (rtSettleProg < 1) {
      rtSettleProg = Math.min(1, rtSettleProg + dt / 1.4);
    }

    // Advance desktop click ripples smoothly
    for (let i = clickRipples.length - 1; i >= 0; i--) {
      clickRipples[i].prog += dt / 0.85;
      if (clickRipples[i].prog >= 1) clickRipples.splice(i, 1);
    }

    accumPhase = (accumPhase + (dt / LOOP_SECONDS) * SETTINGS.animSpeed) % 1;
    stepAudio(accumPhase, dt);
    renderAt(accumPhase);
  }

  // Ensure local font is loaded before first render
  fitStage();
  const boot = () => {
    fitStage();
    if (frozenPhase !== null) {
      renderAt(frozenPhase);
    } else {
      requestAnimationFrame(tick);
    }
  };

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(boot);
  } else {
    boot();
  }
})();
