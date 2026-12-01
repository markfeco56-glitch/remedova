/**
 * Professional Medical Services Website — Main Application Logic
 * Pure Vanilla JavaScript (ES6+), Zero external libraries or frameworks.
 */
(function () {
  "use strict";

  const STORAGE_LANG_KEY = "promed_lang";
  const STORAGE_THEME_KEY = "promed_theme";
  const STORAGE_VIDEOS_KEY = "promed_custom_videos";

  let currentLang = getSavedLanguage();
  let currentTheme = getSavedTheme();

  // Cached DOM references
  const htmlEl = document.documentElement;
  const headerEl = document.getElementById("siteHeader");
  const navMenu = document.getElementById("navMenu");
  const menuToggle = document.getElementById("menuToggle");
  const langToggleBtn = document.getElementById("langToggle");
  const themeToggleBtn = document.getElementById("themeToggle");
  const themeToggleText = document.getElementById("themeToggleText");
  const backToTopBtn = document.getElementById("backToTop");

  // Modals
  const consultModal = document.getElementById("consultModal");
  const articleModal = document.getElementById("articleModal");

  /* ========================================================================
     1. Language & RTL/LTR Management
     ======================================================================== */
  function getSavedLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      return saved === "en" || saved === "ar" ? saved : "ar";
    } catch (_err) {
      return "ar";
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "ar";
    const dict = window.TRANSLATIONS[currentLang];
    if (!dict) return;

    htmlEl.setAttribute("lang", currentLang);
    htmlEl.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");
    document.title = dict.pageTitle;

    try {
      localStorage.setItem(STORAGE_LANG_KEY, currentLang);
    } catch (_err) {
      // Ignore storage restrictions
    }

    // Update text content
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    // Update input/textarea placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    // Re-render dynamic data sections in active language
    renderVideos();
    renderArticles();
    renderTips();
    renderAwareness();
    updateThemeUI();
  }

  /* ========================================================================
     1b. Theme (Light / Dark Mode) Management
     ======================================================================== */
  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch (_err) {
      // Ignore storage restrictions
    }
    return "light";
  }

  function updateThemeUI() {
    const dict = window.TRANSLATIONS[currentLang];
    const isDark = currentTheme === "dark";
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute("aria-pressed", String(isDark));
    }
    if (themeToggleText && dict) {
      themeToggleText.textContent = isDark ? dict.themeLight : dict.themeDark;
    }
  }

  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    htmlEl.setAttribute("data-theme", currentTheme);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, currentTheme);
    } catch (_err) {
      // Ignore storage restrictions
    }
    updateThemeUI();
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "ar" ? "en" : "ar");
    });
  }

  /* ========================================================================
     2. Sticky Header, Mobile Drawer & Scroll Spy
     ======================================================================== */
  function toggleMobileMenu(forceClose = false) {
    if (!navMenu || !menuToggle) return;
    const shouldOpen = forceClose ? false : !navMenu.classList.contains("is-open");
    navMenu.classList.toggle("is-open", shouldOpen);
    menuToggle.setAttribute("aria-expanded", String(shouldOpen));
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => toggleMobileMenu());
  }

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => toggleMobileMenu(true));
  });

  function onScroll() {
    const scrollY = window.scrollY;
    if (headerEl) {
      headerEl.classList.toggle("is-scrolled", scrollY > 24);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("is-visible", scrollY > 450);
    }
    updateActiveNavLink();
  }

  function updateActiveNavLink() {
    const sections = document.querySelectorAll("main section[id]");
    const scrollPos = window.scrollY + 130;
    let currentId = "home";

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.id;
      }
    });

    document.querySelectorAll(".nav-link").forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("is-active", href === `#${currentId}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ========================================================================
     3. Medical Services Filtering & Quick Navigation
     ======================================================================== */
  const serviceFilterBtns = document.querySelectorAll("[data-service-filter]");
  const serviceCards = document.querySelectorAll(".service-card[data-category]");

  function filterServices(category) {
    serviceFilterBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-service-filter") === category);
    });

    serviceCards.forEach((card) => {
      const cardCat = card.getAttribute("data-category");
      const visible = category === "all" || cardCat === category;
      card.classList.toggle("is-hidden", !visible);
    });
  }

  serviceFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterServices(btn.getAttribute("data-service-filter"));
    });
  });

  // Overview cards jump to Services section with category pre-filtered
  document.querySelectorAll("[data-jump-service]").forEach((link) => {
    link.addEventListener("click", () => {
      const targetCat = link.getAttribute("data-jump-service");
      if (targetCat) {
        filterServices(targetCat);
      }
    });
  });

  /* ========================================================================
     4. Medical Education Tabs & Dynamic Renderers
     ======================================================================== */
  const eduTabBtns = document.querySelectorAll("[data-edu-tab]");
  const eduPanels = document.querySelectorAll(".edu-panel[data-edu-panel]");

  eduTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-edu-tab");
      eduTabBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      eduPanels.forEach((panel) => {
        panel.classList.toggle("is-active", panel.getAttribute("data-edu-panel") === target);
      });
    });
  });

  function getStoredCustomVideos() {
    try {
      const raw = localStorage.getItem(STORAGE_VIDEOS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_err) {
      return [];
    }
  }

  function saveCustomVideo(videoObj) {
    try {
      const current = getStoredCustomVideos();
      current.unshift(videoObj);
      localStorage.setItem(STORAGE_VIDEOS_KEY, JSON.stringify(current));
    } catch (_err) {
      // Ignore storage errors
    }
  }



  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function renderVideos() {
    const grid = document.getElementById("videosGrid");
    if (!grid) return;
    grid.innerHTML = "";

    (window.DEFAULT_EDUCATION_VIDEOS || []).forEach((video) => {
      const card = createEl("article", "video-card");
      const mediaWrap = createEl("div", "video-card__embed");
      const player = document.createElement("video");
      player.className = "video-card__player";
      player.src = video.src;
      player.poster = video.poster || "";
      player.controls = true;
      player.preload = "metadata";
      player.playsInline = true;
      player.setAttribute("aria-label", video.title[currentLang] || video.title.ar);
      mediaWrap.appendChild(player);

      const body = createEl("div", "video-card__body");
      const meta = createEl("div", "video-card__meta");
      meta.appendChild(createEl("span", "", video.category[currentLang] || video.category.ar));
      meta.appendChild(createEl("span", "", video.duration || "REMEDOVA"));
      const title = createEl("h3", "video-card__title", video.title[currentLang] || video.title.ar);
      const desc = createEl("p", "video-card__desc", video.description[currentLang] || video.description.ar || "");
      body.append(meta, title, desc);
      card.append(mediaWrap, body);
      grid.appendChild(card);
    });
  }

  function renderArticles() {
    const grid = document.getElementById("articlesGrid");
    if (!grid) return;
    grid.innerHTML = "";

    const dict = window.TRANSLATIONS[currentLang];
    (window.EDUCATION_ARTICLES || []).forEach((article) => {
      const card = createEl("article", "article-card");
      card.appendChild(createEl("span", "article-card__tag", article.category[currentLang]));
      card.appendChild(createEl("h3", "article-card__title", article.title[currentLang]));
      card.appendChild(createEl("p", "article-card__excerpt", article.excerpt[currentLang]));

      const footer = createEl("div", "article-card__footer");
      footer.appendChild(createEl("span", "", article.readTime[currentLang]));

      const readBtn = createEl("button", "btn btn--outline-medical btn--sm", dict.eduReadMore);
      readBtn.type = "button";
      readBtn.addEventListener("click", () => openArticleModal(article));
      footer.appendChild(readBtn);

      card.appendChild(footer);
      grid.appendChild(card);
    });
  }

  function renderTips() {
    const grid = document.getElementById("tipsGrid");
    if (!grid) return;
    grid.innerHTML = "";

    (window.HEALTH_TIPS || []).forEach((tip) => {
      const card = createEl("article", "tip-card");
      card.appendChild(createEl("div", "tip-card__num", tip.num));

      const content = createEl("div");
      content.appendChild(createEl("h3", "tip-card__title", tip.title[currentLang]));
      content.appendChild(createEl("p", "tip-card__text", tip.text[currentLang]));

      card.appendChild(content);
      grid.appendChild(card);
    });
  }

  function renderAwareness() {
    const grid = document.getElementById("awarenessGrid");
    if (!grid) return;
    grid.innerHTML = "";

    (window.AWARENESS_CONTENT || []).forEach((item) => {
      const card = createEl("article", "article-card");
      card.appendChild(createEl("span", "article-card__tag", item.tag[currentLang]));
      card.appendChild(createEl("h3", "article-card__title", item.title[currentLang]));
      card.appendChild(createEl("p", "article-card__excerpt", item.excerpt[currentLang]));
      grid.appendChild(card);
    });
  }

  /* ========================================================================
     5. Modals (Consultation, Article Reader, Add Video)
     ======================================================================== */
  function openModal(modal) {
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function openArticleModal(article) {
    const titleEl = document.getElementById("articleModalTitle");
    const bodyEl = document.getElementById("articleModalBody");
    if (!titleEl || !bodyEl) return;

    titleEl.textContent = article.title[currentLang];
    bodyEl.innerHTML = "";
    (article.content[currentLang] || []).forEach((para) => {
      bodyEl.appendChild(createEl("p", "", para));
    });
    openModal(articleModal);
  }

  // Open Consultation Modal triggers
  document.querySelectorAll("[data-open-consult]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const presetService = btn.getAttribute("data-preset-service");
      const modalSelect = document.getElementById("modalService");
      if (modalSelect && presetService) {
        modalSelect.value = presetService;
      }
      openModal(consultModal);
    });
  });

  // Close buttons & backdrop click
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeModal(btn.closest(".modal"));
    });
  });

  document.querySelectorAll(".modal").forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal.is-open").forEach(closeModal);
      toggleMobileMenu(true);
    }
  });

  /* ========================================================================
     6. Forms Handling (Main Contact, Modal Consultation, Add Video)
     ======================================================================== */
  function setupBookingForm(formId, feedbackId) {
    const form = document.getElementById(formId);
    const feedback = document.getElementById(feedbackId);
    if (!form || !feedback) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const dict = window.TRANSLATIONS[currentLang];

      const name = form.querySelector('[name="fullName"]').value.trim();
      const phone = form.querySelector('[name="phone"]').value.trim();
      const service = form.querySelector('[name="service"]').value;
      const message = form.querySelector('[name="message"]').value.trim();

      feedback.classList.remove("is-success", "is-error");

      if (!name || !phone || !service || !message) {
        feedback.textContent = dict.formError;
        feedback.classList.add("is-error");
        return;
      }

      feedback.textContent = dict.formSuccess;
      feedback.classList.add("is-success");
      form.reset();
    });
  }

  setupBookingForm("contactForm", "contactFeedback");
  setupBookingForm("consultForm", "consultFeedback");

  /* ========================================================================
     7. Scroll Reveal Animations
     ======================================================================== */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     8. Initialize Application
     ======================================================================== */
  applyTheme(currentTheme);
  applyLanguage(currentLang);
  initScrollReveal();
  onScroll();
})();
