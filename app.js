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
     Procedural Web Audio Foley (Delicate Pearl Chimes & Wax Seal)
     ========================================================================= */
  const SoundFX = (() => {
    let ctx = null;
    let enabled = true;
    let lastChime = 0;
    const pentatonic = [1318.5, 1480.0, 1760.0, 1975.5, 2349.3, 2637.0]; // E6 pentatonic shimmer

    function ensure() {
      if (!enabled) return null;
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();
      }
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    }

    function playPearlClink(intensity = 0.5) {
      const nowMs = performance.now();
      if (nowMs - lastChime < 95) return;
      lastChime = nowMs;
      const ac = ensure();
      if (!ac) return;

      const t = ac.currentTime;
      const freq = pentatonic[Math.floor(Math.random() * pentatonic.length)] * (0.98 + Math.random() * 0.04);
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);

      const peak = Math.min(0.032, 0.01 + intensity * 0.02);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(peak, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);

      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.36);
    }

    function playCurtainOpenChord() {
      const ac = ensure();
      if (!ac) return;
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((freq, idx) => {
        const t = ac.currentTime + idx * 0.075;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.022, t + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(t);
        osc.stop(t + 0.95);
      });
    }

    function playSoftPop() {
      const ac = ensure();
      if (!ac) return;
      const t = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(420, t);
      osc.frequency.exponentialRampToValueAtTime(190, t + 0.09);
      gain.gain.setValueAtTime(0.03, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.12);
    }

    function setEnabled(flag) {
      enabled = flag;
      const onIcon = $("#sound-icon-on");
      const offIcon = $("#sound-icon-off");
      const btn = $("#sound-toggle-btn");
      if (onIcon) onIcon.hidden = !flag;
      if (offIcon) offIcon.hidden = flag;
      if (btn) btn.setAttribute("aria-pressed", String(flag));
    }

    const toggleBtn = $("#sound-toggle-btn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        setEnabled(!enabled);
        if (enabled) playPearlClink(0.7);
      });
    }

    return { playPearlClink, playCurtainOpenChord, playSoftPop };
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
      rsvpEyebrow: CFG.rsvp.eyebrow,
      rsvpHeading: CFG.rsvp.heading,
      rsvpDeadline: CFG.rsvp.deadline
    };

    $$("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      if (map[key] !== undefined) el.textContent = map[key];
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
          <a class="hotel-card" href="${h.url}" target="_blank" rel="noopener">
            <div class="hotel-top">
              <span class="hotel-name">${h.name}</span>
              <span class="hotel-dist">${h.distance}</span>
            </div>
            <p class="hotel-note">${h.note}</p>
          </a>`
        )
        .join("");
    }

    const fl = $("#faq-list");
    if (fl) {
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
    const NODES = 17;
    const TIE_NODE = 9; // ~53% down, aligns with the silk bows

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let sprites = {};
    let strands = [];

    // State
    let openProgress = 0;
    let targetProgress = 0;
    let isParted = false;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartProgress = 0;
    let ptr = { x: -999, y: -999, vx: 0, vy: 0, active: false };
    let heroVisible = true;
    let rafId = null;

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
      const segLen = (height * 1.03) / (NODES - 1);

      function addLayer(count, isBack) {
        for (let i = 0; i < count; i++) {
          const side = i < count / 2 ? -1 : 1;
          const rankOnSide = side < 0 ? i : count - 1 - i;
          const frac = (i + (isBack ? 0.25 : 0.5)) / count;
          const baseX = frac * width;

          const nodes = [];
          for (let n = 0; n < NODES; n++) {
            const y = n * segLen;
            nodes.push({ x: baseX, y, oldX: baseX, oldY: y });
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

          strands.push({
            isBack,
            side,
            rankOnSide,
            baseFrac: frac,
            segLen,
            nodes,
            spriteKey,
            radius,
            phase: Math.random() * Math.PI * 2,
            windSpeed: 0.8 + Math.random() * 0.65
          });
        }
      }

      addLayer(BACK_COUNT, true);
      addLayer(FRONT_COUNT, false);
    }

    function resize() {
      const rect = hero.getBoundingClientRect();
      const nextW = Math.round(rect.width || Math.min(430, window.innerWidth));
      const nextH = Math.round(rect.height || window.innerHeight);
      if (nextW === width && nextH === height && strands.length) return;
      width = nextW;
      height = nextH;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildSprites();
      buildStrands();
    }

    function stepPhysics(t) {
      // Smooth spring for overall curtain openProgress
      openProgress += (targetProgress - openProgress) * 0.085;

      const tieY = height * 0.52;
      const gravity = 0.44;
      const damping = 0.968;
      const pushRadius = 74;

      for (const s of strands) {
        const nodes = s.nodes;
        const baseX = s.baseFrac * width;

        // Edge cinch position behind left/right silk bows
        const edgeX =
          s.side < 0
            ? 12 + s.rankOnSide * (s.isBack ? 2.1 : 1.7)
            : width - 12 - s.rankOnSide * (s.isBack ? 2.1 : 1.7);

        // Top anchor drifts gently outward when tied back
        const topX = baseX + (edgeX - baseX) * openProgress * 0.34;
        nodes[0].x = topX;
        nodes[0].y = -4;
        nodes[0].oldX = topX;
        nodes[0].oldY = -4;

        // Verlet integration on free nodes
        for (let i = 1; i < NODES; i++) {
          const p = nodes[i];
          const vx = (p.x - p.oldX) * damping;
          const vy = (p.y - p.oldY) * damping;
          p.oldX = p.x;
          p.oldY = p.y;

          const breeze =
            Math.sin(t * s.windSpeed + s.phase + i * 0.32) *
            (isParted ? 0.045 : 0.075);

          p.x += vx + breeze;
          p.y += vy + gravity;

          // Finger / cursor brushing interaction
          if (ptr.active && !isParted) {
            const dx = p.x - ptr.x;
            const dy = p.y - ptr.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < pushRadius * pushRadius && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const factor = (1 - dist / pushRadius);
              p.x += (dx / dist) * factor * 3.8 + ptr.vx * factor * 0.28;
              p.y += (dy / dist) * factor * 1.2;
              if (Math.abs(ptr.vx) > 4.5 && i === 8) {
                SoundFX.playPearlClink(Math.min(1, Math.abs(ptr.vx) / 22));
              }
            }
          }

          // Silk bow tie-back attraction around TIE_NODE when parting / parted
          if (openProgress > 0.015) {
            const distFromTie = Math.abs(i - TIE_NODE);
            if (distFromTie <= 3) {
              const weight = (1 - distFromTie / 4) * openProgress;
              const targetTieX = edgeX + (i > TIE_NODE ? -s.side * (i - TIE_NODE) * 3.5 : 0);
              const targetTieY = tieY + (i - TIE_NODE) * s.segLen * 0.88;
              p.x += (targetTieX - p.x) * (0.28 * weight);
              p.y += (targetTieY - p.y) * (0.12 * weight);
            } else if (i > TIE_NODE) {
              // Below bow: gentle cascade inward/outward with gravity
              const lowerX = edgeX + s.side * -1 * (i - TIE_NODE) * 1.4;
              p.x += (lowerX - p.x) * (0.045 * openProgress);
            }
          }
        }

        // Distance constraint solver (3 iterations)
        for (let iter = 0; iter < 3; iter++) {
          nodes[0].x = topX;
          nodes[0].y = -4;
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

    function drawCurtain(t) {
      ctx.clearRect(0, 0, width, height);

      // Sheer ivory silk backing veil that parts directly with the pearl curtains
      const veilOpacity = Math.max(0, 1 - openProgress * 1.25);
      if (veilOpacity > 0.01) {
        const splitGap = Math.pow(openProgress, 0.85) * width * 0.58;
        const leftEdge = Math.max(0, width * 0.5 - splitGap);
        const rightEdge = Math.min(width, width * 0.5 + splitGap);

        if (leftEdge > 2) {
          const gL = ctx.createLinearGradient(0, 0, leftEdge, 0);
          gL.addColorStop(0, `rgba(243, 238, 227, ${0.93 * veilOpacity})`);
          gL.addColorStop(0.82, `rgba(246, 241, 231, ${0.84 * veilOpacity})`);
          gL.addColorStop(1, `rgba(246, 241, 231, ${0.42 * veilOpacity})`);
          ctx.fillStyle = gL;
          ctx.fillRect(0, 0, leftEdge + 10, height);
        }
        if (rightEdge < width - 2) {
          const gR = ctx.createLinearGradient(rightEdge, 0, width, 0);
          gR.addColorStop(0, `rgba(246, 241, 231, ${0.42 * veilOpacity})`);
          gR.addColorStop(0.18, `rgba(246, 241, 231, ${0.84 * veilOpacity})`);
          gR.addColorStop(1, `rgba(243, 238, 227, ${0.93 * veilOpacity})`);
          ctx.fillStyle = gR;
          ctx.fillRect(rightEdge - 10, 0, width - rightEdge + 10, height);
        }
      }

      // Draw strands (back layer first, then foreground)
      for (const s of strands) {
        const nodes = s.nodes;
        const sprite = sprites[s.spriteKey];

        // Fine antique-gold silk thread connecting nodes
        ctx.beginPath();
        ctx.moveTo(nodes[0].x, nodes[0].y);
        for (let i = 1; i < NODES - 1; i++) {
          const xc = (nodes[i].x + nodes[i + 1].x) * 0.5;
          const yc = (nodes[i].y + nodes[i + 1].y) * 0.5;
          ctx.quadraticCurveTo(nodes[i].x, nodes[i].y, xc, yc);
        }
        ctx.lineTo(nodes[NODES - 1].x, nodes[NODES - 1].y);
        ctx.strokeStyle = s.isBack
          ? "rgba(179, 154, 98, 0.36)"
          : "rgba(179, 154, 98, 0.6)";
        ctx.lineWidth = s.isBack ? 0.8 : 1.05;
        ctx.stroke();

        // Blit pearls along each segment
        const stepPx = s.radius * 2.28;
        ctx.globalAlpha = s.isBack ? 0.86 : 1;

        for (let i = 0; i < NODES - 1; i++) {
          const a = nodes[i];
          const b = nodes[i + 1];
          const segDist = Math.hypot(b.x - a.x, b.y - a.y);
          const count = Math.max(1, Math.round(segDist / stepPx));
          for (let k = 0; k < count; k++) {
            const u = k / count;
            const px = a.x + (b.x - a.x) * u;
            const py = a.y + (b.y - a.y) * u;
            ctx.drawImage(
              sprite.canvas,
              px - sprite.half,
              py - sprite.half,
              sprite.half * 2,
              sprite.half * 2
            );
          }
        }

        // Elegant teardrop pearl finial at the end of foreground strands
        if (!s.isBack) {
          const tip = nodes[NODES - 1];
          ctx.save();
          ctx.translate(tip.x, tip.y + 4);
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

      // Sculpted Silk Bows scale & cinch smoothly into place
      if (bowLeft && bowRight) {
        const bowScale = 0.82 + openProgress * 0.24;
        const bowIn = openProgress * 18;
        const bowAlpha = 0.42 + openProgress * 0.58;
        const microSway = Math.sin(t * 1.4) * (isParted ? 1.8 : 0.6);
        bowLeft.style.opacity = String(bowAlpha);
        bowRight.style.opacity = String(bowAlpha);
        bowLeft.style.transform = `translate(${bowIn}px, -50%) scale(${bowScale}) rotate(${microSway}deg)`;
        bowRight.style.transform = `translate(${-bowIn}px, -50%) scale(${bowScale}) rotate(${-microSway}deg)`;
      }

      if (ui && !isParted) {
        const uiAlpha = Math.max(0, 1 - openProgress * 2.4);
        ui.style.opacity = String(uiAlpha);
        ui.style.transform = `scale(${1 - openProgress * 0.05})`;
      }
    }

    function loop(now) {
      if (!heroVisible && isParted) {
        rafId = null;
        return;
      }
      const t = now * 0.001;
      stepPhysics(t);
      drawCurtain(t);
      rafId = requestAnimationFrame(loop);
    }

    function startLoop() {
      if (!rafId) rafId = requestAnimationFrame(loop);
    }

    function openCurtain() {
      if (isParted) return;
      isParted = true;
      targetProgress = 1;
      SoundFX.playCurtainOpenChord();
      navigator.vibrate?.(12);
      setTimeout(() => {
        stage.classList.add("is-parted");
        document.body.classList.remove("curtain-locked");
      }, 360);
    }

    function closeCurtain() {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => {
        isParted = false;
        targetProgress = 0;
        stage.classList.remove("is-parted");
        document.body.classList.add("curtain-locked");
        if (ui) {
          ui.style.opacity = "1";
          ui.style.transform = "scale(1)";
        }
        SoundFX.playPearlClink(0.8);
        startLoop();
      }, window.scrollY > 40 ? 350 : 0);
    }

    // Pointer / Touch gestures
    stage.addEventListener("pointerdown", (e) => {
      if (isParted || e.target.closest("button")) return;
      const rect = stage.getBoundingClientRect();
      isDragging = true;
      dragStartX = e.clientX;
      dragStartProgress = targetProgress;
      ptr = { x: e.clientX - rect.left, y: e.clientY - rect.top, vx: 0, vy: 0, active: true };
      SoundFX.playPearlClink(0.5);
    });

    window.addEventListener("pointermove", (e) => {
      if (isParted) return;
      const rect = stage.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      ptr.vx = nx - ptr.x;
      ptr.vy = ny - ptr.y;
      ptr.x = nx;
      ptr.y = ny;
      ptr.active = nx >= 0 && nx <= width && ny >= 0 && ny <= height;

      if (!isDragging) return;
      const delta = Math.abs(e.clientX - dragStartX);
      const next = Math.min(1, dragStartProgress + delta / (width * 0.42));
      targetProgress = next;
      if (next > 0.45) {
        isDragging = false;
        openCurtain();
      }
    });

    function onUp() {
      if (!isDragging) return;
      isDragging = false;
      if (targetProgress > 0.32) {
        openCurtain();
      } else {
        targetProgress = 0;
      }
    }

    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    stage.addEventListener("pointerleave", () => {
      ptr.active = false;
    });

    if (openBtn) openBtn.addEventListener("click", openCurtain);
    if (replayBtn) replayBtn.addEventListener("click", closeCurtain);

    // Pause physics loop automatically when hero scrolls completely off screen
    const visObserver = new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0].isIntersecting;
        if (heroVisible) startLoop();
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
      ctx.font = "italic 23px 'Cormorant Garamond', Georgia, serif";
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
    items.forEach((item, idx) => {
      item.btn.addEventListener("pointerenter", (e) => {
        const dir = e.clientX >= lastX ? -1 : 1;
        lastX = e.clientX;
        kick(idx, dir * 5.2);
      });
      item.btn.addEventListener("click", () => {
        kick(idx, (Math.random() > 0.5 ? 1 : -1) * 7.8);
        SoundFX.playPearlClink(0.35);
      });
    });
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
     7. Botanical-Lined 3D Wax-Seal Gift Envelope & Copy IBAN
     ========================================================================= */
  function initGiftEnvelope() {
    const env = $("#gift-envelope");
    const prompt = $("#envelope-prompt");
    const copyBtn = $("#copy-iban-btn");
    if (!env) return;

    function toggleEnv(e) {
      if (e && e.target.closest("#copy-iban-btn")) return;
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
        toggleEnv(e);
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const summary = `${CFG.couple.partnerOne} & ${CFG.couple.partnerTwo} Valima · ${CFG.date.displayDay}, ${CFG.date.displayDate} (${CFG.date.displayTime}) · Cutchi Memon Jamath Khana, ${CFG.date.city}`;
        navigator.clipboard
          ?.writeText(summary)
          .then(() => showToast("Venue & time copied to clipboard"))
          .catch(() => showToast(summary));
      });
    }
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

    // Gentle scroll parallax on embroidered garden background
    const heroBg = $("#hero-bg");
    if (heroBg) {
      let ticking = false;
      window.addEventListener(
        "scroll",
        () => {
          if (ticking || document.body.classList.contains("curtain-locked")) return;
          ticking = true;
          requestAnimationFrame(() => {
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
