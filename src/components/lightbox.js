/**
 * Accessible Photo Gallery Lightbox with keyboard & button navigation
 */
export function createLightbox({ root, imgEl, captionEl, closeBtn, prevBtn, nextBtn }) {
  let items = [];
  let currentIndex = 0;

  function render() {
    const item = items[currentIndex];
    if (!item) return;
    imgEl.src = item.src;
    imgEl.alt = item.caption;
    captionEl.textContent = item.caption;
  }

  function open(list, index = 0) {
    items = list;
    currentIndex = Math.max(0, Math.min(index, list.length - 1));
    render();
    root.classList.add("open");
    root.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function close() {
    root.classList.remove("open");
    root.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function step(delta) {
    if (!items.length) return;
    currentIndex = (currentIndex + delta + items.length) % items.length;
    render();
  }

  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", () => step(-1));
  nextBtn.addEventListener("click", () => step(1));
  root.addEventListener("click", (e) => {
    if (e.target === root) close();
  });

  document.addEventListener("keydown", (e) => {
    if (!root.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  return { open, close };
}
