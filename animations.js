/* =========================================================
   AL-QURAN — SURBEE-INSPIRED HIGH-CRAFT MOTION ENGINE
   Emerald & Gold • 60fps RAF • Bilingual • Zero Jitter
   Drop-in replacement for animations.js (no index.html edits needed)
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Inject Surbee-Inspired High-Craft CSS
  if (!document.getElementById("alquran-pro-styles")) {
    const style = document.createElement("style");
    style.id = "alquran-pro-styles";
    style.textContent = `
      html {
        scroll-behavior: smooth;
      }

      /* Top scroll progress bar */
      .scroll-progress {
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        width: 0%;
        background: linear-gradient(90deg, var(--green, #38d6a0), var(--gold2, #f4dfaa));
        box-shadow: 0 0 12px rgba(244, 223, 170, 0.5);
        z-index: 99999;
        pointer-events: none;
        transition: width 80ms linear;
      }

      /* Circular SVG Back-to-Top button */
      .back-to-top {
        position: fixed;
        right: 24px;
        bottom: 24px;
        z-index: 9999;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        border: 1px solid rgba(217, 189, 120, 0.45);
        background: rgba(8, 28, 20, 0.92);
        color: var(--gold2, #f4dfaa);
        font-size: 18px;
        cursor: pointer;
        display: grid;
        place-items: center;
        box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        opacity: 0;
        transform: translateY(14px);
        pointer-events: none;
        transition: opacity 280ms ease, transform 280ms ease, border-color 220ms ease;
      }

      .back-to-top.show {
        opacity: 1;
        transform: translateY(0);
        pointer-events: auto;
      }

      .back-to-top:hover {
        border-color: var(--gold2, #f4dfaa);
        transform: translateY(-3px);
      }

      .back-to-top svg {
        position: absolute;
        inset: -1px;
        width: 50px;
        height: 50px;
        transform: rotate(-90deg);
        pointer-events: none;
      }

      .back-to-top circle {
        fill: none;
        stroke: var(--green, #38d6a0);
        stroke-width: 2.2;
        stroke-linecap: round;
        transition: stroke-dashoffset 100ms linear;
      }

      /* 1. Cursor-Tracking Spotlight Border on .card and .learn-card */
      .card,
      .learn-card {
        position: relative;
        overflow: hidden;
        --mouse-x: 50%;
        --mouse-y: 50%;
      }

      .card::after,
      .learn-card::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        opacity: 0;
        transition: opacity 280ms ease;
        background: radial-gradient(
          260px circle at var(--mouse-x) var(--mouse-y),
          rgba(244, 223, 170, 0.16),
          rgba(56, 214, 160, 0.05) 45%,
          transparent 70%
        );
        z-index: 2;
      }

      .card:hover::after,
      .learn-card:hover::after {
        opacity: 1;
      }

      .card > *,
      .learn-card > * {
        position: relative;
        z-index: 3;
      }

      /* 2. Hero Visual: 3D Mushaf + Daily Reflection / Ayah Explorer */
      .hero-visual {
        flex-direction: column;
        gap: 14px;
      }

      .hero-visual .quran-book {
        transform: rotateY(-18deg) rotateX(6deg);
        will-change: transform;
      }

      .ayah-explorer {
        width: 100%;
        padding: 14px 16px;
        border-radius: 16px;
        border: 1px solid rgba(217, 189, 120, 0.28);
        background: rgba(5, 16, 12, 0.72);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        text-align: center;
      }

      .ayah-explorer-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 8px;
      }

      .ayah-explorer-badge {
        font-size: 10px;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--green, #38d6a0);
        font-weight: 700;
      }

      .ayah-explorer-nav {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .ayah-exp-btn {
        width: 26px;
        height: 26px;
        border-radius: 50%;
        border: 1px solid rgba(217, 189, 120, 0.35);
        background: rgba(217, 189, 120, 0.08);
        color: var(--gold2, #f4dfaa);
        font-size: 12px;
        cursor: pointer;
        display: grid;
        place-items: center;
        transition: background 180ms ease, border-color 180ms ease;
      }

      .ayah-exp-btn:hover {
        background: rgba(217, 189, 120, 0.22);
        border-color: var(--gold2, #f4dfaa);
      }

      .ayah-exp-body {
        transition: opacity 240ms ease, transform 240ms ease;
      }

      .ayah-exp-body.switching {
        opacity: 0;
        transform: translateY(6px);
      }

      .ayah-exp-ar {
        font-family: 'Amiri', Georgia, serif;
        font-size: 20px;
        line-height: 1.75;
        color: var(--gold2, #f4dfaa);
        margin: 0 0 4px;
      }

      .ayah-exp-ur {
        font-family: 'jameel-noori-nastaleeq-regular', 'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', sans-serif;
        font-size: 18px;
        line-height: 2.1;
        color: #f3ebd6;
        margin: 0 0 4px;
      }

      .ayah-exp-en {
        font-size: 12.5px;
        line-height: 1.5;
        color: #b9c8bd;
        margin: 0 0 6px;
      }

      .ayah-exp-ref {
        font-size: 11px;
        font-weight: 700;
        color: var(--gold, #d9bd78);
        letter-spacing: 0.06em;
        margin: 0;
      }

      .ayah-exp-dots {
        display: flex;
        justify-content: center;
        gap: 6px;
        margin-top: 8px;
      }

      .ayah-exp-dots span {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: rgba(217, 189, 120, 0.28);
        transition: width 220ms ease, background 220ms ease;
      }

      .ayah-exp-dots span.active {
        width: 18px;
        border-radius: 999px;
        background: var(--gold2, #f4dfaa);
      }

      /* 3. Pro Toolbar with Sliding Active Pill & Continue Reading */
      .tools {
        transition: box-shadow 300ms ease, border-color 300ms ease;
      }

      .tools.searching {
        border-color: rgba(244, 223, 170, 0.7);
        box-shadow:
          0 14px 38px rgba(0, 0, 0, 0.38),
          0 0 24px rgba(56, 214, 160, 0.14);
      }

      .pro-toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
        margin: -8px 0 22px;
      }

      .quick-chips {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        flex-wrap: wrap;
        padding: 4px;
        border-radius: 999px;
        border: 1px solid rgba(217, 189, 120, 0.24);
        background: rgba(8, 25, 19, 0.84);
      }

      .chip-slider {
        position: absolute;
        top: 4px;
        left: 0;
        height: calc(100% - 8px);
        border-radius: 999px;
        background: linear-gradient(135deg, rgba(244, 223, 170, 0.22), rgba(56, 214, 160, 0.16));
        border: 1px solid rgba(244, 223, 170, 0.55);
        pointer-events: none;
        transition: transform 320ms cubic-bezier(0.16, 1, 0.3, 1), width 320ms cubic-bezier(0.16, 1, 0.3, 1);
        z-index: 0;
      }

      .quick-chip {
        position: relative;
        z-index: 1;
        border: 0;
        background: transparent;
        color: #cfe0d5;
        border-radius: 999px;
        padding: 6px 13px;
        font: inherit;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: color 200ms ease;
      }

      .quick-chip:hover,
      .quick-chip.active {
        color: var(--gold2, #f4dfaa);
      }

      .continue-pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 7px 14px;
        border-radius: 999px;
        border: 1px solid rgba(56, 214, 160, 0.42);
        background: rgba(56, 214, 160, 0.1);
        color: #9bf2d0;
        font-size: 12px;
        font-weight: 600;
        text-decoration: none;
        cursor: pointer;
        transition: background 200ms ease, transform 200ms ease;
      }

      .continue-pill:hover {
        background: rgba(56, 214, 160, 0.2);
        transform: translateY(-1px);
      }

      /* 4. Staggered Scroll & Filter Choreography */
      .choreo-item {
        opacity: 0;
        transform: translateY(16px);
        transition:
          opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1),
          transform 0.45s cubic-bezier(0.16, 1, 0.3, 1),
          border-color 0.28s ease,
          box-shadow 0.28s ease;
      }

      .choreo-item.is-shown {
        opacity: 1;
        transform: translateY(0);
      }

      /* Smooth Modal Scale + Blur Transitions */
      #surah-info-modal {
        transition: opacity 280ms ease, backdrop-filter 280ms ease;
      }

      #surah-info-modal .surah-info-window {
        transform: scale(0.95) translateY(12px);
        opacity: 0;
        transition: transform 320ms cubic-bezier(0.16, 1, 0.3, 1), opacity 260ms ease;
      }

      #surah-info-modal.active .surah-info-window {
        transform: scale(1) translateY(0);
        opacity: 1;
      }

      @media (prefers-reduced-motion: reduce) {
        .choreo-item,
        .chip-slider,
        .ayah-exp-body,
        #surah-info-modal .surah-info-window {
          transition: none !important;
          animation: none !important;
          opacity: 1 !important;
          transform: none !important;
        }
      }

      /* 7. Interactive Surah Reader Modal + Ayah Finder + Auto-Resume */
      .btn.reader-btn {
        border-color: rgba(56, 214, 160, 0.48);
        color: #aaf5da;
        background: rgba(56, 214, 160, 0.11);
        cursor: pointer;
      }

      .btn.reader-btn:hover {
        border-color: var(--green, #38d6a0);
        background: rgba(56, 214, 160, 0.22);
        color: #ffffff;
      }

      
      .alquran-toast {
        position: fixed;
        left: 50%;
        bottom: 24px;
        transform: translateX(-50%) translateY(16px);
        z-index: 1000005;
        max-width: min(520px, 92vw);
        padding: 12px 18px;
        border-radius: 14px;
        border: 1px solid rgba(217, 189, 120, 0.45);
        background: rgba(7, 24, 18, 0.96);
        color: #f7efda;
        font-size: 13.5px;
        line-height: 1.5;
        box-shadow: 0 18px 45px rgba(0, 0, 0, 0.55);
        opacity: 0;
        pointer-events: none;
        transition: opacity 220ms ease, transform 220ms ease;
      }

      .alquran-toast.show {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }

      #surah-reader-modal {
        position: fixed;
        inset: 0;
        z-index: 1000000;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(2, 9, 7, 0.82);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        opacity: 0;
        pointer-events: none;
        transition: opacity 240ms ease;
      }

      #surah-reader-modal.open {
        opacity: 1;
        pointer-events: auto;
      }

      .sr-dialog {
        width: min(920px, 96vw);
        height: min(88vh, 860px);
        display: flex;
        flex-direction: column;
        border-radius: 22px;
        border: 1px solid rgba(217, 189, 120, 0.42);
        background: linear-gradient(165deg, rgba(14, 42, 33, 0.98), rgba(5, 16, 12, 0.99));
        box-shadow: 0 32px 90px rgba(0, 0, 0, 0.72);
        overflow: hidden;
        transform: scale(0.96) translateY(10px);
        transition: transform 280ms cubic-bezier(0.16, 1, 0.3, 1);
      }

      #surah-reader-modal.open .sr-dialog {
        transform: scale(1) translateY(0);
      }

      .sr-header {
        padding: 16px 20px 14px;
        border-bottom: 1px solid rgba(217, 189, 120, 0.2);
        background: rgba(6, 20, 15, 0.95);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .sr-top-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .sr-title-wrap h3 {
        margin: 0;
        font-family: 'Playfair Display', Georgia, serif;
        font-size: clamp(20px, 2.4vw, 26px);
        color: var(--gold2, #f4dfaa);
      }

      .sr-meta {
        font-size: 12.5px;
        color: #9ec0b2;
        margin-top: 2px;
      }

      .sr-close {
        width: 38px;
        height: 38px;
        border-radius: 50%;
        border: 1px solid rgba(217, 189, 120, 0.35);
        background: rgba(255, 255, 255, 0.05);
        color: var(--gold2, #f4dfaa);
        font-size: 20px;
        cursor: pointer;
        display: grid;
        place-items: center;
        flex-shrink: 0;
      }

      .sr-close:hover {
        background: rgba(217, 189, 120, 0.2);
      }

      .sr-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
      }

      .sr-jump-form {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .sr-input {
        background: rgba(7, 24, 18, 0.95);
        color: #f7f0dd;
        border: 1px solid rgba(217, 189, 120, 0.34);
        border-radius: 10px;
        padding: 8px 12px;
        font-size: 13.5px;
        outline: none;
      }

      .sr-input:focus {
        border-color: var(--gold2, #f4dfaa);
      }

      .sr-input.ayah-num {
        width: 135px;
      }

      .sr-input.ayah-search {
        width: min(230px, 100%);
        flex: 1 1 160px;
      }

      .sr-pill-btn {
        border: 1px solid rgba(217, 189, 120, 0.38);
        background: rgba(217, 189, 120, 0.14);
        color: var(--gold2, #f4dfaa);
        border-radius: 10px;
        padding: 8px 12px;
        font-size: 12.5px;
        font-weight: 650;
        cursor: pointer;
        transition: background 180ms ease, border-color 180ms ease;
      }

      .sr-pill-btn:hover {
        background: rgba(217, 189, 120, 0.26);
      }

      .sr-pill-btn.active {
        background: rgba(56, 214, 160, 0.2);
        border-color: var(--green, #38d6a0);
        color: #b8f9e2;
      }

      .sr-status {
        font-size: 12px;
        color: #9ec0b2;
        margin-left: auto;
      }

      .sr-body {
        flex: 1;
        overflow-y: auto;
        padding: 18px 20px 30px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        scroll-behavior: smooth;
      }

      .sr-bismillah {
        text-align: center;
        font-family: 'Amiri', 'Traditional Arabic', Georgia, serif;
        font-size: clamp(24px, 3vw, 32px);
        color: var(--gold2, #f4dfaa);
        padding: 10px 14px;
        border-radius: 14px;
        border: 1px solid rgba(217, 189, 120, 0.22);
        background: rgba(217, 189, 120, 0.06);
      }

      .sr-ayah-card {
        border-radius: 16px;
        border: 1px solid rgba(217, 189, 120, 0.18);
        background: rgba(9, 28, 22, 0.85);
        padding: 16px 18px;
        transition: border-color 260ms ease, box-shadow 260ms ease, background 260ms ease;
      }

      
      .sr-ayah-card.is-read {
        border-color: rgba(56, 214, 160, 0.3);
        background: rgba(11, 35, 27, 0.88);
      }

      .sr-read-tag {
        font-size: 11px;
        font-weight: 650;
        color: #7ee7c2;
        background: rgba(56, 214, 160, 0.14);
        border: 1px solid rgba(56, 214, 160, 0.3);
        border-radius: 999px;
        padding: 3px 8px;
      }

      .sr-ayah-card.is-active {
        border-color: var(--gold2, #f4dfaa);
        background: rgba(21, 56, 43, 0.94);
        box-shadow: 0 0 0 1px rgba(244, 223, 170, 0.28), 0 12px 30px rgba(0, 0, 0, 0.35);
      }

      .sr-ayah-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 10px;
        flex-wrap: wrap;
      }

      .sr-ayah-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 700;
        color: var(--gold2, #f4dfaa);
        border: 1px solid rgba(217, 189, 120, 0.35);
        background: rgba(217, 189, 120, 0.1);
      }

      .sr-ayah-actions {
        display: flex;
        gap: 6px;
      }

      .sr-mini-btn {
        border: 1px solid rgba(217, 189, 120, 0.25);
        background: rgba(255, 255, 255, 0.04);
        color: #d8e5de;
        border-radius: 8px;
        padding: 4px 10px;
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
      }

      .sr-mini-btn:hover {
        border-color: var(--gold2, #f4dfaa);
        color: var(--gold2, #f4dfaa);
      }

      .sr-mini-btn.saved {
        border-color: var(--green, #38d6a0);
        color: #aaf5da;
        background: rgba(56, 214, 160, 0.15);
      }

      .sr-ar {
        font-family: 'Amiri', 'Traditional Arabic', Georgia, serif;
        font-size: clamp(24px, 2.8vw, 31px);
        line-height: 2;
        color: #fff6df;
        text-align: right;
        direction: rtl;
        margin: 0 0 10px;
        user-select: text;
      }

      .sr-ur {
        font-family: 'jameel-noori-nastaleeq-regular', 'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', sans-serif;
        font-size: clamp(20px, 2.2vw, 24px);
        line-height: 2.25;
        color: #e6efe9;
        text-align: right;
        direction: rtl;
        margin: 0 0 8px;
        user-select: text;
      }

      .sr-en {
        font-size: 14.5px;
        line-height: 1.7;
        color: #b7c9bf;
        margin: 0;
        user-select: text;
      }

      .sr-empty {
        text-align: center;
        padding: 42px 20px;
        color: #b7c9bf;
        font-size: 15px;
      }

    `;
    document.head.appendChild(style);
  }

  // 2. Scroll Progress Bar + Circular Back-to-Top
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  document.body.appendChild(progress);

  const circumference = 2 * Math.PI * 22;
  const backToTop = document.createElement("button");
  backToTop.type = "button";
  backToTop.className = "back-to-top";
  backToTop.setAttribute("aria-label", "Back to top");
  backToTop.innerHTML = `
    <svg viewBox="0 0 50 50" aria-hidden="true">
      <circle cx="25" cy="25" r="22" stroke-dasharray="${circumference}" stroke-dashoffset="${circumference}"></circle>
    </svg>
    <span>↑</span>
  `;
  const ringCircle = backToTop.querySelector("circle");
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.body.appendChild(backToTop);

  let scrollTicking = false;
  function updateScrollUI() {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = total > 0 ? Math.min(Math.max(window.scrollY / total, 0), 1) : 0;
    progress.style.width = `${(ratio * 100).toFixed(1)}%`;
    if (ringCircle) {
      ringCircle.style.strokeDashoffset = circumference * (1 - ratio);
    }
    backToTop.classList.toggle("show", window.scrollY > 380);
    scrollTicking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollUI);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  updateScrollUI();

  // 3. Cursor-Tracking Spotlight Border on .card and .learn-card via RAF
  function bindSpotlightContainer(container, selector) {
    if (!container) return;
    let rafId = null;
    let lastEvent = null;

    container.addEventListener("pointermove", e => {
      lastEvent = e;
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        if (!lastEvent) return;
        const targetCard = lastEvent.target.closest(selector);
        if (!targetCard) return;
        const rect = targetCard.getBoundingClientRect();
        targetCard.style.setProperty("--mouse-x", `${(lastEvent.clientX - rect.left).toFixed(1)}px`);
        targetCard.style.setProperty("--mouse-y", `${(lastEvent.clientY - rect.top).toFixed(1)}px`);
      });
    });
  }

  bindSpotlightContainer(document.getElementById("grid"), ".card");
  document.querySelectorAll(".learn-grid").forEach(lg => bindSpotlightContainer(lg, ".learn-card"));

  // 4. Interactive 3D Mushaf Spring Parallax + Daily Reflection / Ayah Explorer
  const heroVisual = document.querySelector(".hero-visual");
  const quranBook = document.querySelector(".hero-visual .quran-book");

  if (heroVisual && quranBook && !prefersReduced) {
    let targetX = 6;
    let targetY = -18;
    let curX = 6;
    let curY = -18;
    let tiltActive = false;

    function animateTilt() {
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;
      quranBook.style.transform = `rotateY(${curY.toFixed(2)}deg) rotateX(${curX.toFixed(2)}deg)`;

      if (Math.abs(targetX - curX) > 0.03 || Math.abs(targetY - curY) > 0.03 || tiltActive) {
        window.requestAnimationFrame(animateTilt);
      }
    }

    heroVisual.addEventListener("pointermove", e => {
      const r = heroVisual.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      const clamp = (v, max) => Math.max(-max, Math.min(max, v));
      targetY = -18 + clamp(nx * 8, 8);
      targetX = 6 - clamp(ny * 8, 8);
      if (!tiltActive) {
        tiltActive = true;
        window.requestAnimationFrame(animateTilt);
      }
    });

    heroVisual.addEventListener("pointerleave", () => {
      tiltActive = false;
      targetX = 6;
      targetY = -18;
      window.requestAnimationFrame(animateTilt);
    });
  }

  if (heroVisual && !heroVisual.querySelector(".ayah-explorer")) {
    const reflections = [
      {
        ar: "وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ",
        ur: "اور بیشک ہم نے قرآن کو نصیحت کے لیے آسان کر دیا ہے، تو کیا کوئی نصیحت قبول کرنے والا ہے؟",
        en: "“And We have certainly made the Qur'an easy for remembrance, so is there any who will remember?”",
        ref: "Surah Al-Qamar · 54:17"
      },
      {
        ar: "الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
        ur: "جو لوگ ایمان لائے اور ان کے دل اللہ کے ذکر سے مطمئن ہوتے ہیں، جان لو کہ اللہ ہی کے ذکر سے دلوں کو اطمینان نصیب ہوتا ہے۔",
        en: "“Those who believe and whose hearts find comfort in the remembrance of Allah. Surely in the remembrance of Allah do hearts find comfort.”",
        ref: "Surah Ar-Ra'd · 13:28"
      },
      {
        ar: "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
        ur: "بے شک تنگی کے ساتھ آسانی بھی ہے۔",
        en: "“Indeed, with hardship will be ease.”",
        ref: "Surah Ash-Sharh · 94:6"
      }
    ];

    let activeIdx = 0;
    const explorer = document.createElement("div");
    explorer.className = "ayah-explorer";
    explorer.innerHTML = `
      <div class="ayah-explorer-top">
        <span class="ayah-explorer-badge">Daily Reflection · Ayah Explorer</span>
        <div class="ayah-explorer-nav">
          <button type="button" class="ayah-exp-btn" data-dir="-1" aria-label="Previous Ayah">‹</button>
          <button type="button" class="ayah-exp-btn" data-dir="1" aria-label="Next Ayah">›</button>
        </div>
      </div>
      <div class="ayah-exp-body">
        <p class="ayah-exp-ar" lang="ar" dir="rtl"></p>
        <p class="ayah-exp-ur" lang="ur" dir="rtl"></p>
        <p class="ayah-exp-en"></p>
        <p class="ayah-exp-ref"></p>
      </div>
      <div class="ayah-exp-dots" aria-hidden="true"></div>
    `;

    const bodyEl = explorer.querySelector(".ayah-exp-body");
    const arEl = explorer.querySelector(".ayah-exp-ar");
    const urEl = explorer.querySelector(".ayah-exp-ur");
    const enEl = explorer.querySelector(".ayah-exp-en");
    const refEl = explorer.querySelector(".ayah-exp-ref");
    const dotsEl = explorer.querySelector(".ayah-exp-dots");

    reflections.forEach((_, idx) => {
      const dot = document.createElement("span");
      if (idx === 0) dot.classList.add("active");
      dotsEl.appendChild(dot);
    });

    function renderAyah(idx, animate) {
      const item = reflections[idx];
      const applyText = () => {
        arEl.textContent = item.ar;
        urEl.textContent = item.ur;
        enEl.textContent = item.en;
        refEl.textContent = item.ref;
        dotsEl.querySelectorAll("span").forEach((d, i) => d.classList.toggle("active", i === idx));
      };

      if (!animate || prefersReduced) {
        applyText();
        return;
      }
      bodyEl.classList.add("switching");
      setTimeout(() => {
        applyText();
        bodyEl.classList.remove("switching");
      }, 180);
    }

    explorer.querySelectorAll(".ayah-exp-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const dir = Number(btn.dataset.dir);
        activeIdx = (activeIdx + dir + reflections.length) % reflections.length;
        renderAyah(activeIdx, true);
      });
    });

    renderAyah(0, false);
    heroVisual.appendChild(explorer);
  }

  // 5. Complete Pro Toolbar + Sliding Pill + Continue Reading Memory
  const toolsBar = document.querySelector(".tools");
  const searchInput = document.getElementById("search");
  const grid = document.getElementById("grid");
  const cards = [...document.querySelectorAll("#grid .card")];

  if (toolsBar && searchInput && grid && cards.length) {
    document.addEventListener("keydown", e => {
      if (
        e.key === "/" &&
        document.activeElement !== searchInput &&
        !/INPUT|TEXTAREA/.test(document.activeElement?.tagName || "")
      ) {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === "Escape" && document.activeElement === searchInput && searchInput.value) {
        searchInput.value = "";
        searchInput.dispatchEvent(new Event("input", { bubbles: true }));
      }
    });

    const proBar = document.createElement("div");
    proBar.className = "pro-toolbar";

    const chips = [
      { label: "All 114", query: "" },
      { label: "Al-Fatihah", query: "Al-Fatihah" },
      { label: "Al-Kahf", query: "Al-Kahf" },
      { label: "Ya-Sin", query: "Ya-Sin" },
      { label: "Ar-Rahman", query: "Ar-Rahman" },
      { label: "Al-Mulk", query: "Al-Mulk" }
    ];

    const chipWrap = document.createElement("div");
    chipWrap.className = "quick-chips";

    const slider = document.createElement("div");
    slider.className = "chip-slider";
    chipWrap.appendChild(slider);

    function moveSlider(activeBtn) {
      if (!activeBtn) return;
      slider.style.width = `${activeBtn.offsetWidth}px`;
      slider.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
    }

    const chipButtons = chips.map((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quick-chip" + (idx === 0 ? " active" : "");
      btn.textContent = item.label;
      btn.dataset.query = item.query.toLowerCase();

      btn.addEventListener("click", () => {
        chipButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        moveSlider(btn);
        searchInput.value = item.query;
        searchInput.dispatchEvent(new Event("input", { bubbles: true }));
      });

      chipWrap.appendChild(btn);
      return btn;
    });

    proBar.appendChild(chipWrap);

    // Continue Reading pill (remembers last PDF or Encyclopedia opened)
    const STORAGE_KEY = "alquran_last_surah";
    const continueSlot = document.createElement("div");
    continueSlot.id = "alquran-continue-slot";
    proBar.appendChild(continueSlot);

    function renderContinuePill() {
      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
        if (!saved || !saved.name) return;

        if (saved.type === "ayah") {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "continue-pill";
          btn.textContent = `Continue from where you left: ${saved.num} ${saved.name} · Ayah ${saved.ayahNum} →`;
          btn.addEventListener("click", () => {
            if (typeof window.openSurahReader === "function") {
              window.openSurahReader(Number(saved.num), saved.name, Number(saved.ayahNum) || 1);
            }
          });
          continueSlot.replaceChildren(btn);
        } else if (saved.type === "info") {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "continue-pill";
          btn.textContent = `Continue Info: ${saved.num} ${saved.name} →`;
          btn.addEventListener("click", () => {
            const targetCard = cards[Number(saved.num) - 1];
            const infoBtn = targetCard?.querySelector(".surah-info-button");
            if (infoBtn) infoBtn.click();
          });
          continueSlot.replaceChildren(btn);
        } else if (saved.href) {
          const link = document.createElement("a");
          link.className = "continue-pill";
          link.href = saved.href;
          link.target = "_blank";
          link.rel = "noopener";
          link.textContent = `Continue PDF: ${saved.num} ${saved.name} ↗`;
          continueSlot.replaceChildren(link);
        }
      } catch (_) {}
    }

    renderContinuePill();

    grid.addEventListener("click", e => {
      const card = e.target.closest(".card");
      if (!card) return;
      const num = card.querySelector(".num")?.textContent.trim() || "";
      const name = card.querySelector(".name")?.textContent.trim() || "";
      const pdfLink = e.target.closest("a.btn");
      const infoBtn = e.target.closest(".surah-info-button");

      try {
        if (pdfLink) {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ type: "pdf", num, name, href: pdfLink.getAttribute("href") || "" })
          );
          renderContinuePill();
        } else if (infoBtn) {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ type: "info", num, name })
          );
          renderContinuePill();
        }
      } catch (_) {}
    });

    toolsBar.insertAdjacentElement("afterend", proBar);
    window.requestAnimationFrame(() => moveSlider(chipButtons[0]));
    window.addEventListener("resize", () => {
      const active = chipWrap.querySelector(".quick-chip.active");
      if (active) moveSlider(active);
    }, { passive: true });

    // 6. Staggered Scroll & Filter Choreography (30ms stagger)
    const choreoTargets = [...cards, ...document.querySelectorAll(".learn-card, .learn-section")];
    choreoTargets.forEach(el => el.classList.add("choreo-item"));

    if ("IntersectionObserver" in window && !prefersReduced) {
      let batchCount = 0;
      const obs = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const delay = Math.min(batchCount * 30, 270);
              batchCount++;
              entry.target.style.transitionDelay = `${delay}ms`;
              entry.target.classList.add("is-shown");
              obs.unobserve(entry.target);
            }
          });
          setTimeout(() => { batchCount = 0; }, 120);
        },
        { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
      );
      choreoTargets.forEach(el => obs.observe(el));
    } else {
      choreoTargets.forEach(el => el.classList.add("is-shown"));
    }

    searchInput.addEventListener("input", () => {
      const val = searchInput.value.trim().toLowerCase();
      toolsBar.classList.toggle("searching", val.length > 0);

      const matchedChip = chipButtons.find(b => b.dataset.query === val);
      if (matchedChip) {
        chipButtons.forEach(b => b.classList.remove("active"));
        matchedChip.classList.add("active");
        moveSlider(matchedChip);
      }

      let visibleIdx = 0;
      cards.forEach(card => {
        if (!card.hidden) {
          card.style.transitionDelay = `${Math.min(visibleIdx * 30, 240)}ms`;
          card.classList.add("is-shown");
          visibleIdx++;
        }
      });
    });
  }


  // 7. Interactive Surah Reader + Ayah Finder + Download Fix + Auto-Resume
  if (grid && cards.length) {
    const PROGRESS_MAP_KEY = "alquran_surah_progress_v1";
    const LAST_SURAH_KEY = "alquran_last_surah";
    const CACHE_PREFIX = "alquran_surah_cache_v1_";

    function showToast(msg) {
      let toast = document.getElementById("alquran-toast");
      if (!toast) {
        toast = document.createElement("div");
        toast.id = "alquran-toast";
        toast.className = "alquran-toast";
        document.body.appendChild(toast);
      }
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(toast._timer);
      toast._timer = setTimeout(() => toast.classList.remove("show"), 4500);
    }

    function normalizeSearchText(str) {
      return String(str || "")
        .toLowerCase()
        .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
        .replace(/[\u0622\u0623\u0625\u0671]/g, "\u0627")
        .replace(/\u0649/g, "\u064A")
        .replace(/\u0629/g, "\u0647")
        .replace(/\s+/g, " ")
        .trim();
    }

    function getProgressMap() {
      try {
        return JSON.parse(localStorage.getItem(PROGRESS_MAP_KEY) || "{}");
      } catch (_) {
        return {};
      }
    }

    // Fix Download button: force file download via Blob on http(s), and handle file:// cleanly
    grid.addEventListener("click", async e => {
      const dlLink = e.target.closest("a.btn[download]");
      if (!dlLink) return;
      const href = dlLink.getAttribute("href");
      if (!href) return;
      const filename = href.split("/").pop() || "surah.pdf";
      dlLink.setAttribute("download", filename);

      if (location.protocol === "http:" || location.protocol === "https:") {
        e.preventDefault();
        const origText = dlLink.textContent;
        dlLink.textContent = "Downloading...";
        try {
          const res = await fetch(href);
          if (!res.ok) throw new Error("HTTP error");
          const blob = await res.blob();
          const blobUrl = URL.createObjectURL(blob);
          const tempA = document.createElement("a");
          tempA.href = blobUrl;
          tempA.download = filename;
          document.body.appendChild(tempA);
          tempA.click();
          tempA.remove();
          setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
        } catch (_) {
          window.open(href, "_blank", "noopener");
        } finally {
          dlLink.textContent = origText;
        }
      } else {
        // Local file:// folder: Chrome blocks 1-click download on file:// PDFs and opens them in-tab.
        // Open in a new tab so the user doesn't lose the page, and show a clear tip.
        dlLink.setAttribute("target", "_blank");
        dlLink.setAttribute("rel", "noopener");
        showToast("Opened PDF in a new tab (browsers block 1-click download from local file:// folders; press Ctrl+S to save, or use your live GitHub Pages link).");
      }
    });

    // Add "Read Ayahs" / "Continue from where you left" button to every Surah card
    function syncCardReaderButtons() {
      const map = getProgressMap();
      cards.forEach((card, idx) => {
        const actions = card.querySelector(".actions");
        if (!actions) return;
        const num = Number(card.querySelector(".num")?.textContent.trim() || idx + 1);
        const name = card.querySelector(".name")?.textContent.trim() || `Surah ${num}`;
        const savedAyah = Number(map[String(num)] || 0);

        let btn = actions.querySelector(".reader-btn");
        if (!btn) {
          btn = document.createElement("button");
          btn.type = "button";
          btn.className = "btn reader-btn";
          btn.addEventListener("click", () => {
            window.openSurahReader(num, name);
          });
          actions.appendChild(btn);
        }

        if (savedAyah > 0) {
          btn.textContent = "Continue from where you left";
          btn.title = `Continue from Ayah ${savedAyah}`;
        } else {
          btn.textContent = "Read Ayahs";
          btn.title = `Read ${name} Ayah by Ayah`;
        }
      });
    }

    syncCardReaderButtons();

    // Build Surah Reader modal once
    const modal = document.createElement("div");
    modal.id = "surah-reader-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Surah Ayah Reader");
    modal.innerHTML = `
      <div class="sr-dialog">
        <div class="sr-header">
          <div class="sr-top-row">
            <div class="sr-title-wrap">
              <h3 id="sr-title">Surah Reader</h3>
              <div class="sr-meta" id="sr-meta">Loading Surah...</div>
            </div>
            <button type="button" class="sr-close" id="sr-close" aria-label="Close Surah Reader">&times;</button>
          </div>
          <div class="sr-controls">
            <form class="sr-jump-form" id="sr-jump-form">
              <input type="number" min="1" class="sr-input ayah-num" id="sr-ayah-input" placeholder="Ayah # (e.g. 255)">
              <button type="submit" class="sr-pill-btn">Find Ayah</button>
            </form>
            <input type="search" class="sr-input ayah-search" id="sr-search-input" placeholder="Search Arabic, Urdu, or English word...">
            <button type="button" class="sr-pill-btn active" id="sr-toggle-ur">Urdu</button>
            <button type="button" class="sr-pill-btn active" id="sr-toggle-en">English</button>
            <button type="button" class="sr-pill-btn" id="sr-resume-btn" hidden>Continue from where you left</button>
            <span class="sr-status" id="sr-status"></span>
          </div>
        </div>
        <div class="sr-body" id="sr-body"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const srTitle = modal.querySelector("#sr-title");
    const srMeta = modal.querySelector("#sr-meta");
    const srClose = modal.querySelector("#sr-close");
    const srJumpForm = modal.querySelector("#sr-jump-form");
    const srAyahInput = modal.querySelector("#sr-ayah-input");
    const srSearchInput = modal.querySelector("#sr-search-input");
    const srToggleUr = modal.querySelector("#sr-toggle-ur");
    const srToggleEn = modal.querySelector("#sr-toggle-en");
    const srResumeBtn = modal.querySelector("#sr-resume-btn");
    const srStatus = modal.querySelector("#sr-status");
    const srBody = modal.querySelector("#sr-body");

    let currentSurah = null;
    let showUr = true;
    let showEn = true;
    let ayahObserver = null;
    let ignoreObserverUntil = 0;

    function saveAyahProgress(surahNum, surahName, ayahNum, forceSet = false) {
      if (!surahNum || !ayahNum) return;
      const map = getProgressMap();
      const prevSaved = Number(map[String(surahNum)] || 0);
      // Scrolling up should NOT erase further Ayahs you already read unless you explicitly click Bookmark Here
      if (!forceSet && prevSaved > ayahNum) {
        return;
      }

      const padded = String(surahNum).padStart(3, "0");
      try {
        map[String(surahNum)] = ayahNum;
        localStorage.setItem(PROGRESS_MAP_KEY, JSON.stringify(map));
        localStorage.setItem(
          LAST_SURAH_KEY,
          JSON.stringify({ type: "ayah", num: padded, name: surahName, ayahNum })
        );
      } catch (_) {}

      srStatus.textContent = `Resume point: Ayah ${ayahNum}`;
      srBody.querySelectorAll(".sr-ayah-card").forEach(c => {
        const cNum = Number(c.dataset.ayah);
        const isTarget = cNum === Number(ayahNum);
        const isRead = cNum <= Number(ayahNum);
        c.classList.toggle("is-active", isTarget);
        c.classList.toggle("is-read", isRead);
        const readTag = c.querySelector(".sr-read-tag");
        if (readTag) readTag.hidden = !isRead;
        const saveBtn = c.querySelector(".sr-save-btn");
        if (saveBtn) {
          saveBtn.classList.toggle("saved", isTarget);
          saveBtn.textContent = isTarget ? "Resume Point ✓" : "Bookmark Here";
        }
      });

      srResumeBtn.hidden = false;
      srResumeBtn.textContent = `Continue from where you left (Ayah ${ayahNum})`;
      srResumeBtn.onclick = () => jumpToAyah(ayahNum);

      syncCardReaderButtons();

      const continueSlot = document.getElementById("alquran-continue-slot");
      if (continueSlot) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "continue-pill";
        btn.textContent = `Continue from where you left: ${padded} ${surahName} · Ayah ${ayahNum} →`;
        btn.addEventListener("click", () => window.openSurahReader(surahNum, surahName, ayahNum));
        continueSlot.replaceChildren(btn);
      }
    }

    function jumpToAyah(ayahNum) {
      if (!currentSurah) return;
      const total = currentSurah.ayahs.length;
      const clamped = Math.max(1, Math.min(total, Number(ayahNum) || 1));
      srSearchInput.value = "";
      srBody.querySelectorAll(".sr-ayah-card").forEach(c => { c.hidden = false; });

      const target = srBody.querySelector(`.sr-ayah-card[data-ayah="${clamped}"]`);
      if (target) {
        ignoreObserverUntil = Date.now() + 1100;
        const topPos = Math.max(0, target.offsetTop - srBody.offsetTop - 14);
        srBody.scrollTo({
          top: topPos,
          behavior: prefersReduced ? "auto" : "smooth"
        });
        srBody.querySelectorAll(".sr-ayah-card").forEach(c => {
          c.classList.toggle("is-active", Number(c.dataset.ayah) === clamped);
        });
        saveAyahProgress(currentSurah.num, currentSurah.name, clamped, false);
      }
    }

    function closeReader() {
      modal.classList.remove("open");
      if (ayahObserver) {
        ayahObserver.disconnect();
        ayahObserver = null;
      }
    }

    srClose.addEventListener("click", closeReader);
    modal.addEventListener("click", e => {
      if (e.target === modal) closeReader();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && modal.classList.contains("open")) closeReader();
    });

    srJumpForm.addEventListener("submit", e => {
      e.preventDefault();
      const raw = srAyahInput.value.trim();
      if (!raw) return;
      if (!currentSurah) {
        srStatus.textContent = "Please wait, loading Ayahs...";
        return;
      }
      jumpToAyah(Number(raw));
    });

    srSearchInput.addEventListener("input", () => {
      if (!currentSurah) return;
      const raw = srSearchInput.value.trim();
      const q = normalizeSearchText(raw);
      const isPureNum = /^\d+$/.test(raw);
      let shown = 0;

      srBody.querySelectorAll(".sr-ayah-card").forEach(card => {
        const match = !q
          ? true
          : isPureNum
            ? Number(card.dataset.ayah) === Number(raw)
            : (card.dataset.search || "").includes(q);
        card.hidden = !match;
        if (match) shown++;
      });

      srStatus.textContent = q ? `${shown} Ayah(s) found` : "";
    });

    srToggleUr.addEventListener("click", () => {
      showUr = !showUr;
      srToggleUr.classList.toggle("active", showUr);
      srBody.querySelectorAll(".sr-ur").forEach(el => { el.hidden = !showUr; });
    });

    srToggleEn.addEventListener("click", () => {
      showEn = !showEn;
      srToggleEn.classList.toggle("active", showEn);
      srBody.querySelectorAll(".sr-en").forEach(el => { el.hidden = !showEn; });
    });

    async function fetchSurahEditions(surahNum) {
      const cacheKey = CACHE_PREFIX + surahNum;
      try {
        const cached = localStorage.getItem(cacheKey);
        if (cached) return JSON.parse(cached);
      } catch (_) {}

      const url = `https://api.alquran.cloud/v1/surah/${surahNum}/editions/quran-uthmani,ur.jalandhry,en.sahih`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to load Surah");
      const json = await res.json();
      if (!json || !Array.isArray(json.data) || json.data.length < 3) {
        throw new Error("Invalid Quran API response");
      }

      const [arEd, urEd, enEd] = json.data;
      const ayahs = arEd.ayahs.map((a, i) => ({
        num: a.numberInSurah,
        ar: a.text,
        ur: urEd.ayahs[i]?.text || "",
        en: enEd.ayahs[i]?.text || ""
      }));

      const payload = {
        num: surahNum,
        arName: arEd.name,
        enName: arEd.englishName,
        revelation: arEd.revelationType,
        ayahs
      };

      try {
        localStorage.setItem(cacheKey, JSON.stringify(payload));
      } catch (_) {}
      return payload;
    }

    window.openSurahReader = async function (surahNum, surahName, targetAyah) {
      currentSurah = null;
      modal.classList.add("open");
      srTitle.textContent = `${String(surahNum).padStart(3, "0")}. ${surahName}`;
      srMeta.textContent = "Loading Arabic, Urdu, and English...";
      srStatus.textContent = "";
      srSearchInput.value = "";
      srAyahInput.value = "";
      srBody.innerHTML = `<div class="sr-empty">Loading Surah ${surahName}...</div>`;

      const progressMap = getProgressMap();
      const savedAyah = Number(progressMap[String(surahNum)] || 0);
      if (savedAyah > 0) {
        srResumeBtn.hidden = false;
        srResumeBtn.textContent = `Continue from where you left (Ayah ${savedAyah})`;
        srResumeBtn.onclick = () => jumpToAyah(savedAyah);
      } else {
        srResumeBtn.hidden = true;
      }

      try {
        const data = await fetchSurahEditions(surahNum);
        currentSurah = { num: surahNum, name: surahName, ayahs: data.ayahs };
        srAyahInput.max = String(data.ayahs.length);
        srAyahInput.placeholder = `Ayah 1–${data.ayahs.length}`;
        srMeta.textContent = `${data.arName} · ${data.ayahs.length} Ayahs · ${data.revelation}`;

        const frag = document.createDocumentFragment();
        if (surahNum !== 1 && surahNum !== 9) {
          const bis = document.createElement("div");
          bis.className = "sr-bismillah";
          bis.textContent = "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ";
          frag.appendChild(bis);
        }

        const startAyah = targetAyah || savedAyah || 1;

        data.ayahs.forEach(item => {
          const card = document.createElement("article");
          card.className = "sr-ayah-card" + (item.num === startAyah ? " is-active" : "") + (item.num <= startAyah ? " is-read" : "");
          card.dataset.ayah = String(item.num);
          card.dataset.search = normalizeSearchText(`${item.num} ${item.ar} ${item.ur} ${item.en}`);

          const head = document.createElement("div");
          head.className = "sr-ayah-head";

          const badge = document.createElement("span");
          badge.className = "sr-ayah-badge";
          badge.textContent = `${surahNum}:${item.num}`;

          const readTag = document.createElement("span");
          readTag.className = "sr-read-tag";
          readTag.textContent = "Read ✓";
          readTag.hidden = item.num > startAyah;

          const actions = document.createElement("div");
          actions.className = "sr-ayah-actions";

          const saveBtn = document.createElement("button");
          saveBtn.type = "button";
          saveBtn.className = "sr-mini-btn sr-save-btn" + (item.num === startAyah ? " saved" : "");
          saveBtn.textContent = item.num === startAyah ? "Resume Point ✓" : "Bookmark Here";
          saveBtn.addEventListener("click", () => saveAyahProgress(surahNum, surahName, item.num, true));

          const copyBtn = document.createElement("button");
          copyBtn.type = "button";
          copyBtn.className = "sr-mini-btn";
          copyBtn.textContent = "Copy";
          copyBtn.addEventListener("click", async () => {
            const text = `${surahName} (${surahNum}:${item.num})\n${item.ar}\n${item.ur}\n${item.en}`;
            try {
              await navigator.clipboard.writeText(text);
              copyBtn.textContent = "Copied ✓";
              setTimeout(() => { copyBtn.textContent = "Copy"; }, 1400);
            } catch (_) {}
          });

          actions.append(saveBtn, copyBtn);
          head.append(badge, readTag, actions);

          const arP = document.createElement("p");
          arP.className = "sr-ar";
          arP.lang = "ar";
          arP.dir = "rtl";
          arP.textContent = item.ar;

          const urP = document.createElement("p");
          urP.className = "sr-ur";
          urP.lang = "ur";
          urP.dir = "rtl";
          urP.textContent = item.ur;
          urP.hidden = !showUr;

          const enP = document.createElement("p");
          enP.className = "sr-en";
          enP.textContent = item.en;
          enP.hidden = !showEn;

          card.append(head, arP, urP, enP);
          frag.appendChild(card);
        });

        srBody.replaceChildren(frag);

        // Auto-save whichever Ayah the user scrolls to manually
        if (ayahObserver) ayahObserver.disconnect();
        let scrollSaveTimer = null;
        if ("IntersectionObserver" in window) {
          ayahObserver = new IntersectionObserver(
            entries => {
              if (Date.now() < ignoreObserverUntil) return;
              const visible = entries.find(en => en.isIntersecting);
              if (!visible) return;
              const ayNum = Number(visible.target.dataset.ayah);
              clearTimeout(scrollSaveTimer);
              scrollSaveTimer = setTimeout(() => {
                if (Date.now() < ignoreObserverUntil) return;
                saveAyahProgress(surahNum, surahName, ayNum);
              }, 350);
            },
            { root: srBody, threshold: 0.55 }
          );
          srBody.querySelectorAll(".sr-ayah-card").forEach(c => ayahObserver.observe(c));
        }

        if (startAyah > 1) {
          setTimeout(() => jumpToAyah(startAyah), 90);
        } else {
          srBody.scrollTop = 0;
          saveAyahProgress(surahNum, surahName, 1);
        }
      } catch (err) {
        srBody.innerHTML = `<div class="sr-empty">Could not load Ayahs right now. Please check your internet connection or use <strong>Open PDF</strong>.</div>`;
      }
    };
  }

  console.log("Al-Quran Surbee-Inspired Motion Engine Ready");
});