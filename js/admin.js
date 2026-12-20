/**
 * REMEDOVA Admin Operations Dashboard Controller
 * Uses real Firestore data protected by verified admin security rules.
 * Zero fake KPIs, zero window.alert/confirm, safe DOM text bindings throughout.
 */
import {
  subscribeAuth,
  signInWithGooglePopup,
  logOutUser,
  checkIsAdmin,
  adminFetchDashboardCounts,
  adminFetchServiceRequests,
  adminUpdateServiceRequest,
  adminDeleteServiceRequest,
  adminFetchUsersAndAdmins,
  adminGrantRole,
  adminRevokeRole,
  adminFetchContentItems,
  adminSaveContentItem,
  adminDeleteContentItem,
  adminFetchFiles,
  adminDeleteFile,
  adminFetchActivityLogs,
  adminSeedDefaultContent,
  downloadProtectedFile,
  formatDateTime,
  formatBytes
} from "./firebase-client.js";

const SERVICE_LABELS = {
  "sports-events": "Sports Medicine & Events",
  "hotel-tourism": "Hotel & Tourism Healthcare",
  "clinic-management": "Medical Clinic Management",
  construction: "Construction Sites",
  "oil-gas": "Oil & Gas Sector",
  consultation: "General Consultation"
};

const SEED_REMEDOVA_GUIDES = [
  {
    slug: "pre-season-football-screening",
    kind: "article",
    categoryEn: "Sports Medicine",
    categoryAr: "الطب الرياضي",
    titleEn: "Pre-Season Medical Screening Guide for Football Clubs",
    titleAr: "دليل الفحص الطبي الدوري للاعبي كرة القدم قبل بداية الموسم",
    excerptEn: "Essential cardiac, orthopedic, and laboratory evaluations verifying athlete readiness safely.",
    excerptAr: "تعرف على الفحوصات القلبية والعضلية والمخبرية الأساسية التي تضمن جاهزية اللاعبين بأمان.",
    bodyEn: "Pre-participation medical screening combines medical history review, cardiopulmonary exams, resting ECG, and musculoskeletal evaluation before intense seasonal workloads begin.",
    bodyAr: "يشمل الفحص الطبي قبل المشاركة الرياضية مراجعة التاريخ الطبي والفحص السريري وتخطيط القلب الكهربائي وتقييم العضلات والمفاصل قبل بدء الأحمال التدريبية.",
    readTime: "4 min read",
    sortOrder: 1
  },
  {
    slug: "remote-oilfield-medical-readiness",
    kind: "article",
    categoryEn: "Occupational Health",
    categoryAr: "الطب المهني",
    titleEn: "Medical Readiness Essentials at Remote Oilfield & Construction Sites",
    titleAr: "أساسيات الجاهزية الطبية في المواقع الإنشائية والبترولية النائية",
    excerptEn: "Standards for compliant site clinics and emergency evacuation pathways for industrial crews.",
    excerptAr: "معايير تشغيل عيادات المواقع وخطط الإخلاء الطبي الطارئ لحماية فرق العمل الهندسية.",
    bodyEn: "Industrial and petroleum projects rely on pre-employment fitness-for-duty screenings, heat-stress prevention, HSE-compliant resident teams, and accredited hospital referral pathways.",
    bodyAr: "تعتمد المشروعات الصناعية والبترولية على فحوصات اللياقة المهنية والوقاية من الإجهاد الحراري وتوفير فرق طبية مقيمة متوافقة مع اشتراطات السلامة المهنية.",
    readTime: "5 min read",
    sortOrder: 2
  },
  {
    slug: "in-hotel-medical-clinics-safety",
    kind: "article",
    categoryEn: "Hotel & Travel Care",
    categoryAr: "السياحة العلاجية والفندقية",
    titleEn: "How In-Hotel Medical Clinics Elevate Guest Safety & Hospitality",
    titleAr: "دور العيادات الفندقية في تعزيز ثقة السائح وجودة الضيافة",
    excerptEn: "How on-site resort clinics deliver prompt multilingual care and seamless hospital coordination.",
    excerptAr: "كيف توفر العيادة الفندقية رعاية فورية متعددة اللغات وتنسيقاً طبياً سلساً للزوار الدوليين.",
    bodyEn: "On-site hotel clinics staffed with multilingual physicians handle dehydration, minor injuries, acute symptoms, and direct coordination with hospitals and travel insurers.",
    bodyAr: "توفر العيادة الفندقية بطاقمها المؤهل تعاملاً فورياً مع الحالات اليومية والطارئة، مع التنسيق المباشر مع المستشفيات وشركات التأمين الطبي.",
    readTime: "3 min read",
    sortOrder: 3
  }
];

const STORAGE_THEME_KEY = "promed_theme";
let activeTheme = localStorage.getItem(STORAGE_THEME_KEY) === "dark" ? "dark" : "light";
let currentAdminUser = null;
let allRequests = [];
let lastReqCursor = null;
let allUsers = [];
let allContent = [];
let allFiles = [];
let allLogs = [];
let activeRequest = null;
let deleteConfirmArmed = false;

const el = (id) => document.getElementById(id);

function showBanner(msg, type = "info") {
  const box = el("adminAlert");
  box.className = `portal-banner portal-banner--${type}`;
  box.textContent = msg;
  box.hidden = false;
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function hideBanner() {
  el("adminAlert").hidden = true;
}

function applyTheme(theme) {
  activeTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", activeTheme);
  localStorage.setItem(STORAGE_THEME_KEY, activeTheme);
  el("adminThemeLabel").textContent = activeTheme === "dark" ? "Light" : "Dark";
}

function openAdminModal(id) {
  const m = el(id);
  if (!m) return;
  m.classList.add("is-open");
  m.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeAdminModal(id) {
  const m = el(id);
  if (!m) return;
  m.classList.remove("is-open");
  m.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function createStatusPill(status) {
  const safe = String(status || "new").replace(/[^a-z_]/g, "");
  const span = document.createElement("span");
  span.className = `status-pill status-pill--${safe}`;
  span.textContent = safe.replace(/_/g, " ");
  return span;
}

function makeKv(label, value) {
  const box = document.createElement("div");
  box.className = "portal-kv";
  const l = document.createElement("div");
  l.className = "portal-kv__label";
  l.textContent = label;
  const v = document.createElement("div");
  v.className = "portal-kv__val";
  v.textContent = value || "—";
  box.append(l, v);
  return box;
}

async function refreshCounts() {
  try {
    const counts = await adminFetchDashboardCounts();
    el("kpiTotalRequests").textContent = counts.totalRequests;
    el("kpiNewRequests").textContent = counts.newRequests;
    el("kpiActiveRequests").textContent = counts.activeRequests;
    el("kpiUsers").textContent = counts.totalUsers;
    el("kpiContent").textContent = counts.totalContent;
    el("kpiFiles").textContent = counts.totalFiles;
  } catch (err) {
    showBanner(`Could not load statistics: ${err.message}`, "danger");
  }
}

async function loadRequests({ append = false } = {}) {
  try {
    const result = await adminFetchServiceRequests({
      statusFilter: el("reqStatusFilter").value,
      serviceFilter: el("reqServiceFilter").value,
      pageSize: 25,
      cursor: append ? lastReqCursor : null
    });
    allRequests = append ? allRequests.concat(result.items) : result.items;
    lastReqCursor = result.lastDoc;
    el("loadMoreReqBtn").hidden = !result.hasMore;
    renderRequestsTable();
  } catch (err) {
    el("requestsTableWrap").innerHTML = "";
    showBanner(`Could not load service requests: ${err.message}`, "danger");
  }
}

function renderRequestsTable() {
  const wrap = el("requestsTableWrap");
  wrap.innerHTML = "";
  const term = el("reqSearchInput").value.trim().toLowerCase();
  const filtered = allRequests.filter((r) => {
    if (!term) return true;
    const blob = [r.referenceId, r.fullName, r.organization, r.email, r.phone, r.city, r.projectName]
      .join(" ")
      .toLowerCase();
    return blob.includes(term);
  });

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No service requests match the current filters.";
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
        <th>Ref ID</th>
        <th>Client / Organization</th>
        <th>Division</th>
        <th>Status</th>
        <th>Submitted</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
  const tbody = table.querySelector("tbody");

  filtered.forEach((req) => {
    const tr = document.createElement("tr");

    const tdRef = document.createElement("td");
    const st = document.createElement("strong");
    st.textContent = req.referenceId || req.id;
    tdRef.appendChild(st);

    const tdClient = document.createElement("td");
    const nameEl = document.createElement("div");
    nameEl.style.fontWeight = "600";
    nameEl.textContent = req.fullName || "—";
    const subEl = document.createElement("div");
    subEl.style.fontSize = "0.8rem";
    subEl.style.opacity = "0.75";
    subEl.textContent = [req.organization, req.phone].filter(Boolean).join(" • ") || req.email || "";
    tdClient.append(nameEl, subEl);

    const tdSvc = document.createElement("td");
    tdSvc.textContent = SERVICE_LABELS[req.service] || req.service || "—";

    const tdStatus = document.createElement("td");
    tdStatus.appendChild(createStatusPill(req.status));

    const tdDate = document.createElement("td");
    tdDate.textContent = formatDateTime(req.createdAt);

    const tdAct = document.createElement("td");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn--outline-medical btn--sm";
    btn.textContent = "Inspect / Update";
    btn.addEventListener("click", () => openRequestModal(req));
    tdAct.appendChild(btn);

    tr.append(tdRef, tdClient, tdSvc, tdStatus, tdDate, tdAct);
    tbody.appendChild(tr);
  });

  tableWrap.appendChild(table);
  wrap.appendChild(tableWrap);
}

function openRequestModal(req) {
  activeRequest = req;
  deleteConfirmArmed = false;
  el("reqDeleteBtn").textContent = "Delete Request";
  el("reqDeleteCancelBtn").hidden = true;
  el("reqDetailTitle").textContent = `Request ${req.referenceId || req.id}`;
  el("reqDetailSub").textContent = `Submitted ${formatDateTime(req.createdAt)} • Source: ${req.source || "web"}`;

  const meta = el("reqDetailMeta");
  meta.innerHTML = "";
  meta.append(
    makeKv("Full Name", req.fullName),
    makeKv("Organization", req.organization),
    makeKv("Job Title", req.jobTitle),
    makeKv("Email", req.email),
    makeKv("Phone / WhatsApp", req.phone),
    makeKv("Preferred Contact", req.preferredContact),
    makeKv("Location", [req.city, req.country].filter(Boolean).join(", ")),
    makeKv("Service Division", SERVICE_LABELS[req.service] || req.service),
    makeKv("Org Type", req.organizationType),
    makeKv("Project / Event", req.projectName),
    makeKv("Start Date / Duration", [req.startDate, req.duration].filter(Boolean).join(" • ")),
    makeKv("Estimated Headcount", req.headcount)
  );

  el("reqDetailBody").textContent = req.requirements || "—";
  el("reqDetailStatus").value = req.status || "new";
  el("reqDetailNotes").value = req.adminNotes || "";

  const attWrap = el("reqDetailAttachment");
  attWrap.innerHTML = "";
  if (req.attachmentFileId) {
    const dl = document.createElement("button");
    dl.type = "button";
    dl.className = "btn btn--outline-medical btn--sm";
    dl.textContent = `Download ${req.attachmentName || "file"} (${formatBytes(req.attachmentBytes)})`;
    dl.addEventListener("click", async () => {
      try {
        await downloadProtectedFile(req.attachmentFileId, req.attachmentName || "attachment");
      } catch (err) {
        showBanner(err.message || "File download failed.", "danger");
      }
    });
    attWrap.appendChild(dl);
  } else {
    attWrap.textContent = "No attachment uploaded.";
  }

  openAdminModal("reqDetailModal");
}

async function loadUsers() {
  try {
    allUsers = await adminFetchUsersAndAdmins();
    renderUsersTable();
  } catch (err) {
    showBanner(`Could not load users: ${err.message}`, "danger");
  }
}

function renderUsersTable() {
  const wrap = el("usersTableWrap");
  wrap.innerHTML = "";
  const term = el("userSearchInput").value.trim().toLowerCase();
  const filtered = allUsers.filter((u) => {
    if (!term) return true;
    return [u.displayName, u.email, u.organization, u.id].join(" ").toLowerCase().includes(term);
  });
  el("usersCountNote").textContent = `${filtered.length} account(s)`;

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No registered user profiles found yet.";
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
        <th>User</th>
        <th>Email</th>
        <th>Organization</th>
        <th>Role</th>
        <th>Joined</th>
        <th>Permissions</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
  const tbody = table.querySelector("tbody");

  filtered.forEach((u) => {
    const tr = document.createElement("tr");
    const tdName = document.createElement("td");
    tdName.textContent = u.displayName || "—";

    const tdEmail = document.createElement("td");
    tdEmail.textContent = u.email || "—";

    const tdOrg = document.createElement("td");
    tdOrg.textContent = u.organization || "—";

    const tdRole = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = u.isAdmin ? "role-badge role-badge--admin" : "role-badge";
    badge.textContent = u.isBootstrapped ? "Primary Admin" : u.isAdmin ? "Admin" : "Regular User";
    tdRole.appendChild(badge);

    const tdDate = document.createElement("td");
    tdDate.textContent = formatDateTime(u.createdAt);

    const tdAct = document.createElement("td");
    if (u.isBootstrapped || (currentAdminUser && u.id === currentAdminUser.uid)) {
      tdAct.textContent = "Protected";
    } else if (u.isAdmin) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn--danger btn--sm";
      btn.textContent = "Revoke Admin";
      btn.addEventListener("click", async () => {
        try {
          await adminRevokeRole(u.id, u.email);
          showBanner(`Removed administrator access for ${u.email}.`, "success");
          await Promise.all([loadUsers(), loadLogs()]);
        } catch (err) {
          showBanner(err.message, "danger");
        }
      });
      tdAct.appendChild(btn);
    } else {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn--outline-medical btn--sm";
      btn.textContent = "Grant Admin";
      btn.addEventListener("click", async () => {
        try {
          await adminGrantRole(u.id, u.email);
          showBanner(`Granted administrator access to ${u.email}.`, "success");
          await Promise.all([loadUsers(), loadLogs()]);
        } catch (err) {
          showBanner(err.message, "danger");
        }
      });
      tdAct.appendChild(btn);
    }

    tr.append(tdName, tdEmail, tdOrg, tdRole, tdDate, tdAct);
    tbody.appendChild(tr);
  });

  tableWrap.appendChild(table);
  wrap.appendChild(tableWrap);
}

async function loadContent() {
  try {
    allContent = await adminFetchContentItems();
    renderContentTable();
  } catch (err) {
    showBanner(`Could not load CMS content: ${err.message}`, "danger");
  }
}

function renderContentTable() {
  const wrap = el("contentTableWrap");
  wrap.innerHTML = "";
  const term = el("contentSearchInput").value.trim().toLowerCase();
  const statusFilter = el("contentStatusFilter").value;
  const filtered = allContent.filter((item) => {
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    if (!term) return true;
    return [item.slug, item.titleEn, item.titleAr, item.categoryEn, item.kind]
      .join(" ")
      .toLowerCase()
      .includes(term);
  });

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No CMS content items yet. Click 'Import Default Guides' or '+ New Content Item'.";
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
        <th>Title (EN / AR)</th>
        <th>Type</th>
        <th>Category</th>
        <th>Status</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;
  const tbody = table.querySelector("tbody");

  filtered.forEach((item) => {
    const tr = document.createElement("tr");

    const tdTitle = document.createElement("td");
    const en = document.createElement("div");
    en.style.fontWeight = "600";
    en.textContent = item.titleEn || "—";
    const ar = document.createElement("div");
    ar.dir = "rtl";
    ar.style.fontSize = "0.82rem";
    ar.style.opacity = "0.8";
    ar.textContent = item.titleAr || "";
    tdTitle.append(en, ar);

    const tdKind = document.createElement("td");
    tdKind.textContent = item.kind || "article";

    const tdCat = document.createElement("td");
    tdCat.textContent = item.categoryEn || "—";

    const tdStatus = document.createElement("td");
    tdStatus.appendChild(createStatusPill(item.status));

    const tdAct = document.createElement("td");
    const actWrap = document.createElement("div");
    actWrap.className = "data-table__actions";
    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn btn--outline-medical btn--sm";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => openContentModal(item));

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn btn--danger btn--sm";
    delBtn.textContent = "Delete";
    let armed = false;
    delBtn.addEventListener("click", async () => {
      if (!armed) {
        armed = true;
        delBtn.textContent = "Confirm?";
        setTimeout(() => {
          armed = false;
          delBtn.textContent = "Delete";
        }, 4000);
        return;
      }
      try {
        await adminDeleteContentItem(item.id, item.titleEn);
        showBanner("Content item deleted.", "success");
        await Promise.all([loadContent(), refreshCounts(), loadLogs()]);
      } catch (err) {
        showBanner(err.message, "danger");
      }
    });

    actWrap.append(editBtn, delBtn);
    tdAct.appendChild(actWrap);
    tr.append(tdTitle, tdKind, tdCat, tdStatus, tdAct);
    tbody.appendChild(tr);
  });

  tableWrap.appendChild(table);
  wrap.appendChild(tableWrap);
}

function openContentModal(item = null) {
  el("contentModalTitle").textContent = item ? "Edit Content Item" : "Create Content Item";
  el("cmsId").value = item ? item.id : "";
  el("cmsKind").value = (item && item.kind) || "article";
  el("cmsStatus").value = (item && item.status) || "draft";
  el("cmsSlug").value = (item && item.slug) || "";
  el("cmsSortOrder").value = item && typeof item.sortOrder === "number" ? item.sortOrder : 10;
  el("cmsReadTime").value = (item && item.readTime) || "3 min read";
  el("cmsCatEn").value = (item && item.categoryEn) || "";
  el("cmsCatAr").value = (item && item.categoryAr) || "";
  el("cmsTitleEn").value = (item && item.titleEn) || "";
  el("cmsTitleAr").value = (item && item.titleAr) || "";
  el("cmsExcerptEn").value = (item && item.excerptEn) || "";
  el("cmsExcerptAr").value = (item && item.excerptAr) || "";
  el("cmsBodyEn").value = (item && item.bodyEn) || "";
  el("cmsBodyAr").value = (item && item.bodyAr) || "";
  openAdminModal("contentModal");
}

async function loadFiles() {
  try {
    allFiles = await adminFetchFiles();
    const wrap = el("filesTableWrap");
    wrap.innerHTML = "";
    if (allFiles.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "No uploaded attachments stored yet.";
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
          <th>File Name</th>
          <th>Request Ref</th>
          <th>MIME Type</th>
          <th>Size</th>
          <th>Uploaded</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody></tbody>
    `;
    const tbody = table.querySelector("tbody");

    allFiles.forEach((f) => {
      const tr = document.createElement("tr");
      const tdName = document.createElement("td");
      tdName.textContent = f.originalName || f.fileId;
      const tdRef = document.createElement("td");
      tdRef.textContent = f.requestRef || "—";
      const tdMime = document.createElement("td");
      tdMime.textContent = f.mimeType || "—";
      const tdSize = document.createElement("td");
      tdSize.textContent = formatBytes(f.sizeBytes);
      const tdDate = document.createElement("td");
      tdDate.textContent = formatDateTime(f.createdAt);

      const tdAct = document.createElement("td");
      const act = document.createElement("div");
      act.className = "data-table__actions";
      const dl = document.createElement("button");
      dl.type = "button";
      dl.className = "btn btn--outline-medical btn--sm";
      dl.textContent = "Download";
      dl.addEventListener("click", async () => {
        try {
          await downloadProtectedFile(f.fileId, f.originalName || "attachment");
        } catch (err) {
          showBanner(err.message, "danger");
        }
      });

      const del = document.createElement("button");
      del.type = "button";
      del.className = "btn btn--danger btn--sm";
      del.textContent = "Delete";
      let armed = false;
      del.addEventListener("click", async () => {
        if (!armed) {
          armed = true;
          del.textContent = "Confirm?";
          setTimeout(() => {
            armed = false;
            del.textContent = "Delete";
          }, 4000);
          return;
        }
        try {
          await adminDeleteFile(f.fileId, f.originalName);
          showBanner("File deleted securely.", "success");
          await Promise.all([loadFiles(), refreshCounts(), loadLogs()]);
        } catch (err) {
          showBanner(err.message, "danger");
        }
      });
      act.append(dl, del);
      tdAct.appendChild(act);
      tr.append(tdName, tdRef, tdMime, tdSize, tdDate, tdAct);
      tbody.appendChild(tr);
    });

    tableWrap.appendChild(table);
    wrap.appendChild(tableWrap);
  } catch (err) {
    showBanner(`Could not load files: ${err.message}`, "danger");
  }
}

async function loadLogs() {
  try {
    allLogs = await adminFetchActivityLogs(100);
    const wrap = el("logsTableWrap");
    wrap.innerHTML = "";
    if (allLogs.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "No administrative actions recorded yet.";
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
          <th>Timestamp</th>
          <th>Actor</th>
          <th>Action</th>
          <th>Summary</th>
        </tr>
      </thead>
      <tbody></tbody>
    `;
    const tbody = table.querySelector("tbody");

    allLogs.forEach((log) => {
      const tr = document.createElement("tr");
      const tdTime = document.createElement("td");
      tdTime.textContent = formatDateTime(log.createdAt);
      const tdActor = document.createElement("td");
      tdActor.textContent = log.actorEmail || log.actorUid || "—";
      const tdAct = document.createElement("td");
      const pill = document.createElement("span");
      pill.className = "status-pill";
      pill.textContent = String(log.action || "").replace(/_/g, " ");
      tdAct.appendChild(pill);
      const tdSum = document.createElement("td");
      tdSum.textContent = log.summary || "—";
      tr.append(tdTime, tdActor, tdAct, tdSum);
      tbody.appendChild(tr);
    });

    tableWrap.appendChild(table);
    wrap.appendChild(tableWrap);
  } catch (err) {
    showBanner(`Could not load activity logs: ${err.message}`, "danger");
  }
}

async function loadAllAdminData() {
  await Promise.all([refreshCounts(), loadRequests(), loadUsers(), loadContent(), loadFiles(), loadLogs()]);
}

// Event bindings
el("adminThemeToggle").addEventListener("click", () => {
  applyTheme(activeTheme === "dark" ? "light" : "dark");
});

el("adminGoogleLoginBtn").addEventListener("click", async () => {
  hideBanner();
  try {
    await signInWithGooglePopup();
  } catch (err) {
    showBanner(err.message || "Sign-in cancelled or failed.", "danger");
  }
});

el("adminSignOutBtn").addEventListener("click", async () => {
  await logOutUser();
});

el("adminRefreshBtn").addEventListener("click", () => {
  hideBanner();
  loadAllAdminData();
});

document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-admin-tab");
    document.querySelectorAll("[data-admin-tab]").forEach((b) => b.classList.toggle("is-active", b === btn));
    document.querySelectorAll("[data-admin-panel]").forEach((p) => {
      p.classList.toggle("is-active", p.getAttribute("data-admin-panel") === target);
    });
  });
});

document.querySelectorAll("[data-close-admin-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    closeAdminModal(btn.getAttribute("data-close-admin-modal"));
  });
});

el("reqSearchInput").addEventListener("input", renderRequestsTable);
el("reqStatusFilter").addEventListener("change", () => loadRequests());
el("reqServiceFilter").addEventListener("change", () => loadRequests());
el("loadMoreReqBtn").addEventListener("click", () => loadRequests({ append: true }));
el("userSearchInput").addEventListener("input", renderUsersTable);
el("contentSearchInput").addEventListener("input", renderContentTable);
el("contentStatusFilter").addEventListener("change", renderContentTable);

el("newContentBtn").addEventListener("click", () => openContentModal(null));

el("seedContentBtn").addEventListener("click", async () => {
  try {
    const count = await adminSeedDefaultContent(SEED_REMEDOVA_GUIDES);
    showBanner(
      count > 0
        ? `Imported ${count} verified REMEDOVA guides into Firestore.`
        : "Default REMEDOVA guides are already present in the database.",
      "success"
    );
    await Promise.all([loadContent(), refreshCounts(), loadLogs()]);
  } catch (err) {
    showBanner(err.message, "danger");
  }
});

el("contentForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const titleEn = el("cmsTitleEn").value.trim();
  const titleAr = el("cmsTitleAr").value.trim();
  if (!titleEn || !titleAr) {
    showBanner("Both English and Arabic titles are required.", "danger");
    return;
  }
  el("cmsSaveBtn").disabled = true;
  try {
    await adminSaveContentItem(el("cmsId").value || null, {
      kind: el("cmsKind").value,
      status: el("cmsStatus").value,
      slug: el("cmsSlug").value.trim(),
      sortOrder: Number(el("cmsSortOrder").value) || 10,
      readTime: el("cmsReadTime").value.trim(),
      categoryEn: el("cmsCatEn").value.trim(),
      categoryAr: el("cmsCatAr").value.trim(),
      titleEn,
      titleAr,
      excerptEn: el("cmsExcerptEn").value.trim(),
      excerptAr: el("cmsExcerptAr").value.trim(),
      bodyEn: el("cmsBodyEn").value.trim(),
      bodyAr: el("cmsBodyAr").value.trim()
    });
    closeAdminModal("contentModal");
    showBanner("Content item saved to Firestore.", "success");
    await Promise.all([loadContent(), refreshCounts(), loadLogs()]);
  } catch (err) {
    showBanner(err.message, "danger");
  } finally {
    el("cmsSaveBtn").disabled = false;
  }
});

el("reqSaveBtn").addEventListener("click", async () => {
  if (!activeRequest) return;
  el("reqSaveBtn").disabled = true;
  try {
    await adminUpdateServiceRequest(
      activeRequest.id,
      el("reqDetailStatus").value,
      el("reqDetailNotes").value.trim(),
      activeRequest.referenceId
    );
    closeAdminModal("reqDetailModal");
    showBanner(`Updated request ${activeRequest.referenceId}.`, "success");
    await Promise.all([loadRequests(), refreshCounts(), loadLogs()]);
  } catch (err) {
    showBanner(err.message, "danger");
  } finally {
    el("reqSaveBtn").disabled = false;
  }
});

el("reqDeleteBtn").addEventListener("click", async () => {
  if (!activeRequest) return;
  if (!deleteConfirmArmed) {
    deleteConfirmArmed = true;
    el("reqDeleteBtn").textContent = "Confirm Delete";
    el("reqDeleteCancelBtn").hidden = false;
    return;
  }
  try {
    await adminDeleteServiceRequest(activeRequest.id, activeRequest.referenceId);
    closeAdminModal("reqDetailModal");
    showBanner(`Deleted request ${activeRequest.referenceId}.`, "success");
    await Promise.all([loadRequests(), refreshCounts(), loadLogs()]);
  } catch (err) {
    showBanner(err.message, "danger");
  }
});

el("reqDeleteCancelBtn").addEventListener("click", () => {
  deleteConfirmArmed = false;
  el("reqDeleteBtn").textContent = "Delete Request";
  el("reqDeleteCancelBtn").hidden = true;
});

applyTheme(activeTheme);

subscribeAuth(async (user) => {
  el("adminLoading").hidden = true;
  if (!user) {
    currentAdminUser = null;
    el("adminWorkspace").hidden = true;
    el("adminDenied").hidden = false;
    el("adminSignOutBtn").hidden = true;
    el("adminEmailBadge").hidden = true;
    el("adminRefreshBtn").hidden = true;
    el("deniedTitle").textContent = "Administrator Sign-In Required";
    el("deniedSub").textContent = "Sign in with a verified REMEDOVA administrator account to manage operations.";
    return;
  }

  const isAdmin = await checkIsAdmin(user);
  if (!isAdmin) {
    currentAdminUser = null;
    el("adminWorkspace").hidden = true;
    el("adminDenied").hidden = false;
    el("adminSignOutBtn").hidden = false;
    el("adminEmailBadge").hidden = true;
    el("adminRefreshBtn").hidden = true;
    el("deniedTitle").textContent = "Access Denied — Administrator Only";
    el("deniedSub").textContent = `Signed in as ${user.email}, which does not have administrator privileges.`;
    return;
  }

  currentAdminUser = user;
  el("adminDenied").hidden = true;
  el("adminWorkspace").hidden = false;
  el("adminSignOutBtn").hidden = false;
  el("adminEmailBadge").hidden = false;
  el("adminEmailBadge").textContent = user.email || "Verified Admin";
  el("adminRefreshBtn").hidden = false;
  await loadAllAdminData();
});
