/**
 * Scroll-triggered smooth easing impact counters
 */
export function initCounters(container) {
  if (!container) return;
  const elements = Array.from(container.querySelectorAll("[data-counter-target]"));
  if (!elements.length) return;

  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function formatNumber(val) {
    return val.toLocaleString("en-US");
  }

  function animateElement(el) {
    if (el.dataset.counted === "true") return;
    el.dataset.counted = "true";

    const target = Number(el.dataset.counterTarget) || 0;
    if (reducedMotion) {
      el.textContent = formatNumber(target);
      return;
    }

    const duration = target >= 1000 ? 1850 : 1250;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = formatNumber(current);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = formatNumber(target);
      }
    }

    window.requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateElement(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    elements.forEach((el) => observer.observe(el));
  } else {
    elements.forEach(animateElement);
  }
}
