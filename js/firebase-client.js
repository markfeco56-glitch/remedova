/**
 * REMEDOVA Firebase Modular Client (Zero-Build ESM CDN v11.4.0)
 *
 * Provides initialized Auth & Firestore instances backed by /firebase-applet-config.json,
 * canonical structured error handling (handleFirestoreError), startup connectivity check,
 * and typed/validated service helpers for Users, Admins, Service Requests, Files,
 * CMS Content Items, and Activity Logs.
 */

import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile
} from "https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  addDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  getCountFromServer,
  documentId,
  startAfter
} from "https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js";

export const BOOTSTRAPPED_ADMIN_EMAIL = "markfeco56@gmail.com";

export const OperationType = Object.freeze({
  CREATE: "create",
  UPDATE: "update",
  DELETE: "delete",
  LIST: "list",
  GET: "get",
  WRITE: "write"
});

const SUPPORTED_LANGS = new Set(["ar", "en", "de", "fr", "es", "ru", "pl", "it", "cs"]);
const VALID_SERVICES = new Set([
  "sports-events",
  "hotel-tourism",
  "clinic-management",
  "construction",
  "oil-gas",
  "consultation"
]);
const VALID_STATUSES = new Set([
  "new",
  "in_review",
  "contacted",
  "approved",
  "completed",
  "archived"
]);
const VALID_CONTACTS = new Set(["Email", "Phone", "WhatsApp"]);
const VALID_SOURCES = new Set(["request-page", "quick-contact", "consult-modal"]);
const VALID_MIMES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
  "image/png",
  "image/jpeg"
]);

let sdkPromise = null;
let cachedAuth = null;
let cachedDb = null;
let cachedConfig = null;
let currentAuthUser = null;
let authReadyResolved = false;
const authWaiters = [];

function clip(val, maxLen) {
  return String(val ?? "").trim().slice(0, maxLen);
}

function getSafeLang(lang) {
  const normalized = String(lang || "").trim().toLowerCase();
  return SUPPORTED_LANGS.has(normalized) ? normalized : "en";
}

export function handleFirestoreError(error, operationType, path) {
  const user = cachedAuth ? cachedAuth.currentUser : null;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: user ? user.uid : null,
      email: user ? user.email : null,
      emailVerified: user ? user.emailVerified : null,
      isAnonymous: user ? user.isAnonymous : null,
      tenantId: user ? user.tenantId : null,
      providerInfo:
        user && Array.isArray(user.providerData)
          ? user.providerData.map((p) => ({
              providerId: p.providerId,
              email: p.email
            }))
          : []
    },
    operationType,
    path: path || null
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(db) {
  try {
    await getDocFromServer(doc(db, "test", "connection"));
  } catch (error) {
    if (error instanceof Error && error.message.includes("the client is offline")) {
      console.error("Please check your Firebase configuration.");
    }
  }
}

export async function initFirebase() {
  if (sdkPromise) return sdkPromise;

  sdkPromise = (async () => {
    const res = await fetch("/firebase-applet-config.json", { cache: "no-store" });
    if (!res.ok) {
      throw new Error("Could not load Firebase configuration.");
    }
    const firebaseConfig = await res.json();
    cachedConfig = firebaseConfig;

    const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
    const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
    const auth = getAuth(app);
    const googleProvider = new GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: "select_account" });

    cachedAuth = auth;
    cachedDb = db;

    onAuthStateChanged(auth, (user) => {
      currentAuthUser = user || null;
      authReadyResolved = true;
      while (authWaiters.length) {
        const resolve = authWaiters.shift();
        resolve(currentAuthUser);
      }
    });

    if (typeof window !== "undefined") {
      testConnection(db);
    }

    return { app, db, auth, googleProvider, config: firebaseConfig };
  })();

  return sdkPromise;
}

export async function waitForAuthReady() {
  const ctx = await initFirebase();
  if (authReadyResolved) return currentAuthUser;
  return new Promise((resolve) => {
    authWaiters.push(resolve);
    setTimeout(() => {
      if (!authReadyResolved) resolve(ctx.auth.currentUser || null);
    }, 3500);
  });
}

export async function subscribeAuth(callback) {
  const { auth } = await initFirebase();
  return onAuthStateChanged(auth, callback);
}

/* ==========================================================================
   Authentication Actions
   ========================================================================== */
export async function signInWithGooglePopup() {
  const { auth, googleProvider } = await initFirebase();
  const credential = await signInWithPopup(auth, googleProvider);
  if (credential && credential.user && credential.user.emailVerified) {
    await ensureUserProfile(credential.user);
  }
  return credential.user;
}

export async function signInEmail(email, password) {
  const { auth } = await initFirebase();
  const cred = await signInWithEmailAndPassword(auth, clip(email, 160), password);
  if (cred.user && cred.user.emailVerified) {
    await ensureUserProfile(cred.user);
  }
  return cred.user;
}

export async function registerEmail(email, password, displayName) {
  const { auth } = await initFirebase();
  const cred = await createUserWithEmailAndPassword(auth, clip(email, 160), password);
  if (displayName && cred.user) {
    await updateProfile(cred.user, { displayName: clip(displayName, 120) });
  }
  if (cred.user) {
    await sendEmailVerification(cred.user);
  }
  return cred.user;
}

export async function sendVerificationEmail() {
  const { auth } = await initFirebase();
  if (!auth.currentUser) throw new Error("No signed-in user.");
  await sendEmailVerification(auth.currentUser);
}

export async function resetPassword(email) {
  const { auth } = await initFirebase();
  await sendPasswordResetEmail(auth, clip(email, 160));
}

export async function logOutUser() {
  const { auth } = await initFirebase();
  await signOut(auth);
}

export async function getIdToken() {
  const { auth } = await initFirebase();
  if (!auth.currentUser) return null;
  return auth.currentUser.getIdToken();
}

/* ==========================================================================
   Role & Admin Verification (Server-Rule Enforced via Firestore)
   ========================================================================== */
export async function checkIsAdmin(user) {
  if (!user || !user.emailVerified) return false;
  if (String(user.email || "").toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL) {
    return true;
  }
  const { db } = await initFirebase();
  try {
    const snap = await getDoc(doc(db, "admins", user.uid));
    return snap.exists();
  } catch (_err) {
    return false;
  }
}

/* ==========================================================================
   User Profile Management (/users/{uid})
   ========================================================================== */
const pendingProfileEnsures = new Map();

export async function ensureUserProfile(user, extra = {}) {
  if (!user || !user.emailVerified) return null;
  const uid = user.uid;
  if (pendingProfileEnsures.has(uid)) {
    return pendingProfileEnsures.get(uid);
  }

  const task = (async () => {
    const { db } = await initFirebase();
    const userPath = `users/${uid}`;
    const ref = doc(db, "users", uid);

    let snap;
    try {
      snap = await getDoc(ref);
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, userPath);
    }

    if (snap && snap.exists()) {
      return { id: snap.id, ...snap.data() };
    }

    const lang = getSafeLang(
      extra.preferredLang || document.documentElement.getAttribute("lang") || "en"
    );
    const payload = {
      uid,
      displayName: clip(extra.displayName || user.displayName || (user.email || "user").split("@")[0], 120) || "REMEDOVA User",
      email: clip(user.email, 160),
      organization: clip(extra.organization, 160),
      jobTitle: clip(extra.jobTitle, 120),
      phone: clip(extra.phone, 40),
      country: clip(extra.country, 80),
      city: clip(extra.city, 80),
      photoURL: clip(user.photoURL, 500),
      preferredLang: lang,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    try {
      await setDoc(ref, payload);
      return { id: uid, ...payload };
    } catch (error) {
      // Another tab or concurrent sign-in listener may have created the doc moments ago,
      // turning our setDoc into an update that violates createdAt == existing.createdAt.
      try {
        const retrySnap = await getDoc(ref);
        if (retrySnap.exists()) {
          return { id: retrySnap.id, ...retrySnap.data() };
        }
      } catch (_retryErr) {
        // Fall through to structured error reporting below
      }
      handleFirestoreError(error, OperationType.CREATE, userPath);
    }
  })();

  pendingProfileEnsures.set(uid, task);
  try {
    return await task;
  } finally {
    if (pendingProfileEnsures.get(uid) === task) {
      pendingProfileEnsures.delete(uid);
    }
  }
}

export async function getUserProfile(uid) {
  const { db } = await initFirebase();
  const userPath = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, "users", uid));
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }
}

export async function updateUserProfile(uid, updates) {
  const { db } = await initFirebase();
  const userPath = `users/${uid}`;
  const payload = {
    displayName: clip(updates.displayName, 120) || "REMEDOVA User",
    organization: clip(updates.organization, 160),
    jobTitle: clip(updates.jobTitle, 120),
    phone: clip(updates.phone, 40),
    country: clip(updates.country, 80),
    city: clip(updates.city, 80),
    preferredLang: getSafeLang(updates.preferredLang),
    updatedAt: serverTimestamp()
  };
  try {
    await updateDoc(doc(db, "users", uid), payload);
    return payload;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }
}

/* ==========================================================================
   Service Request Submission & Retrieval (/service_requests)
   ========================================================================== */
export function generateReferenceId() {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const bytes = new Uint8Array(3);
  if (window.crypto && window.crypto.getRandomValues) {
    window.crypto.getRandomValues(bytes);
  } else {
    bytes[0] = Math.floor(Math.random() * 256);
    bytes[1] = Math.floor(Math.random() * 256);
    bytes[2] = Math.floor(Math.random() * 256);
  }
  const hex = Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
  return `REM-${datePart}-${hex}`;
}

export async function saveServiceRequest(input) {
  const { db, auth } = await initFirebase();
  const refId =
    typeof input.referenceId === "string" && /^REM-[0-9]{8}-[A-F0-9]{6}$/.test(input.referenceId)
      ? input.referenceId
      : generateReferenceId();
  const ownerId = auth.currentUser ? auth.currentUser.uid : "anonymous";
  const source = VALID_SOURCES.has(input.source) ? input.source : "request-page";
  const service = VALID_SERVICES.has(input.service) ? input.service : "consultation";
  const preferredContact = VALID_CONTACTS.has(input.preferredContact)
    ? input.preferredContact
    : "Email";

  const payload = {
    referenceId: refId,
    source,
    ownerId,
    fullName: clip(input.fullName, 120),
    organization: clip(input.organization, 160),
    jobTitle: clip(input.jobTitle, 120),
    email: clip(input.email, 160),
    phone: clip(input.phone, 40),
    country: clip(input.country, 80),
    city: clip(input.city, 80),
    service,
    organizationType: clip(input.organizationType, 80),
    projectName: clip(input.projectName, 160),
    startDate: clip(input.startDate, 40),
    duration: clip(input.duration, 80),
    headcount: clip(input.headcount, 40),
    requirements: clip(input.requirements, 5000),
    preferredContact,
    attachmentFileId: clip(input.attachmentFileId, 128),
    attachmentName: clip(input.attachmentName, 160),
    attachmentBytes: Math.max(0, Math.min(10485760, Number(input.attachmentBytes) || 0)),
    status: "new",
    adminNotes: "",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  };

  try {
    const docRef = await addDoc(collection(db, "service_requests"), payload);
    return { id: docRef.id, referenceId: refId, ...payload };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, "service_requests");
  }
}

export async function saveFileMetadata(meta) {
  const { db, auth } = await initFirebase();
  const fileId = clip(meta.fileId, 128);
  const ownerId = auth.currentUser ? auth.currentUser.uid : "anonymous";
  const mimeType = VALID_MIMES.has(meta.mimeType) ? meta.mimeType : "application/octet-stream";
  const payload = {
    fileId,
    ownerId,
    requestRef: clip(meta.requestRef, 40),
    originalName: clip(meta.originalName, 160) || "attachment",
    mimeType,
    sizeBytes: Math.max(1, Math.min(10485760, Number(meta.sizeBytes) || 1)),
    createdAt: serverTimestamp()
  };
  try {
    await setDoc(doc(db, "files", fileId), payload);
    return payload;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `files/${fileId}`);
  }
}

export async function fetchMyServiceRequests(uid, maxCount = 50) {
  const { db } = await initFirebase();
  try {
    const q = query(
      collection(db, "service_requests"),
      where("ownerId", "==", uid),
      orderBy("createdAt", "desc"),
      limit(Math.min(100, maxCount))
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (_err) {
    // Fallback without orderBy in case composite index is still building
    try {
      const qFallback = query(
        collection(db, "service_requests"),
        where("ownerId", "==", uid),
        limit(Math.min(100, maxCount))
      );
      const snap = await getDocs(qFallback);
      return snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, "service_requests");
    }
  }
}

export function subscribeMyServiceRequests(uid, onData) {
  let unsub = () => {};
  initFirebase().then(({ db }) => {
    const q = query(
      collection(db, "service_requests"),
      where("ownerId", "==", uid),
      limit(50)
    );
    unsub = onSnapshot(
      q,
      (snap) => {
        const items = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
        onData(items);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, "service_requests")
    );
  });
  return () => unsub();
}

/* ==========================================================================
   Public Published Content Reader (/content_items)
   ========================================================================== */
export async function fetchPublishedContent() {
  const { db } = await initFirebase();
  try {
    const q = query(
      collection(db, "content_items"),
      where("status", "==", "published"),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
  } catch (error) {
    console.warn("Published content fetch skipped:", error?.message || error);
    return [];
  }
}

/* ==========================================================================
   Admin Operations (Protected by Firestore Rules)
   ========================================================================== */
export async function logAdminActivity(action, entityType, entityId, summary) {
  const { db, auth } = await initFirebase();
  const user = auth.currentUser;
  if (!user) return;
  const payload = {
    actorUid: user.uid,
    actorEmail: clip(user.email, 160),
    action,
    entityType,
    entityId: clip(entityId, 128),
    summary: clip(summary, 400),
    createdAt: serverTimestamp()
  };
  try {
    await addDoc(collection(db, "activity_logs"), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, "activity_logs");
  }
}

export async function adminFetchDashboardCounts() {
  const { db } = await initFirebase();
  try {
    const [totalReq, newReq, activeReq, totalUsers, totalContent, totalFiles, totalLogs] =
      await Promise.all([
        getCountFromServer(collection(db, "service_requests")),
        getCountFromServer(
          query(collection(db, "service_requests"), where("status", "==", "new"))
        ),
        getCountFromServer(
          query(
            collection(db, "service_requests"),
            where("status", "in", ["in_review", "contacted", "approved"])
          )
        ),
        getCountFromServer(collection(db, "users")),
        getCountFromServer(collection(db, "content_items")),
        getCountFromServer(collection(db, "files")),
        getCountFromServer(collection(db, "activity_logs"))
      ]);
    return {
      totalRequests: totalReq.data().count,
      newRequests: newReq.data().count,
      activeRequests: activeReq.data().count,
      totalUsers: totalUsers.data().count,
      totalContent: totalContent.data().count,
      totalFiles: totalFiles.data().count,
      totalLogs: totalLogs.data().count
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, "admin_dashboard_counts");
  }
}

export async function adminFetchServiceRequests({ statusFilter = "all", serviceFilter = "all", pageSize = 25, cursor = null } = {}) {
  const { db } = await initFirebase();
  try {
    const constraints = [];
    if (statusFilter && statusFilter !== "all" && VALID_STATUSES.has(statusFilter)) {
      constraints.push(where("status", "==", statusFilter));
    }
    if (serviceFilter && serviceFilter !== "all" && VALID_SERVICES.has(serviceFilter)) {
      constraints.push(where("service", "==", serviceFilter));
    }
    constraints.push(orderBy("createdAt", "desc"), orderBy(documentId(), "desc"));
    if (cursor) {
      constraints.push(startAfter(cursor));
    }
    constraints.push(limit(Math.min(100, pageSize)));

    const snap = await getDocs(query(collection(db, "service_requests"), ...constraints));
    return {
      items: snap.docs.map((d) => ({ id: d.id, ...d.data() })),
      lastDoc: snap.docs.length ? snap.docs[snap.docs.length - 1] : null,
      hasMore: snap.docs.length === pageSize
    };
  } catch (_err) {
    // Fallback query without composite index requirement
    try {
      const snap = await getDocs(query(collection(db, "service_requests"), limit(150)));
      let items = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
      if (statusFilter && statusFilter !== "all") {
        items = items.filter((i) => i.status === statusFilter);
      }
      if (serviceFilter && serviceFilter !== "all") {
        items = items.filter((i) => i.service === serviceFilter);
      }
      return { items: items.slice(0, 100), lastDoc: null, hasMore: false };
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, "service_requests");
    }
  }
}

export async function adminUpdateServiceRequest(id, status, adminNotes, refId) {
  const { db } = await initFirebase();
  const safeStatus = VALID_STATUSES.has(status) ? status : "new";
  try {
    await updateDoc(doc(db, "service_requests", id), {
      status: safeStatus,
      adminNotes: clip(adminNotes, 2000),
      updatedAt: serverTimestamp()
    });
    await logAdminActivity(
      "request_status_updated",
      "service_request",
      id,
      `Updated request ${refId || id} status to "${safeStatus}".`
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `service_requests/${id}`);
  }
}

export async function adminDeleteServiceRequest(id, refId) {
  const { db } = await initFirebase();
  try {
    await deleteDoc(doc(db, "service_requests", id));
    await logAdminActivity(
      "request_deleted",
      "service_request",
      id,
      `Deleted service request ${refId || id}.`
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `service_requests/${id}`);
  }
}

export async function adminFetchUsersAndAdmins() {
  const { db } = await initFirebase();
  try {
    const [usersSnap, adminsSnap] = await Promise.all([
      getDocs(query(collection(db, "users"), limit(150))),
      getDocs(query(collection(db, "admins"), limit(100)))
    ]);
    const adminMap = new Map();
    adminsSnap.docs.forEach((d) => adminMap.set(d.id, d.data()));
    const users = usersSnap.docs.map((d) => {
      const data = d.data();
      const isBootstrap = String(data.email || "").toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL;
      return {
        id: d.id,
        ...data,
        isAdmin: isBootstrap || adminMap.has(d.id),
        isBootstrapped: isBootstrap
      };
    });
    return users.sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, "users");
  }
}

export async function adminGrantRole(targetUid, targetEmail) {
  const { db, auth } = await initFirebase();
  try {
    await setDoc(doc(db, "admins", targetUid), {
      uid: targetUid,
      email: clip(targetEmail, 160),
      grantedBy: auth.currentUser.uid,
      createdAt: serverTimestamp()
    });
    await logAdminActivity(
      "admin_granted",
      "admin",
      targetUid,
      `Granted administrator privileges to ${targetEmail}.`
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `admins/${targetUid}`);
  }
}

export async function adminRevokeRole(targetUid, targetEmail) {
  const { db } = await initFirebase();
  try {
    await deleteDoc(doc(db, "admins", targetUid));
    await logAdminActivity(
      "admin_revoked",
      "admin",
      targetUid,
      `Revoked administrator privileges from ${targetEmail}.`
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `admins/${targetUid}`);
  }
}

export async function adminFetchContentItems() {
  const { db } = await initFirebase();
  try {
    const snap = await getDocs(query(collection(db, "content_items"), limit(150)));
    return snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, "content_items");
  }
}

export async function adminSaveContentItem(id, item) {
  const { db, auth } = await initFirebase();
  const slug =
    clip(item.slug, 100)
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "") || `item-${Date.now()}`;
  const kind = ["article", "tip", "awareness", "announcement"].includes(item.kind)
    ? item.kind
    : "article";
  const status = item.status === "published" ? "published" : "draft";
  const baseFields = {
    slug,
    kind,
    categoryEn: clip(item.categoryEn, 80) || "Healthcare",
    categoryAr: clip(item.categoryAr, 80) || "الرعاية الصحية",
    titleEn: clip(item.titleEn, 200),
    titleAr: clip(item.titleAr, 200),
    excerptEn: clip(item.excerptEn, 600),
    excerptAr: clip(item.excerptAr, 600),
    bodyEn: clip(item.bodyEn, 8000),
    bodyAr: clip(item.bodyAr, 8000),
    readTime: clip(item.readTime, 40) || "3 min read",
    status,
    sortOrder: Math.max(0, Math.min(10000, Number(item.sortOrder) || 10)),
    updatedAt: serverTimestamp()
  };

  try {
    if (id) {
      await updateDoc(doc(db, "content_items", id), baseFields);
      await logAdminActivity(
        "content_updated",
        "content_item",
        id,
        `Updated ${kind} "${baseFields.titleEn}" (${status}).`
      );
      return id;
    }
    const created = await addDoc(collection(db, "content_items"), {
      ...baseFields,
      authorId: auth.currentUser.uid,
      createdAt: serverTimestamp()
    });
    await logAdminActivity(
      "content_created",
      "content_item",
      created.id,
      `Created ${kind} "${baseFields.titleEn}" (${status}).`
    );
    return created.id;
  } catch (error) {
    handleFirestoreError(
      error,
      id ? OperationType.UPDATE : OperationType.CREATE,
      id ? `content_items/${id}` : "content_items"
    );
  }
}

export async function adminDeleteContentItem(id, title) {
  const { db } = await initFirebase();
  try {
    await deleteDoc(doc(db, "content_items", id));
    await logAdminActivity(
      "content_deleted",
      "content_item",
      id,
      `Deleted content item "${title || id}".`
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `content_items/${id}`);
  }
}

export async function adminFetchFiles() {
  const { db } = await initFirebase();
  try {
    const snap = await getDocs(query(collection(db, "files"), limit(150)));
    return snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, "files");
  }
}

export async function adminDeleteFile(fileId, originalName) {
  const { db } = await initFirebase();
  const token = await getIdToken();
  if (token) {
    await fetch(`/api/files/${encodeURIComponent(fileId)}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    }).catch(() => {});
  }
  try {
    await deleteDoc(doc(db, "files", fileId));
    await logAdminActivity(
      "file_deleted",
      "file",
      fileId,
      `Deleted uploaded file "${originalName || fileId}".`
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `files/${fileId}`);
  }
}

export async function adminFetchActivityLogs(maxCount = 100) {
  const { db } = await initFirebase();
  try {
    const snap = await getDocs(query(collection(db, "activity_logs"), limit(maxCount)));
    return snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, "activity_logs");
  }
}

export async function adminSeedDefaultContent(seedItems) {
  const { db, auth } = await initFirebase();
  let createdCount = 0;
  for (const item of seedItems.slice(0, 6)) {
    const docId = `seed-${item.slug}`;
    const ref = doc(db, "content_items", docId);
    const existing = await getDoc(ref);
    if (existing.exists()) continue;
    await setDoc(ref, {
      slug: item.slug,
      kind: item.kind,
      categoryEn: item.categoryEn,
      categoryAr: item.categoryAr,
      titleEn: item.titleEn,
      titleAr: item.titleAr,
      excerptEn: item.excerptEn,
      excerptAr: item.excerptAr,
      bodyEn: item.bodyEn,
      bodyAr: item.bodyAr,
      readTime: item.readTime || "4 min read",
      status: "published",
      authorId: auth.currentUser.uid,
      sortOrder: item.sortOrder || 10,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    createdCount += 1;
  }
  if (createdCount > 0) {
    await logAdminActivity(
      "content_seeded",
      "system",
      "default-content",
      `Imported ${createdCount} verified REMEDOVA guides into CMS.`
    );
  }
  return createdCount;
}

export function toMillis(ts) {
  if (!ts) return 0;
  if (typeof ts.toMillis === "function") return ts.toMillis();
  if (typeof ts.seconds === "number") return ts.seconds * 1000;
  const parsed = Date.parse(ts);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function formatDateTime(ts, lang = "en") {
  const ms = toMillis(ts);
  if (!ms) return "—";
  try {
    return new Date(ms).toLocaleString(lang === "ar" ? "ar-EG" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch (_err) {
    return new Date(ms).toISOString().slice(0, 16).replace("T", " ");
  }
}

export function formatBytes(bytes) {
  const n = Number(bytes) || 0;
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

export async function downloadProtectedFile(fileId, suggestedName) {
  const token = await getIdToken();
  if (!token) throw new Error("Please sign in to download this attachment.");
  const res = await fetch(`/api/files/${encodeURIComponent(fileId)}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Unable to download file.");
  }
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = suggestedName || "attachment";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
