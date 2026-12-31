/**
 * Continuously Active Dynamic Impact Counters
 * Counts smoothly from 0 -> target on view, then repeats in a staggered
 * live wave every 5.5s while visible in viewport (pauses when off-screen).
 */
export function initCounters(container) {
  if (!container) return () => {};
  const elements = Array.from(container.querySelectorAll("[data-counter-target]"));
  if (!elements.length) return () => {};

  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function formatNumber(val) {
    return val.toLocaleString("en-US");
  }

  if (reducedMotion) {
    elements.forEach((el) => {
      el.textContent = formatNumber(Number(el.dataset.counterTarget) || 0);
    });
    return () => {};
  }

  let isVisible = false;
  let cycleTimer = null;
  let activeFrames = new Set();

  function animateElement(el, delayMs = 0) {
    const target = Number(el.dataset.counterTarget) || 0;
    const card = el.closest(".metric-item");
    const duration = target >= 1000 ? 1550 : 1050;

    const startTimeout = window.setTimeout(() => {
      if (card) card.classList.add("pulsing");
      const start = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = formatNumber(Math.round(eased * target));
        if (progress < 1) {
          const id = window.requestAnimationFrame(step);
          activeFrames.add(id);
        } else {
          el.textContent = formatNumber(target);
          if (card) {
            window.setTimeout(() => card.classList.remove("pulsing"), 450);
          }
        }
      }

      const id = window.requestAnimationFrame(step);
      activeFrames.add(id);
    }, delayMs);

    return startTimeout;
  }

  function runWave() {
    if (!isVisible || document.hidden) return;
    elements.forEach((el, idx) => {
      animateElement(el, idx * 110);
    });
  }

  function startLoop() {
    stopLoop();
    runWave();
    cycleTimer = window.setInterval(runWave, 5500);
  }

  function stopLoop() {
    if (cycleTimer) {
      window.clearInterval(cycleTimer);
      cycleTimer = null;
    }
    activeFrames.forEach((id) => window.cancelAnimationFrame(id));
    activeFrames.clear();
  }

  let observer = null;
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!isVisible) {
              isVisible = true;
              startLoop();
            }
          } else {
            isVisible = false;
            stopLoop();
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(container);
  } else {
    isVisible = true;
    startLoop();
  }

  return () => {
    stopLoop();
    if (observer) observer.disconnect();
  };
}
