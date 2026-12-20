/**
 * REMEDOVA Site-to-Firebase Bridge (ES Module)
 * Connects classic site pages (index.html, request.html) to the live
 * Firebase Auth + Firestore backend without altering existing UI layouts.
 */
import {
  initFirebase,
  subscribeAuth,
  checkIsAdmin,
  generateReferenceId,
  saveServiceRequest,
  saveFileMetadata,
  fetchPublishedContent
} from "./firebase-client.js";

const SERVICE_KEY_MAP = {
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

function normalizeServiceKey(raw) {
  const key = String(raw || "").trim().toLowerCase();
  return SERVICE_KEY_MAP[key] || "consultation";
}

function getActiveLang() {
  return (document.documentElement.getAttribute("lang") || "en").toLowerCase();
}

function updateNavAuthLinks(user, isAdmin) {
  const isAr = getActiveLang() === "ar";
  const accountLink = document.getElementById("navAccountLink");
  const adminLink = document.getElementById("navAdminLink");
  const footerAccount = document.getElementById("footerAccountLink");
  const footerAdmin = document.getElementById("footerAdminLink");

  if (accountLink) {
    if (user) {
      const label = user.displayName
        ? user.displayName.split(" ")[0].slice(0, 14)
        : isAr
          ? "حسابي"
          : "Account";
      accountLink.textContent = label;
      accountLink.title = user.email || (isAr ? "حسابي" : "My Account");
    } else {
      accountLink.textContent = isAr ? "حسابي" : "Account";
      accountLink.title = isAr ? "تسجيل الدخول أو إنشاء حساب" : "Sign In or My Account";
    }
  }

  if (footerAccount) {
    footerAccount.textContent = isAr ? "بوابة العملاء" : "Client Portal";
  }

  if (adminLink) {
    adminLink.textContent = isAr ? "الإدارة" : "Admin";
    adminLink.hidden = !isAdmin;
  }

  if (footerAdmin) {
    footerAdmin.textContent = isAr ? "لوحة الإدارة" : "Admin Dashboard";
    const li = footerAdmin.closest("li");
    if (li) li.hidden = !isAdmin;
  }
}

let cachedUser = null;
let cachedIsAdmin = false;

const readyPromise = (async () => {
  try {
    await initFirebase();
    await subscribeAuth(async (user) => {
      cachedUser = user || null;
      cachedIsAdmin = user ? await checkIsAdmin(user) : false;
      updateNavAuthLinks(cachedUser, cachedIsAdmin);
    });
  } catch (err) {
    console.warn("Firebase bridge initialization skipped:", err?.message || err);
  }
})();

// Keep nav auth labels synced with active language changes
const langObserver = new MutationObserver(() => {
  updateNavAuthLinks(cachedUser, cachedIsAdmin);
});
langObserver.observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["lang"]
});

// Initial label sync
updateNavAuthLinks(null, false);

window.REMEDOVA_DB_READY = readyPromise;
window.REMEDOVA_DB = {
  ready: readyPromise,
  normalizeServiceKey,
  generateReferenceId,
  getCurrentUser() {
    return cachedUser;
  },
  isAdmin() {
    return cachedIsAdmin;
  },
  async saveRequest(input) {
    await readyPromise;
    return saveServiceRequest({
      ...input,
      service: normalizeServiceKey(input && input.service)
    });
  },
  async saveFileMeta(meta) {
    await readyPromise;
    return saveFileMetadata(meta);
  },
  async getPublishedContent() {
    await readyPromise;
    return fetchPublishedContent();
  }
};
