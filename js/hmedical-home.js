/* ═══════════════════════════════════════════════════════════════
   CARE OS AI — OVERVIEW 3D ANIMATIONS, ECG WAVEFORM & GSAP
═══════════════════════════════════════════════════════════════ */
(() => {
  "use strict";

  function isOverviewActive() {
    const page = document.getElementById("page-overview");
    return Boolean(page && page.classList.contains("active"));
  }

  function startBloodStatusBars() {
    const bars = document.querySelectorAll(".hm-bars-wrap .hm-bar");
    if (!bars.length) return;
    const baseHeights = [38, 62, 48, 84, 56, 92, 68, 45, 76, 54, 72, 50];
    let step = 0;
    setInterval(() => {
      if (document.hidden || !isOverviewActive()) return;
      step += 1;
      bars.forEach((bar, idx) => {
        const wave = Math.sin(step * 0.55 + idx * 0.8) * 16;
        const next = Math.max(22, Math.min(96, baseHeights[idx % baseHeights.length] + wave));
        bar.style.setProperty("--h", next.toFixed(0) + "%");
      });
    }, 680);
  }

  function startEcgWaveform() {
    const canvas = document.getElementById("hm-ecg-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = 158;
    const h = 48;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const points = new Array(w).fill(h * 0.55);
    let cursor = 0;
    let tick = 0;

    function ecgSample(phase) {
      const mid = h * 0.56;
      const p = -3.5 * Math.exp(-Math.pow((phase - 0.14) / 0.035, 2));
      const q = 4.5 * Math.exp(-Math.pow((phase - 0.25) / 0.015, 2));
      const r = -18.5 * Math.exp(-Math.pow((phase - 0.28) / 0.014, 2));
      const s = 7.5 * Math.exp(-Math.pow((phase - 0.31) / 0.015, 2));
      const t = -5.5 * Math.exp(-Math.pow((phase - 0.48) / 0.055, 2));
      return mid + p + q + r + s + t;
    }

    function drawFrame() {
      requestAnimationFrame(drawFrame);
      if (document.hidden || !isOverviewActive()) return;

      tick += 0.018;
      const phase = tick % 1;
      cursor = (cursor + 1) % w;
      points[cursor] = ecgSample(phase);

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(131, 217, 233, 0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.56);
      ctx.lineTo(w, h * 0.56);
      ctx.stroke();

      ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const idx = (cursor + 1 + x) % w;
        const y = points[idx];
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "#83D9E9";
      ctx.lineWidth = 1.75;
      ctx.lineJoin = "round";
      ctx.stroke();

      const headY = points[cursor];
      ctx.beginPath();
      ctx.arc(w - 2, headY, 3, 0, Math.PI * 2);
      ctx.fillStyle = "#39D927";
      ctx.fill();
    }

    requestAnimationFrame(drawFrame);
  }

  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  let floatStarted = false;

  function playOverviewEntrance() {
    if (!window.gsap) return;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    window.gsap.fromTo(
      ".hm-hero-title span",
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.72, stagger: 0.08, ease: "power3.out", clearProps: "transform,opacity" }
    );
    window.gsap.fromTo(
      ".hm-hero-intro",
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, ease: "power2.out", delay: 0.1, clearProps: "transform,opacity" }
    );
    window.gsap.fromTo(
      ".hm-glass-card, .hm-card-scan-wrap",
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, stagger: 0.09, ease: "power2.out", delay: 0.18, clearProps: "opacity" }
    );
    window.gsap.fromTo(
      "#page-overview .hm-reveal",
      { y: 22, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.58, stagger: 0.06, ease: "power2.out", delay: 0.22, clearProps: "transform,opacity" }
    );

    if (!floatStarted) {
      floatStarted = true;
      window.gsap.to(".hm-card-status", { y: -8, duration: 3.1, repeat: -1, yoyo: true, ease: "sine.inOut" });
      window.gsap.to(".hm-card-ecg", { y: 8, duration: 3.6, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.4 });
      window.gsap.to(".hm-card-scan-wrap", { y: -6, duration: 3.9, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.8 });
    }
  }

  function initOverviewModule() {
    if (window.location.protocol === "file:") {
      const fb = document.getElementById("hm-heart-fallback");
      const cv = document.getElementById("hm-heart-canvas");
      if (cv) cv.style.display = "none";
      if (fb) fb.hidden = false;
    }
    startBloodStatusBars();
    startEcgWaveform();
  }

  window.hmScrollTo = scrollToSection;
  window.onEnterOverview = () => {
    if (window.HMedicalHeart && typeof window.HMedicalHeart.relayout === "function") {
      setTimeout(() => window.HMedicalHeart.relayout(), 40);
      setTimeout(() => window.HMedicalHeart.relayout(), 180);
    }
    playOverviewEntrance();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initOverviewModule);
  } else {
    initOverviewModule();
  }
})();
