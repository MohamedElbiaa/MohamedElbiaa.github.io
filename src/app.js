import { SITE_DATA, I18N } from "./data/content.js";
import { initBackgroundCanvas } from "./components/canvasBg.js";
import { initCounters } from "./components/counters.js";
import { createLightbox } from "./components/lightbox.js";

const STORAGE_LANG_KEY = "elbiaa_portfolio_lang_v1";
const STORAGE_THEME_KEY = "elbiaa_portfolio_theme_v2";
const THEME_META_COLORS = {
  light: "#FFFFFF",
  obsidian: "#09090B",
  cobalt: "#060F1E"
};

const state = {
  lang: "en",
  theme: "light",
  activeFilter: "all"
};

let cleanupCounters = null;
let lightboxInstance = null;

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function createExternalArrowSvg() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "14");
  svg.setAttribute("height", "14");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("icon-dir");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M7 17L17 7M7 7h10v10");
  svg.appendChild(path);
  return svg;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast._timer);
  showToast._timer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

function applyTheme(themeName, announce = false) {
  const valid = Object.prototype.hasOwnProperty.call(THEME_META_COLORS, themeName) ? themeName : "light";
  state.theme = valid;
  document.documentElement.setAttribute("data-theme", valid);

  const metaTheme = document.getElementById("metaThemeColor");
  if (metaTheme) {
    metaTheme.setAttribute("content", THEME_META_COLORS[valid]);
  }

  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    const isActive = btn.getAttribute("data-theme-choice") === valid;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  try {
    window.localStorage.setItem(STORAGE_THEME_KEY, valid);
  } catch (_) {}

  if (announce) {
    showToast(t(`theme.${valid}`));
  }
}

function applyStaticI18n() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (key) node.textContent = t(key);
  });

  const langToggleLabel = document.getElementById("langToggleLabel");
  if (langToggleLabel) {
    langToggleLabel.textContent = state.lang === "en" ? "العربية" : "English";
  }
}

function renderMetrics() {
  const grid = document.getElementById("metricsGrid");
  if (!grid) return;

  if (cleanupCounters) {
    cleanupCounters();
    cleanupCounters = null;
  }

  grid.innerHTML = "";

  SITE_DATA.metrics.forEach((m) => {
    const card = el("div", "metric-item");
    const valRow = el("div", "metric-value");

    if (m.prefix) {
      valRow.appendChild(el("span", "metric-plus", m.prefix));
    }

    const numSpan = el("span", "", "0");
    numSpan.setAttribute("data-counter-target", String(m.target));
    valRow.appendChild(numSpan);

    if (m.suffix) {
      valRow.appendChild(el("span", "metric-plus", m.suffix));
    }

    const label = el("div", "metric-label", m[state.lang]);
    card.append(valRow, label);
    grid.appendChild(card);
  });

  cleanupCounters = initCounters(grid);
}

function renderAbout() {
  const pillarsWrap = document.getElementById("aboutPillars");
  if (pillarsWrap) {
    pillarsWrap.innerHTML = "";
    SITE_DATA.pillars.forEach((p) => {
      const card = el("div", "pillar-card");
      card.append(
        el("span", "pillar-num", p.num),
        el("h3", "pillar-title", p.title[state.lang]),
        el("p", "pillar-desc", p.desc[state.lang])
      );
      pillarsWrap.appendChild(card);
    });
  }

  const instWrap = document.getElementById("institutionStrip");
  if (instWrap) {
    instWrap.innerHTML = "";
    SITE_DATA.institutions.forEach((inst) => {
      instWrap.appendChild(el("span", "inst-tag", inst[state.lang]));
    });
  }
}

function openProjectModal(project) {
  const backdrop = document.getElementById("projectModal");
  const idxEl = document.getElementById("modalIndex");
  const titleEl = document.getElementById("modalTitle");
  const bodyEl = document.getElementById("projectModalBody");
  if (!backdrop || !idxEl || !titleEl || !bodyEl) return;

  idxEl.textContent = `${project.index} · ${project.category[state.lang]}`;
  titleEl.textContent = project.name;
  bodyEl.innerHTML = "";

  bodyEl.appendChild(el("p", "modal-text", project.solution[state.lang]));

  const ul = el("ul", "modal-list");
  project.highlights[state.lang].forEach((point) => {
    ul.appendChild(el("li", "", point));
  });
  bodyEl.appendChild(ul);

  const actions = el("div", "modal-actions");
  const liveBtn = el("a", "btn btn-primary btn-sm", t("projects.liveDemo"));
  liveBtn.href = project.liveUrl;
  liveBtn.target = "_blank";
  liveBtn.rel = "noopener noreferrer";
  liveBtn.appendChild(createExternalArrowSvg());

  const repoBtn = el("a", "btn btn-secondary btn-sm", t("projects.sourceCode"));
  repoBtn.href = project.repoUrl;
  repoBtn.target = "_blank";
  repoBtn.rel = "noopener noreferrer";

  actions.append(liveBtn, repoBtn);
  bodyEl.appendChild(actions);

  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function renderProjects() {
  const stack = document.getElementById("projectsStack");
  if (!stack) return;
  stack.innerHTML = "";

  SITE_DATA.projects.forEach((proj) => {
    const card = el("article", "project-card");

    const top = el("div", "project-top");
    const idGroup = el("div", "project-id-group");
    idGroup.append(
      el("span", "project-num", proj.index),
      el("h3", "project-name", proj.name)
    );
    top.append(idGroup, el("span", "project-category", proj.category[state.lang]));

    const bodyGrid = el("div", "project-body-grid");

    const problemBox = el("div", "ps-box");
    problemBox.append(
      el("span", "ps-label ps-label-problem", t("projects.problemLabel")),
      el("p", "ps-text", proj.problem[state.lang])
    );

    const solutionBox = el("div", "ps-box");
    solutionBox.append(
      el("span", "ps-label ps-label-solution", t("projects.solutionLabel")),
      el("p", "ps-text", proj.solution[state.lang])
    );

    bodyGrid.append(problemBox, solutionBox);

    const footer = el("div", "project-footer");
    const tags = el("div", "tech-tags");
    proj.stack.forEach((tag) => tags.appendChild(el("span", "tech-tag", tag)));

    const actions = el("div", "project-actions");

    const liveLink = el("a", "btn btn-primary btn-sm");
    liveLink.href = proj.liveUrl;
    liveLink.target = "_blank";
    liveLink.rel = "noopener noreferrer";
    liveLink.append(el("span", "", t("projects.liveDemo")), createExternalArrowSvg());

    const repoLink = el("a", "btn btn-secondary btn-sm", t("projects.sourceCode"));
    repoLink.href = proj.repoUrl;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";

    const briefBtn = el("button", "btn btn-secondary btn-sm", t("projects.brief"));
    briefBtn.type = "button";
    briefBtn.addEventListener("click", () => openProjectModal(proj));

    actions.append(liveLink, repoLink, briefBtn);
    footer.append(tags, actions);

    card.append(top, bodyGrid, footer);
    stack.appendChild(card);
  });
}

function renderCredentials() {
  const panel = document.getElementById("credentialsPanel");
  if (!panel) return;
  panel.innerHTML = "";

  SITE_DATA.credentials.forEach((c) => {
    const row = el("div", "cred-row");
    row.append(
      el("span", "cred-row-kicker", c.kicker[state.lang]),
      el("h3", "cred-row-title", c.title[state.lang]),
      el("p", "cred-row-sub", c.sub[state.lang])
    );
    panel.appendChild(row);
  });
}

function renderGallery() {
  const filterWrap = document.getElementById("galleryFilters");
  const grid = document.getElementById("galleryGrid");
  if (!filterWrap || !grid) return;

  filterWrap.innerHTML = "";
  SITE_DATA.galleryFilters.forEach((f) => {
    const btn = el("button", `filter-btn${state.activeFilter === f.id ? " active" : ""}`, f[state.lang]);
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(state.activeFilter === f.id));
    btn.addEventListener("click", () => {
      state.activeFilter = f.id;
      renderGallery();
    });
    filterWrap.appendChild(btn);
  });

  const filtered = state.activeFilter === "all"
    ? SITE_DATA.gallery
    : SITE_DATA.gallery.filter((item) => item.category === state.activeFilter);

  grid.innerHTML = "";
  const lightboxPayload = filtered.map((item) => ({
    src: item.src,
    caption: item.caption[state.lang]
  }));

  filtered.forEach((item, idx) => {
    const card = el("button", "gallery-card");
    card.type = "button";

    const thumbWrap = el("div", "gallery-thumb-wrap");
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.caption[state.lang];
    img.className = "gallery-thumb";
    img.loading = "lazy";
    thumbWrap.appendChild(img);

    const meta = el("div", "gallery-meta");
    meta.append(
      el("span", "gallery-cat", item.catLabel[state.lang]),
      el("p", "gallery-caption", item.caption[state.lang])
    );

    card.append(thumbWrap, meta);
    card.addEventListener("click", () => {
      if (lightboxInstance) lightboxInstance.open(lightboxPayload, idx);
    });
    grid.appendChild(card);
  });
}

function renderMedia() {
  const list = document.getElementById("pressList");
  if (!list) return;
  list.innerHTML = "";

  SITE_DATA.press.forEach((item) => {
    const a = el("a", "press-item");
    a.href = item.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";

    const textWrap = el("div");
    textWrap.append(
      el("span", "press-outlet", item.outlet[state.lang]),
      el("span", "press-topic", item.topic[state.lang])
    );

    const arrow = el("span", "press-arrow");
    arrow.appendChild(createExternalArrowSvg());

    a.append(textWrap, arrow);
    list.appendChild(a);
  });
}

function renderSocials() {
  const grid = document.getElementById("socialGrid");
  if (!grid) return;
  grid.innerHTML = "";

  SITE_DATA.socials.forEach((s) => {
    const a = el("a", "social-link-card");
    a.href = s.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";

    const info = el("div");
    info.append(
      el("span", "social-name", s.name),
      el("span", "social-handle", s.handle)
    );

    a.append(info, createExternalArrowSvg());
    grid.appendChild(a);
  });
}

function renderAll() {
  applyStaticI18n();
  renderMetrics();
  renderAbout();
  renderProjects();
  renderCredentials();
  renderGallery();
  renderMedia();
  renderSocials();
}

function initScrollReveals() {
  const nodes = Array.from(document.querySelectorAll(".reveal"));
  if (!("IntersectionObserver" in window)) {
    nodes.forEach((n) => n.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  nodes.forEach((n) => observer.observe(n));
}

function wireControls() {
  // Theme Switcher
  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const choice = btn.getAttribute("data-theme-choice");
      if (choice && choice !== state.theme) {
        applyTheme(choice, true);
      }
    });
  });

  // Language Toggle
  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      state.lang = state.lang === "en" ? "ar" : "en";
      try {
        window.localStorage.setItem(STORAGE_LANG_KEY, state.lang);
      } catch (_) {}
      renderAll();
    });
  }

  // Mobile Menu
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  function closeMobileDrawer() {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", "false");
    mobileDrawer.classList.remove("open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      if (open) {
        closeMobileDrawer();
      } else {
        menuToggle.setAttribute("aria-expanded", "true");
        mobileDrawer.classList.add("open");
        mobileDrawer.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      }
    });

    mobileDrawer.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", closeMobileDrawer);
    });
  }

  // Modals
  function bindModalClose(backdropId, closeBtnId) {
    const backdrop = document.getElementById(backdropId);
    const closeBtn = document.getElementById(closeBtnId);
    if (!backdrop || !closeBtn) return;
    const close = () => {
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };
    closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("open")) close();
    });
  }

  bindModalClose("projectModal", "projectModalClose");
  bindModalClose("cvModal", "cvModalClose");

  const openCvModal = () => {
    closeMobileDrawer();
    const cvModal = document.getElementById("cvModal");
    if (!cvModal) return;
    cvModal.classList.add("open");
    cvModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  ["cvBtnNav", "cvBtnHero", "cvBtnMobile"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener("click", openCvModal);
  });

  // Copy Email
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = "mohamedelbiaa.ai@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast(t("toast.copied"));
      } catch (_) {
        showToast(email);
      }
    });
  }
}

function bootstrap() {
  try {
    const savedLang = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (savedLang === "ar" || savedLang === "en") state.lang = savedLang;

    const savedTheme = window.localStorage.getItem(STORAGE_THEME_KEY);
    if (savedTheme && Object.prototype.hasOwnProperty.call(THEME_META_COLORS, savedTheme)) {
      state.theme = savedTheme;
    }
  } catch (_) {}

  applyTheme(state.theme, false);

  lightboxInstance = createLightbox({
    root: document.getElementById("lightbox"),
    imgEl: document.getElementById("lightboxImg"),
    captionEl: document.getElementById("lightboxCaption"),
    closeBtn: document.getElementById("lightboxClose"),
    prevBtn: document.getElementById("lightboxPrev"),
    nextBtn: document.getElementById("lightboxNext")
  });

  initBackgroundCanvas(document.getElementById("bgCanvas"));
  wireControls();
  renderAll();
  initScrollReveals();
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
}
