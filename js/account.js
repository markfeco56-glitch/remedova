/**
 * REMEDOVA Account Portal Controller
 * Handles Google Popup Sign-In, Email/Password auth & recovery, profile updates,
 * email verification prompts, role display, and live My Service Requests tracking.
 */
import {
  subscribeAuth,
  signInWithGooglePopup,
  signInEmail,
  registerEmail,
  sendVerificationEmail,
  resetPassword,
  logOutUser,
  checkIsAdmin,
  ensureUserProfile,
  getUserProfile,
  updateUserProfile,
  subscribeMyServiceRequests,
  downloadProtectedFile,
  formatDateTime,
  formatBytes
} from "./firebase-client.js";

const SERVICE_NAMES = {
  "sports-events": "Sports Medicine & Events",
  "hotel-tourism": "Hotel & Tourism Healthcare",
  "clinic-management": "Medical Clinic Management",
  construction: "Construction Sites Medical Coverage",
  "oil-gas": "Oil & Gas Sector Medical Services",
  consultation: "General Consultation / Corporate Proposal"
};

const STORAGE_LANG_KEY = "promed_lang";
const STORAGE_THEME_KEY = "promed_theme";

const COPY = {
  en: {
    heroTitle: "REMEDOVA Account Portal",
    heroSub: "Sign in to manage your corporate profile, track submitted service requests in real time, and download attachments securely.",
    adminBtn: "Open Admin Dashboard",
    signOut: "Sign Out",
    authTitle: "Sign in to REMEDOVA",
    authSub: "Secure client & administrator authentication.",
    googleBtn: "Continue with Google",
    orEmail: "or use email & password",
    tabLogin: "Sign In",
    tabRegister: "Create Account",
    forgot: "Forgot password?",
    regularRole: "Regular User",
    adminRole: "Administrator",
    saveProfile: "Save Profile",
    saving: "Saving...",
    savedOk: "Your profile has been updated securely.",
    myReqTitle: "My Service Requests",
    myReqSub: "Real-time status tracking for requests submitted under your account.",
    emptyReq: "You have not submitted any service requests while signed in yet.",
    download: "Download File",
    resetSent: "If an account exists for that email, a password reset link has been sent.",
    verifySent: "Verification email sent. Please check your inbox and refresh after confirming.",
    langBtn: "AR"
  },
  ar: {
    heroTitle: "بوابة حساب REMEDOVA",
    heroSub: "سجّل الدخول لإدارة ملفك المؤسسي، ومتابعة طلبات الخدمة المقدمة لحظياً، وتنزيل المرفقات بأمان.",
    adminBtn: "فتح لوحة الإدارة",
    signOut: "تسجيل الخروج",
    authTitle: "تسجيل الدخول إلى REMEDOVA",
    authSub: "مصادقة آمنة للعملاء ومديري النظام.",
    googleBtn: "المتابعة باستخدام Google",
    orEmail: "أو باستخدام البريد الإلكتروني وكلمة المرور",
    tabLogin: "تسجيل الدخول",
    tabRegister: "إنشاء حساب",
    forgot: "هل نسيت كلمة المرور؟",
    regularRole: "مستخدم مسجل",
    adminRole: "مدير النظام",
    saveProfile: "حفظ الملف الشخصي",
    saving: "جارٍ الحفظ...",
    savedOk: "تم تحديث بيانات ملفك الشخصي بنجاح.",
    myReqTitle: "طلبات الخدمة الخاصة بي",
    myReqSub: "متابعة لحظية لحالة الطلبات المرسلة من حسابك.",
    emptyReq: "لا توجد طلبات خدمة مسجلة باسم هذا الحساب حتى الآن.",
    download: "تحميل المرفق",
    resetSent: "تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني إن كان مسجلاً.",
    verifySent: "تم إرسال رسالة التفعيل. يرجى مراجعة بريدك الإلكتروني ثم إعادة تحميل الصفحة.",
    langBtn: "EN"
  }
};

let activeLang = localStorage.getItem(STORAGE_LANG_KEY) === "ar" ? "ar" : "en";
let activeTheme = localStorage.getItem(STORAGE_THEME_KEY) === "dark" ? "dark" : "light";
let authMode = "login";
let currentUser = null;
let unsubscribeRequests = null;

const el = (id) => document.getElementById(id);

function showBanner(msg, type = "info") {
  const box = el("portalAlert");
  if (!box) return;
  box.className = `portal-banner portal-banner--${type}`;
  box.textContent = msg;
  box.hidden = false;
}

function hideBanner() {
  const box = el("portalAlert");
  if (box) box.hidden = true;
}

function applyTheme(theme) {
  activeTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", activeTheme);
  localStorage.setItem(STORAGE_THEME_KEY, activeTheme);
  const label = el("portalThemeLabel");
  if (label) label.textContent = activeTheme === "dark" ? "Light" : "Dark";
}

function applyLang(lang) {
  activeLang = lang === "ar" ? "ar" : "en";
  localStorage.setItem(STORAGE_LANG_KEY, activeLang);
  document.documentElement.setAttribute("lang", activeLang);
  document.documentElement.setAttribute("dir", activeLang === "ar" ? "rtl" : "ltr");
  const c = COPY[activeLang];
  el("accHeroTitle").textContent = c.heroTitle;
  el("accHeroSub").textContent = c.heroSub;
  el("heroAdminBtn").textContent = c.adminBtn;
  el("signOutBtn").textContent = c.signOut;
  el("authCardTitle").textContent = c.authTitle;
  el("authCardSub").textContent = c.authSub;
  el("googleBtnLabel").textContent = c.googleBtn;
  el("orEmailDivider").textContent = c.orEmail;
  el("tabLogin").textContent = c.tabLogin;
  el("tabRegister").textContent = c.tabRegister;
  el("forgotPasswordBtn").textContent = c.forgot;
  el("saveProfileBtn").textContent = c.saveProfile;
  el("myRequestsTitle").textContent = c.myReqTitle;
  el("myRequestsSub").textContent = c.myReqSub;
  el("portalLangToggle").textContent = c.langBtn;
  syncAuthModeUI();
}

function syncAuthModeUI() {
  const c = COPY[activeLang];
  const isReg = authMode === "register";
  el("tabLogin").classList.toggle("is-active", !isReg);
  el("tabRegister").classList.toggle("is-active", isReg);
  el("registerNameWrap").hidden = !isReg;
  el("emailSubmitBtn").textContent = isReg ? c.tabRegister : c.tabLogin;
}

function renderAvatar(user, profile) {
  const avatar = el("userAvatar");
  avatar.innerHTML = "";
  const url = (profile && profile.photoURL) || (user && user.photoURL) || "";
  if (url && /^https?:\/\//i.test(url)) {
    const img = document.createElement("img");
    img.src = url;
    img.alt = "Profile";
    img.referrerPolicy = "no-referrer";
    avatar.appendChild(img);
  } else {
    const initial = ((profile && profile.displayName) || (user && user.email) || "R")
      .trim()
      .charAt(0)
      .toUpperCase();
    avatar.textContent = initial;
  }
}

function renderMyRequests(items) {
  const wrap = el("myRequestsContainer");
  const c = COPY[activeLang];
  wrap.innerHTML = "";

  if (!items || items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = c.emptyReq;
    wrap.appendChild(empty);
    return;
  }

  const tableWrap = document.createElement("div");
  tableWrap.className = "data-table-wrap";

  const table = document.createElement("table");
  table.className = "data-table";
  table.innerHTML = `
    <thead>
      <tr>
        <th>Reference</th>
        <th>Service</th>
        <th>Status</th>
        <th>Submitted</th>
        <th>Attachment</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
  const tbody = table.querySelector("tbody");

  items.forEach((item) => {
    const tr = document.createElement("tr");

    const tdRef = document.createElement("td");
    const strongRef = document.createElement("strong");
    strongRef.textContent = item.referenceId || "—";
    tdRef.appendChild(strongRef);

    const tdSvc = document.createElement("td");
    tdSvc.textContent = SERVICE_NAMES[item.service] || item.service || "—";

    const tdStatus = document.createElement("td");
    const pill = document.createElement("span");
    const safeStatus = String(item.status || "new").replace(/[^a-z_]/g, "");
    pill.className = `status-pill status-pill--${safeStatus}`;
    pill.textContent = safeStatus.replace(/_/g, " ");
    tdStatus.appendChild(pill);

    const tdDate = document.createElement("td");
    tdDate.textContent = formatDateTime(item.createdAt, activeLang);

    const tdFile = document.createElement("td");
    if (item.attachmentFileId) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn--outline-medical btn--sm";
      btn.textContent = `${c.download} (${formatBytes(item.attachmentBytes)})`;
      btn.addEventListener("click", async () => {
        try {
          await downloadProtectedFile(item.attachmentFileId, item.attachmentName || "attachment");
        } catch (err) {
          showBanner(err.message || "Download failed.", "danger");
        }
      });
      tdFile.appendChild(btn);
    } else {
      tdFile.textContent = "—";
    }

    tr.append(tdRef, tdSvc, tdStatus, tdDate, tdFile);
    tbody.appendChild(tr);
  });

  tableWrap.appendChild(table);
  wrap.appendChild(tableWrap);
}

function friendlyAuthError(err) {
  const code = err && err.code ? String(err.code) : "";
  if (code.includes("operation-not-allowed")) {
    return "Email/Password sign-in is not yet enabled in Firebase Console. Please use Google Sign-In or enable Email/Password under Firebase Console → Authentication → Sign-in method.";
  }
  if (code.includes("popup-closed-by-user")) {
    return "Sign-in window was closed before completing authentication.";
  }
  if (code.includes("invalid-credential") || code.includes("wrong-password") || code.includes("user-not-found")) {
    return "Invalid email or password. Please try again.";
  }
  if (code.includes("email-already-in-use")) {
    return "An account already exists with this email. Please sign in instead.";
  }
  if (code.includes("weak-password")) {
    return "Password must be at least 6 characters long.";
  }
  if (code.includes("too-many-requests")) {
    return "Too many attempts. Please wait a moment and try again.";
  }
  return (err && err.message) || "Authentication failed. Please try again.";
}

async function handleSignedIn(user) {
  currentUser = user;
  hideBanner();
  el("authLoading").hidden = true;
  el("signedOutView").hidden = true;
  el("signedInView").hidden = false;
  el("signOutBtn").hidden = false;

  const isVerified = Boolean(user.emailVerified);
  el("verifyBanner").hidden = isVerified;
  el("userEmailText").textContent = user.email || "—";

  const isAdmin = await checkIsAdmin(user);
  el("navAdminItem").hidden = !isAdmin;
  el("heroAdminBtn").hidden = !isAdmin;

  const roleBadge = el("userRoleBadge");
  roleBadge.className = isAdmin ? "role-badge role-badge--admin" : "role-badge";
  roleBadge.textContent = isAdmin ? COPY[activeLang].adminRole : COPY[activeLang].regularRole;

  if (!isVerified) {
    el("userDisplayNameHeading").textContent = user.displayName || user.email || "User";
    renderAvatar(user, null);
    el("myRequestsContainer").innerHTML =
      '<div class="empty-state">Verify your email address to access your private profile and service request history.</div>';
    return;
  }

  let profile = await getUserProfile(user.uid).catch(() => null);
  if (!profile) {
    profile = await ensureUserProfile(user);
  }

  el("userDisplayNameHeading").textContent = (profile && profile.displayName) || user.displayName || user.email;
  el("profName").value = (profile && profile.displayName) || "";
  el("profOrg").value = (profile && profile.organization) || "";
  el("profTitle").value = (profile && profile.jobTitle) || "";
  el("profPhone").value = (profile && profile.phone) || "";
  el("profCountry").value = (profile && profile.country) || "";
  el("profCity").value = (profile && profile.city) || "";
  el("profLang").value = (profile && profile.preferredLang) || activeLang;
  renderAvatar(user, profile);

  if (unsubscribeRequests) unsubscribeRequests();
  unsubscribeRequests = subscribeMyServiceRequests(user.uid, (items) => {
    renderMyRequests(items);
  });
}

function handleSignedOut() {
  currentUser = null;
  if (unsubscribeRequests) {
    unsubscribeRequests();
    unsubscribeRequests = null;
  }
  el("authLoading").hidden = true;
  el("signedInView").hidden = true;
  el("signedOutView").hidden = false;
  el("signOutBtn").hidden = true;
  el("navAdminItem").hidden = true;
  el("heroAdminBtn").hidden = true;
}

// Event bindings
el("portalThemeToggle").addEventListener("click", () => {
  applyTheme(activeTheme === "dark" ? "light" : "dark");
});

el("portalLangToggle").addEventListener("click", () => {
  applyLang(activeLang === "ar" ? "en" : "ar");
});

el("tabLogin").addEventListener("click", () => {
  authMode = "login";
  syncAuthModeUI();
});

el("tabRegister").addEventListener("click", () => {
  authMode = "register";
  syncAuthModeUI();
});

el("googleSignInBtn").addEventListener("click", async () => {
  hideBanner();
  try {
    await signInWithGooglePopup();
  } catch (err) {
    showBanner(friendlyAuthError(err), "danger");
  }
});

el("emailAuthForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  hideBanner();
  const email = el("authEmail").value.trim();
  const password = el("authPassword").value;
  const displayName = el("authName").value.trim();
  if (!email || !password) {
    showBanner("Please enter both email address and password.", "danger");
    return;
  }
  try {
    if (authMode === "register") {
      await registerEmail(email, password, displayName);
      showBanner(COPY[activeLang].verifySent, "success");
    } else {
      await signInEmail(email, password);
    }
  } catch (err) {
    showBanner(friendlyAuthError(err), "danger");
  }
});

el("forgotPasswordBtn").addEventListener("click", async () => {
  const email = el("authEmail").value.trim();
  if (!email) {
    showBanner("Enter your email address first, then click Forgot password.", "warn");
    el("authEmail").focus();
    return;
  }
  try {
    await resetPassword(email);
    showBanner(COPY[activeLang].resetSent, "success");
  } catch (err) {
    showBanner(friendlyAuthError(err), "danger");
  }
});

el("resendVerifyBtn").addEventListener("click", async () => {
  try {
    await sendVerificationEmail();
    showBanner(COPY[activeLang].verifySent, "success");
  } catch (err) {
    showBanner(friendlyAuthError(err), "danger");
  }
});

el("signOutBtn").addEventListener("click", async () => {
  await logOutUser();
  hideBanner();
});

el("profileForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!currentUser || !currentUser.emailVerified) return;
  const btn = el("saveProfileBtn");
  btn.disabled = true;
  btn.textContent = COPY[activeLang].saving;
  try {
    const updated = await updateUserProfile(currentUser.uid, {
      displayName: el("profName").value.trim(),
      organization: el("profOrg").value.trim(),
      jobTitle: el("profTitle").value.trim(),
      phone: el("profPhone").value.trim(),
      country: el("profCountry").value.trim(),
      city: el("profCity").value.trim(),
      preferredLang: el("profLang").value
    });
    el("userDisplayNameHeading").textContent = updated.displayName;
    showBanner(COPY[activeLang].savedOk, "success");
  } catch (err) {
    showBanner(err.message || "Could not update profile.", "danger");
  } finally {
    btn.disabled = false;
    btn.textContent = COPY[activeLang].saveProfile;
  }
});

applyTheme(activeTheme);
applyLang(activeLang);

subscribeAuth((user) => {
  if (user) {
    handleSignedIn(user).catch((err) => {
      showBanner(err.message || "Error loading account.", "danger");
    });
  } else {
    handleSignedOut();
  }
});
