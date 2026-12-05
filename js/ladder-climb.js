/**
 * CARE OS AI — Video-Matched Ladder Climbing Engine (Original Mr.Doc Sprite)
 * ============================================================================
 *
 * Uses Mr.Doc's EXACT sprite (`assets/b_back.png`) split into 6 articulated
 * sprite layers (Head, Torso, Left Arm, Right Arm, Left Leg, Right Leg) so the
 * character NEVER changes appearance while climbing!
 *
 * Motion matched to the reference climbing video (00:00–00:06):
 *   • CLIMBING DOWN: stepping leg reaches down to the next rung while the
 *     planted leg bends to hold weight; once planted, body lowers onto that rung
 *     with alternating hand grips on the rails.
 *   • CLIMBING UP: stepping leg lifts/bends onto the upper rung while the
 *     opposite arm reaches up to grip the higher rail; once planted, leg extends
 *     and body rises by one rung.
 */

(function () {
  'use strict';

  /* ─── state & adjustable preferences ──────────────── */
  const LADDER_PREFS_KEY = 'careos_ladder_prefs';
  const SPEED_MULTIPLIERS = { slow: 1.45, normal: 1.0, fast: 0.52 };

  function loadLadderPrefs() {
    const legacyEnabled = localStorage.getItem('careos_ladder_climb') !== 'false';
    const defaults = { mode: legacyEnabled ? 'full' : 'off', speed: 'normal', side: 'right' };
    try {
      const raw = localStorage.getItem(LADDER_PREFS_KEY);
      if (!raw) return defaults;
      return { ...defaults, ...JSON.parse(raw) };
    } catch (e) {
      return defaults;
    }
  }

  let ladderPrefs     = loadLadderPrefs();
  let ladderEnabled   = ladderPrefs.mode !== 'off';
  let isClimbing      = false;
  let activeClimberEl = null;
  let activeLadderEl  = null;

  function saveLadderPrefs() {
    ladderEnabled = ladderPrefs.mode !== 'off';
    localStorage.setItem('careos_ladder_climb', ladderEnabled ? 'true' : 'false');
    try { localStorage.setItem(LADDER_PREFS_KEY, JSON.stringify(ladderPrefs)); } catch (e) {}
  }

  function getSpeedFactor() {
    const modeBoost = ladderPrefs.mode === 'quick' ? 0.65 : 1.0;
    const speedMul = SPEED_MULTIPLIERS[ladderPrefs.speed] || 1.0;
    return modeBoost * speedMul;
  }

  /* ─── utils ──────────────────────────────────────── */
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const lerp  = (a, b, t) => a + (b - a) * t;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const smoothstep = t => {
    const c = clamp(t, 0, 1);
    return c * c * (3 - 2 * c);
  };

  function truncateText(str, max) {
    return !str ? '' : str.length > max ? str.slice(0, max) + '…' : str;
  }

  function setStageVisibility(visible) {
    const s = document.getElementById('mrdoc-stage-container');
    if (!s) return;
    s.style.opacity    = visible ? '1' : '0.15';
    s.style.transition = 'opacity 0.3s ease';
  }

  /* ─── articulated original b_back.png rig ────────── */
  function buildSpriteClimberRig() {
    const handSvg = `
      <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
        <path d="M5,11 C3.5,8 4.5,4.5 7.5,4 L13.5,4 C16,4.5 17,7.5 15.5,11.5 C14.5,14.5 11.5,16 8.5,15.5 C6.5,15 5.5,13 5,11 Z"
              fill="#fbd3bd" stroke="#47352b" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M7.5,4.5 L7.5,9.5 M10.5,4.2 L10.5,9.5 M13.2,4.8 L13.2,9.5"
              fill="none" stroke="#8a6250" stroke-width="1.2" stroke-linecap="round"/>
      </svg>`;
    return `
      <div class="climber-rig pose-climb on" aria-hidden="true">
        <div class="climber-rig-root" id="climb-root">
          <img src="assets/b_back.png" class="climber-part part-leg-l" id="climb-leg-l" alt="">
          <img src="assets/b_back.png" class="climber-part part-leg-r" id="climb-leg-r" alt="">
          <img src="assets/b_back.png" class="climber-part part-torso" id="climb-torso" alt="">
          <img src="assets/b_back.png" class="climber-part part-arm-l" id="climb-arm-l" alt="">
          <img src="assets/b_back.png" class="climber-part part-arm-r" id="climb-arm-r" alt="">
          <img src="assets/b_back.png" class="climber-part part-head"  id="climb-head"  alt="Mr.Doc climbing">
          <div class="climber-rail-hand hand-l" id="climb-hand-l">${handSvg}</div>
          <div class="climber-rail-hand hand-r" id="climb-hand-r">${handSvg}</div>
        </div>
      </div>`;
  }

  /* ─── sprite & pose helpers ──────────────────────── */
  function setClimberPose(poseKey) {
    if (!activeClimberEl) return;
    activeClimberEl.querySelectorAll('.climber-sprite-body .climber-img, .climber-sprite-body .climber-rig')
      .forEach(el => el.classList.toggle('on', el.classList.contains(`pose-${poseKey}`)));

    // Separate front head overlay only for front/explain/side poses
    const hw = activeClimberEl.querySelector('.climber-sprite-head');
    if (hw) hw.style.display = (poseKey === 'back' || poseKey === 'climb') ? 'none' : 'block';
  }

  function setClimberHead(headKey) {
    if (!activeClimberEl) return;
    activeClimberEl.querySelectorAll('.climber-sprite-head .climber-head-img').forEach(img =>
      img.classList.toggle('on', img.classList.contains(`head-${headKey}`))
    );
  }

  /* ─── apply 60fps limb transforms to b_back.png parts ── */
  function applyClimbLimbPose(p) {
    if (!activeClimberEl) return;
    const get = id => activeClimberEl.querySelector(`#${id}`);
    const root  = get('climb-root');
    const torso = get('climb-torso');
    const head  = get('climb-head');
    const armL  = get('climb-arm-l');
    const armR  = get('climb-arm-r');
    const legL  = get('climb-leg-l');
    const legR  = get('climb-leg-r');
    const handL = get('climb-hand-l');
    const handR = get('climb-hand-r');

    if (root)  root.style.transform  = `translate(${p.shiftX.toFixed(1)}px, ${p.bobY.toFixed(1)}px) rotate(${p.leanDeg.toFixed(1)}deg)`;
    if (torso) torso.style.transform = `scaleY(${p.torsoScaleY.toFixed(3)})`;
    if (head)  head.style.transform  = `translateY(${p.headY.toFixed(1)}px) rotate(${p.headRot.toFixed(1)}deg)`;
    if (armL)  armL.style.transform  = `translateY(${p.armLY.toFixed(1)}px) rotate(${p.armLRot.toFixed(1)}deg)`;
    if (armR)  armR.style.transform  = `translateY(${p.armRY.toFixed(1)}px) rotate(${p.armRRot.toFixed(1)}deg)`;
    if (legL)  legL.style.transform  = `translateY(${p.legLY.toFixed(1)}px) scaleY(${p.legLScale.toFixed(3)}) rotate(${p.legLRot.toFixed(1)}deg)`;
    if (legR)  legR.style.transform  = `translateY(${p.legRY.toFixed(1)}px) scaleY(${p.legRScale.toFixed(3)}) rotate(${p.legRRot.toFixed(1)}deg)`;
    if (handL) handL.style.transform = `translate(${p.handLX.toFixed(1)}px, ${p.handLY.toFixed(1)}px) scale(${p.handLScale.toFixed(2)})`;
    if (handR) handR.style.transform = `scaleX(-1) translate(${(-p.handRX).toFixed(1)}px, ${p.handRY.toFixed(1)}px) scale(${p.handRScale.toFixed(2)})`;
  }

  function getNeutralClimbPose(dir) {
    return {
      shiftX: 0,
      bobY: 0,
      leanDeg: 0,
      torsoScaleY: 1,
      headY: dir === 'down' ? 1.5 : -1.5,
      headRot: 0,
      // Arms angled outward-and-upward to meet the left & right ladder rails
      armLY: -2, armLRot: 94,
      armRY: -2, armRRot: -94,
      handLX: 0, handLY: 0, handLScale: 1,
      handRX: 0, handRY: 0, handRScale: 1,
      legLY: 0,  legLScale: 1, legLRot: 0,
      legRY: 0,  legRScale: 1, legRRot: 0
    };
  }

  /* ─── single rung step animation (60fps rAF) ────── */
  function animateRungStep({ direction, side, fromY, toY, durationMs, ladderH, allRungs }) {
    return new Promise(resolve => {
      const startTime = performance.now();
      let rungLit = false;

      function frame(now) {
        if (!isClimbing || !activeClimberEl) { resolve(); return; }

        const t = clamp((now - startTime) / durationMs, 0, 1);
        const s = side === 'L' ? 1 : -1;
        let currentY = fromY;
        const p = getNeutralClimbPose(direction);

        if (direction === 'up') {
          /*
           * ASCENDING (Video 00:00–00:02):
           *   Phase 1 (0..0.45): Stepping leg lifts/bends onto upper rung while
           *                      opposite arm reaches up to higher rung.
           *   Phase 2 (0.45..0.92): Planted leg pushes straight & arm pulls body up.
           */
          const liftCurve  = t < 0.45 ? smoothstep(t / 0.45) : 1 - smoothstep((t - 0.45) / 0.50);
          const climbCurve = t < 0.42 ? 0 : smoothstep((t - 0.42) / 0.50);

          currentY = lerp(fromY, toY, climbCurve);

          const stepLegY     = -lerp(0, 8.5, liftCurve);
          const stepLegScale = lerp(1, 0.84, liftCurve);
          const stepLegRot   = s * lerp(0, 9, liftCurve);
          const holdLegY     = -lerp(2, 0, climbCurve);
          const holdLegScale = lerp(0.95, 1, climbCurve);

          if (side === 'L') {
            p.legLY = stepLegY; p.legLScale = stepLegScale; p.legLRot = stepLegRot;
            p.legRY = holdLegY; p.legRScale = holdLegScale;
            // Contralateral: Right arm & hand reach up the right rail, Left arm & hand pull down
            p.armRY      = -lerp(2, 9, liftCurve);
            p.armRRot    = -lerp(92, 114, liftCurve) + lerp(0, 16, climbCurve);
            p.handRY     = -lerp(0, 12, liftCurve) + lerp(0, 10, climbCurve);
            p.handRScale = lerp(1, 1.08, liftCurve * (1 - climbCurve));
            p.armLY      = lerp(-3, 3, climbCurve);
            p.armLRot    = lerp(98, 78, climbCurve);
            p.handLY     = lerp(-2, 6, climbCurve);
          } else {
            p.legRY = stepLegY; p.legRScale = stepLegScale; p.legRRot = stepLegRot;
            p.legLY = holdLegY; p.legLScale = holdLegScale;
            p.armLY      = -lerp(2, 9, liftCurve);
            p.armLRot    = lerp(92, 114, liftCurve) - lerp(0, 16, climbCurve);
            p.handLY     = -lerp(0, 12, liftCurve) + lerp(0, 10, climbCurve);
            p.handLScale = lerp(1, 1.08, liftCurve * (1 - climbCurve));
            p.armRY      = lerp(-3, 3, climbCurve);
            p.armRRot    = -lerp(98, 78, climbCurve);
            p.handRY     = lerp(-2, 6, climbCurve);
          }

          p.shiftX      = -s * 3.0 * Math.sin(t * Math.PI);
          p.leanDeg     = -s * 3.8 * Math.sin(t * Math.PI);
          p.bobY        = -2.0 * Math.sin(t * Math.PI);
          p.torsoScaleY = 1 + 0.025 * Math.sin(t * Math.PI);
          p.headY       = -1.5 - 1.5 * liftCurve;
          p.headRot     = -s * 3.5 * liftCurve;

        } else {
          /*
           * DESCENDING (Video 00:03–00:06):
           *   Phase 1 (0..0.45): Stepping leg reaches DOWN to lower rung while
           *                      planted leg bends to support weight.
           *   Phase 2 (0.45..0.90): Body lowers smoothly onto planted lower foot
           *                         with subtle settle compression.
           */
          const reachCurve = t < 0.45 ? smoothstep(t / 0.45) : 1 - smoothstep((t - 0.45) / 0.48);
          const dropCurve  = t < 0.42 ? 0 : smoothstep((t - 0.42) / 0.48);
          const settleJolt = t > 0.84 ? Math.sin(((t - 0.84) / 0.16) * Math.PI) * 2.0 : 0;

          currentY = lerp(fromY, toY, dropCurve);

          const stepLegY     = lerp(0, 5.5, reachCurve);
          const stepLegScale = lerp(1, 1.05, reachCurve);
          const stepLegRot   = -s * lerp(0, 6, reachCurve);
          const holdLegY     = -lerp(0, 4.5, reachCurve);
          const holdLegScale = lerp(1, 0.88, reachCurve);

          if (side === 'L') {
            p.legLY = stepLegY; p.legLScale = stepLegScale; p.legLRot = stepLegRot;
            p.legRY = holdLegY; p.legRScale = holdLegScale;
            // Right arm & hand hold upper rail while lowering, Left arm & hand step down
            p.armRY      = lerp(-4, 2, dropCurve);
            p.armRRot    = -lerp(104, 82, dropCurve);
            p.handRY     = lerp(-6, 4, dropCurve);
            p.armLY      = lerp(2, -5, reachCurve);
            p.armLRot    = lerp(84, 106, reachCurve);
            p.handLY     = lerp(6, -4, reachCurve);
            p.handLScale = lerp(1, 1.06, reachCurve);
          } else {
            p.legRY = stepLegY; p.legRScale = stepLegScale; p.legRRot = stepLegRot;
            p.legLY = holdLegY; p.legLScale = holdLegScale;
            p.armLY      = lerp(-4, 2, dropCurve);
            p.armLRot    = lerp(104, 82, dropCurve);
            p.handLY     = lerp(-6, 4, dropCurve);
            p.armRY      = lerp(2, -5, reachCurve);
            p.armRRot    = -lerp(84, 106, reachCurve);
            p.handRY     = lerp(6, -4, reachCurve);
            p.handRScale = lerp(1, 1.06, reachCurve);
          }

          p.shiftX      = -s * 3.2 * Math.sin(t * Math.PI);
          p.leanDeg     = -s * 4.0 * Math.sin(t * Math.PI);
          p.bobY        = settleJolt;
          p.torsoScaleY = 1 - 0.02 * (t > 0.84 ? Math.sin(((t - 0.84) / 0.16) * Math.PI) : 0);
          p.headY       = 1.5 + 1.5 * reachCurve;
          p.headRot     = s * 3.0 * reachCurve;
        }

        activeClimberEl.style.transform = `translateY(${currentY.toFixed(1)}px)`;
        applyClimbLimbPose(p);

        const depthFrac = clamp(currentY / (ladderH || 1), 0, 1);
        const blur  = Math.round(8 + depthFrac * 20);
        const alpha = (0.28 + depthFrac * 0.25).toFixed(2);
        activeClimberEl.style.filter = `drop-shadow(0 ${blur}px ${blur * 2}px rgba(15,23,42,${alpha}))`;

        if (!rungLit && t >= 0.48) {
          rungLit = true;
          const rungIdx = clamp(Math.floor((currentY / (ladderH || 1)) * allRungs.length), 0, allRungs.length - 1);
          const r = allRungs[rungIdx];
          if (r) {
            r.classList.add('rung-active');
            setTimeout(() => r.classList.remove('rung-active'), 180);
          }
        }

        if (t < 1) requestAnimationFrame(frame);
        else resolve();
      }

      requestAnimationFrame(frame);
    });
  }

  /* ─── full rung-by-rung climb loop ───────────────── */
  async function realisticClimb(direction, fromPx, toPx, ladderH, allRungs) {
    if (!activeClimberEl || !isClimbing) return;

    const dist = Math.abs(toPx - fromPx);
    const rungSpacing = 28;
    const totalSteps = Math.max(3, Math.round(dist / rungSpacing));

    for (let step = 0; step < totalSteps; step++) {
      if (!isClimbing) break;

      const stepFrom = lerp(fromPx, toPx, step / totalSteps);
      const stepTo   = lerp(fromPx, toPx, (step + 1) / totalSteps);
      const side     = (step % 2 === 0) ? 'L' : 'R';

      const isEdge = (step === 0 || step === totalSteps - 1);
      const baseMs = (direction === 'down' ? 320 : 240) * getSpeedFactor();
      const durMs  = Math.max(80, Math.round(isEdge ? baseMs * 1.15 : baseMs));

      await animateRungStep({
        direction,
        side,
        fromY: stepFrom,
        toY: stepTo,
        durationMs: durMs,
        ladderH,
        allRungs
      });

      if (isClimbing && step < totalSteps - 1) {
        await sleep(direction === 'down' ? 35 : 20);
      }
    }

    if (activeClimberEl) {
      activeClimberEl.style.transform = `translateY(${Math.round(toPx)}px)`;
      applyClimbLimbPose(getNeutralClimbPose(direction));
    }
  }

  /* ─── lip-sync ticker ────────────────────────────── */
  function startLipSync() {
    const ph = ['say-a', 'say-b', 'say-c', 'say-a', 'happy'];
    let i = 0;
    return setInterval(() => setClimberHead(ph[i++ % ph.length]), 130);
  }
  function stopLipSync(id) {
    if (id) clearInterval(id);
    setClimberHead('happy');
  }

  /* ─── public preferences & toggle ────────────────── */
  function setLadderClimbEnabled(val) {
    ladderPrefs.mode = val ? (ladderPrefs.mode === 'off' ? 'full' : ladderPrefs.mode) : 'off';
    saveLadderPrefs();
    updateLadderToggleButton();
  }

  function setPreferences(patch) {
    ladderPrefs = { ...ladderPrefs, ...patch };
    saveLadderPrefs();
    updateLadderToggleButton();
  }

  function updateLadderToggleButton() {
    const btn = document.getElementById('ladder-toggle-btn');
    if (btn) {
      btn.classList.toggle('active', ladderEnabled);
      btn.title = ladderEnabled ? `Ladder Climbing: ${ladderPrefs.mode} (${ladderPrefs.speed})` : 'Ladder Climbing Off';
      btn.innerHTML = `
        <span class="ladder-icon">🪜</span>
        <span class="ladder-label">${ladderEnabled ? (ladderPrefs.mode === 'quick' ? 'Ladder: QUICK' : 'Ladder: ON') : 'Ladder: OFF'}</span>`;
    }
    const modeSel = document.getElementById('ladder-mode-select');
    if (modeSel) modeSel.value = ladderPrefs.mode;
    const speedSel = document.getElementById('ladder-speed-select');
    if (speedSel) speedSel.value = ladderPrefs.speed;
    const sideSel = document.getElementById('ladder-side-select');
    if (sideSel) sideSel.value = ladderPrefs.side;
  }

  /* ═══════════════════════════════════════════════
     MAIN CHOREOGRAPHY
  ═══════════════════════════════════════════════ */
  async function performLadderChoreography(userMsgEl, userText, fetchAnswerFn, onStartStreaming) {
    if (!ladderEnabled || !userMsgEl) {
      const r = await fetchAnswerFn();
      if (onStartStreaming) await onStartStreaming(r.answer, r.mood);
      return r;
    }
    if (isClimbing) {
      const r = await fetchAnswerFn();
      if (onStartStreaming) await onStartStreaming(r.answer, r.mood);
      return r;
    }
    isClimbing = true;

    const chatPanel = document.querySelector('.ai-chat-panel');
    if (!chatPanel) {
      isClimbing = false;
      const r = await fetchAnswerFn();
      if (onStartStreaming) await onStartStreaming(r.answer, r.mood);
      return r;
    }

    userMsgEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    await sleep(340);

    const panelRect  = chatPanel.getBoundingClientRect();
    const msgRect    = userMsgEl.getBoundingClientRect();
    const headerEl   = chatPanel.querySelector('.ai-chat-header');
    const headerH    = headerEl ? headerEl.offsetHeight : 64;

    const ladderTop    = headerH;
    const msgCentreY   = Math.round(msgRect.top - panelRect.top + msgRect.height / 2);
    const ladderBottom = Math.max(ladderTop + 135, Math.min(msgCentreY, panelRect.height - 20));
    const ladderH      = ladderBottom - ladderTop;

    const rungSpacing = 28;
    const rungCount   = Math.max(3, Math.floor(ladderH / rungSpacing));
    let rungsHtml = '';
    for (let i = 0; i < rungCount; i++) {
      rungsHtml += `<div class="ladder-rung" style="top:${i * rungSpacing + 22}px;"></div>`;
    }

    const ladderOverlay = document.createElement('div');
    const isLeftSide = ladderPrefs.side === 'left';
    ladderOverlay.className = 'mrdoc-ladder-system' + (isLeftSide ? ' side-left' : '');
    ladderOverlay.id = 'active-ladder-system';
    ladderOverlay.style.cssText = `
      position:absolute; top:${ladderTop}px; left:0; right:0;
      height:${ladderH}px; bottom:auto; pointer-events:none; z-index:80;`;
    activeLadderEl = ladderOverlay;

    const sidePos = isLeftSide ? 'left:28px;' : 'right:28px;';
    const actorPos = isLeftSide ? 'left:20px;' : 'right:20px;';
    const multi = window.CopilotMultilingual;
    const effLang = multi ? multi.resolveEffectiveLang(userText) : (window.selectedLang || 'en-US');
    const uiLabels = multi ? multi.getUiLabels(effLang) : {
      reading: 'Reading question…',
      youAsked: 'You asked:',
      analyzing: 'Analyzing CARE OS records…',
      hereIs: 'Here is what the records show:'
    };
    const autoRead = (multi && multi.prefs && multi.prefs.autoRead) || 'both';

    ladderOverlay.innerHTML = `
      <div class="ladder-structure" style="height:${ladderH}px;top:0;position:absolute;${sidePos}">
        <div class="ladder-ceiling-dock">
          <span class="ladder-dock-led" title="Catwalk Dock Deployed"></span>
        </div>
        <div class="ladder-rail rail-left"></div>
        <div class="ladder-rail rail-right"></div>
        <div class="ladder-rungs-track">${rungsHtml}</div>
        <div class="ladder-base-plate">
          <div class="rubber-foot foot-left"></div>
          <div class="rubber-foot foot-right"></div>
        </div>
      </div>
      <div class="mrdoc-climber-actor" id="ladder-climber-actor"
           style="top:0;${actorPos}position:absolute;transform:translateY(0px);">
        <div class="climber-cast-shadow" aria-hidden="true"></div>
        <div class="climber-body-wrap" id="climber-body-wrap">
          <div class="climber-sprite-body">
            ${buildSpriteClimberRig()}
            <img src="assets/b_back.png"   class="climber-img pose-back"    alt="Back">
            <img src="assets/b_b_left.png" class="climber-img pose-side"    alt="Turn">
            <img src="assets/b_b_open.png" class="climber-img pose-front"   alt="Front">
            <img src="assets/b_b_wide.png" class="climber-img pose-explain" alt="Explain">
          </div>
          <div class="climber-sprite-head" style="display:none;">
            <img src="assets/h_happy.png"  class="climber-head-img head-happy on" alt="Smile">
            <img src="assets/h_gaze.png"   class="climber-head-img head-gaze"     alt="Gaze">
            <img src="assets/h_say_a.png"  class="climber-head-img head-say-a"    alt="A">
            <img src="assets/h_say_b.png"  class="climber-head-img head-say-b"    alt="B">
            <img src="assets/h_say_c.png"  class="climber-head-img head-say-c"    alt="C">
          </div>
        </div>
        <div class="climber-speech-bubble" id="climber-speech-bubble">
          <span class="bubble-tail"></span>
          <span class="bubble-text">${uiLabels.reading}</span>
        </div>
      </div>`;

    chatPanel.appendChild(ladderOverlay);
    activeClimberEl = ladderOverlay.querySelector('#ladder-climber-actor');

    const structure = ladderOverlay.querySelector('.ladder-structure');
    structure.classList.add('telescoping-in');
    setStageVisibility(false);
    applyClimbLimbPose(getNeutralClimbPose('down'));
    await sleep(Math.round(550 * getSpeedFactor()));

    // 1. CLIMB DOWN rung-by-rung using original Mr.Doc b_back.png rig
    activeClimberEl.classList.add('descending');
    setClimberPose('climb');
    const allRungs   = ladderOverlay.querySelectorAll('.ladder-rung');
    const climberH   = activeClimberEl.offsetHeight || 122;
    const finalDownY = Math.max(0, ladderH - climberH - 6);

    await realisticClimb('down', 0, finalDownY, ladderH, allRungs);
    activeClimberEl.classList.remove('descending');

    const bodyWrap = ladderOverlay.querySelector('#climber-body-wrap');
    if (bodyWrap) {
      bodyWrap.classList.add('arrival-bounce');
      await sleep(Math.round(320 * getSpeedFactor()));
      bodyWrap.classList.remove('arrival-bounce');
    }

    // 2. Pivot to face the user's message
    if (bodyWrap) bodyWrap.classList.add('turning-to-front');
    setClimberPose('side');
    await sleep(150);
    setClimberPose('front');
    setClimberHead('happy');
    await sleep(180);
    if (bodyWrap) bodyWrap.classList.remove('turning-to-front');

    // 3. Inspect message & read question aloud (if enabled)
    userMsgEl.classList.add('mrdoc-inspecting');
    const badge = document.createElement('div');
    badge.className = 'inspecting-badge';
    badge.innerHTML = `<span>⚡</span> ${uiLabels.reading}`;
    userMsgEl.appendChild(badge);

    const speechBubble = ladderOverlay.querySelector('#climber-speech-bubble');
    if (speechBubble) {
      speechBubble.querySelector('.bubble-text').textContent = `"${truncateText(userText, 45)}"`;
      speechBubble.classList.add('visible');
    }

    const answerPromise = fetchAnswerFn();

    if ((autoRead === 'both' || autoRead === 'question') && isClimbing) {
      const qLip = startLipSync();
      const qText = `${uiLabels.youAsked} ${userText}`;
      if (multi && multi.speakAsync) {
        await multi.speakAsync(qText, 'speak', effLang);
      } else {
        if (window.speak) window.speak(qText, 'speak');
        await sleep(Math.min(2600, Math.max(1200, userText.length * 40)));
      }
      stopLipSync(qLip);
    } else {
      await sleep(Math.round(900 * getSpeedFactor()));
    }

    // 4. Analyze & deliver answer at the chat
    setClimberHead('gaze');
    if (speechBubble) speechBubble.querySelector('.bubble-text').textContent = uiLabels.analyzing;

    const { answer, mood } = await answerPromise;
    if (!isClimbing) return { answer, mood };
    await sleep(260);

    setClimberPose('explain');
    setClimberHead('say-a');
    if (speechBubble) speechBubble.querySelector('.bubble-text').textContent = uiLabels.hereIs;

    badge.remove();
    userMsgEl.classList.remove('mrdoc-inspecting');

    if (onStartStreaming) await onStartStreaming(answer, mood);

    // 5. Read the response aloud at the chat before climbing back up!
    if ((autoRead === 'both' || autoRead === 'answer') && isClimbing) {
      const plainAnswer = multi ? multi.translateAnswer ? answer : answer : answer;
      if (speechBubble) {
        speechBubble.querySelector('.bubble-text').textContent = truncateText(
          String(plainAnswer || '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim(),
          56
        );
      }
      const aLip = startLipSync();
      if (multi && multi.speakAsync) {
        const snippetToRead = ladderPrefs.mode === 'quick'
          ? (window.aiSpeechSnippet ? window.aiSpeechSnippet(answer) : answer)
          : answer;
        await multi.speakAsync(snippetToRead, mood || 'speak', effLang);
      } else if (window.speak) {
        window.speak(window.aiSpeechSnippet ? window.aiSpeechSnippet(answer) : answer, mood || 'speak');
        await sleep(2200);
      }
      stopLipSync(aLip);
    } else {
      await sleep(Math.round(700 * getSpeedFactor()));
    }

    if (!isClimbing) return { answer, mood };

    // 5. Pivot back to ladder
    if (speechBubble) speechBubble.classList.remove('visible');
    if (bodyWrap) bodyWrap.classList.add('turning-to-back');
    setClimberPose('side');
    await sleep(160);
    setClimberPose('climb');
    applyClimbLimbPose(getNeutralClimbPose('up'));
    await sleep(180);
    if (bodyWrap) bodyWrap.classList.remove('turning-to-back');

    // 6. CLIMB UP rung-by-rung
    activeClimberEl.classList.add('ascending');
    await realisticClimb('up', finalDownY, 0, ladderH, allRungs);
    activeClimberEl.classList.remove('ascending');

    if (bodyWrap) {
      bodyWrap.classList.add('dock-bounce');
      await sleep(320);
      bodyWrap.classList.remove('dock-bounce');
    }

    // 7. Retract ladder UP
    structure.classList.remove('telescoping-in');
    structure.classList.add('telescoping-out');
    await sleep(480);

    ladderOverlay.remove();
    activeLadderEl  = null;
    activeClimberEl = null;
    isClimbing      = false;

    setStageVisibility(true);
    if (window.setEmotion) window.setEmotion(mood || 'happy', 3000);

    return { answer, mood };
  }

  /* ─── emergency skip ─────────────────────────────── */
  function skipClimb() {
    if (!isClimbing) return;
    isClimbing = false;
    if (window.CopilotMultilingual) window.CopilotMultilingual.stopSpeaking();
    if (activeLadderEl) activeLadderEl.remove();
    activeLadderEl  = null;
    activeClimberEl = null;
    setStageVisibility(true);
  }

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isClimbing) skipClimb();
  });

  window.LadderClimb = {
    perform: performLadderChoreography,
    get isEnabled() { return ladderEnabled; },
    get prefs() { return ladderPrefs; },
    setEnabled: setLadderClimbEnabled,
    setPreferences: setPreferences,
    skip: skipClimb,
    updateToggleButton: updateLadderToggleButton
  };
})();
