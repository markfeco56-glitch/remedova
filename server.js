import "./config/env-loader.js";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import multer from "multer";
import nodemailer from "nodemailer";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { MAIL_CONFIG } from "./config/mail.config.js";
import { AI_CONFIG, REMEDOVA_SYSTEM_INSTRUCTION } from "./config/ai.config.js";
import {
  loadKnowledgeBase,
  retrieveKnowledge,
  formatKnowledgeContext
} from "./services/knowledge-retriever.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PRIVATE_UPLOADS_DIR = path.resolve(__dirname, "private_uploads");
const FIREBASE_CONFIG_PATH = path.resolve(__dirname, "firebase-applet-config.json");

function loadFirebaseWebConfig() {
  try {
    if (!fs.existsSync(FIREBASE_CONFIG_PATH)) return null;
    return JSON.parse(fs.readFileSync(FIREBASE_CONFIG_PATH, "utf8"));
  } catch (_err) {
    return null;
  }
}

const FIREBASE_CONFIG = loadFirebaseWebConfig();

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";

const SERVICE_LABELS = {
  "sports-events": "Sports Medicine & Events",
  "hotel-tourism": "Hotel & Tourism Healthcare",
  "clinic-management": "Medical Clinic Management",
  construction: "Construction Sites Medical Coverage",
  "oil-gas": "Oil & Gas Sector Medical Services",
  consultation: "General Consultation / Corporate Proposal"
};

const ORGANIZATION_TYPES = new Set([
  "Hotel / Resort",
  "Sports Organization / Event Organizer",
  "Construction Company",
  "Oil & Gas Company",
  "Hospital / Medical Facility",
  "Corporate / Business",
  "Other",
  ""
]);

const CONTACT_METHODS = new Set(["Email", "Phone", "WhatsApp"]);

const ALLOWED_EXTENSIONS = new Set([
  ".pdf",
  ".doc",
  ".docx",
  ".txt",
  ".png",
  ".jpg",
  ".jpeg"
]);

const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
  "image/png",
  "image/jpeg"
]);

const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;
const recentRequests = [];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_ATTACHMENT_BYTES,
    files: 1
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || "").toLowerCase();
    const mime = (file.mimetype || "").toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext) || !ALLOWED_MIME_TYPES.has(mime)) {
      const err = new Error(
        "Unsupported file type. Allowed formats: PDF, DOC, DOCX, TXT, PNG, JPG."
      );
      err.statusCode = 400;
      return cb(err);
    }
    return cb(null, true);
  }
});

app.use(express.json({ limit: "1mb" }));
app.use("/assets/aistudio", express.static(path.join(__dirname, "public", "assets", "aistudio")));
app.use("/assets", express.static(path.join(__dirname, "assets")));
app.use("/css", express.static(path.join(__dirname, "css")));
app.use("/js", express.static(path.join(__dirname, "js")));

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stripCrLf(value) {
  return String(value || "").replace(/[\r\n]+/g, " ").trim();
}

function cleanText(value, maxLen = 300) {
  return String(value || "").trim().slice(0, maxLen);
}

function sanitizeFilename(name) {
  const base = path.basename(String(name || "attachment"));
  return base.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120) || "attachment";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function buildReferenceId() {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randPart = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `REM-${datePart}-${randPart}`;
}

function buildEmailContent(record) {
  const serviceLabel = SERVICE_LABELS[record.service] || record.service;
  const rows = [
    ["Reference ID", record.referenceId],
    ["Submitted At (UTC)", record.receivedAt],
    ["Full Name", record.fullName],
    ["Company / Organization", record.organization || "—"],
    ["Job Title / Position", record.jobTitle || "—"],
    ["Business Email", record.email || "—"],
    ["Phone Number", record.phone],
    ["Country", record.country || "—"],
    ["City / Location", record.city || "—"],
    ["Service Required", serviceLabel],
    ["Type of Organization", record.organizationType || "—"],
    ["Project / Event Name", record.projectName || "—"],
    ["Expected Start Date", record.startDate || "—"],
    ["Expected Duration", record.duration || "—"],
    ["People / Employees / Participants", record.headcount || "—"],
    ["Preferred Contact Method", record.preferredContact],
    ["Attachment", record.attachmentName || "None"]
  ];

  const textLines = [
    `REMEDOVA — New Service Request (${record.referenceId})`,
    "============================================================",
    ...rows.map(([label, val]) => `${label}: ${val}`),
    "",
    "Tell Us About Your Requirements:",
    "------------------------------------------------------------",
    record.requirements
  ];

  const htmlRows = rows
    .map(
      ([label, val]) =>
        `<tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;color:#0a2240;width:36%;background:#f8fafc;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#1e293b;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join("");

  const html = `
    <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:720px;margin:0 auto;background:#ffffff;border:1px solid #dbe4ee;border-radius:12px;overflow:hidden;">
      <div style="background:#0a2240;color:#ffffff;padding:22px 26px;">
        <div style="font-size:12px;letter-spacing:1.6px;text-transform:uppercase;color:#7dd3fc;font-weight:700;">REMEDOVA Medical Services</div>
        <h1 style="margin:6px 0 0;font-size:20px;line-height:1.3;">New Service Request: ${escapeHtml(serviceLabel)}</h1>
      </div>
      <div style="padding:22px 26px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:20px;">
          ${htmlRows}
        </table>
        <div style="background:#f4f7fa;border-left:4px solid #0077b6;padding:14px 16px;border-radius:6px;">
          <div style="font-weight:700;color:#0a2240;margin-bottom:6px;font-size:14px;">Tell Us About Your Requirements</div>
          <div style="white-space:pre-wrap;color:#1e293b;font-size:14px;line-height:1.6;">${escapeHtml(record.requirements)}</div>
        </div>
      </div>
    </div>
  `;

  return {
    subject: stripCrLf(
      `[REMEDOVA Request ${record.referenceId}] ${serviceLabel} — ${record.organization || record.fullName}`
    ),
    text: textLines.join("\n"),
    html
  };
}

function handleUpload(req, res, next) {
  const contentType = (req.headers["content-type"] || "").toLowerCase();
  if (contentType.includes("multipart/form-data")) {
    return upload.single("attachment")(req, res, (err) => {
      if (err) {
        if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
          return res.status(400).json({
            ok: false,
            error: "Attachment exceeds the 10 MB maximum file size."
          });
        }
        return res.status(err.statusCode || 400).json({
          ok: false,
          error: err.message || "Invalid file attachment."
        });
      }
      return next();
    });
  }
  return next();
}

app.post("/api/service-requests", handleUpload, async (req, res) => {
  try {
    const body = req.body || {};
    const source = cleanText(body.source, 40) || "request-page";

    const fullName = cleanText(body.fullName, 120);
    const organization = cleanText(body.organization, 160);
    const jobTitle = cleanText(body.jobTitle, 120);
    const email = cleanText(body.email, 160);
    const phone = cleanText(body.phone, 40);
    const country = cleanText(body.country, 80);
    const city = cleanText(body.city, 80);
    const rawService = cleanText(body.service, 60);
    const organizationType = cleanText(body.organizationType, 80);
    const projectName = cleanText(body.projectName, 160);
    const startDate = cleanText(body.startDate || body.preferredDate, 40);
    const duration = cleanText(body.duration, 80);
    const headcount = cleanText(body.headcount, 40);
    const requirements = cleanText(body.requirements || body.message, 5000);
    const rawPreferredContact = cleanText(body.preferredContact, 20) || "Email";

    const serviceAliases = {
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
    const service = serviceAliases[rawService] || "";

    if (!fullName || fullName.length < 2) {
      return res.status(400).json({ ok: false, error: "Full name is required." });
    }
    if (source !== "quick-contact" && !email) {
      return res.status(400).json({ ok: false, error: "Business email is required." });
    }
    if (email && !isValidEmail(email)) {
      return res.status(400).json({ ok: false, error: "Please provide a valid email address." });
    }
    if (!phone || phone.length < 6) {
      return res.status(400).json({ ok: false, error: "Phone number is required." });
    }
    if (!service || !SERVICE_LABELS[service]) {
      return res.status(400).json({ ok: false, error: "Please select a valid service." });
    }
    if (!ORGANIZATION_TYPES.has(organizationType)) {
      return res.status(400).json({ ok: false, error: "Invalid organization type." });
    }
    if (!requirements || requirements.length < 5) {
      return res.status(400).json({
        ok: false,
        error: "Please describe your service requirements."
      });
    }

    const preferredContact = CONTACT_METHODS.has(rawPreferredContact)
      ? rawPreferredContact
      : "Email";

    const attachmentFile = req.file || null;
    const attachmentName = attachmentFile ? sanitizeFilename(attachmentFile.originalname) : "";

    const record = {
      referenceId: buildReferenceId(),
      receivedAt: new Date().toISOString(),
      source,
      fullName,
      organization,
      jobTitle,
      email,
      phone,
      country,
      city,
      service,
      serviceLabel: SERVICE_LABELS[service],
      organizationType,
      projectName,
      startDate,
      duration,
      headcount,
      requirements,
      preferredContact,
      attachmentName,
      attachmentBytes: attachmentFile ? attachmentFile.size : 0
    };

    const emailPayload = buildEmailContent(record);
    const hasDestination =
      MAIL_CONFIG.companyEmail &&
      MAIL_CONFIG.companyEmail !== "[COMPANY_EMAIL]" &&
      isValidEmail(MAIL_CONFIG.companyEmail);
    const hasSmtp = Boolean(MAIL_CONFIG.smtpHost && MAIL_CONFIG.smtpUser && MAIL_CONFIG.smtpPass);

    let deliveryStatus = "queued_pending_email_config";

    if (hasDestination && hasSmtp) {
      const transporter = nodemailer.createTransport({
        host: MAIL_CONFIG.smtpHost,
        port: MAIL_CONFIG.smtpPort,
        secure: MAIL_CONFIG.smtpSecure,
        auth: {
          user: MAIL_CONFIG.smtpUser,
          pass: MAIL_CONFIG.smtpPass
        }
      });

      const mailOptions = {
        from: stripCrLf(MAIL_CONFIG.fromAddress),
        to: MAIL_CONFIG.companyEmail,
        replyTo: email ? stripCrLf(email) : undefined,
        subject: emailPayload.subject,
        text: emailPayload.text,
        html: emailPayload.html,
        attachments: attachmentFile
          ? [
              {
                filename: attachmentName,
                content: attachmentFile.buffer,
                contentType: attachmentFile.mimetype
              }
            ]
          : []
      };

      await transporter.sendMail(mailOptions);
      deliveryStatus = "dispatched";
    } else {
      console.info(
        `[REMEDOVA Service Request] ref=${record.referenceId} service=${record.service} target=${hasDestination ? "configured" : "[COMPANY_EMAIL]"} attachment=${attachmentName || "none"}`
      );
    }

    recentRequests.unshift({
      referenceId: record.referenceId,
      receivedAt: record.receivedAt,
      service: record.serviceLabel,
      preferredContact: record.preferredContact,
      deliveryStatus
    });
    if (recentRequests.length > 200) {
      recentRequests.length = 200;
    }

    return res.status(201).json({
      ok: true,
      referenceId: record.referenceId,
      receivedAt: record.receivedAt,
      service: record.service,
      serviceLabel: record.serviceLabel,
      preferredContact: record.preferredContact,
      attachmentName: record.attachmentName,
      deliveryStatus
    });
  } catch (err) {
    console.error("[REMEDOVA Service Request Error]", err?.message || "Unexpected error");
    return res.status(502).json({
      ok: false,
      error: "We could not complete your submission right now. Please try again shortly."
    });
  }
});

/* ==========================================================================
   REMEDOVA AI Chat Assistant Routes (/api/chat, /api/chat/health)
   ========================================================================== */
const SUPPORTED_CHAT_LANGS = new Set(["ar", "en", "de", "fr", "es", "ru", "pl", "it", "cs"]);
const chatRateBuckets = new Map();

function getClientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.trim()) {
    return fwd.split(",")[0].trim().slice(0, 64);
  }
  return String(req.ip || req.socket?.remoteAddress || "unknown").slice(0, 64);
}

function checkChatRateLimit(ip) {
  const now = Date.now();
  const { windowMs, maxPerWindow, hourlyWindowMs, maxPerHour } = AI_CONFIG.rateLimit;
  const entry = chatRateBuckets.get(ip) || { hits: [] };
  entry.hits = entry.hits.filter((ts) => now - ts < hourlyWindowMs);

  const recentHits = entry.hits.filter((ts) => now - ts < windowMs);
  if (recentHits.length >= maxPerWindow) {
    const oldestInWindow = recentHits[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((windowMs - (now - oldestInWindow)) / 1000));
    return { allowed: false, retryAfterSeconds };
  }
  if (entry.hits.length >= maxPerHour) {
    const oldestInHour = entry.hits[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((hourlyWindowMs - (now - oldestInHour)) / 1000));
    return { allowed: false, retryAfterSeconds };
  }

  entry.hits.push(now);
  chatRateBuckets.set(ip, entry);

  if (chatRateBuckets.size > 2000) {
    for (const [key, val] of chatRateBuckets.entries()) {
      const fresh = val.hits.filter((ts) => now - ts < hourlyWindowMs);
      if (fresh.length === 0) {
        chatRateBuckets.delete(key);
      } else {
        val.hits = fresh;
      }
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

function getAiClient() {
  const apiKey = AI_CONFIG.apiKey;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build"
      }
    }
  });
}

function isRetryableAiError(err) {
  const status = Number(err?.status || err?.code || 0);
  if (status === 429 || (status >= 500 && status < 600)) return true;
  const msg = String(err?.message || "").toLowerCase();
  return msg.includes("timeout") || msg.includes("econnreset") || msg.includes("unavailable");
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function generateChatWithRetry(ai, params, maxAttempts = 2) {
  let lastError;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await ai.models.generateContent(params);
    } catch (err) {
      lastError = err;
      if (attempt < maxAttempts && isRetryableAiError(err)) {
        await sleep(350 * Math.pow(2, attempt - 1));
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

app.get("/api/chat/health", (_req, res) => {
  const kb = loadKnowledgeBase();
  return res.json({
    ok: true,
    configured: Boolean(AI_CONFIG.apiKey),
    model: AI_CONFIG.model,
    knowledgeEntriesCount: Array.isArray(kb.entries) ? kb.entries.length : 0
  });
});

app.post("/api/chat", async (req, res) => {
  const ip = getClientIp(req);
  const limitCheck = checkChatRateLimit(ip);
  if (!limitCheck.allowed) {
    res.setHeader("Retry-After", String(limitCheck.retryAfterSeconds));
    return res.status(429).json({
      ok: false,
      code: "RATE_LIMITED",
      retryAfterSeconds: limitCheck.retryAfterSeconds,
      error: `Too many requests. Please wait ${limitCheck.retryAfterSeconds} seconds before sending another message.`
    });
  }

  const body = req.body || {};
  const rawMessages = Array.isArray(body.messages) ? body.messages : [];
  if (rawMessages.length === 0) {
    return res.status(400).json({
      ok: false,
      code: "INVALID_INPUT",
      error: "Please enter a message before sending."
    });
  }

  const sanitizedMessages = [];
  for (const item of rawMessages.slice(-AI_CONFIG.maxHistoryTurns)) {
    if (!item || typeof item !== "object") continue;
    const role = item.role === "model" ? "model" : item.role === "user" ? "user" : null;
    if (!role) continue;
    const limit = role === "user" ? AI_CONFIG.maxUserMessageLength : 3500;
    const text = cleanText(item.text, limit);
    if (!text) continue;
    sanitizedMessages.push({
      role,
      parts: [{ text }]
    });
  }

  if (
    sanitizedMessages.length === 0 ||
    sanitizedMessages[sanitizedMessages.length - 1].role !== "user"
  ) {
    return res.status(400).json({
      ok: false,
      code: "INVALID_INPUT",
      error: "A valid user message is required."
    });
  }

  const ai = getAiClient();
  if (!ai) {
    return res.status(503).json({
      ok: false,
      code: "AI_NOT_CONFIGURED",
      error:
        "AI service is not activated yet. Set the GEMINI_API_KEY environment variable on the server to enable live REMEDOVA AI Assistant responses."
    });
  }

  const rawLang = cleanText(body.lang, 10).toLowerCase();
  const activeLang = SUPPORTED_CHAT_LANGS.has(rawLang) ? rawLang : "en";
  const activePage =
    body.page === "request"
      ? "request.html (Service Request Page)"
      : "index.html (Main Corporate Homepage)";

  const latestUserText = sanitizedMessages[sanitizedMessages.length - 1].parts[0].text;
  const recentContextText = sanitizedMessages
    .slice(-4, -1)
    .map((m) => m.parts[0].text)
    .join(" ");
  const hasArabicInTurn = /[\u0600-\u06FF]/.test(latestUserText);
  const retrievalLang = hasArabicInTurn || activeLang === "ar" ? "ar" : activeLang;

  const retrieval = retrieveKnowledge(latestUserText, recentContextText, 8);
  const retrievedContext = formatKnowledgeContext(retrieval, retrievalLang);

  const contextualInstruction = `${REMEDOVA_SYSTEM_INSTRUCTION}

SESSION CONTEXT:
- Visitor's active website interface language setting: "${activeLang}". Always match the language of the visitor's latest message if clear; otherwise respond in "${activeLang}".
- Visitor is currently browsing: ${activePage}.

RETRIEVED REMEDOVA KNOWLEDGE BASE (Verified project facts for this conversation turn):
${retrievedContext}`;

  try {
    const response = await generateChatWithRetry(ai, {
      model: AI_CONFIG.model,
      contents: sanitizedMessages,
      config: {
        systemInstruction: contextualInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }
      }
    });

    const reply = typeof response?.text === "string" ? response.text.trim() : "";
    if (!reply) {
      return res.status(502).json({
        ok: false,
        code: "EMPTY_RESPONSE",
        error: "The AI assistant returned an empty response. Please try rephrasing your question."
      });
    }

    return res.json({
      ok: true,
      reply,
      model: AI_CONFIG.model,
      retrievedSources: retrieval.entries.map((entry) => entry.id),
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    const status = Number(err?.status || err?.code || 0);
    const errMsg = String(err?.message || "");
    console.error("[REMEDOVA AI Chat Error]", status || "ERR", errMsg.slice(0, 200));

    if (status === 400 && errMsg.toLowerCase().includes("api_key")) {
      return res.status(503).json({
        ok: false,
        code: "API_KEY_INVALID",
        error: "The configured server AI API key is invalid. Please check GEMINI_API_KEY."
      });
    }
    if (status === 403 || errMsg.includes("PERMISSION_DENIED")) {
      return res.status(503).json({
        ok: false,
        code: "PERMISSION_DENIED",
        error: "The server AI credential lacks permission for this model. Please verify GEMINI_API_KEY."
      });
    }
    if (status === 429 || errMsg.includes("RESOURCE_EXHAUSTED")) {
      return res.status(429).json({
        ok: false,
        code: "RESOURCE_EXHAUSTED",
        error: "The AI service is currently experiencing high demand. Please wait a moment and try again."
      });
    }
    if (status === 404 || errMsg.includes("NOT_FOUND")) {
      return res.status(502).json({
        ok: false,
        code: "MODEL_NOT_FOUND",
        error: "The configured AI model is unavailable. Please verify GEMINI_MODEL on the server."
      });
    }

    return res.status(502).json({
      ok: false,
      code: "UPSTREAM_ERROR",
      error: "We could not reach the AI assistant right now. Please try again shortly or use our Request a Service page."
    });
  }
});

/* ==========================================================================
   Secure Private Attachment Storage (/api/uploads & /api/files/:fileId)
   Enforces MIME + extension + magic-byte checks, path confinement, and
   caller-scoped Firestore v1 REST authorization (executes firestore.rules).
   ========================================================================== */
const VALID_FILE_ID_RE = /^[a-zA-Z0-9_-]{8,128}$/;
const uploadRateBuckets = new Map();

function checkUploadRateLimit(ip) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const maxUploads = 20;
  const list = (uploadRateBuckets.get(ip) || []).filter((ts) => now - ts < windowMs);
  if (list.length >= maxUploads) {
    return false;
  }
  list.push(now);
  uploadRateBuckets.set(ip, list);
  return true;
}

function hasValidMagicBytes(buffer, ext) {
  if (!buffer || buffer.length < 4) return false;
  if (ext === ".pdf") {
    return buffer.subarray(0, 4).toString("ascii") === "%PDF";
  }
  if (ext === ".png") {
    return buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47;
  }
  if (ext === ".jpg" || ext === ".jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (ext === ".docx") {
    return buffer[0] === 0x50 && buffer[1] === 0x4b;
  }
  if (ext === ".doc") {
    return buffer[0] === 0xd0 && buffer[1] === 0xcf && buffer[2] === 0x11 && buffer[3] === 0xe0;
  }
  if (ext === ".txt") {
    // Reject obvious binary NUL bytes
    return !buffer.subarray(0, Math.min(buffer.length, 512)).includes(0x00);
  }
  return false;
}

function resolveConfinedUploadPath(fileId) {
  if (!VALID_FILE_ID_RE.test(fileId)) return null;
  const resolved = path.resolve(PRIVATE_UPLOADS_DIR, `${fileId}.bin`);
  if (!resolved.startsWith(PRIVATE_UPLOADS_DIR + path.sep)) return null;
  return resolved;
}

function extractBearerToken(req) {
  const authHeader = String(req.headers.authorization || "");
  if (!authHeader.startsWith("Bearer ")) return "";
  return authHeader.slice(7).trim();
}

async function authorizeFileAccessViaFirestore(fileId, bearerToken) {
  if (!FIREBASE_CONFIG || !FIREBASE_CONFIG.projectId || !FIREBASE_CONFIG.firestoreDatabaseId) {
    return { allowed: false, status: 503, error: "Database configuration unavailable." };
  }
  if (!bearerToken) {
    return { allowed: false, status: 401, error: "Authentication required." };
  }
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    FIREBASE_CONFIG.projectId
  )}/databases/${encodeURIComponent(
    FIREBASE_CONFIG.firestoreDatabaseId
  )}/documents/files/${encodeURIComponent(fileId)}`;
  try {
    const resp = await fetch(url, {
      headers: { Authorization: `Bearer ${bearerToken}` }
    });
    if (resp.status === 404) {
      return { allowed: false, status: 404, error: "File record not found." };
    }
    if (!resp.ok) {
      return { allowed: false, status: 403, error: "Access denied for this attachment." };
    }
    const docData = await resp.json();
    const fields = docData && docData.fields ? docData.fields : {};
    return {
      allowed: true,
      originalName: sanitizeFilename(fields.originalName?.stringValue || "attachment"),
      mimeType: fields.mimeType?.stringValue || "application/octet-stream"
    };
  } catch (_err) {
    return { allowed: false, status: 502, error: "Unable to verify file permissions." };
  }
}

async function verifyIsAdminViaFirestore(bearerToken) {
  if (!FIREBASE_CONFIG || !bearerToken) return false;
  try {
    const lookupRes = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(
        FIREBASE_CONFIG.apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken: bearerToken })
      }
    );
    if (!lookupRes.ok) return false;
    const lookupData = await lookupRes.json();
    const user = lookupData?.users?.[0];
    if (!user || !user.emailVerified) return false;
    if (String(user.email || "").toLowerCase() === "markfeco56@gmail.com") return true;

    const adminUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
      FIREBASE_CONFIG.projectId
    )}/databases/${encodeURIComponent(
      FIREBASE_CONFIG.firestoreDatabaseId
    )}/documents/admins/${encodeURIComponent(user.localId)}`;
    const adminRes = await fetch(adminUrl, {
      headers: { Authorization: `Bearer ${bearerToken}` }
    });
    return adminRes.ok;
  } catch (_err) {
    return false;
  }
}

app.post("/api/uploads", handleUpload, (req, res) => {
  const ip = getClientIp(req);
  if (!checkUploadRateLimit(ip)) {
    return res.status(429).json({
      ok: false,
      error: "Upload limit reached. Please wait a few minutes before uploading again."
    });
  }

  const file = req.file;
  if (!file) {
    return res.status(400).json({ ok: false, error: "No attachment file was provided." });
  }

  const ext = path.extname(file.originalname || "").toLowerCase();
  if (!hasValidMagicBytes(file.buffer, ext)) {
    return res.status(400).json({
      ok: false,
      error: "Uploaded file contents do not match the declared file type."
    });
  }

  const fileId = `rmfile_${crypto.randomBytes(12).toString("hex")}`;
  const targetPath = resolveConfinedUploadPath(fileId);
  if (!targetPath) {
    return res.status(500).json({ ok: false, error: "Could not allocate secure storage path." });
  }

  try {
    fs.mkdirSync(PRIVATE_UPLOADS_DIR, { recursive: true });
    fs.writeFileSync(targetPath, file.buffer, { mode: 0o600 });
    return res.status(201).json({
      ok: true,
      fileId,
      originalName: sanitizeFilename(file.originalname),
      mimeType: file.mimetype,
      sizeBytes: file.size
    });
  } catch (err) {
    console.error("[REMEDOVA Upload Error]", err?.message || "Write failure");
    return res.status(500).json({ ok: false, error: "Failed to store attachment securely." });
  }
});

app.get("/api/files/:fileId", async (req, res) => {
  const fileId = String(req.params.fileId || "");
  if (!VALID_FILE_ID_RE.test(fileId)) {
    return res.status(400).json({ ok: false, error: "Invalid file identifier." });
  }
  const token = extractBearerToken(req);
  const authCheck = await authorizeFileAccessViaFirestore(fileId, token);
  if (!authCheck.allowed) {
    return res.status(authCheck.status).json({ ok: false, error: authCheck.error });
  }
  const targetPath = resolveConfinedUploadPath(fileId);
  if (!targetPath || !fs.existsSync(targetPath)) {
    return res.status(404).json({ ok: false, error: "Stored file bytes were not found." });
  }
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Content-Type", authCheck.mimeType);
  res.setHeader("Content-Disposition", `attachment; filename="${authCheck.originalName}"`);
  return res.sendFile(targetPath);
});

app.delete("/api/files/:fileId", async (req, res) => {
  const fileId = String(req.params.fileId || "");
  if (!VALID_FILE_ID_RE.test(fileId)) {
    return res.status(400).json({ ok: false, error: "Invalid file identifier." });
  }
  const token = extractBearerToken(req);
  const isAdmin = await verifyIsAdminViaFirestore(token);
  if (!isAdmin) {
    return res.status(403).json({ ok: false, error: "Administrator access required." });
  }
  const targetPath = resolveConfinedUploadPath(fileId);
  if (targetPath && fs.existsSync(targetPath)) {
    fs.unlinkSync(targetPath);
  }
  return res.json({ ok: true, deleted: fileId });
});

app.get("/firebase-applet-config.json", (_req, res) => {
  if (!FIREBASE_CONFIG) {
    return res.status(404).json({ ok: false, error: "Firebase config not found." });
  }
  res.setHeader("Cache-Control", "no-store");
  return res.json(FIREBASE_CONFIG);
});

app.use("/api", (_req, res) => {
  res.status(404).json({ ok: false, error: "API endpoint not found." });
});

app.get(["/", "/index.html"], (_req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get(["/request", "/request.html"], (_req, res) => {
  res.sendFile(path.join(__dirname, "request.html"));
});

app.get(["/account", "/account.html"], (_req, res) => {
  res.sendFile(path.join(__dirname, "account.html"));
});

app.get(["/admin", "/admin.html"], (_req, res) => {
  res.sendFile(path.join(__dirname, "admin.html"));
});

app.use((_req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, HOST, () => {
  console.log(`REMEDOVA server listening on http://${HOST}:${PORT}`);
});
