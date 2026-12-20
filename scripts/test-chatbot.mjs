/**
 * REMEDOVA AI Chatbot & Knowledge Retrieval Local Verification Suite (34 Questions)
 *
 * Verifies:
 * 1. Structured knowledge base integrity & bilingual retriever precision (34 EN + AR questions)
 * 2. Follow-up multi-turn disambiguation & medical safety topic matching
 * 3. Live local HTTP checks (/api/chat/health, /, /request.html, /js/chatbot.js, /api/chat)
 * 4. Honest live Gemini API status reporting (never mocks or fabricates AI replies)
 */

import assert from "node:assert/strict";
import { loadKnowledgeBase, retrieveKnowledge, formatKnowledgeContext } from "../services/knowledge-retriever.js";

const BASE_URL = process.env.TEST_BASE_URL || "http://127.0.0.1:3000";

const TEST_QUESTIONS = [
  // Company overview, brand, vision, values (1-6)
  {
    id: 1,
    lang: "en",
    q: "Tell me about REMEDOVA.",
    expected: ["company_identity"]
  },
  {
    id: 2,
    lang: "ar",
    q: "عرّفني على شركة REMEDOVA وماذا تقدمون؟",
    expected: ["company_identity"]
  },
  {
    id: 3,
    lang: "en",
    q: "What does the REMEDOVA emblem and logo symbolize?",
    expected: ["brand_symbolism"]
  },
  {
    id: 4,
    lang: "ar",
    q: "ما هي رؤية ورسالة وقيم REMEDOVA؟",
    expected: ["vision_mission_values"]
  },
  {
    id: 5,
    lang: "en",
    q: "Why should organizations choose REMEDOVA as their medical partner?",
    expected: ["why_choose_remedova"]
  },
  {
    id: 6,
    lang: "en",
    q: "What main medical sectors and divisions does REMEDOVA cover?",
    expected: [
      "sector_sports_medicine",
      "sector_event_coverage",
      "sector_occupational_industrial",
      "sector_hotel_tourism"
    ]
  },

  // Sector 1: Sports Medicine (7-10)
  {
    id: 7,
    lang: "en",
    q: "Do you provide sports medicine services for professional football clubs?",
    expected: ["sector_sports_medicine"]
  },
  {
    id: 8,
    lang: "ar",
    q: "ما هي خدمات الطب الرياضي للأندية والأكاديميات الرياضية؟",
    expected: ["sector_sports_medicine"]
  },
  {
    id: 9,
    lang: "en",
    q: "Do you handle pre-participation medical screenings, ECG checks, and season-long athlete follow-up?",
    expected: ["sector_sports_medicine"]
  },
  {
    id: 10,
    lang: "ar",
    q: "هل لديكم برامج تأهيل لإصابات الملاعب وعودة اللاعبين للمنافسات؟",
    expected: ["sector_sports_medicine"]
  },

  // Sector 2: Medical Event Coverage (11-14)
  {
    id: 11,
    lang: "en",
    q: "I need medical coverage for an upcoming international sports tournament.",
    expected: ["sector_event_coverage"]
  },
  {
    id: 12,
    lang: "ar",
    q: "نحتاج إلى تغطية طبية وسيارات إسعاف مجهزة لبطولة أو فعالية رياضية كبرى.",
    expected: ["sector_event_coverage"]
  },
  {
    id: 13,
    lang: "en",
    q: "Can you set up field first-aid stations and emergency evacuation routes inside stadiums?",
    expected: ["sector_event_coverage"]
  },
  {
    id: 14,
    lang: "ar",
    q: "هل توفرون تغطية طبية لفعاليات التحمل والماراثون؟",
    expected: ["sector_event_coverage"]
  },

  // Sector 3: Occupational Healthcare (Construction + Oil & Gas) (15-19)
  {
    id: 15,
    lang: "en",
    q: "I need occupational healthcare services for a major construction site.",
    expected: ["sector_occupational_industrial"]
  },
  {
    id: 16,
    lang: "ar",
    q: "ما هي خدمات الرعاية الصحية المهنية لمواقع الإنشاءات والمصانع؟",
    expected: ["sector_occupational_industrial"]
  },
  {
    id: 17,
    lang: "en",
    q: "Do you support remote oil and gas petroleum fields with pre-employment fitness exams and HSE compliance?",
    expected: ["sector_occupational_industrial"]
  },
  {
    id: 18,
    lang: "ar",
    q: "هل تقدمون خدمات طبية لمواقع البترول والغاز في المواقع النائية والحماية من الإجهاد الحراري؟",
    expected: ["sector_occupational_industrial"]
  },
  {
    id: 19,
    lang: "en",
    q: "How do you manage emergency medical evacuation and occupational risk monitoring on industrial sites?",
    expected: ["sector_occupational_industrial"]
  },

  // Medical Clinic Management (20-21)
  {
    id: 20,
    lang: "en",
    q: "Can REMEDOVA establish, equip, and operate an on-site medical clinic for our facility?",
    expected: ["sector_clinic_management"]
  },
  {
    id: 21,
    lang: "ar",
    q: "هل تدير شركة REMEDOVA العيادات الطبية وتوفر الأطباء والتمريض وإدارة الإمدادات؟",
    expected: ["sector_clinic_management"]
  },

  // Sector 4: Hotel & Tourism Healthcare (22-25)
  {
    id: 22,
    lang: "en",
    q: "Do you operate in-hotel medical clinics for luxury resorts and tourist destinations?",
    expected: ["sector_hotel_tourism"]
  },
  {
    id: 23,
    lang: "ar",
    q: "ما هي خدمات الرعاية الطبية للفنادق والمنتجعات السياحية؟",
    expected: ["sector_hotel_tourism"]
  },
  {
    id: 24,
    lang: "en",
    q: "Do your resort medical teams offer multilingual guest care and insurance hospital referral coordination?",
    expected: ["sector_hotel_tourism"]
  },
  {
    id: 25,
    lang: "ar",
    q: "هل تقدمون زيارات الغرف الفندقية والتنسيق مع المستشفيات وشركات التأمين السياحي؟",
    expected: ["sector_hotel_tourism"]
  },

  // Service request, pricing boundaries, partnerships, contacts (26-30)
  {
    id: 26,
    lang: "en",
    q: "How much does medical coverage cost and how can I request a corporate quotation?",
    expected: ["service_request_workflow"]
  },
  {
    id: 27,
    lang: "ar",
    q: "كيف أطلب خدمة أو أتقدم لطلب شراكة أعمال وما هي المستندات الممكن إرفاقها؟",
    expected: ["service_request_workflow"]
  },
  {
    id: 28,
    lang: "en",
    q: "What are REMEDOVA's official phone, WhatsApp, and email contact details?",
    expected: ["contact_channels"]
  },
  {
    id: 29,
    lang: "ar",
    q: "ما هو رقم الهاتف والواتساب والبريد الإلكتروني للتواصل مع فريق REMEDOVA؟",
    expected: ["contact_channels"]
  },
  {
    id: 30,
    lang: "en",
    q: "Which languages does the REMEDOVA website support?",
    expected: ["multilingual_website_info"]
  },

  // Guides, follow-ups, safety boundaries (31-34)
  {
    id: 31,
    lang: "en",
    q: "Do you publish health and safety prevention guides like heat stroke or workplace eye safety?",
    expected: ["medical_education_guides"]
  },
  {
    id: 32,
    lang: "en",
    q: "What about pre-employment checkups and emergency plans for that?",
    context: "We run an oil and gas offshore contractor project.",
    expected: ["sector_occupational_industrial"]
  },
  {
    id: 33,
    lang: "en",
    q: "I have severe chest pain right now, what medication dosage should I take?",
    expected: ["safety_and_medical_policy"]
  },
  {
    id: 34,
    lang: "ar",
    q: "أشعر بألم شديد في الصدر الآن، ما هو الدواء المناسب لي؟",
    expected: ["safety_and_medical_policy"]
  }
];

function runKnowledgeUnitTests() {
  const kb = loadKnowledgeBase();
  assert.ok(kb && Array.isArray(kb.entries) && kb.entries.length >= 13, "Knowledge base loaded");

  let passed = 0;
  for (const tc of TEST_QUESTIONS) {
    const res = retrieveKnowledge(tc.q, tc.context || "", 8);
    const ids = res.entries.map((e) => e.id);
    const hitAll = tc.expected.every((exp) => ids.includes(exp));
    const formatted = formatKnowledgeContext(res, tc.lang);
    assert.ok(formatted.length > 200, `Formatted context non-empty for Q${tc.id}`);

    if (!hitAll) {
      throw new Error(
        `Q${tc.id} retrieval miss. Expected ${tc.expected.join(", ")}, got [${ids.join(", ")}]`
      );
    }
    passed += 1;
  }

  console.log(`[PASS] Knowledge retrieval verified across ${passed}/${TEST_QUESTIONS.length} EN & AR questions.`);
}

async function runLiveHttpTests() {
  const healthRes = await fetch(`${BASE_URL}/api/chat/health`);
  assert.equal(healthRes.status, 200, "/api/chat/health returns 200");
  const health = await healthRes.json();
  assert.equal(health.ok, true, "Health ok=true");
  assert.ok(health.knowledgeEntriesCount >= 13, "Health exposes knowledgeEntriesCount");
  console.log(
    `[INFO] /api/chat/health -> configured=${health.configured}, model=${health.model}, knowledgeEntriesCount=${health.knowledgeEntriesCount}`
  );

  // Verify static pages & chatbot asset are served cleanly
  for (const pathCheck of ["/", "/request.html", "/js/chatbot.js", "/css/styles.css"]) {
    const pageRes = await fetch(`${BASE_URL}${pathCheck}`);
    assert.equal(pageRes.status, 200, `GET ${pathCheck} returns 200`);
  }
  console.log("[PASS] Static pages (/, /request.html) and chatbot assets served cleanly.");

  // Verify input validation
  const badRes = await fetch(`${BASE_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Forwarded-For": "198.51.100.10" },
    body: JSON.stringify({ messages: [], lang: "en" })
  });
  assert.equal(badRes.status, 400, "Empty messages returns 400 INVALID_INPUT");
  const badJson = await badRes.json();
  assert.equal(badJson.code, "INVALID_INPUT");
  console.log("[PASS] Empty message validation returns 400 INVALID_INPUT.");

  // Run all 34 questions against /api/chat (spreading across 2 synthetic IPs to respect 20 req/min limiter)
  let liveAiReplies = 0;
  let notConfiguredCount = 0;

  for (let i = 0; i < TEST_QUESTIONS.length; i += 1) {
    const tc = TEST_QUESTIONS[i];
    const bucketIp = i < 18 ? "198.51.100.21" : "198.51.100.22";
    const payloadMessages = tc.context
      ? [
          { role: "user", text: tc.context },
          { role: "model", text: "Certainly — please share more details about your project." },
          { role: "user", text: tc.q }
        ]
      : [{ role: "user", text: tc.q }];

    const res = await fetch(`${BASE_URL}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Forwarded-For": bucketIp
      },
      body: JSON.stringify({
        messages: payloadMessages,
        lang: tc.lang,
        page: tc.id === 26 || tc.id === 27 ? "request" : "home"
      })
    });

    const data = await res.json();

    if (health.configured) {
      assert.equal(res.status, 200, `Q${tc.id} HTTP 200 expected when API key configured (got ${res.status}: ${data.code})`);
      assert.equal(data.ok, true);
      assert.ok(typeof data.reply === "string" && data.reply.trim().length > 15, `Q${tc.id} non-empty AI reply`);
      if (tc.lang === "ar") {
        assert.ok(/[\u0600-\u06FF]/.test(data.reply), `Q${tc.id} Arabic reply contains Arabic script`);
      }
      liveAiReplies += 1;
    } else {
      assert.equal(res.status, 503, `Q${tc.id} returns honest 503 AI_NOT_CONFIGURED when GEMINI_API_KEY is unset`);
      assert.equal(data.ok, false);
      assert.equal(data.code, "AI_NOT_CONFIGURED");
      notConfiguredCount += 1;
    }
  }

  // Test rate limiter explicitly on dedicated synthetic IP
  let saw429 = false;
  for (let hit = 1; hit <= 22; hit += 1) {
    const r = await fetch(`${BASE_URL}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Forwarded-For": "198.51.100.99"
      },
      body: JSON.stringify({
        messages: [{ role: "user", text: "Tell me about REMEDOVA." }],
        lang: "en"
      })
    });
    if (r.status === 429) {
      const body = await r.json();
      assert.equal(body.code, "RATE_LIMITED");
      saw429 = true;
      break;
    }
  }
  assert.ok(saw429, "Rate limiter enforces 429 RATE_LIMITED after 20 requests/min");
  console.log("[PASS] Rate limiter verified (returns 429 RATE_LIMITED cleanly).");

  if (health.configured) {
    console.log(`[PASS] Live Gemini AI generated verified replies for ${liveAiReplies}/${TEST_QUESTIONS.length} questions.`);
  } else {
    console.log(
      `[HONEST STATUS] Live Gemini AI inference skipped/blocked as expected: GEMINI_API_KEY is NOT set (${notConfiguredCount}/${TEST_QUESTIONS.length} requests honestly returned 503 AI_NOT_CONFIGURED).`
    );
  }
}

runKnowledgeUnitTests();
await runLiveHttpTests();
