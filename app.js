/**
 * Pearl Garden (v2) — Tactile Physics & Interactive Invitation Engine
 * - Multi-segment Verlet rope physics Pearl Curtain with tied-back silk bows & pre-rendered pearl sprites
 * - Procedural Web Audio crystalline pearl chime & soft envelope/seal foley
 * - Scratch-to-reveal couple photo with live pearl-dust & gold sparkle particles
 * - Damped pendulum physics silk dress-code swatches
 * - Hanging silk-cord programme tags, 3D botanical-lined envelope, .ics export & fluttering petal RSVP
 */
(function () {
  "use strict";

  const CFG = window.INVITATION_CONFIG;
  if (!CFG) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Prevent browser scroll-restoration from trapping the user mid-page behind a locked curtain on refresh
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }

  function resetScrollToTopInstant() {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
    requestAnimationFrame(() => {
      root.style.scrollBehavior = prev;
    });
  }

  resetScrollToTopInstant();
  window.addEventListener("beforeunload", resetScrollToTopInstant);
  window.addEventListener("pageshow", (e) => {
    if (e.persisted || (document.body && document.body.classList.contains("curtain-locked"))) {
      resetScrollToTopInstant();
    }
  });

  /* =========================================================================
     Toast Feedback
     ========================================================================= */
  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* =========================================================================
     Procedural Web Audio Foley (Boosted Crystalline Pearl Chimes & Harp)
     ========================================================================= */
  const SoundFX = (() => {
    let ctx = null;
    let outBus = null;
    let enabled = true;
    let lastChime = 0;
    const pentatonic = [880.0, 987.77, 1174.66, 1318.5, 1567.98, 1760.0]; // A5–A6 warm audible bell range

    function ensure() {
      if (!enabled) return null;
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();

        // Warm master gain + soft dynamics limiter for loud, full, distortion-free playback
        const master = ctx.createGain();
        master.gain.value = 1.45;

        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -8;
        comp.knee.value = 12;
        comp.ratio.value = 4;
        comp.attack.value = 0.003;
        comp.release.value = 0.22;

        master.connect(comp);
        comp.connect(ctx.destination);
        outBus = master;
      }
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    }

    // Wake AudioContext on first user touch/click anywhere
    window.addEventListener("pointerdown", () => { if (enabled) ensure(); }, { passive: true, once: true });

    function playPearlClink(intensity = 0.65) {
      const nowMs = performance.now();
      if (nowMs - lastChime < 85) return;
      lastChime = nowMs;
      const ac = ensure();
      if (!ac || !outBus) return;

      const t = ac.currentTime;
      const freq = pentatonic[Math.floor(Math.random() * pentatonic.length)] * (0.985 + Math.random() * 0.03);

      // Warm bell fundamental
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);

      const peak = Math.min(0.34, 0.16 + intensity * 0.18);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(peak, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.48);

      osc.connect(gain);
      gain.connect(outBus);
      osc.start(t);
      osc.stop(t + 0.5);

      // Crystalline octave shimmer overtone
      const shimmer = ac.createOscillator();
      const sGain = ac.createGain();
      shimmer.type = "sine";
      shimmer.frequency.setValueAtTime(freq * 2, t);
      sGain.gain.setValueAtTime(0.0001, t);
      sGain.gain.exponentialRampToValueAtTime(peak * 0.36, t + 0.008);
      sGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      shimmer.connect(sGain);
      sGain.connect(outBus);
      shimmer.start(t);
      shimmer.stop(t + 0.3);
    }

    function playCurtainOpenChord() {
      const ac = ensure();
      if (!ac || !outBus) return;
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5];
      notes.forEach((freq, idx) => {
        const t = ac.currentTime + idx * 0.08;
        const osc = ac.createOscillator();
        const overtone = ac.createOscillator();
        const gain = ac.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);
        overtone.type = "sine";
        overtone.frequency.setValueAtTime(freq * 2, t);

        const oGain = ac.createGain();
        oGain.gain.value = 0.28;

        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.24, t + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.25);

        osc.connect(gain);
        overtone.connect(oGain);
        oGain.connect(gain);
        gain.connect(outBus);

        osc.start(t);
        overtone.start(t);
        osc.stop(t + 1.3);
        overtone.stop(t + 1.3);
      });
    }

    function playCurtainCloseChord() {
      const ac = ensure();
      if (!ac || !outBus) return;
      const notes = [1318.5, 1046.5, 987.77, 783.99, 659.25, 523.25];
      notes.forEach((freq, idx) => {
        const t = ac.currentTime + idx * 0.075;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.2, t + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.05);
        osc.connect(gain);
        gain.connect(outBus);
        osc.start(t);
        osc.stop(t + 1.1);
      });
    }

    function playSoftPop() {
      const ac = ensure();
      if (!ac || !outBus) return;
      const t = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(480, t);
      osc.frequency.exponentialRampToValueAtTime(195, t + 0.11);
      gain.gain.setValueAtTime(0.28, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      osc.connect(gain);
      gain.connect(outBus);
      osc.start(t);
      osc.stop(t + 0.15);

      // Gentle chime accent
      const bell = ac.createOscillator();
      const bGain = ac.createGain();
      bell.type = "triangle";
      bell.frequency.setValueAtTime(1046.5, t + 0.02);
      bGain.gain.setValueAtTime(0.0001, t + 0.02);
      bGain.gain.exponentialRampToValueAtTime(0.14, t + 0.035);
      bGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
      bell.connect(bGain);
      bGain.connect(outBus);
      bell.start(t + 0.02);
      bell.stop(t + 0.45);
    }

    const swatchScale = [783.99, 880.0, 987.77, 1174.66, 1318.5]; // G5–E6 metallic chime row
    function playSwatchChime(idx = 0, intensity = 0.75) {
      const ac = ensure();
      if (!ac || !outBus) return;
      const t = ac.currentTime;
      const freq = swatchScale[((idx % swatchScale.length) + swatchScale.length) % swatchScale.length];

      const osc = ac.createOscillator();
      const harmonic = ac.createOscillator();
      const gain = ac.createGain();
      const hGain = ac.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);
      harmonic.type = "sine";
      harmonic.frequency.setValueAtTime(freq * 2.756, t); // Metallic bell partial

      const peak = Math.min(0.32, 0.16 + intensity * 0.14);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(peak, t + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);

      hGain.gain.setValueAtTime(0.0001, t);
      hGain.gain.exponentialRampToValueAtTime(peak * 0.34, t + 0.006);
      hGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);

      osc.connect(gain);
      harmonic.connect(hGain);
      gain.connect(outBus);
      hGain.connect(outBus);

      osc.start(t);
      harmonic.start(t);
      osc.stop(t + 0.68);
      harmonic.stop(t + 0.32);
    }

    const bgMusic = $("#bg-music");
    let musicStarted = false;

    function playBgMusic() {
      musicStarted = true;
      if (!enabled || !bgMusic) return;
      bgMusic.volume = 0.78;
      bgMusic.play().catch(() => {});
    }

    function pauseBgMusic() {
      if (bgMusic && !bgMusic.paused) bgMusic.pause();
    }

    function setEnabled(flag) {
      enabled = flag;
      const btn = $("#sound-toggle-btn");
      if (btn) btn.setAttribute("aria-pressed", String(flag));
      if (!flag) {
        pauseBgMusic();
      } else if (musicStarted) {
        playBgMusic();
      }
    }

    const toggleBtn = $("#sound-toggle-btn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        setEnabled(!enabled);
        if (enabled) playPearlClink(0.95);
      });
    }

    return { playPearlClink, playSwatchChime, playCurtainOpenChord, playCurtainCloseChord, playSoftPop, playBgMusic, pauseBgMusic };
  })();

  /* =========================================================================
     1. Bind Configuration into DOM
     ========================================================================= */
  function bindConfig() {
    document.title = `${CFG.couple.partnerOne} & ${CFG.couple.partnerTwo} · Valima Invitation`;

    const map = {
      hosts: CFG.couple.hosts,
      inviteLine1: CFG.couple.inviteLine1,
      inviteLine2: CFG.couple.inviteLine2,
      partnerOne: CFG.couple.partnerOne,
      partnerTwo: CFG.couple.partnerTwo,
      brideLineage: CFG.couple.brideLineage,
      monogram: CFG.couple.monogram,
      blessing: CFG.date.blessing,
      onLabel: CFG.date.onLabel,
      displayDay: CFG.date.displayDay,
      displayDate: CFG.date.displayDate,
      displayTime: CFG.date.displayTime,
      displayLocation: CFG.date.displayLocation,
      city: CFG.date.city,
      momentEyebrow: CFG.moment.eyebrow,
      momentHeading: CFG.moment.heading,
      momentHint: CFG.moment.hint,
      momentCaption: CFG.moment.caption,
      welcomeEyebrow: CFG.welcome.eyebrow,
      welcomeHeading: CFG.welcome.heading,
      welcomeSignature: CFG.welcome.signature,
      dressEyebrow: CFG.dressCode.eyebrow,
      dressHeading: CFG.dressCode.heading,
      dressDescription: CFG.dressCode.description,
      giftsEyebrow: CFG.gifts.eyebrow,
      giftsHeading: CFG.gifts.heading,
      giftsMessage: CFG.gifts.message,
      envelopePrompt: CFG.gifts.envelopePrompt,
      cardEyebrow: CFG.gifts.cardEyebrow,
      cardTitle: CFG.gifts.cardTitle,
      cardDua: CFG.gifts.cardDua,
      cardSubtext: CFG.gifts.cardSubtext,
      stayEyebrow: CFG.stay.eyebrow,
      stayHeading: CFG.stay.heading,
      travelNote: CFG.stay.travelNote,
      rsvpEyebrow: CFG.rsvp?.eyebrow,
      rsvpHeading: CFG.rsvp?.heading,
      rsvpDeadline: CFG.rsvp?.deadline
    };

    $$("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      if (map[key] === undefined) return;
      if (key === "monogram") {
        const parts = String(map[key]).split(/\s*[&♥]\s*/);
        if (parts.length === 2) {
          el.innerHTML = `${parts[0]} <span class="monogram-heart" aria-hidden="true">&#9829;&#xFE0E;</span> ${parts[1]}`;
          return;
        }
      }
      el.textContent = map[key];
    });

    const photo = $("#moment-photo");
    if (photo && CFG.moment.image) photo.src = CFG.moment.image;

    const wp = $("#welcome-paragraphs");
    if (wp) {
      wp.innerHTML = CFG.welcome.paragraphs.map((p) => `<p>${p}</p>`).join("");
    }

    const vl = $("#venue-list");
    if (vl) {
      vl.innerHTML = CFG.venues
        .map(
          (v) => `
          <article class="venue-card">
            <span class="venue-badge">${v.label}</span>
            <h3 class="venue-title">${v.title}</h3>
            <p class="venue-time">${v.time}</p>
            <p class="venue-address">${v.address}</p>
            <p class="venue-note">${v.note}</p>
            <a class="map-link" href="${v.mapUrl}" target="_blank" rel="noopener">Open in Maps &rarr;</a>
          </article>`
        )
        .join("");
    }

    // Programme hanging silk-cord paper tags
    const icons = {
      lantern: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 4h6M10 4l-2 4v8l2 4h4l2-4V8l-2-4"/><path d="M12 2v2M12 20v2"/></svg>`,
      rings: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="9.5" cy="13" r="5"/><circle cx="14.5" cy="13" r="5"/></svg>`,
      music: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
      dinner: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 7v4"/></svg>`,
      sparkles: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/></svg>`
    };
    const tl = $("#programme-timeline");
    if (tl) {
      tl.innerHTML = CFG.programme
        .map(
          (item) => `
          <li class="prog-tag">
            <span class="prog-pin" aria-hidden="true"></span>
            <div class="prog-head">${icons[item.icon] || icons.sparkles}<span>${item.time}</span></div>
            <h3 class="prog-title">${item.title}</h3>
            <p class="prog-detail">${item.detail}</p>
          </li>`
        )
        .join("");
    }

    const hl = $("#hotel-list");
    if (hl) {
      hl.innerHTML = CFG.stay.hotels
        .map(
          (h) => `
          <article class="hotel-card">
            <div class="hotel-top">
              <span class="hotel-name">${h.name}</span>
              <span class="hotel-dist">${h.distance}</span>
            </div>
            <p class="hotel-note">${h.note}</p>
            ${
              h.embedUrl
                ? `<div class="hotel-map-wrap">
                    <iframe class="hotel-map" src="${h.embedUrl}" title="${h.name} map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
                    <button type="button" class="hotel-map-shield" aria-label="Tap to interact with ${h.name} map">
                      <span>Tap map to pan</span>
                    </button>
                  </div>`
                : ""
            }
            <a class="map-link" href="${h.url}" target="_blank" rel="noopener">Open in Maps &rarr;</a>
          </article>`
        )
        .join("");

      $$(".hotel-map-shield", hl).forEach((btn) => {
        btn.addEventListener("click", () => {
          btn.closest(".hotel-map-wrap")?.classList.add("is-active");
        });
      });
    }

    const fl = $("#faq-list");
    if (fl && Array.isArray(CFG.faq)) {
      fl.innerHTML = CFG.faq
        .map(
          (f, i) => `
          <div class="faq-item">
            <button type="button" class="faq-trigger" aria-expanded="false" aria-controls="faq-p-${i}">
              <span>${f.q}</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-panel" id="faq-p-${i}">
              <p>${f.a}</p>
            </div>
          </div>`
        )
        .join("");

      $$(".faq-trigger", fl).forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = btn.closest(".faq-item");
          const panel = $(".faq-panel", item);
          const isOpen = item.classList.toggle("open");
          btn.setAttribute("aria-expanded", String(isOpen));
          panel.style.maxHeight = isOpen ? panel.scrollHeight + "px" : "0px";
        });
      });
    }
  }

  /* =========================================================================
     2. Verlet Chain Physics Pearl Curtain (with Tied-Back Silk Bows)
     ========================================================================= */
  function createPearlSprite(radius, isBackLayer, dpr) {
    const pad = 5;
    const size = Math.ceil((radius + pad) * 2);
    const off = document.createElement("canvas");
    off.width = Math.round(size * dpr);
    off.height = Math.round(size * dpr);
    const c = off.getContext("2d");
    c.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;

    // Warm drop shadow
    c.beginPath();
    c.arc(cx + 1.6, cy + 2.2, radius * 0.96, 0, Math.PI * 2);
    c.fillStyle = isBackLayer ? "rgba(68, 56, 36, 0.16)" : "rgba(58, 46, 26, 0.25)";
    c.fill();

    // Iridescent oyster pearl body
    const g = c.createRadialGradient(
      cx - radius * 0.34,
      cy - radius * 0.36,
      radius * 0.06,
      cx,
      cy,
      radius
    );
    if (isBackLayer) {
      g.addColorStop(0, "#fdfbf6");
      g.addColorStop(0.42, "#efe7d6");
      g.addColorStop(0.8, "#d8c8a9");
      g.addColorStop(1, "#b49f77");
    } else {
      g.addColorStop(0, "#ffffff");
      g.addColorStop(0.28, "#fdfaf2");
      g.addColorStop(0.68, "#eadec6");
      g.addColorStop(0.92, "#cbb58c");
      g.addColorStop(1, "#a78f60");
    }
    c.beginPath();
    c.arc(cx, cy, radius, 0, Math.PI * 2);
    c.fillStyle = g;
    c.fill();

    // Subtle iridescent rose-gold rim bounce light on lower-right
    c.beginPath();
    c.arc(cx + radius * 0.24, cy + radius * 0.28, radius * 0.34, 0, Math.PI * 2);
    c.fillStyle = isBackLayer ? "rgba(247, 232, 214, 0.2)" : "rgba(255, 240, 224, 0.34)";
    c.fill();

    // Crisp specular pinpoint highlight
    c.beginPath();
    c.arc(cx - radius * 0.3, cy - radius * 0.32, radius * 0.22, 0, Math.PI * 2);
    c.fillStyle = isBackLayer ? "rgba(255, 255, 255, 0.72)" : "rgba(255, 255, 255, 0.95)";
    c.fill();

    return { canvas: off, half: size / 2 };
  }

  function initPearlCurtain() {
    const hero = $("#hero");
    const stage = $("#intro");
    const canvas = $("#pearl-curtain-canvas");
    const ui = $("#curtain-ui");
    const bowLeft = $("#bow-left");
    const bowRight = $("#bow-right");
    const openBtn = $("#open-curtain-btn");
    const replayBtn = $("#replay-curtain-btn");
    if (!stage || !canvas || !hero) return;

    const ctx = canvas.getContext("2d");
    const BACK_COUNT = 16;
    const FRONT_COUNT = 22;
    const NODES = 19;
    const U_TIE = 0.52; // Aligns vertically with the silk tie-back bows (top: 52%)

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let sprites = {};
    let strands = [];
    const mids = Array.from({ length: NODES - 1 }, () => ({ x: 0, y: 0 }));
    const targetPts = Array.from({ length: NODES }, () => ({ x: 0, y: 0 }));

    // Spring-driven state for silky-smooth folding & unfolding
    let openProgress = 0;
    let openVelocity = 0;
    let targetProgress = 0;
    let isParted = false;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragStartProgress = 0;
    let lastDragDelta = 0;
    let lastDragTime = 0;
    let dragFlickSpeed = 0;
    let wheelAccum = 0;
    let ptr = { x: -999, y: -999, vx: 0, vy: 0, active: false };
    let heroVisible = true;
    let rafId = null;
    let lastFrameMs = 0;
    let settledFrames = 0;

    function clamp(v, min, max) {
      return v < min ? min : v > max ? max : v;
    }

    function smoothstep(x) {
      const t = clamp(x, 0, 1);
      return t * t * (3 - 2 * t);
    }

    function smootherstep(x) {
      const t = clamp(x, 0, 1);
      return t * t * t * (t * (t * 6 - 15) + 10);
    }

    // Per-strand staggered pleat wave: center leads when folding open, outer pleats unfurl wave-by-wave when closing
    function getStrandProgress(s, prog) {
      const maxDelay = 0.34;
      const delay = s.centerDist * 0.29 + (s.isBack ? 0.05 : 0);
      const raw = (prog - delay) / (1 - maxDelay);
      return smootherstep(raw);
    }

    // Exact arc-length target curve at strand progress sp (0 = hanging straight, 1 = gathered in silk bow)
    function computeTargetCurve(s, sp, out) {
      const topX = s.closedTopX + (s.openTopX - s.closedTopX) * sp;
      out[0].x = topX;
      out[0].y = -4;
      const halfPi = Math.PI * 0.5;
      for (let i = 1; i < NODES; i++) {
        const theta = halfPi + (s.openAngles[i] - halfPi) * sp;
        out[i].x = out[i - 1].x + Math.cos(theta) * s.segLen;
        out[i].y = out[i - 1].y + Math.sin(theta) * s.segLen;
      }
    }

    function buildSprites() {
      sprites = {
        backSmall: createPearlSprite(4.2, true, dpr),
        backMed: createPearlSprite(4.8, true, dpr),
        frontSmall: createPearlSprite(5.3, false, dpr),
        frontMed: createPearlSprite(6.0, false, dpr),
        frontLarge: createPearlSprite(6.7, false, dpr)
      };
    }

    function buildStrands() {
      strands = [];
      const totalLen = height * 1.035;
      const segLen = totalLen / (NODES - 1);

      function addLayer(count, isBack) {
        for (let i = 0; i < count; i++) {
          const side = i < count / 2 ? -1 : 1;
          const rankOnSide = side < 0 ? i : count - 1 - i;
          const frac = (i + (isBack ? 0.25 : 0.5)) / count;
          const baseX = frac * width;
          const centerDist = Math.min(1, Math.abs(frac - 0.5) * 2);

          // Layered gather coordinates behind left/right silk ribbon bows
          const tieX =
            side < 0
              ? 13 + rankOnSide * (isBack ? 2.15 : 1.75)
              : width - 13 - rankOnSide * (isBack ? 2.15 : 1.75);

          // Top curtain rings glide along pelmet with soft accordion pleat spacing
          const openTopX = baseX + (tieX - baseX) * 0.64;

          // Precompute exact arc-length open drape segment angles (C1-smooth across the bow)
          const openAngles = new Float32Array(NODES);
          let prevOpenX = openTopX;
          for (let n = 1; n < NODES; n++) {
            const u = n / (NODES - 1);
            let desiredX;
            if (u <= U_TIE) {
              const t = u / U_TIE;
              const swoop = Math.sin(t * Math.PI * 0.5); // Vertical tangent at bow (t = 1)
              desiredX = openTopX + (tieX - openTopX) * swoop;
            } else {
              const t2 = (u - U_TIE) / (1 - U_TIE);
              const flare = (1 - Math.cos(t2 * Math.PI)) * 0.5; // Smooth tassel skirt flare below bow
              desiredX = tieX - side * (5 + rankOnSide * 0.92) * flare;
            }
            const dx = clamp(desiredX - prevOpenX, -segLen * 0.86, segLen * 0.86);
            const dy = Math.sqrt(Math.max(0.001, segLen * segLen - dx * dx));
            openAngles[n] = Math.atan2(dy, dx);
            prevOpenX += dx;
          }

          let spriteKey = "frontMed";
          let radius = 6.0;
          if (isBack) {
            spriteKey = i % 2 === 0 ? "backSmall" : "backMed";
            radius = i % 2 === 0 ? 4.2 : 4.8;
          } else {
            const mod = i % 3;
            spriteKey = mod === 0 ? "frontSmall" : mod === 1 ? "frontMed" : "frontLarge";
            radius = mod === 0 ? 5.3 : mod === 1 ? 6.0 : 6.7;
          }

          const pearlCount = Math.max(18, Math.round(totalLen / (radius * 2.26)));

          const strand = {
            isBack,
            side,
            rankOnSide,
            baseFrac: frac,
            centerDist,
            closedTopX: baseX,
            openTopX,
            openAngles,
            segLen,
            pearlCount,
            nodes: [],
            spriteKey,
            radius,
            phase: Math.random() * Math.PI * 2,
            windSpeed: 0.75 + Math.random() * 0.55
          };

          // Initialize node positions directly on current fold state (prevents resize snap)
          const sp = getStrandProgress(strand, openProgress);
          computeTargetCurve(strand, sp, targetPts);
          for (let n = 0; n < NODES; n++) {
            const tx = targetPts[n].x;
            const ty = targetPts[n].y;
            strand.nodes.push({ x: tx, y: ty, oldX: tx, oldY: ty });
          }

          strands.push(strand);
        }
      }

      addLayer(BACK_COUNT, true);
      addLayer(FRONT_COUNT, false);
    }

    function resize() {
      const rect = hero.getBoundingClientRect();
      const nextW = Math.round(rect.width || Math.min(430, window.innerWidth));
      const nextH = Math.round(rect.height || window.innerHeight);
      // Ignore small height shifts from mobile browser address bar showing/hiding during scroll
      if (strands.length && nextW === width && Math.abs(nextH - height) < 140) return;
      width = nextW;
      height = nextH;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildSprites();
      buildStrands();
    }

    function stepPhysics(t, dt) {
      // Unhurried critically-damped spring (~1.8s fold / ~2.0s unfold) for luxurious silk motion with zero jerk
      const stiffness = isDragging ? 92 : isParted ? 7.8 : 6.6;
      const springDamp = isDragging ? 20.0 : isParted ? 5.65 : 5.2;
      const subSteps = 2;
      const subDt = dt / subSteps;
      for (let step = 0; step < subSteps; step++) {
        const accel = (targetProgress - openProgress) * stiffness - openVelocity * springDamp;
        openVelocity += accel * subDt;
        openProgress += openVelocity * subDt;
      }
      if (Math.abs(targetProgress - openProgress) < 0.0004 && Math.abs(openVelocity) < 0.0008) {
        openProgress = targetProgress;
        openVelocity = 0;
      }
      openProgress = clamp(openProgress, 0, 1);

      // Synchronize stage pass-through & hero typography reveal smoothly with actual drape gap
      if (isParted) {
        if (openProgress > 0.36) {
          if (!stage.classList.contains("is-parted")) stage.classList.add("is-parted");
          if (document.body.classList.contains("curtain-locked")) {
            document.documentElement.classList.remove("curtain-locked");
            document.body.classList.remove("curtain-closing", "curtain-locked");
          }
        }
      } else {
        if (openProgress < 0.18 && ui) {
          ui.classList.remove("ui-inactive");
        }
        if (openProgress < 0.05 && !isDragging && document.body.classList.contains("curtain-closing")) {
          document.body.classList.remove("curtain-closing");
        }
      }

      const dtNorm = clamp(dt * 60, 0.5, 1.65);
      const motionBoost = Math.min(1, Math.abs(openVelocity) * 1.5);
      const gravity = 0.4 * dtNorm;
      const verletDamping = Math.pow(0.942, dtNorm);
      const pushRadius = 76;

      for (const s of strands) {
        const nodes = s.nodes;
        const sp = getStrandProgress(s, openProgress);
        computeTargetCurve(s, sp, targetPts);

        // Pin top curtain hook
        nodes[0].x = targetPts[0].x;
        nodes[0].y = targetPts[0].y;
        nodes[0].oldX = targetPts[0].x;
        nodes[0].oldY = targetPts[0].y;

        // Force-guided Verlet integration: supple pendulum sway when hanging, silky arc guidance when folding/unfolding
        const baseGuide = 0.01 + sp * 0.068 + motionBoost * 0.034;

        for (let i = 1; i < NODES; i++) {
          const p = nodes[i];
          const u = i / (NODES - 1);
          const vx = (p.x - p.oldX) * verletDamping;
          const vy = (p.y - p.oldY) * verletDamping;
          p.oldX = p.x;
          p.oldY = p.y;

          // Subtle organic silk breeze (gentler near top hook, livelier toward hem)
          const breeze =
            Math.sin(t * s.windSpeed + s.phase + i * 0.28) *
            (isParted ? 0.036 : 0.062) *
            (0.35 + u * 0.85) *
            dtNorm;

          // Flowing air-resistance billow: free lower hem trails gracefully behind the cinched waist in motion
          const airBillow =
            -s.side * openVelocity * (0.2 + u * u * 1.55) * 0.46 * dtNorm;

          // Extra waist cohesion around the silk ribbon bow when gathered, looser cascade at hem
          const waistBell = Math.exp(-Math.pow((u - U_TIE) / 0.2, 2));
          const kSpring = (baseGuide + sp * waistBell * 0.055) * dtNorm;
          const kVelDamp = (0.16 + motionBoost * 0.1) * dtNorm;

          const ax = (targetPts[i].x - p.x) * kSpring - vx * kVelDamp;
          const ay = (targetPts[i].y - p.y) * (kSpring * 0.82) - vy * (kVelDamp * 0.75);

          p.x += vx + ax + breeze + airBillow;
          p.y += vy + gravity * (1 - sp * 0.55) + ay;

          // Tactile finger / cursor brushing interaction
          if (ptr.active && !isParted) {
            const dx = p.x - ptr.x;
            const dy = p.y - ptr.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < pushRadius * pushRadius && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const factor = 1 - dist / pushRadius;
              const smoothF = factor * factor;
              p.x += ((dx / dist) * 2.6 + ptr.vx * 0.22) * smoothF;
              p.y += (dy / dist) * 0.85 * smoothF;
              if (Math.abs(ptr.vx) > 5 && i === 9) {
                SoundFX.playPearlClink(Math.min(1, Math.abs(ptr.vx) / 24));
              }
            }
          }
        }

        // Inextensible silk-thread constraint solver (6 iterations for smooth, kink-free curvature)
        for (let iter = 0; iter < 6; iter++) {
          nodes[0].x = targetPts[0].x;
          nodes[0].y = targetPts[0].y;
          for (let i = 0; i < NODES - 1; i++) {
            const a = nodes[i];
            const b = nodes[i + 1];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy) || 0.001;
            const diff = (dist - s.segLen) / dist;
            if (i === 0) {
              b.x -= dx * diff;
              b.y -= dy * diff;
            } else {
              a.x += dx * diff * 0.5;
              a.y += dy * diff * 0.5;
              b.x -= dx * diff * 0.5;
              b.y -= dy * diff * 0.5;
            }
          }
        }
      }
    }

    // Curved, visibly 3D-pleated sheer ivory-champagne silk organza drape panel behind each side's pearls
    function drawSilkDrapePanel(side, tieY, easedProg, t) {
      const wallX = side < 0 ? 0 : width;
      const closedInner = width * 0.5 - side * 26;
      const openTop = side < 0 ? Math.max(52, width * 0.18) : Math.min(width - 52, width * 0.82);
      const openWaist = side < 0 ? 28 : width - 28;
      const openBot = side < 0 ? 46 : width - 46;

      // Subtle breeze + dynamic air-billow lag on the lower skirt while folding or unfolding
      const sway = Math.sin(t * 1.25 + (side < 0 ? 0 : 1.4)) * (1.4 + easedProg * 2.2);
      const billowPx = clamp(-side * openVelocity * 28, -32, 32);

      const topX = closedInner + (openTop - closedInner) * easedProg;
      const waistX = closedInner + (openWaist - closedInner) * easedProg + sway * 0.5 + billowPx * 0.28;
      const botX = closedInner + (openBot - closedInner) * easedProg + sway + billowPx;

      const cp1x = topX + billowPx * 0.15;
      const cp1y = tieY * 0.44;
      const cp2x = waistX - side * 6 * easedProg;
      const cp2y = tieY * 0.78;
      const cp3x = waistX + side * 3 * easedProg + billowPx * 0.45;
      const cp3y = tieY + (height - tieY) * 0.3;
      const cp4x = botX;
      const cp4y = tieY + (height - tieY) * 0.72;

      const panelAlpha = 0.96 - easedProg * 0.48;
      const innerSpan =
        side < 0
          ? Math.max(topX, waistX, botX, 18)
          : Math.min(topX, waistX, botX, width - 18);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(wallX, 0);
      ctx.lineTo(topX, 0);
      ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, waistX, tieY);
      ctx.bezierCurveTo(cp3x, cp3y, cp4x, cp4y, botX, height);
      ctx.lineTo(wallX, height);
      ctx.closePath();

      // Luminous sheer organza base fill with fully feathered zero-alpha outer edge (zero hard seam)
      const baseGrad = ctx.createLinearGradient(wallX, 0, innerSpan, 0);
      baseGrad.addColorStop(0, `rgba(236, 229, 213, ${0.98 * panelAlpha})`);
      baseGrad.addColorStop(0.74, `rgba(246, 241, 231, ${0.93 * panelAlpha})`);
      baseGrad.addColorStop(0.9, `rgba(249, 245, 237, ${0.72 * panelAlpha})`);
      baseGrad.addColorStop(0.97, `rgba(251, 248, 242, ${0.25 * panelAlpha})`);
      baseGrad.addColorStop(1, "rgba(252, 249, 243, 0)");
      ctx.fillStyle = baseGrad;
      ctx.fill();

      // Sculpted 3D accordion vertical silk pleats that visibly gather when folding & smooth out when unfolding
      ctx.clip();
      const PLEATS = 6;
      const avgW = (Math.abs(topX - wallX) + Math.abs(waistX - wallX)) * 0.5;
      const ribbonW = Math.max(5.5, (avgW / PLEATS) * 0.54);
      const valleyAlpha = (0.13 + easedProg * 0.16) * panelAlpha;
      const crestAlpha = (0.46 + easedProg * 0.38) * panelAlpha;
      ctx.lineCap = "round";

      for (let p = 0; p < PLEATS; p++) {
        const f = (p + 0.42) / (PLEATS + 0.42);
        const fWaist = Math.pow(f, 1.12); // Pleats cinch tighter together right at the silk bow waist
        const pleatWave = Math.sin(t * 1.4 + p * 0.9) * (0.8 + easedProg * 1.1);
        const pTop = wallX + (topX - wallX) * f;
        const pWaist = wallX + (waistX - wallX) * fWaist + pleatWave * 0.4;
        const pBot = wallX + (botX - wallX) * f + pleatWave;

        // 3D champagne-sand silk fold valley shadow
        ctx.beginPath();
        ctx.moveTo(pTop, 0);
        ctx.bezierCurveTo(pTop, cp1y, pWaist, cp2y, pWaist, tieY);
        ctx.bezierCurveTo(pWaist, cp3y, pBot, cp4y, pBot, height);
        ctx.strokeStyle = `rgba(176, 156, 114, ${valleyAlpha.toFixed(3)})`;
        ctx.lineWidth = ribbonW;
        ctx.stroke();

        // Adjacent luminous pearl-silk fold crest highlight
        const hShift = -side * ribbonW * 0.46;
        ctx.beginPath();
        ctx.moveTo(pTop + hShift, 0);
        ctx.bezierCurveTo(pTop + hShift, cp1y, pWaist + hShift, cp2y, pWaist + hShift, tieY);
        ctx.bezierCurveTo(pWaist + hShift, cp3y, pBot + hShift, cp4y, pBot + hShift, height);
        ctx.strokeStyle = `rgba(255, 253, 249, ${crestAlpha.toFixed(3)})`;
        ctx.lineWidth = ribbonW * 0.76;
        ctx.stroke();
      }

      // Soft radial pinch shadow where the silk ribbon bow cinches the gathered pleats
      if (easedProg > 0.02) {
        const cinchX = wallX + (waistX - wallX) * 0.55;
        const cinchR = Math.max(26, Math.abs(waistX - wallX) * 1.15);
        const cg = ctx.createRadialGradient(cinchX, tieY, 2, cinchX, tieY, cinchR);
        cg.addColorStop(0, `rgba(156, 134, 90, ${(0.22 * easedProg * panelAlpha).toFixed(3)})`);
        cg.addColorStop(1, "rgba(156, 134, 90, 0)");
        ctx.fillStyle = cg;
        ctx.fillRect(0, tieY - cinchR, width, cinchR * 2);
      }

      // Delicate curved silk-hem piping tucked inside the feathered organza margin
      const hemF = 0.9;
      const hTop = wallX + (topX - wallX) * hemF;
      const hWaist = wallX + (waistX - wallX) * hemF;
      const hBot = wallX + (botX - wallX) * hemF;
      ctx.beginPath();
      ctx.moveTo(hTop, 0);
      ctx.bezierCurveTo(hTop, cp1y, hWaist - side * 3 * easedProg, cp2y, hWaist, tieY);
      ctx.bezierCurveTo(hWaist + side * 1.5 * easedProg, cp3y, hBot, cp4y, hBot, height);
      ctx.strokeStyle = `rgba(255, 252, 244, ${(0.58 * panelAlpha).toFixed(3)})`;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.strokeStyle = `rgba(179, 154, 98, ${(0.28 * panelAlpha).toFixed(3)})`;
      ctx.lineWidth = 0.9;
      ctx.stroke();

      ctx.restore();
    }

    function drawCurtain(t) {
      ctx.clearRect(0, 0, width, height);

      const tieY = height * U_TIE;
      const easedProg = smoothstep(openProgress);

      // Curved pleated sheer ivory silk panels behind the pearl strands
      drawSilkDrapePanel(-1, tieY, easedProg, t);
      drawSilkDrapePanel(1, tieY, easedProg, t);

      const spanSections = NODES - 1;

      // Draw strands (back layer first, then foreground)
      for (const s of strands) {
        const nodes = s.nodes;
        const sprite = sprites[s.spriteKey];

        // Compute quadratic B-spline midpoints (shared by thread & pearl spline evaluation)
        for (let i = 0; i < spanSections; i++) {
          mids[i].x = (nodes[i].x + nodes[i + 1].x) * 0.5;
          mids[i].y = (nodes[i].y + nodes[i + 1].y) * 0.5;
        }

        // Fine antique-gold silk thread connecting nodes along smooth quadratic spline
        ctx.beginPath();
        ctx.moveTo(nodes[0].x, nodes[0].y);
        ctx.lineTo(mids[0].x, mids[0].y);
        for (let i = 1; i < spanSections; i++) {
          ctx.quadraticCurveTo(nodes[i].x, nodes[i].y, mids[i].x, mids[i].y);
        }
        ctx.lineTo(nodes[NODES - 1].x, nodes[NODES - 1].y);
        ctx.strokeStyle = s.isBack
          ? "rgba(179, 154, 98, 0.36)"
          : "rgba(179, 154, 98, 0.62)";
        ctx.lineWidth = s.isBack ? 0.8 : 1.05;
        ctx.stroke();

        // Blit constant-count pearls directly along the curved quadratic B-spline (zero pop-in or kinks)
        ctx.globalAlpha = s.isBack ? 0.86 : 1;
        const pCount = s.pearlCount;
        const diam = sprite.half * 2;

        for (let k = 0; k < pCount; k++) {
          const pos = ((k + 0.35) / pCount) * spanSections;
          let px, py;
          if (pos <= 0.5) {
            const u = pos * 2;
            px = nodes[0].x + (mids[0].x - nodes[0].x) * u;
            py = nodes[0].y + (mids[0].y - nodes[0].y) * u;
          } else if (pos >= spanSections - 0.5) {
            const u = (pos - (spanSections - 0.5)) * 2;
            const lastMid = mids[spanSections - 1];
            const tip = nodes[NODES - 1];
            px = lastMid.x + (tip.x - lastMid.x) * u;
            py = lastMid.y + (tip.y - lastMid.y) * u;
          } else {
            const shifted = pos - 0.5;
            const mIdx = Math.min(spanSections - 1, Math.floor(shifted) + 1);
            const u = shifted - (mIdx - 1);
            const inv = 1 - u;
            const a = mids[mIdx - 1];
            const c = nodes[mIdx];
            const b = mids[mIdx];
            px = inv * inv * a.x + 2 * inv * u * c.x + u * u * b.x;
            py = inv * inv * a.y + 2 * inv * u * c.y + u * u * b.y;
          }

          ctx.drawImage(
            sprite.canvas,
            px - sprite.half,
            py - sprite.half,
            diam,
            diam
          );
        }

        // Elegant swinging teardrop pearl finial at the tip of foreground strands
        if (!s.isBack) {
          const tip = nodes[NODES - 1];
          const prev = mids[spanSections - 1];
          const tipAngle = Math.atan2(tip.y - prev.y, tip.x - prev.x) - Math.PI * 0.5;
          ctx.save();
          ctx.translate(tip.x, tip.y);
          ctx.rotate(tipAngle);
          ctx.translate(0, 4);
          ctx.beginPath();
          ctx.ellipse(0, 0, s.radius * 0.72, s.radius * 1.28, 0, 0, Math.PI * 2);
          const tg = ctx.createRadialGradient(-2, -3, 1, 0, 0, s.radius * 1.3);
          tg.addColorStop(0, "#ffffff");
          tg.addColorStop(0.55, "#efe4cd");
          tg.addColorStop(1, "#b39a62");
          ctx.fillStyle = tg;
          ctx.fill();
          ctx.restore();
        }
      }
      ctx.globalAlpha = 1;

      // Sculpted Silk Bows scale & cinch smoothly with eased drape progress
      if (bowLeft && bowRight) {
        const bowScale = 0.82 + easedProg * 0.24;
        const bowIn = easedProg * 19;
        const bowAlpha = 0.4 + easedProg * 0.6;
        const microSway = Math.sin(t * 1.35) * (0.5 + easedProg * 1.3);
        bowLeft.style.opacity = bowAlpha.toFixed(3);
        bowRight.style.opacity = bowAlpha.toFixed(3);
        bowLeft.style.transform = `translate3d(${bowIn.toFixed(2)}px, -50%, 0) scale(${bowScale.toFixed(3)}) rotate(${microSway.toFixed(2)}deg)`;
        bowRight.style.transform = `translate3d(${(-bowIn).toFixed(2)}px, -50%, 0) scale(${bowScale.toFixed(3)}) rotate(${(-microSway).toFixed(2)}deg)`;
      }

      // Smoothly dissolve center crest when folding open & condense gently when unfolding closed
      if (ui) {
        const uiVis = smoothstep((0.36 - openProgress) / 0.36);
        ui.style.opacity = uiVis.toFixed(3);
        ui.style.transform = `translate3d(0, ${((1 - uiVis) * -8).toFixed(2)}px, 0) scale(${(0.96 + uiVis * 0.04).toFixed(3)})`;
      }
    }

    function loop(now) {
      if (isParted && openProgress >= 0.998 && Math.abs(openVelocity) < 0.001) {
        settledFrames++;
        // Once parted drapes have settled into place, sleep the heavy canvas loop for 0% CPU/GPU scroll overhead
        if (!heroVisible || settledFrames > 42) {
          rafId = null;
          lastFrameMs = 0;
          return;
        }
      } else {
        settledFrames = 0;
      }
      const dt = lastFrameMs ? Math.min(0.05, Math.max(0.004, (now - lastFrameMs) * 0.001)) : 1 / 60;
      lastFrameMs = now;
      const t = now * 0.001;
      stepPhysics(t, dt);
      drawCurtain(t);
      rafId = requestAnimationFrame(loop);
    }

    function startLoop() {
      if (!rafId) {
        lastFrameMs = 0;
        rafId = requestAnimationFrame(loop);
      }
    }

    function openCurtain() {
      if (isParted && targetProgress === 1) return;
      isParted = true;
      targetProgress = 1;
      settledFrames = 0;
      if (ui) ui.classList.add("ui-inactive");
      document.documentElement.classList.remove("curtain-locked");
      document.body.classList.remove("curtain-closing", "curtain-locked");
      SoundFX.playCurtainOpenChord();
      SoundFX.playBgMusic();
      navigator.vibrate?.(12);
      startLoop();
      setTimeout(() => {
        if (isParted) stage.classList.add("is-parted");
      }, 380);
    }

    function closeCurtain() {
      const needsScroll = window.scrollY > 36;
      if (window.scrollY > 2) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      setTimeout(() => {
        resetScrollToTopInstant();
        isParted = false;
        targetProgress = 0;
        settledFrames = 0;
        wheelAccum = 0;
        stage.classList.remove("is-parted");
        document.body.classList.add("curtain-closing", "curtain-locked");
        SoundFX.playCurtainCloseChord();
        startLoop();
      }, needsScroll ? 360 : 0);
    }

    // Pointer / Touch gestures — horizontal OR upward scroll-swipe 1:1 tracking + flick momentum
    stage.addEventListener("pointerdown", (e) => {
      if (isParted || e.target.closest("button")) return;
      const rect = stage.getBoundingClientRect();
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      lastDragDelta = 0;
      lastDragTime = performance.now();
      dragFlickSpeed = 0;
      dragStartProgress = openProgress;
      ptr = { x: e.clientX - rect.left, y: e.clientY - rect.top, vx: 0, vy: 0, active: true };
      SoundFX.playPearlClink(0.45);
      startLoop();
    });

    window.addEventListener("pointermove", (e) => {
      if (isParted && !isDragging) return;
      const rect = stage.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      ptr.vx = nx - ptr.x;
      ptr.vy = ny - ptr.y;
      ptr.x = nx;
      ptr.y = ny;
      ptr.active = nx >= 0 && nx <= width && ny >= 0 && ny <= height;

      if (!isDragging) return;
      const now = performance.now();
      const dtMs = Math.max(4, now - lastDragTime);
      const horizDelta = Math.abs(e.clientX - dragStartX);
      const upSwipeDelta = Math.max(0, dragStartY - e.clientY) * 0.85;
      const currDelta = Math.max(horizDelta, upSwipeDelta);
      const instSpeed = (currDelta - lastDragDelta) / dtMs;
      dragFlickSpeed = dragFlickSpeed * 0.6 + instSpeed * 0.4;
      lastDragDelta = currDelta;
      lastDragTime = now;

      targetProgress = clamp(dragStartProgress + currDelta / (width * 0.46), 0, 1);
    });

    // Native scroll on mobile/desktop while curtain is closed smoothly parts the curtain
    window.addEventListener(
      "scroll",
      () => {
        if (!isParted && window.scrollY > 10) {
          openCurtain();
        }
      },
      { passive: true }
    );

    // Mouse-wheel / trackpad downward scroll while curtain is closed smoothly parts the curtain
    stage.addEventListener(
      "wheel",
      (e) => {
        if (isParted) return;
        if (e.deltaY > 0) {
          wheelAccum += e.deltaY;
          targetProgress = clamp(wheelAccum / 240, 0, 1);
          startLoop();
          if (wheelAccum > 75) {
            openCurtain();
          }
        }
      },
      { passive: true }
    );

    function onUp() {
      if (!isDragging) return;
      isDragging = false;
      ptr.active = false;
      if (openProgress > 0.22 || targetProgress > 0.24 || (dragFlickSpeed > 0.26 && targetProgress > 0.08)) {
        openVelocity = Math.max(openVelocity, clamp(dragFlickSpeed * 1.4, 0, 2.2));
        openCurtain();
      } else {
        targetProgress = 0;
      }
    }

    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    stage.addEventListener("pointerleave", () => {
      if (!isDragging) ptr.active = false;
    });

    if (openBtn) openBtn.addEventListener("click", openCurtain);
    if (replayBtn) replayBtn.addEventListener("click", closeCurtain);

    // Pause physics loop automatically when hero scrolls off screen or parted curtains have settled
    const visObserver = new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0].isIntersecting;
        if (heroVisible && (!isParted || openProgress < 0.998 || settledFrames <= 42)) {
          startLoop();
        }
      },
      { threshold: 0.01 }
    );
    visObserver.observe(hero);

    window.addEventListener("resize", resize);
    resize();
    startLoop();
  }

  /* =========================================================================
     3. Live Countdown Timer
     ========================================================================= */
  function initCountdown() {
    const target = new Date(CFG.date.iso).getTime();
    const dEl = $("#cd-days");
    const hEl = $("#cd-hours");
    const mEl = $("#cd-mins");
    const sEl = $("#cd-secs");
    if (!dEl) return;

    function tick() {
      const diff = Math.max(0, target - Date.now());
      dEl.textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
      hEl.textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
      mEl.textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
      sEl.textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
    }

    tick();
    setInterval(tick, 1000);
  }

  /* =========================================================================
     4. Scratch-to-Reveal Couple Photo + Live Pearl-Dust Sparkles
     ========================================================================= */
  function initScratchCard() {
    const canvas = $("#scratch-canvas");
    const sparkleCanvas = $("#scratch-sparkle-canvas");
    const stage = $("#scratch-stage");
    const revealBtn = $("#scratch-reveal-btn");
    const resetBtn = $("#scratch-reset-btn");
    if (!canvas || !stage) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const sctx = sparkleCanvas ? sparkleCanvas.getContext("2d") : null;
    let isDrawing = false;
    let isRevealed = false;
    let strokeCount = 0;
    let particles = [];
    let sparkleRaf = null;

    function spawnDust(x, y) {
      if (!sctx) return;
      for (let i = 0; i < 4; i++) {
        particles.push({
          x: x + (Math.random() - 0.5) * 18,
          y: y + (Math.random() - 0.5) * 18,
          vx: (Math.random() - 0.5) * 1.8,
          vy: 0.4 + Math.random() * 1.9,
          r: 1.2 + Math.random() * 2.4,
          life: 1,
          gold: Math.random() < 0.55
        });
      }
      if (!sparkleRaf) sparkleRaf = requestAnimationFrame(renderSparkles);
    }

    function renderSparkles() {
      if (!sctx) return;
      sctx.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height);
      particles = particles.filter((p) => p.life > 0.02);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.life -= 0.032;
        sctx.save();
        sctx.globalAlpha = Math.max(0, p.life);
        sctx.beginPath();
        sctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        sctx.fillStyle = p.gold ? "#d5c191" : "#ffffff";
        sctx.fill();
        sctx.restore();
      }
      if (particles.length) {
        sparkleRaf = requestAnimationFrame(renderSparkles);
      } else {
        sparkleRaf = null;
      }
    }

    function paintVeil() {
      const rect = stage.getBoundingClientRect();
      const w = Math.max(240, Math.round(rect.width));
      const h = Math.max(320, Math.round(rect.height));
      canvas.width = w;
      canvas.height = h;
      if (sparkleCanvas) {
        sparkleCanvas.width = w;
        sparkleCanvas.height = h;
      }
      canvas.classList.remove("revealed");
      isRevealed = false;
      strokeCount = 0;
      if (revealBtn) revealBtn.hidden = false;
      if (resetBtn) resetBtn.hidden = true;

      ctx.globalCompositeOperation = "source-over";

      // Luminous pearlescent champagne-linen foil gradient
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#ede5d4");
      grad.addColorStop(0.32, "#ddd0b4");
      grad.addColorStop(0.62, "#f3ece0");
      grad.addColorStop(1, "#cbb992");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle diamond embroidery stitch lattice
      ctx.strokeStyle = "rgba(179, 154, 98, 0.22)";
      ctx.lineWidth = 0.7;
      const step = 26;
      for (let x = -h; x < w + h; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + h, h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x + h, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      // Scattered micro-pearls along the lattice intersections
      for (let i = 0; i < 46; i++) {
        const px = (i * 67 + 19) % w;
        const py = (i * 89 + 23) % h;
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 253, 248, 0.65)";
        ctx.fill();
      }

      // Delicate arched gold inner frame
      ctx.strokeStyle = "rgba(179, 154, 98, 0.55)";
      ctx.lineWidth = 1.2;
      if (typeof ctx.roundRect === "function") {
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, [w / 2, w / 2, 10, 10]);
        ctx.stroke();
      } else {
        ctx.strokeRect(14, 14, w - 28, h - 28);
      }

      // Center embossed prompt
      ctx.fillStyle = "#4b5a35";
      ctx.font = "italic 23px 'census-variable', 'Philosopher', 'Cormorant Garamond', Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("Scratch to reveal", w / 2, h / 2 - 4);
      ctx.font = "500 9.5px 'Montserrat', sans-serif";
      ctx.fillStyle = "rgba(75, 90, 53, 0.72)";
      ctx.fillText("WITH YOUR FINGER", w / 2, h / 2 + 18);
    }

    function scratchAt(clientX, clientY) {
      if (isRevealed) return;
      const rect = canvas.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * canvas.width;
      const y = ((clientY - rect.top) / rect.height) * canvas.height;

      ctx.globalCompositeOperation = "destination-out";
      const r = 30;
      const brush = ctx.createRadialGradient(x, y, r * 0.25, x, y, r);
      brush.addColorStop(0, "rgba(0,0,0,1)");
      brush.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = brush;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();

      spawnDust(x, y);
      strokeCount++;
      if (strokeCount % 12 === 0) checkProgress();
    }

    function checkProgress() {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      const step = 16;
      const total = Math.floor(data.length / (4 * step));
      for (let i = 3; i < data.length; i += 4 * step) {
        if (data[i] < 120) cleared++;
      }
      if (cleared / total > 0.45) finishReveal();
    }

    function finishReveal() {
      isRevealed = true;
      canvas.classList.add("revealed");
      if (revealBtn) revealBtn.hidden = true;
      if (resetBtn) resetBtn.hidden = false;
      SoundFX.playPearlClink(0.8);
      navigator.vibrate?.(10);
    }

    canvas.addEventListener("pointerdown", (e) => {
      isDrawing = true;
      canvas.setPointerCapture(e.pointerId);
      navigator.vibrate?.(6);
      scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (isDrawing) scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener("pointerup", () => { isDrawing = false; });
    canvas.addEventListener("pointercancel", () => { isDrawing = false; });

    if (revealBtn) revealBtn.addEventListener("click", finishReveal);
    if (resetBtn) resetBtn.addEventListener("click", paintVeil);

    paintVeil();
  }

  /* =========================================================================
     5. Dress Code — Damped Harmonic Pendulum Physics Silk Swatches
     ========================================================================= */
  function initDressCodeSwatches() {
    const rack = $("#swatch-rack");
    const moodEl = $("#swatch-mood");
    if (!rack) return;

    rack.innerHTML = CFG.dressCode.swatches
      .map(
        (s, idx) => `
        <button type="button" class="swatch-item" data-idx="${idx}" aria-label="${s.name}">
          <span class="swatch-silk" style="background:${s.hex}"></span>
          <span class="swatch-name">${s.name}</span>
        </button>`
      )
      .join("");

    const items = $$(".swatch-item", rack).map((btn, i) => ({
      btn,
      silk: $(".swatch-silk", btn),
      data: CFG.dressCode.swatches[i],
      angle: 0,
      vel: 0
    }));

    let animId = null;

    function tick() {
      let moving = false;
      for (const s of items) {
        // Spring restoring torque + soft damping
        const accel = -0.14 * s.angle - 0.1 * s.vel;
        s.vel += accel;
        s.angle += s.vel;
        if (Math.abs(s.angle) > 0.04 || Math.abs(s.vel) > 0.04) {
          moving = true;
        } else {
          s.angle = 0;
          s.vel = 0;
        }
        s.silk.style.transform = `rotate(${s.angle.toFixed(2)}deg)`;
        s.silk.style.setProperty("--sheen", `${(s.angle * 3.2).toFixed(1)}%`);
      }
      if (moving) animId = requestAnimationFrame(tick);
      else animId = null;
    }

    function kick(idx, impulse) {
      const target = items[idx];
      if (!target) return;
      target.vel += impulse;
      // Subtle ripple to neighbors
      if (items[idx - 1]) items[idx - 1].vel += impulse * 0.25;
      if (items[idx + 1]) items[idx + 1].vel += impulse * 0.25;
      if (moodEl && target.data.note) {
        moodEl.textContent = `${target.data.name} — ${target.data.note}`;
      }
      if (!animId) animId = requestAnimationFrame(tick);
    }

    let lastX = 0;
    let lastBrushedIdx = -1;
    items.forEach((item, idx) => {
      item.btn.addEventListener("pointerenter", (e) => {
        const dir = e.clientX >= lastX ? -1 : 1;
        lastX = e.clientX;
        kick(idx, dir * 5.2);
        SoundFX.playSwatchChime(idx, 0.72);
      });
      item.btn.addEventListener("click", () => {
        kick(idx, (Math.random() > 0.5 ? 1 : -1) * 7.8);
        SoundFX.playSwatchChime(idx, 0.92);
      });
    });

    // Touch & drag brushing across the swatch row on mobile
    rack.addEventListener("pointermove", (e) => {
      if (e.pointerType === "mouse") return;
      const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest(".swatch-item");
      if (!hit) {
        lastBrushedIdx = -1;
        return;
      }
      const idx = Number(hit.getAttribute("data-idx"));
      if (Number.isInteger(idx) && idx !== lastBrushedIdx) {
        const dir = e.clientX >= lastX ? -1 : 1;
        lastX = e.clientX;
        lastBrushedIdx = idx;
        kick(idx, dir * 5.6);
        SoundFX.playSwatchChime(idx, 0.8);
      }
    });
    rack.addEventListener("pointerup", () => { lastBrushedIdx = -1; });
    rack.addEventListener("pointercancel", () => { lastBrushedIdx = -1; });
  }

  /* =========================================================================
     6. Add to Calendar (.ics export)
     ========================================================================= */
  function initCalendarDownload() {
    const btn = $("#download-ics-btn");
    if (!btn) return;

    function toIcsUtc(iso) {
      return new Date(iso).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    }

    btn.addEventListener("click", () => {
      const title = `${CFG.couple.partnerOne} & ${CFG.couple.partnerTwo} — Valima`;
      const loc = CFG.venues[0] ? `${CFG.venues[0].address}` : CFG.date.city;
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Pearl Garden Valima Invitation//EN",
        "BEGIN:VEVENT",
        `DTSTART:${toIcsUtc(CFG.date.iso)}`,
        `DTEND:${toIcsUtc(CFG.date.endIso)}`,
        `SUMMARY:${title}`,
        `LOCATION:${loc}`,
        `DESCRIPTION:Hosted by ${CFG.couple.hosts} · ${CFG.date.displayTime}`,
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");

      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${CFG.couple.partnerOne}-${CFG.couple.partnerTwo}-Valima.ics`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      SoundFX.playSoftPop();
      showToast("Calendar reminder downloaded");
    });
  }

  /* =========================================================================
     7. Botanical-Lined 3D Wax-Seal Gift Envelope
     ========================================================================= */
  function initGiftEnvelope() {
    const env = $("#gift-envelope");
    const prompt = $("#envelope-prompt");
    if (!env) return;

    function toggleEnv() {
      const isOpen = env.classList.toggle("is-open");
      env.setAttribute("aria-expanded", String(isOpen));
      SoundFX.playSoftPop();
      navigator.vibrate?.(10);
      if (prompt) {
        prompt.textContent = isOpen ? "Tap envelope to fold away" : CFG.gifts.envelopePrompt;
      }
    }

    env.addEventListener("click", toggleEnv);
    env.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleEnv();
      }
    });
  }

  /* =========================================================================
     8. RSVP + Fluttering Rose-Petal & Pearl Shower Celebration
     ========================================================================= */
  function launchCelebration() {
    const canvas = $("#celebration-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);

    const petalColors = ["#faf6ee", "#f0e1d4", "#e6d2c3", "#d5c191", "#8e9b7c"];
    const pieces = Array.from({ length: 92 }, () => ({
      x: w * 0.5 + (Math.random() - 0.5) * 200,
      y: h * 0.62 + (Math.random() - 0.5) * 40,
      vx: (Math.random() - 0.5) * 8.5,
      vy: -7.5 - Math.random() * 9.5,
      size: 4 + Math.random() * 5.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.14,
      tilt: Math.random() * Math.PI * 2,
      vtilt: 0.08 + Math.random() * 0.1,
      swayPhase: Math.random() * Math.PI * 2,
      isPearl: Math.random() < 0.36,
      color: petalColors[Math.floor(Math.random() * petalColors.length)],
      life: 1
    }));

    function frame() {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (const p of pieces) {
        p.swayPhase += 0.05;
        p.x += p.vx + (p.isPearl ? 0 : Math.sin(p.swayPhase) * 0.75);
        p.y += p.vy;
        p.vy += p.isPearl ? 0.26 : 0.15;
        p.vx *= 0.985;
        p.rot += p.vrot;
        p.tilt += p.vtilt;
        p.life -= 0.0075;
        if (p.life <= 0) continue;
        alive = true;

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.4));
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (p.isPearl) {
          const g = ctx.createRadialGradient(-1, -1, 0.5, 0, 0, p.size * 0.7);
          g.addColorStop(0, "#ffffff");
          g.addColorStop(0.65, "#efe6d4");
          g.addColorStop(1, "#b39a62");
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
          ctx.fillStyle = g;
          ctx.fill();
        } else {
          // 3D tumbling organic rose petal
          const scaleY = 0.25 + 0.75 * Math.abs(Math.cos(p.tilt));
          ctx.scale(1, scaleY);
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(p.size, -p.size * 0.7, p.size * 0.9, p.size * 0.8, 0, p.size);
          ctx.bezierCurveTo(-p.size * 0.9, p.size * 0.8, -p.size, -p.size * 0.7, 0, -p.size);
          ctx.fillStyle = p.color;
          ctx.fill();
        }
        ctx.restore();
      }
      if (alive) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, w, h);
    }
    requestAnimationFrame(frame);
  }

  function initRsvp() {
    const form = $("#rsvp-form");
    const done = $("#rsvp-done");
    const doneTitle = $("#rsvp-done-title");
    const doneMsg = $("#rsvp-done-msg");
    const editBtn = $("#rsvp-edit-btn");
    const extraFields = $("#rsvp-extra-fields");
    const songField = $("#rsvp-song-field");
    const submitBtn = $("#rsvp-submit-btn");
    const errorEl = $("#rsvp-error");
    if (!form) return;

    const STORE_KEY = "valima_rsvp";
    const ID_KEY = "valima_rsvp_id";
    const submitLabel = submitBtn.textContent;
    let sending = false;

    // Storage can be blocked (private browsing), which must not break the form
    const store = {
      get(key) { try { return localStorage.getItem(key); } catch (_) { return null; } },
      set(key, value) { try { localStorage.setItem(key, value); } catch (_) {} }
    };

    // One id per guest, so "Update response" replaces their row instead of adding one
    let replyId = store.get(ID_KEY);
    if (!replyId) {
      replyId = "r-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      store.set(ID_KEY, replyId);
    }

    function syncAttending() {
      const val = form.querySelector('input[name="attending"]:checked')?.value;
      if (extraFields) extraFields.hidden = val !== "yes";
      if (songField) songField.hidden = val !== "yes";
    }

    $$('input[name="attending"]', form).forEach((r) =>
      r.addEventListener("change", syncAttending)
    );
    syncAttending();

    const saved = store.get(STORE_KEY);
    if (saved) {
      try {
        showDone(JSON.parse(saved));
      } catch (_) {}
    }

    function showDone(data) {
      form.hidden = true;
      done.hidden = false;
      if (data.attending === "yes") {
        doneTitle.textContent = "JazakAllah Khair!";
        doneMsg.textContent = `Thank you, ${data.name}. We look forward to welcoming you (${data.guests} guest${data.guests === "1" ? "" : "s"}) in ${CFG.date.city}, In Sha Allah.`;
      } else {
        doneTitle.textContent = "JazakAllah Khair";
        doneMsg.textContent = `Thank you for your warm wishes and duas, ${data.name}.`;
      }
    }

    function showError(message) {
      errorEl.textContent = message;
      errorEl.hidden = !message;
    }

    // Resolves only when the Google Sheet script confirms the row was saved
    async function deliver(payload) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 20000);
      try {
        // A plain-text body avoids a CORS preflight, which Apps Script cannot answer
        const res = await fetch(CFG.rsvp.endpoint.trim(), {
          method: "POST",
          body: JSON.stringify(payload),
          signal: controller.signal
        });
        const out = await res.json();
        if (!res.ok || out.ok !== true) throw new Error("not saved");
      } finally {
        clearTimeout(timer);
      }
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (sending || !form.reportValidity()) return;
      showError("");

      const payload = Object.fromEntries(new FormData(form).entries());
      payload.name = payload.name.trim();
      if (!payload.name) {
        showError("Please enter your name.");
        return;
      }
      if (payload.attending !== "yes") {
        payload.guests = "0";
        payload.notes = "";
      }
      payload.replyId = replyId;
      payload.submittedAt = new Date().toISOString();

      if (!(CFG.rsvp.endpoint || "").trim()) {
        showError("Online replies are not set up yet. Please send your reply to the family directly.");
        return;
      }

      sending = true;
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";
      try {
        await deliver(payload);
      } catch (_) {
        showError("Your reply did not send. Please check your connection and try again.");
        return;
      } finally {
        sending = false;
        submitBtn.disabled = false;
        submitBtn.textContent = submitLabel;
      }

      store.set(STORE_KEY, JSON.stringify(payload));
      showDone(payload);
      SoundFX.playSoftPop();
      if (payload.attending === "yes") {
        SoundFX.playCurtainOpenChord();
        launchCelebration();
      }
      showToast("RSVP sealed & received");
    });

    if (editBtn) {
      editBtn.addEventListener("click", () => {
        done.hidden = true;
        form.hidden = false;
      });
    }
  }

  /* =========================================================================
     9. Navigation Drawer, Scroll Reveal, Subtle Hero Parallax & Ambient Motes
     ========================================================================= */
  function initNavigationAndParallax() {
    const toggle = $("#nav-toggle-btn");
    const drawer = $("#section-drawer");

    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        const isOpen = drawer.hidden;
        drawer.hidden = !isOpen;
        toggle.setAttribute("aria-expanded", String(isOpen));
      });

      $$("a", drawer).forEach((link) => {
        link.addEventListener("click", () => {
          drawer.hidden = true;
          toggle.setAttribute("aria-expanded", "false");
        });
      });

      document.addEventListener("click", (e) => {
        if (!drawer.hidden && !e.target.closest("#section-drawer") && !e.target.closest("#nav-toggle-btn")) {
          drawer.hidden = true;
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    $$(".reveal").forEach((el) => observer.observe(el));

    // Gentle scroll parallax on embroidered garden background (desktop only; static on mobile for 60fps scroll)
    const heroBg = $("#hero-bg");
    if (heroBg) {
      let ticking = false;
      window.addEventListener(
        "scroll",
        () => {
          if (window.innerWidth <= 768 || ticking || document.body.classList.contains("curtain-locked")) return;
          ticking = true;
          requestAnimationFrame(() => {
            heroBg.style.transition = "none";
            const y = Math.min(window.scrollY, 700);
            heroBg.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
            ticking = false;
          });
        },
        { passive: true }
      );
    }
  }

  function initAmbientMotes() {
    const canvas = $("#ambient-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const motes = Array.from({ length: 16 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.4 + Math.random() * 2.2,
      vy: 0.12 + Math.random() * 0.22,
      vx: (Math.random() - 0.5) * 0.16,
      a: 0.16 + Math.random() * 0.3
    }));

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    function loop() {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.y += m.vy;
        m.x += m.vx;
        if (m.y > h + 10) {
          m.y = -10;
          m.x = Math.random() * w;
        }
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(179, 154, 98, ${m.a})`;
        ctx.fill();
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* =========================================================================
     Bootstrap
     ========================================================================= */
  bindConfig();
  initPearlCurtain();
  initCountdown();
  initScratchCard();
  initDressCodeSwatches();
  initCalendarDownload();
  initGiftEnvelope();
  initRsvp();
  initNavigationAndParallax();
  initAmbientMotes();
})();
