/**
 * REMEDOVA Request a Service Page Logic
 * Handles language/theme sync, smart URL service selection, file attachments,
 * client validation, and real backend submission.
 */
(function () {
  "use strict";

  const STORAGE_LANG_KEY = "promed_lang";
  const STORAGE_THEME_KEY = "promed_theme";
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

  const SERVICE_ALIASES = {
    sports: "sports-events",
    events: "sports-events",
    "sports-medicine": "sports-events",
    "sports-events": "sports-events",
    tourism: "hotel-tourism",
    hotel: "hotel-tourism",
    "hotel-tourism": "hotel-tourism",
    clinic: "clinic-management",
    "clinic-management": "clinic-management",
    industrial: "construction",
    construction: "construction",
    "construction-industrial": "construction",
    "oil-gas": "oil-gas",
    petroleum: "oil-gas",
    consult: "consultation",
    consultation: "consultation",
    quote: "consultation"
  };

  let currentLang = getSavedLanguage();
  let currentTheme = getSavedTheme();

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

  const form = document.getElementById("serviceRequestForm");
  const serviceSelect = document.getElementById("reqService");
  const selectedBanner = document.getElementById("selectedServiceBanner");
  const selectedLabel = document.getElementById("selectedServiceLabel");
  const feedbackEl = document.getElementById("requestFeedback");
  const submitBtn = document.getElementById("requestSubmitBtn");
  const submitText = document.getElementById("requestSubmitText");
  const confirmationEl = document.getElementById("requestConfirmation");

  const fileInput = document.getElementById("reqAttachment");
  const fileDropzone = document.getElementById("fileDropzone");
  const filePrompt = document.getElementById("filePrompt");
  const fileSelected = document.getElementById("fileSelected");
  const fileSelectedName = document.getElementById("fileSelectedName");
  const fileClearBtn = document.getElementById("fileClearBtn");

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
      if (window.location.pathname.startsWith("/ar/request")) {
        return "ar";
      }
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      return isSupportedLang(saved) ? saved : "en";
    } catch (_err) {
      return "en";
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

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      return saved === "dark" || saved === "light" ? saved : "light";
    } catch (_err) {
      return "light";
    }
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

  function applyLanguage(lang) {
    currentLang = isSupportedLang(lang) ? lang : "en";
    const dict = window.TRANSLATIONS[currentLang] || window.TRANSLATIONS.en;
    if (!dict) return;

    htmlEl.setAttribute("lang", currentLang);
    htmlEl.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");
    const pageTitle = dict.reqPageTitle || "Request a Service | REMEDOVA";
    document.title = pageTitle;
    setMetaContent('meta[name="description"]', dict.reqMetaDesc);
    setMetaContent('meta[property="og:title"]', pageTitle);
    setMetaContent('meta[property="og:description"]', dict.reqMetaDesc);
    setMetaContent('meta[property="og:locale"]', OG_LOCALES[currentLang] || "en_US");
    setMetaContent('meta[name="twitter:title"]', pageTitle);
    setMetaContent('meta[name="twitter:description"]', dict.reqMetaDesc);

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

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    updateThemeUI();
    syncSelectedServiceUI();
    closeLangMenu();
  }

  function getServiceDisplayText(serviceValue) {
    if (!serviceSelect || !serviceValue) return "";
    const opt = Array.from(serviceSelect.options).find((o) => o.value === serviceValue);
    return opt ? opt.textContent : "";
  }

  function syncSelectedServiceUI() {
    if (!serviceSelect) return;
    const val = serviceSelect.value;

    document.querySelectorAll("[data-select-service]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-select-service") === val);
    });

    if (selectedBanner && selectedLabel) {
      if (val) {
        selectedLabel.textContent = getServiceDisplayText(val);
        selectedBanner.hidden = false;
      } else {
        selectedBanner.hidden = true;
      }
    }
  }

  function applyUrlServiceSelection() {
    if (!serviceSelect) return;
    const params = new URLSearchParams(window.location.search);
    const raw = (params.get("service") || "").trim().toLowerCase();
    const mapped = SERVICE_ALIASES[raw];
    if (mapped) {
      serviceSelect.value = mapped;
    }
    syncSelectedServiceUI();
  }

  function clearFeedback() {
    if (!feedbackEl) return;
    feedbackEl.textContent = "";
    feedbackEl.classList.remove("is-error", "is-success");
  }

  function showError(msg) {
    if (!feedbackEl) return;
    feedbackEl.textContent = msg;
    feedbackEl.classList.remove("is-success");
    feedbackEl.classList.add("is-error");
    feedbackEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function formatFileSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function updateFileDisplay() {
    if (!fileInput || !filePrompt || !fileSelected || !fileSelectedName) return;
    const file = fileInput.files && fileInput.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        const dict = window.TRANSLATIONS[currentLang];
        showError((dict && dict.reqFileTooLarge) || "Attachment exceeds 10 MB limit.");
        fileInput.value = "";
        filePrompt.hidden = false;
        fileSelected.hidden = true;
        return;
      }
      fileSelectedName.textContent = `${file.name} (${formatFileSize(file.size)})`;
      filePrompt.hidden = true;
      fileSelected.hidden = false;
    } else {
      filePrompt.hidden = false;
      fileSelected.hidden = true;
      fileSelectedName.textContent = "";
    }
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

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLangMenu();
    }
  });

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const open = !navMenu.classList.contains("is-open");
      navMenu.classList.toggle("is-open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (headerEl) headerEl.classList.toggle("is-scrolled", y > 24);
      if (backToTopBtn) backToTopBtn.classList.toggle("is-visible", y > 450);
    },
    { passive: true }
  );

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if (serviceSelect) {
    serviceSelect.addEventListener("change", syncSelectedServiceUI);
  }

  document.querySelectorAll("[data-select-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-select-service");
      if (serviceSelect && val) {
        serviceSelect.value = val;
        syncSelectedServiceUI();
        serviceSelect.focus();
      }
    });
  });

  if (fileInput) {
    fileInput.addEventListener("change", () => {
      clearFeedback();
      updateFileDisplay();
    });
  }

  if (fileClearBtn && fileInput) {
    fileClearBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      fileInput.value = "";
      updateFileDisplay();
    });
  }

  if (fileDropzone) {
    ["dragenter", "dragover"].forEach((evt) => {
      fileDropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        fileDropzone.classList.add("is-dragover");
      });
    });
    ["dragleave", "drop"].forEach((evt) => {
      fileDropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        fileDropzone.classList.remove("is-dragover");
      });
    });
    fileDropzone.addEventListener("drop", (e) => {
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length && fileInput) {
        fileInput.files = e.dataTransfer.files;
        clearFeedback();
        updateFileDisplay();
      }
    });
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearFeedback();
      const dict = window.TRANSLATIONS[currentLang] || {};

      const fullName = form.querySelector('[name="fullName"]').value.trim();
      const organization = (form.querySelector('[name="organization"]')?.value || "").trim();
      const jobTitle = (form.querySelector('[name="jobTitle"]')?.value || "").trim();
      const email = form.querySelector('[name="email"]').value.trim();
      const phone = form.querySelector('[name="phone"]').value.trim();
      const country = (form.querySelector('[name="country"]')?.value || "").trim();
      const city = (form.querySelector('[name="city"]')?.value || "").trim();
      const service = form.querySelector('[name="service"]').value;
      const organizationType = (form.querySelector('[name="organizationType"]')?.value || "").trim();
      const projectName = (form.querySelector('[name="projectName"]')?.value || "").trim();
      const startDate = (form.querySelector('[name="startDate"]')?.value || "").trim();
      const duration = (form.querySelector('[name="duration"]')?.value || "").trim();
      const headcount = (form.querySelector('[name="headcount"]')?.value || "").trim();
      const requirements = form.querySelector('[name="requirements"]').value.trim();
      const preferredContactEl = form.querySelector('[name="preferredContact"]:checked');
      const preferredContact = preferredContactEl ? preferredContactEl.value : "Email";
      const attachedFile = fileInput && fileInput.files && fileInput.files[0] ? fileInput.files[0] : null;

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

      if (
        fullName.length < 2 ||
        !email ||
        !emailValid ||
        phone.length < 6 ||
        !service ||
        requirements.length < 5
      ) {
        showError(
          dict.reqValidationError ||
            "Please complete all required fields (Full Name, Valid Business Email, Phone Number, Service Required, and Requirements)."
        );
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (submitText) submitText.textContent = dict.reqSubmitting || "Submitting Request...";

      try {
        let uploadMeta = null;

        // 1. If a file is attached, validate & store it privately on the server first
        if (attachedFile) {
          const uploadForm = new FormData();
          uploadForm.append("attachment", attachedFile);
          const uploadRes = await fetch("/api/uploads", {
            method: "POST",
            body: uploadForm
          });
          const uploadJson = await uploadRes.json().catch(() => ({}));
          if (!uploadRes.ok || !uploadJson.ok || !uploadJson.fileId) {
            throw new Error(
              uploadJson.error || dict.reqServerError || "Unable to upload attachment."
            );
          }
          uploadMeta = uploadJson;
        }

        // 2. Persist service request record to Firestore (primary persistent backend)
        let savedRefId = "";
        if (window.REMEDOVA_DB_READY) {
          await window.REMEDOVA_DB_READY;
        }
        if (window.REMEDOVA_DB) {
          const refId = window.REMEDOVA_DB.generateReferenceId();
          const saved = await window.REMEDOVA_DB.saveRequest({
            referenceId: refId,
            source: "request-page",
            fullName,
            organization,
            jobTitle,
            email,
            phone,
            country,
            city,
            service,
            organizationType,
            projectName,
            startDate,
            duration,
            headcount,
            requirements,
            preferredContact,
            attachmentFileId: uploadMeta ? uploadMeta.fileId : "",
            attachmentName: uploadMeta ? uploadMeta.originalName : "",
            attachmentBytes: uploadMeta ? uploadMeta.sizeBytes : 0
          });
          savedRefId = (saved && saved.referenceId) || refId;

          if (uploadMeta) {
            await window.REMEDOVA_DB.saveFileMeta({
              fileId: uploadMeta.fileId,
              requestRef: savedRefId,
              originalName: uploadMeta.originalName,
              mimeType: uploadMeta.mimeType,
              sizeBytes: uploadMeta.sizeBytes
            });
          }
        }

        // 3. Best-effort email notification via existing Express mail endpoint (when SMTP is configured)
        try {
          const notifyRes = await fetch("/api/service-requests", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              source: "request-page",
              fullName,
              organization,
              jobTitle,
              email,
              phone,
              country,
              city,
              service,
              organizationType,
              projectName,
              startDate,
              duration,
              headcount,
              requirements,
              preferredContact
            })
          });
          const notifyJson = await notifyRes.json().catch(() => ({}));
          if (!savedRefId && notifyRes.ok && notifyJson.ok) {
            savedRefId = notifyJson.referenceId || "";
          }
        } catch (_notifyErr) {
          // Do not block confirmed Firestore persistence if outbound email is not configured
        }

        if (!savedRefId) {
          throw new Error(dict.reqServerError || "Unable to save your request right now.");
        }

        document.getElementById("confirmRefId").textContent = savedRefId;
        document.getElementById("confirmService").textContent =
          getServiceDisplayText(service) || service || "—";
        document.getElementById("confirmMethod").textContent = preferredContact || "Email";
        document.getElementById("confirmAttachment").textContent =
          (uploadMeta && uploadMeta.originalName) || dict.reqNoAttachment || "None";

        form.hidden = true;
        if (confirmationEl) confirmationEl.hidden = false;
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (err) {
        let userMsg = (err && err.message) || "";
        if (userMsg.startsWith("{")) {
          try {
            const parsed = JSON.parse(userMsg);
            userMsg = parsed.error || "";
          } catch (_ignore) {
            userMsg = "";
          }
        }
        showError(
          userMsg ||
            dict.reqServerError ||
            "Unable to submit your request right now. Please try again."
        );
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitText) submitText.textContent = dict.reqSubmitBtn || "Submit Service Request";
      }
    });
  }

  const newRequestBtn = document.getElementById("newRequestBtn");
  if (newRequestBtn && form && confirmationEl) {
    newRequestBtn.addEventListener("click", () => {
      form.reset();
      updateFileDisplay();
      applyUrlServiceSelection();
      clearFeedback();
      confirmationEl.hidden = true;
      form.hidden = false;
    });
  }

  applyTheme(currentTheme);
  applyLanguage(currentLang);
  applyUrlServiceSelection();
})();
