/**
 * Professional Medical Services Website — Main Application Logic
 * Pure Vanilla JavaScript (ES6+), Zero external libraries or frameworks.
 */
(function () {
  "use strict";

  const STORAGE_LANG_KEY = "promed_lang";
  const STORAGE_THEME_KEY = "promed_theme";
  const STORAGE_VIDEOS_KEY = "promed_custom_videos";
  const SUPPORTED_LANGS = ["ar", "en", "de", "fr", "es", "ru", "pl", "it", "cs"];
  const OG_LOCALES = {
    ar: "ar_EG",
    en: "en_US",
    de: "de_DE",
    fr: "fr_FR",
    es: "es_ES",
    ru: "ru_RU",
    pl: "pl_PL",
    it: "it_IT",
    cs: "cs_CZ"
  };

  let currentLang = getSavedLanguage();
  let currentTheme = getSavedTheme();

  // Cached DOM references
  const htmlEl = document.documentElement;
  const headerEl = document.getElementById("siteHeader");
  const navMenu = document.getElementById("navMenu");
  const menuToggle = document.getElementById("menuToggle");
  const langDropdown = document.getElementById("langDropdown");
  const langToggleBtn = document.getElementById("langToggle");
  const langMenu = document.getElementById("langMenu");
  const currentLangLabel = document.getElementById("currentLangLabel");
  const themeToggleBtn = document.getElementById("themeToggle");
  const themeToggleText = document.getElementById("themeToggleText");
  const backToTopBtn = document.getElementById("backToTop");

  // Modals
  const consultModal = document.getElementById("consultModal");
  const articleModal = document.getElementById("articleModal");

  /* ========================================================================
     1. Language & RTL/LTR Management
     ======================================================================== */
  function isSupportedLang(lang) {
    return typeof lang === "string" && SUPPORTED_LANGS.includes(lang);
  }

  function getSavedLanguage() {
    try {
      const urlLang = new URLSearchParams(window.location.search).get("lang");
      if (urlLang) {
        const normalized = urlLang.trim().toLowerCase();
        if (isSupportedLang(normalized)) {
          localStorage.setItem(STORAGE_LANG_KEY, normalized);
          return normalized;
        }
      }
      if (window.location.pathname === "/en" || window.location.pathname === "/en/") {
        return "en";
      }
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      return isSupportedLang(saved) ? saved : "ar";
    } catch (_err) {
      return "ar";
    }
  }

  function setMetaContent(selector, value) {
    if (!value) return;
    const el = document.querySelector(selector);
    if (el) el.setAttribute("content", value);
  }

  function closeLangMenu() {
    if (!langDropdown || !langToggleBtn || !langMenu) return;
    langDropdown.classList.remove("is-open");
    langToggleBtn.setAttribute("aria-expanded", "false");
    langMenu.hidden = true;
  }

  function toggleLangMenu(forceState) {
    if (!langDropdown || !langToggleBtn || !langMenu) return;
    const shouldOpen = typeof forceState === "boolean" ? forceState : langMenu.hidden;
    langDropdown.classList.toggle("is-open", shouldOpen);
    langToggleBtn.setAttribute("aria-expanded", String(shouldOpen));
    langMenu.hidden = !shouldOpen;
  }

  function applyLanguage(lang) {
    currentLang = isSupportedLang(lang) ? lang : "ar";
    const dict = window.TRANSLATIONS[currentLang] || window.TRANSLATIONS.en || window.TRANSLATIONS.ar;
    if (!dict) return;

    htmlEl.setAttribute("lang", currentLang);
    htmlEl.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");
    document.title = dict.pageTitle;
    setMetaContent('meta[name="description"]', dict.metaDesc);
    setMetaContent('meta[property="og:title"]', dict.pageTitle);
    setMetaContent('meta[property="og:description"]', dict.metaDesc);
    setMetaContent('meta[property="og:locale"]', OG_LOCALES[currentLang] || "en_US");
    setMetaContent('meta[name="twitter:title"]', dict.pageTitle);
    setMetaContent('meta[name="twitter:description"]', dict.metaDesc);

    try {
      localStorage.setItem(STORAGE_LANG_KEY, currentLang);
    } catch (_err) {
      // Ignore storage restrictions
    }

    if (currentLangLabel) {
      currentLangLabel.textContent = currentLang.toUpperCase();
    }

    document.querySelectorAll(".lang-option[data-lang]").forEach((opt) => {
      const isSelected = opt.getAttribute("data-lang") === currentLang;
      opt.classList.toggle("is-active", isSelected);
      opt.setAttribute("aria-selected", String(isSelected));
    });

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
    closeLangMenu();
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
    const dict = window.TRANSLATIONS[currentLang] || window.TRANSLATIONS.en;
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
    langToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleLangMenu();
    });
  }

  document.querySelectorAll(".lang-option[data-lang]").forEach((opt) => {
    opt.addEventListener("click", () => {
      applyLanguage(opt.getAttribute("data-lang"));
    });
  });

  document.addEventListener("click", (e) => {
    if (langDropdown && !langDropdown.contains(e.target)) {
      closeLangMenu();
    }
  });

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

  function getLocalizedValue(obj) {
    if (!obj) return "";
    return obj[currentLang] || obj.en || obj.ar || "";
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
      player.setAttribute("aria-label", getLocalizedValue(video.title));
      mediaWrap.appendChild(player);

      const body = createEl("div", "video-card__body");
      const meta = createEl("div", "video-card__meta");
      meta.appendChild(createEl("span", "", getLocalizedValue(video.category)));
      meta.appendChild(createEl("span", "", video.duration || "REMEDOVA"));
      const title = createEl("h3", "video-card__title", getLocalizedValue(video.title));
      const desc = createEl("p", "video-card__desc", getLocalizedValue(video.description));
      body.append(meta, title, desc);
      card.append(mediaWrap, body);
      grid.appendChild(card);
    });
  }

  function renderArticles() {
    const grid = document.getElementById("articlesGrid");
    if (!grid) return;
    grid.innerHTML = "";

    const dict = window.TRANSLATIONS[currentLang] || window.TRANSLATIONS.en;
    (window.EDUCATION_ARTICLES || []).forEach((article) => {
      const card = createEl("article", "article-card");
      card.appendChild(createEl("span", "article-card__tag", getLocalizedValue(article.category)));
      card.appendChild(createEl("h3", "article-card__title", getLocalizedValue(article.title)));
      card.appendChild(createEl("p", "article-card__excerpt", getLocalizedValue(article.excerpt)));

      const footer = createEl("div", "article-card__footer");
      footer.appendChild(createEl("span", "", getLocalizedValue(article.readTime)));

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
      content.appendChild(createEl("h3", "tip-card__title", getLocalizedValue(tip.title)));
      content.appendChild(createEl("p", "tip-card__text", getLocalizedValue(tip.text)));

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
      card.appendChild(createEl("span", "article-card__tag", getLocalizedValue(item.tag)));
      card.appendChild(createEl("h3", "article-card__title", getLocalizedValue(item.title)));
      card.appendChild(createEl("p", "article-card__excerpt", getLocalizedValue(item.excerpt)));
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

    titleEl.textContent = getLocalizedValue(article.title);
    bodyEl.innerHTML = "";
    (article.content[currentLang] || article.content.en || []).forEach((para) => {
      bodyEl.appendChild(createEl("p", "", para));
    });
    openModal(articleModal);
  }

  // Redirect Consultation Triggers to dedicated Request a Service page
  document.querySelectorAll("[data-open-consult]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const presetService = btn.getAttribute("data-preset-service");
      const targetUrl = presetService
        ? `request.html?service=${encodeURIComponent(presetService)}`
        : "request.html?service=consultation";
      window.location.href = targetUrl;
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
      closeLangMenu();
    }
  });

  /* ========================================================================
     6. Forms Handling (Backend API Integration)
     ======================================================================== */
  function setupBookingForm(formId, feedbackId) {
    const form = document.getElementById(formId);
    const feedback = document.getElementById(feedbackId);
    if (!form || !feedback) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const dict = window.TRANSLATIONS[currentLang] || {};

      const name = form.querySelector('[name="fullName"]').value.trim();
      const organization = (form.querySelector('[name="organization"]')?.value || "").trim();
      const phone = form.querySelector('[name="phone"]').value.trim();
      const email = (form.querySelector('[name="email"]')?.value || "").trim();
      const service = form.querySelector('[name="service"]').value;
      const preferredDate = (form.querySelector('[name="preferredDate"]')?.value || "").trim();
      const message = form.querySelector('[name="message"]').value.trim();
      const source = formId === "consultForm" ? "consult-modal" : "quick-contact";

      feedback.classList.remove("is-success", "is-error");

      if (name.length < 2 || phone.length < 6 || !service || message.length < 5) {
        feedback.textContent = dict.formError;
        feedback.classList.add("is-error");
        return;
      }

      const submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        let savedRefId = "";
        if (window.REMEDOVA_DB_READY) {
          await window.REMEDOVA_DB_READY;
        }
        if (window.REMEDOVA_DB) {
          const refId = window.REMEDOVA_DB.generateReferenceId();
          const saved = await window.REMEDOVA_DB.saveRequest({
            referenceId: refId,
            source,
            fullName: name,
            organization,
            phone,
            email,
            service,
            startDate: preferredDate,
            requirements: message,
            preferredContact: email ? "Email" : "Phone"
          });
          savedRefId = (saved && saved.referenceId) || refId;
        }

        // Best-effort secondary notification to Express email endpoint
        try {
          const res = await fetch("/api/service-requests", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              source,
              fullName: name,
              organization,
              phone,
              email,
              service,
              startDate: preferredDate,
              requirements: message
            })
          });
          const data = await res.json().catch(() => ({}));
          if (!savedRefId && res.ok && data.ok) {
            savedRefId = data.referenceId || "";
          }
        } catch (_notifyErr) {
          // Do not block confirmed Firestore persistence if outbound email is not configured
        }

        if (!savedRefId) {
          throw new Error(dict.formError || "Submission failed.");
        }

        feedback.textContent = `${dict.formSuccess} (${savedRefId})`;
        feedback.classList.add("is-success");
        form.reset();
      } catch (err) {
        let msg = (err && err.message) || "";
        if (msg.startsWith("{")) {
          try {
            msg = JSON.parse(msg).error || "";
          } catch (_ignore) {
            msg = "";
          }
        }
        feedback.textContent = msg || dict.formError;
        feedback.classList.add("is-error");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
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
