/**
 * REMEDOVA Structured Knowledge Base Retriever
 *
 * Performs bilingual (English + Arabic + cross-lingual) normalization, term weighting,
 * and context-aware scoring over /data/remedova-knowledge.json so the AI assistant
 * answers strictly from verified project knowledge.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const KNOWLEDGE_PATH = path.resolve(__dirname, "..", "data", "remedova-knowledge.json");

let cachedKnowledge = null;

export function loadKnowledgeBase() {
  if (cachedKnowledge) return cachedKnowledge;
  const raw = fs.readFileSync(KNOWLEDGE_PATH, "utf8");
  const parsed = JSON.parse(raw);
  cachedKnowledge = parsed;
  return parsed;
}

export function normalizeText(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "") // strip Arabic diacritics
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(text) {
  const norm = normalizeText(text);
  if (!norm) return [];
  const stopWords = new Set([
    "the", "and", "for", "with", "that", "this", "what", "how", "are", "you", "your",
    "can", "about", "from", "have", "need", "want", "please", "tell", "does", "provide",
    "remedova", "rimedova",
    "من", "في", "علي", "عن", "هل", "ما", "هي", "هو", "الي", "كم", "كيف", "مع", "عنك",
    "اريد", "احتاج", "ممكن", "اخبرني", "عرفني", "التي", "الذي", "هذا", "هذه", "ريميدوفا"
  ]);
  return norm
    .split(/[\s-]+/)
    .filter((token) => token.length >= 2 && !stopWords.has(token));
}

// Lightweight cross-lingual concept expansion so broad queries match relevant sectors cleanly
const CONCEPT_BRIDGES = [
  {
    triggers: ["service", "services", "sector", "sectors", "division", "divisions", "offer", "provide", "خدمات", "قطاعات", "تقدمون"],
    boostIds: [
      "sector_sports_medicine",
      "sector_event_coverage",
      "sector_occupational_industrial",
      "sector_clinic_management",
      "sector_hotel_tourism"
    ]
  },
  {
    triggers: ["sport", "sports", "football", "club", "athlete", "player", "رياضي", "رياضيه", "انديه", "نادي", "لاعب", "كره"],
    boostIds: ["sector_sports_medicine", "sector_event_coverage"]
  },
  {
    triggers: ["event", "events", "tournament", "match", "stadium", "ambulance", "بطوله", "بطولات", "فعاليه", "فعاليات", "مباراه", "اسعاف"],
    boostIds: ["sector_event_coverage", "sector_sports_medicine"]
  },
  {
    triggers: ["occupational", "industrial", "construction", "oil", "gas", "petroleum", "worker", "hse", "site", "مهني", "انشائي", "انشاءات", "بترول", "نفط", "غاز", "عمال", "مواقع"],
    boostIds: ["sector_occupational_industrial", "sector_clinic_management"]
  },
  {
    triggers: ["clinic", "clinics", "management", "manage", "operate", "facility", "عياده", "عيادات", "اداره", "تشغيل"],
    boostIds: ["sector_clinic_management", "sector_hotel_tourism", "sector_occupational_industrial"]
  },
  {
    triggers: ["hotel", "resort", "tourism", "tourist", "guest", "hospitality", "فندق", "فنادق", "سياحه", "سياح", "منتجع", "نزلاء"],
    boostIds: ["sector_hotel_tourism", "sector_clinic_management"]
  },
  {
    triggers: ["price", "pricing", "cost", "quote", "request", "book", "consultation", "proposal", "partnership", "partner", "سعر", "اسعار", "تكلفه", "عرض", "طلب", "حجز", "استشاره", "شراكه"],
    boostIds: ["service_request_workflow", "why_choose_remedova", "contact_channels"]
  },
  {
    triggers: ["contact", "phone", "whatsapp", "email", "hours", "address", "location", "تواصل", "اتصال", "هاتف", "رقم", "واتساب", "بريد", "ايميل", "عنوان", "ساعات"],
    boostIds: ["contact_channels", "service_request_workflow"]
  },
  {
    triggers: ["logo", "brand", "vision", "mission", "values", "about", "شعار", "هويه", "رؤيه", "رساله", "قيم", "اهداف", "نبذه"],
    boostIds: ["company_identity", "brand_symbolism", "vision_mission_values"]
  },
  {
    triggers: ["language", "arabic", "english", "german", "french", "italian", "czech", "لغه", "لغات", "عربي", "انجليزي"],
    boostIds: ["multilingual_website_info"]
  },
  {
    triggers: ["emergency", "pain", "diagnose", "medicine", "drug", "prescription", "symptom", "طوارئ", "الم", "تشخيص", "دواء", "علاج", "وصفه"],
    boostIds: ["safety_and_medical_policy"]
  }
];

/**
 * Retrieve the most relevant REMEDOVA knowledge entries for a query + recent context.
 * @param {string} queryText Latest visitor message
 * @param {string} recentContextText Optional concatenated previous turn(s) for follow-up disambiguation
 * @param {number} maxEntries Maximum total entries (pinned + retrieved)
 */
export function retrieveKnowledge(queryText, recentContextText = "", maxEntries = 8) {
  const kb = loadKnowledgeBase();
  const entries = Array.isArray(kb.entries) ? kb.entries : [];

  const queryTokens = tokenize(queryText);
  const contextTokens = tokenize(recentContextText);
  const allNormText = normalizeText(`${queryText} ${recentContextText}`);

  const boostMap = new Map();
  for (const bridge of CONCEPT_BRIDGES) {
    const matched = bridge.triggers.some((t) => {
      const nt = normalizeText(t);
      return queryTokens.includes(nt) || allNormText.includes(nt);
    });
    if (matched) {
      bridge.boostIds.forEach((id, idx) => {
        const prev = boostMap.get(id) || 0;
        const boostScore = bridge.boostIds.length >= 4 ? 14 : (bridge.boostIds.length - idx) * 3.5;
        boostMap.set(id, prev + boostScore);
      });
    }
  }

  function hasTokenMatch(wordList, queryToken) {
    return wordList.some(
      (w) =>
        w === queryToken ||
        (queryToken.length >= 4 && w.startsWith(queryToken)) ||
        (w.length >= 4 && queryToken.startsWith(w))
    );
  }

  const scored = entries.map((entry) => {
    let score = entry.pinned ? 1.5 : 0;
    const titleWords = normalizeText(`${entry.titleEn} ${entry.titleAr} ${entry.category}`).split(/[\s-]+/).filter(Boolean);
    const normKeywords = entry.keywords.map((k) => normalizeText(k));
    const bodyWords = normalizeText(`${entry.contentEn} ${entry.contentAr}`).split(/[\s-]+/).filter(Boolean);

    for (const token of queryTokens) {
      if (hasTokenMatch(normKeywords, token)) {
        score += 4.5;
      }
      if (hasTokenMatch(titleWords, token)) {
        score += 3.0;
      }
      if (hasTokenMatch(bodyWords, token)) {
        score += 1.5;
      }
    }

    // Light follow-up context weighting
    for (const token of contextTokens) {
      if (hasTokenMatch(normKeywords, token)) {
        score += 1.4;
      } else if (hasTokenMatch(titleWords, token) || hasTokenMatch(bodyWords, token)) {
        score += 0.5;
      }
    }

    score += boostMap.get(entry.id) || 0;

    return { entry, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const selected = [];
  const seenIds = new Set();

  // Always pin essential identity, contact, and safety entries
  for (const item of scored) {
    if (item.entry.pinned && !seenIds.has(item.entry.id)) {
      selected.push(item);
      seenIds.add(item.entry.id);
    }
  }

  // Add top-scoring retrieved domain entries up to maxEntries
  for (const item of scored) {
    if (selected.length >= maxEntries) break;
    if (!seenIds.has(item.entry.id)) {
      selected.push(item);
      seenIds.add(item.entry.id);
    }
  }

  return {
    company: kb.company,
    entries: selected.map((s) => ({
      id: s.entry.id,
      category: s.entry.category,
      titleEn: s.entry.titleEn,
      titleAr: s.entry.titleAr,
      contentEn: s.entry.contentEn,
      contentAr: s.entry.contentAr,
      score: Number(s.score.toFixed(2))
    }))
  };
}

export function formatKnowledgeContext(retrievalResult, preferredLang = "en") {
  const isArabic = preferredLang === "ar";
  const blocks = retrievalResult.entries.map((e, idx) => {
    const title = isArabic ? `${e.titleAr} (${e.titleEn})` : e.titleEn;
    const body = isArabic ? `${e.contentAr}\n[EN Reference]: ${e.contentEn}` : `${e.contentEn}\n[AR Reference]: ${e.contentAr}`;
    return `### [${idx + 1}] ${e.category} — ${title}\n${body}`;
  });
  return blocks.join("\n\n");
}
