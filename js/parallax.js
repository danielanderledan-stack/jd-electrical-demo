/* ===== JD Electrical demo — parallax + image auto-upgrade ===== */
(function () {
  "use strict";

  /* --- 1. Auto-upgrade images ---------------------------------------
     HTML points at the REAL files (background.jpg / foreground.png).
     If they aren't there yet, swap to the bundled .svg placeholders so
     the demo still renders. Drop the real files in /images and they
     take over automatically — no code change needed.                  */
  document.querySelectorAll("img[data-fallback]").forEach(function (img) {
    img.addEventListener("error", function onErr() {
      img.removeEventListener("error", onErr);
      img.src = img.getAttribute("data-fallback");
    });
    // If the browser already errored before JS ran, retrigger.
    if (img.complete && img.naturalWidth === 0) {
      img.src = img.getAttribute("data-fallback");
    }
  });

  /* --- 2. Parallax --------------------------------------------------- */
  var hero = document.getElementById("hero");
  var bg = hero && hero.querySelector(".hero__bg");
  var fg = hero && hero.querySelector(".hero__fg");
  if (!hero || !bg || !fg) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  // Tuning — kept subtle on purpose.
  var BG_FACTOR = 0.18;   // background drifts slowly (depth)
  var FG_FACTOR = 0.42;   // foreground descends faster than the page
  var FG_START = -6;      // %: foreground begins slightly HIGH

  var ticking = false;
  var heroHeight = hero.offsetHeight;

  function apply() {
    ticking = false;
    var rect = hero.getBoundingClientRect();
    // progress: 0 when hero top hits viewport top, grows as we scroll past
    var scrolled = Math.max(0, -rect.top);

    // Background: gentle downward drift = slower-than-scroll feel
    bg.style.transform = "translate3d(0," + (scrolled * BG_FACTOR) + "px,0)";

    // Foreground: starts high, slides DOWN until it leaves the frame (slightly low)
    var fgY = FG_START + (scrolled * FG_FACTOR) / heroHeight * 100; // in %
    fg.style.transform = "translate(-50%," + fgY + "%)";
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(apply);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () {
    heroHeight = hero.offsetHeight;
    apply();
  });
  apply();
})();
