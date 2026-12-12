
/* =========================================
   AL-QURAN — PREMIUM ANIMATION ENGINE
   Smooth • Elegant • Responsive • No shaking
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // 1. Add animation styles
  const style = document.createElement("style");

  style.textContent = `
    html {
      scroll-behavior: smooth;
    }

    .reveal {
      opacity: 0;
      transform: translateY(28px);
      transition:
        opacity 800ms ease,
        transform 800ms cubic-bezier(.2,.7,.2,1);
    }

    .reveal.visible {
      opacity: 1;
      transform: translateY(0);
    }

    .card {
      transition:
        transform 350ms ease,
        box-shadow 350ms ease,
        border-color 350ms ease !important;
    }

    .card:hover {
      transform: translateY(-7px);
      box-shadow: 0 18px 45px rgba(0, 255, 170, .13);
    }

    .hero-title {
      animation: heroEntrance 1.1s ease both;
    }

    .hero-subtitle {
      animation: heroEntrance 1.3s ease both;
    }

    .scroll-progress {
      position: fixed;
      top: 0;
      left: 0;
      height: 3px;
      width: 0%;
      background: linear-gradient(90deg, #00ffc3, #d6b66b);
      box-shadow: 0 0 12px #00ffc3;
      z-index: 99999;
      pointer-events: none;
    }

    @keyframes heroEntrance {
      from {
        opacity: 0;
        transform: translateY(24px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        scroll-behavior: auto !important;
        animation: none !important;
        transition: none !important;
      }

      .reveal {
        opacity: 1;
        transform: none;
      }
    }
  `;

  document.head.appendChild(style);

  // 2. Scroll progress bar
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  document.body.appendChild(progress);

  function updateProgress() {
    const total =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const percent = total > 0
      ? (window.scrollY / total) * 100
      : 0;

    progress.style.width = percent + "%";
  }

  window.addEventListener("scroll", updateProgress, {
    passive: true
  });

  updateProgress();

  // 3. Reveal sections on scroll
  const sections = document.querySelectorAll(
    "header, main > *, section, footer, .learn-card, .learn-section, .faq-section"
  );

  sections.forEach(element => {
    element.classList.add("reveal");
  });

  // 4. Reveal Surah cards with staggered timing
  const cards = document.querySelectorAll(".card");

  cards.forEach((card, index) => {
    card.classList.add("reveal");
    card.style.transitionDelay =
      (index % 8) * 65 + "ms";
  });

  // 5. Smooth reveal observer
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    document.querySelectorAll(".reveal").forEach(element => {
      observer.observe(element);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(element => {
      element.classList.add("visible");
    });
  }

  // 6. Add hero animation to headings
  const heroHeading = document.querySelector(
    "header h1, .hero h1, .hero-title"
  );

  if (heroHeading) {
    heroHeading.classList.add("hero-title");
  }

  console.log("Al-Quran Premium Animations Loaded!");
});
