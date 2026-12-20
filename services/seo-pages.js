/**
 * REMEDOVA Technical, Bilingual & Structured-Data SEO Engine
 *
 * - Provides server-rendered metadata, canonical URLs, hreflang alternates,
 *   OpenGraph/Twitter tags, and Schema.org JSON-LD for / , /en , /request.html,
 *   /ar/request, /services/:slug, /ar/services/:slug, /guides, and /ar/guides.
 * - Generates dynamic robots.txt and sitemap.xml.
 * - Uses only verified REMEDOVA project information (no invented addresses,
 *   reviews, doctors, or unsupported credentials).
 */

export const SUPPORTED_LANGS = ["ar", "en", "de", "fr", "es", "ru", "pl", "it", "cs"];

export const OG_LOCALES = {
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

export const HOME_META = {
  ar: {
    title: "REMEDOVA | خدمات طبية رياضية ومهنية وسياحية في مصر",
    description:
      "حلول طبية متكاملة بمعايير دولية: الطب الرياضي، تأمين البطولات، الطب المهني لمواقع الإنشاءات والبترول، وإدارة عيادات الفنادق والسياحة.",
    faqHeading: "الأسئلة الشائعة حول خدمات REMEDOVA الطبية",
    faqSub: "إجابات سريعة حول تغطية البطولات، الطب الرياضي، المواقع الصناعية والبترولية، وعيادات الفنادق.",
    faqs: [
      {
        q: "ما هي القطاعات الطبية الرئيسية التي تغطيها REMEDOVA؟",
        a: "تركز REMEDOVA على أربعة قطاعات رئيسية بالإضافة إلى إدارة العيادات: الطب الرياضي للأندية واللاعبين، التأمين الطبي للبطولات والفعاليات، الرعاية الصحية المهنية لمواقع الإنشاءات والبترول والغاز، والعيادات الطبية للفنادق والمنتجعات السياحية."
      },
      {
        q: "كيف يمكن طلب تغطية طبية لبطولة أو موقع عمل أو فندق؟",
        a: "يمكنكم تقديم طلب مخصص عبر صفحة طلب الخدمة (request.html) مع تحديد نوع الخدمة والموقع والمدة وعدد المشاركين وإرفاق مستندات نطاق العمل عند الحاجة، ليتم إعداد خطة تشغيل وعرض سعر مخصص."
      },
      {
        q: "هل تتوفر تغطية طبية للمشاريع النائية ومواقع البترول والإنشاءات؟",
        a: "نعم، توفر REMEDOVA عيادات مواقع ميدانية وأطقم طبية مقيمة ومناوبة وفحوصات لياقة مهنية وخطط إحالة واستجابة طارئة وفق اشتراطات السلامة المهنية (HSE)."
      },
      {
        q: "هل يقدم الموقع أو المساعد الذكي تشخيصاً طبياً أو وصفات علاجية؟",
        a: "لا. يقدم الموقع ومساعد REMEDOVA معلومات حول خدماتنا المؤسسية فقط ولا يحل محل الفحص الطبي السريري أو خدمات الطوارئ. في الحالات الطارئة يجب الاتصال بالإسعاف المحلي أو التوجه لأقرب مستشفى فوراً."
      }
    ]
  },
  en: {
    title: "REMEDOVA | Sports, Occupational & Event Healthcare in Egypt",
    description:
      "Integrated corporate healthcare in Egypt: sports medicine, tournament medical coverage, construction and oil & gas occupational health, and hotel clinics.",
    faqHeading: "Frequently Asked Questions",
    faqSub: "Quick answers on sports medicine, event medical standby, occupational health sites, and hotel clinics.",
    faqs: [
      {
        q: "Which medical sectors does REMEDOVA cover?",
        a: "REMEDOVA delivers corporate healthcare across four core sectors plus clinic management: sports medicine for clubs and athletes, medical event coverage for tournaments and matches, occupational healthcare for construction and oil & gas sites, and hotel & tourism medical clinics."
      },
      {
        q: "How do organizations request a medical coverage quote or consultation?",
        a: "Submit your operational scope through the Request a Service page (request.html), including service division, location, expected dates, headcount, and optional RFP attachments. Proposals are tailored per project."
      },
      {
        q: "Does REMEDOVA provide onsite clinics for remote construction and oil & gas projects?",
        a: "Yes. We deploy resident and rotational medical teams, pre-employment and periodic fitness-for-duty screenings, heat-stress prevention programs, and HSE-aligned emergency referral pathways."
      },
      {
        q: "Does this website or AI assistant provide personal medical diagnosis?",
        a: "No. REMEDOVA's website and AI assistant provide corporate service information only—not clinical diagnosis, prescriptions, or emergency treatment. In a medical emergency, contact local emergency services immediately."
      }
    ]
  },
  de: {
    title: "REMEDOVA | Sport-, Arbeits- und Tourismusmedizin",
    description:
      "Internationale medizinische Komplettlösungen für Sportvereine, Großveranstaltungen, Bau- und Ölprojekte sowie Hotel- und Tourismuskliniken."
  },
  fr: {
    title: "REMEDOVA | Santé Sportive, Professionnelle et Touristique",
    description:
      "Services médicaux spécialisés aux normes internationales pour clubs et événements sportifs, chantiers, secteur pétrolier et cliniques hôtelières."
  },
  es: {
    title: "REMEDOVA | Medicina Deportiva, Ocupacional y Turística",
    description:
      "Servicios médicos integrales bajo estándares internacionales para clubes y eventos deportivos, construcción, petróleo y gas, y clínicas hoteleras."
  },
  ru: {
    title: "REMEDOVA | Спортивная, промышленная и туристическая медицина",
    description:
      "Комплексные медицинские услуги международного уровня для спортивных клубов и турниров, строительных и нефтегазовых объектов, а также отелей."
  },
  pl: {
    title: "REMEDOVA | Medycyna Sportowa, Przemysłowa i Turystyczna",
    description:
      "Międzynarodowe usługi medyczne dla klubów i wydarzeń sportowych, budownictwa, sektora naftowo-gazowego oraz klinik hotelowych."
  },
  it: {
    title: "REMEDOVA | Medicina Sportiva, Occupazionale e Turistica",
    description:
      "Servizi medici specialistici di standard internazionale per club ed eventi sportivi, cantieri edili, settore Oil & Gas e cliniche alberghiere."
  },
  cs: {
    title: "REMEDOVA | Sportovní, pracovní a cestovní zdravotní péče",
    description:
      "Specializované lékařské služby na mezinárodní úrovni pro sportovní kluby a turnaje, stavby, ropný a plynárenský průmysl i hotelové kliniky."
  }
};

export const REQUEST_META = {
  ar: {
    title: "طلب خدمة طبية أو استشارة مؤسسية | REMEDOVA",
    description:
      "قدّم طلب خدمة طبية أو عرض سعر مخصص لدى REMEDOVA للطب الرياضي، تأمين البطولات، المواقع الإنشائية والبترولية، وعيادات الفنادق."
  },
  en: {
    title: "Request Corporate Medical Service or Quote | REMEDOVA",
    description:
      "Request sports medicine, event medical standby, occupational health, hotel clinic operations, or corporate healthcare consultation from REMEDOVA."
  }
};

export const SERVICE_PAGES = {
  "sports-medicine": {
    requestParam: "sports-events",
    image: "assets/images/sports-medicine.webp",
    imageWidth: 900,
    imageHeight: 600,
    en: {
      title: "Sports Medicine Services for Clubs & Athletes | REMEDOVA",
      description:
        "Specialized sports medicine in Egypt: pre-participation cardiac & ECG screenings, athlete exams, injury prevention, and season-long club care.",
      h1: "Sports Medicine Services for Clubs, Athletes & Academies",
      eyebrow: "Division A • Sports Medicine",
      lead: "Structured clinical and preventive care built for football clubs, sports academies, and competitive athletes—from pre-season screenings to full-season medical follow-up.",
      imageAlt: "Sports medicine evaluation and preventive care for athletes",
      highlightsTitle: "Core Sports Medicine Capabilities",
      highlights: [
        {
          heading: "Pre-Participation Medical Screenings",
          text: "Structured athlete intake covering personal and family history, cardiopulmonary examination, resting ECG assessment, and musculoskeletal stability before intense training begins."
        },
        {
          heading: "Club & Academy Player Examinations",
          text: "Coordinated medical evaluations conducted inside football clubs and youth academies to support safe clearance and clear medical documentation."
        },
        {
          heading: "Season-Long Follow-Up & Injury Prevention",
          text: "Continuous monitoring throughout competition cycles to identify fatigue or risk indicators early and support sustainable athletic readiness."
        },
        {
          heading: "Integrated Multidisciplinary Coordination",
          text: "Seamless collaboration between team doctors, coaching staff, and accredited referral facilities whenever advanced diagnostics are required."
        }
      ],
      faqs: [
        {
          q: "What is typically included in pre-season football screening?",
          a: "Pre-participation protocols review personal and family medical history, cardiopulmonary physical examinations, resting ECG evaluation, and musculoskeletal stability assessments."
        },
        {
          q: "Do you work with both professional clubs and youth academies?",
          a: "Yes. Contracts are customized to the roster size, competition calendar, and clinical scope of each sports club, federation, or academy."
        }
      ]
    },
    ar: {
      title: "خدمات الطب الرياضي للأندية واللاعبين في مصر | REMEDOVA",
      description:
        "رعاية طبية رياضية متخصصة: فحوصات ما قبل المشاركة وتخطيط القلب ECG، كشوفات اللاعبين داخل الأندية، والوقاية من الإصابات طوال الموسم.",
      h1: "خدمات الطب الرياضي للأندية واللاعبين والأكاديميات",
      eyebrow: "القطاع الأول • الطب الرياضي",
      lead: "رعاية طبية ووقائية منظمة مصممة لأندية كرة القدم والأكاديميات والرياضيين، بدءاً من فحوصات ما قبل الموسم وحتى المتابعة الطبية المستمرة.",
      imageAlt: "تقييم طبي رياضي ورعاية وقائية للاعبين",
      highlightsTitle: "أبرز خدمات الطب الرياضي",
      highlights: [
        {
          heading: "فحوصات ما قبل المشاركة الرياضية",
          text: "بروتوكول متكامل يشمل التاريخ الطبي والعائلي، وفحص الجهاز الدوري والتنفسي، وتخطيط القلب الكهربائي (ECG)، وتقييم العضلات والمفاصل قبل الأحمال العالية."
        },
        {
          heading: "الكشف الطبي داخل الأندية والأكاديميات",
          text: "تنظيم الكشوفات الطبية للاعبي كرة القدم والأبطال داخل مقرات الأندية مع توثيق طبي واضح يدعم القرارات الفنية."
        },
        {
          heading: "المتابعة المستمرة والوقاية من الإصابات",
          text: "رصد المؤشرات البدنية والطبية طوال الموسم الرياضي للمساعدة في تقليل الإصابات المتكررة ودعم الجاهزية."
        },
        {
          heading: "تنسيق مسارات الإحالة التشخيصية",
          text: "تعاون سلس مع المستشفيات والمراكز المعتمدة عند الحاجة لفحوصات أو تشخيصات متخصصة."
        }
      ],
      faqs: [
        {
          q: "ماذا يشمل الفحص الطبي قبل الموسم الرياضي؟",
          a: "يشمل مراجعة التاريخ الطبي، والفحص السريري للقلب والرئتين، وتخطيط القلب الكهربائي (ECG)، وتقييم اللياقة والثبات العضلي والحركي."
        },
        {
          q: "هل تقدمون العقود للأكاديميات الناشئة والأندية المحترفة؟",
          a: "نعم، تُصمّم برامج الطب الرياضي بشكل مرن وفق عدد اللاعبين وجدول المنافسات واحتياجات كل نادٍ أو أكاديمية."
        }
      ]
    }
  },
  "event-coverage": {
    requestParam: "sports-events",
    image: "assets/images/sports-events.webp",
    imageWidth: 1024,
    imageHeight: 739,
    en: {
      title: "Medical Event Coverage & Ambulances in Egypt | REMEDOVA",
      description:
        "Pitch-side medical standby for tournaments, matches, and training camps: emergency medical teams, equipped ambulances, and first-aid posts.",
      h1: "Sports & Medical Event Coverage",
      eyebrow: "Division B • Medical Event Coverage",
      lead: "Rapid-response medical standby protecting athletes, officials, and spectators across local and international tournaments, matches, and training camps.",
      imageAlt: "Equipped ambulances and emergency teams on standby for sports events",
      highlightsTitle: "Event Medical Standby Scope",
      highlights: [
        {
          heading: "Emergency-Trained Field Medical Teams",
          text: "Deployment of physicians, paramedics, and nurses prepared for acute sports injuries, trauma stabilization, and crowd emergencies."
        },
        {
          heading: "Equipped Event Ambulances",
          text: "Dedicated standby ambulances positioned according to venue layout, attendance scale, and clear evacuation corridors."
        },
        {
          heading: "First-Aid Stations & Venue Mapping",
          text: "Accessible, clearly signposted first-aid posts set up before kickoff to streamline initial assessment and patient flow."
        },
        {
          heading: "Tournaments, Matches & Training Camps",
          text: "Flexible coverage plans tailored for single-day fixtures, multi-day championships, corporate events, and seasonal camps."
        }
      ],
      faqs: [
        {
          q: "How far in advance should we book event medical coverage?",
          a: "Share your event date, venue, and expected attendance as early as possible via request.html?service=sports-events so our operations team can confirm staffing and ambulance logistics."
        },
        {
          q: "Do you cover both athletes and spectators?",
          a: "Yes. Event action plans map pitch-side athletic response alongside spectator first-aid posts and ambulance transfer routes."
        }
      ]
    },
    ar: {
      title: "التأمين الطبي للبطولات والمباريات وسيارات الإسعاف | REMEDOVA",
      description:
        "تغطية طبية شاملة للبطولات والمباريات والمعسكرات في مصر: أطقم طوارئ ميدانية، سيارات إسعاف مجهزة، ونقاط إسعافات أولية.",
      h1: "التأمين والتغطية الطبية للبطولات والفعاليات",
      eyebrow: "القطاع الثاني • تأمين البطولات والفعاليات",
      lead: "جاهزية طبية ميدانية لحماية اللاعبين والحكام والجماهير في البطولات المحلية والدولية والمباريات الرسمية والمعسكرات التدريبية.",
      imageAlt: "سيارات إسعاف مجهزة وأطقم طبية لتأمين الفعاليات الرياضية",
      highlightsTitle: "مكونات التأمين الطبي للفعاليات",
      highlights: [
        {
          heading: "أطقم طبية ميدانية لإدارة الطوارئ",
          text: "توفير أطباء ومسعفين وممرضين مؤهلين للتعامل الفوري مع إصابات الملاعب والحالات الحرجة."
        },
        {
          heading: "سيارات إسعاف مجهزة",
          text: "تخصيص سيارات إسعاف مجهزة وفق حجم الفعالية وطبيعة الموقع مع تأمين مسارات إخلاء واضحة."
        },
        {
          heading: "نقاط الإسعافات الأولية",
          text: "تجهيز نقاط إسعاف أولية واضحة وسهلة الوصول قبل انطلاق الحدث لخدمة الجماهير والمنظمين."
        },
        {
          heading: "تغطية البطولات والمباريات والمعسكرات",
          text: "خطط مرنة تناسب المباريات المفردة أو البطولات متعددة الأيام أو المعسكرات التدريبية."
        }
      ],
      faqs: [
        {
          q: "كيف نحجز التأمين الطبي لبطولة أو فعالية؟",
          a: "أرسل موعد البطولة والموقع والعدد المتوقع للحضور عبر request.html?service=sports-events ليقوم فريق العمليات بإعداد خطة التغطية."
        },
        {
          q: "هل تشمل التغطية اللاعبين والجماهير معاً؟",
          a: "نعم، تغطي خطط الطوارئ أرض الملعب واللاعبين إلى جانب نقاط الإسعافات الأولية للجماهير ومسارات نقل الحالات."
        }
      ]
    }
  },
  "occupational-healthcare": {
    requestParam: "oil-gas",
    image: "assets/images/industrial-medical.webp",
    imageWidth: 1264,
    imageHeight: 848,
    en: {
      title: "Occupational Health: Construction & Oil & Gas | REMEDOVA",
      description:
        "Occupational healthcare in Egypt for construction and oil & gas sites: HSE-aligned site clinics, fitness-for-duty exams, and emergency referral plans.",
      h1: "Occupational Healthcare for Construction & Oil & Gas Sites",
      eyebrow: "Division C • Occupational & Industrial Health",
      lead: "Dedicated site clinics, resident medical teams, and preventive health programs aligned with HSE requirements for construction mega-projects and energy installations.",
      imageAlt: "Occupational healthcare physician and medical support at an industrial energy site",
      highlightsTitle: "Industrial & Energy Medical Programs",
      highlights: [
        {
          heading: "Pre-Employment & Periodic Examinations",
          text: "Fitness-for-duty evaluations and routine occupational screenings for engineers, technicians, and field crews working in demanding environments."
        },
        {
          heading: "Resident & Rotational Site Medical Teams",
          text: "On-site doctors, nurses, and paramedics staffed on continuous or rotational shifts across remote construction and oil & gas locations."
        },
        {
          heading: "Heat-Stress & Hazard Prevention",
          text: "Proactive hydration guidance, vital-sign monitoring, and occupational health awareness tailored for outdoor and high-risk work zones."
        },
        {
          heading: "Emergency Response & Referral Pathways",
          text: "HSE-compliant documentation, initial stabilization protocols, and pre-coordinated transfer routes to accredited regional hospitals."
        }
      ],
      faqs: [
        {
          q: "Do you support both short-term construction sites and remote oilfields?",
          a: "Yes. Request tailored proposals via request.html?service=construction or request.html?service=oil-gas with site location, workforce count, and shift schedule."
        },
        {
          q: "Do you provide periodic reporting for HSE teams?",
          a: "Yes. REMEDOVA provides documented medical operational reporting supporting safety departments and project governance."
        }
      ]
    },
    ar: {
      title: "الطب المهني للمواقع الإنشائية وقطاع البترول والغاز | REMEDOVA",
      description:
        "حلول الرعاية الصحية المهنية في مصر: عيادات مواقع إنشائية وبترولية، فحوصات لياقة مهنية، أطقم مقيمة ومناوبة، وخطط طوارئ وفق معايير HSE.",
      h1: "الخدمات الطبية المهنية للمواقع الإنشائية والبترولية",
      eyebrow: "القطاع الثالث • الطب المهني والصناعي",
      lead: "عيادات ميدانية وأطقم طبية مقيمة ومناوبة وبرامج طب وقائي متوافقة مع اشتراطات السلامة المهنية (HSE) للمشروعات الإنشائية وحقول البترول والغاز.",
      imageAlt: "دعم طبي مهني وعيادة موقع في قطاع البترول والإنشاءات",
      highlightsTitle: "برامج الرعاية الصحية للمواقع",
      highlights: [
        {
          heading: "الكشف الطبي الابتدائي والدوري",
          text: "تقييم اللياقة المهنية والفحوصات الدورية للعاملين والمهندسين بما يتناسب مع طبيعة كل موقع ومخاطر العمل."
        },
        {
          heading: "الأطقم الطبية المقيمة والمناوبة",
          text: "توفير أطباء وممرضين ومسعفين للعمل داخل المواقع النائية والإنشائية والبترولية بنظام النوبات."
        },
        {
          heading: "الوقاية من الإجهاد الحراري والمخاطر",
          text: "متابعة العلامات الحيوية وبرامج التوعية الصحية للعمل في الظروف المناخية الصعبة والمناطق المكشوفة."
        },
        {
          heading: "الطوارئ ومسارات الإخلاء الطبي",
          text: "توثيق متوافق مع لوائح السلامة المهنية وتنسيق مسارات الإحالة السريعة لأقرب مستشفيات معتمدة."
        }
      ],
      faqs: [
        {
          q: "كيف أطلب تغطية لمشروع إنشائي أو حقل بترولي؟",
          a: "يمكنك تحديد القطاع مباشرة عبر request.html?service=construction أو request.html?service=oil-gas مع ذكر الموقع وعدد العاملين ومدة المشروع."
        },
        {
          q: "هل توفر الشركة تقارير دورية لإدارات السلامة المهنية؟",
          a: "نعم، نقدم تقارير طبية موثقة ومنظمة لدعم فرق السلامة المهنية (HSE) وإدارات المشروعات."
        }
      ]
    }
  },
  "hotel-tourism-healthcare": {
    requestParam: "hotel-tourism",
    image: "assets/images/tourism-medical.webp",
    imageWidth: 1376,
    imageHeight: 768,
    en: {
      title: "Hotel & Tourism Medical Clinics in Egypt | REMEDOVA",
      description:
        "On-site medical clinics for hotels and resorts in Egypt: multilingual care for foreign tourists, in-room consultations, and hospital & insurer coordination.",
      h1: "Hotel & Tourism Healthcare Services",
      eyebrow: "Division D • Hospitality & Tourism",
      lead: "Discreet, responsive, and multilingual medical care inside hotels and resorts—enhancing guest safety, hospitality quality, and international traveler confidence.",
      imageAlt: "Multilingual on-site medical clinic inside a hotel resort",
      highlightsTitle: "Hospitality Medical Offerings",
      highlights: [
        {
          heading: "Turnkey On-Site Hotel Clinics",
          text: "Establishing and operating medical clinics inside hotels and coastal resorts with compliant clinical workflows and equipment."
        },
        {
          heading: "Multilingual Care for International Guests",
          text: "Hospitality-trained physicians and nurses equipped to assist foreign tourists clearly, calmly, and respectfully."
        },
        {
          heading: "In-Clinic & In-Room Consultations",
          text: "Prompt attention for routine ailments, dehydration, fever, minor injuries, and acute guest concerns without unnecessary disruption."
        },
        {
          heading: "Hospital & Travel Insurer Coordination",
          text: "Direct referral coordination with accredited hospitals, medical authorities, and travel insurance providers whenever advanced care is needed."
        }
      ],
      faqs: [
        {
          q: "Can REMEDOVA operate an existing medical clinic room inside our hotel?",
          a: "Yes. We can either set up a new hotel clinic or assume staffing and operational management of an existing facility."
        },
        {
          q: "Do you assist with hospital referrals and insurance coordination?",
          a: "Yes. Our teams coordinate directly with accredited hospitals and travel insurers when escalated care is required for guests."
        }
      ]
    },
    ar: {
      title: "العيادات الطبية للفنادق والمنتجعات والسياحة | REMEDOVA",
      description:
        "تأسيس وتشغيل العيادات الطبية داخل الفنادق والمنتجعات في مصر: رعاية متعددة اللغات للسائح الأجنبي واستشارات فورية وتنسيق مع المستشفيات والتأمين.",
      h1: "الخدمات الطبية للفنادق والمنتجعات والسياحة",
      eyebrow: "القطاع الرابع • الفنادق والسياحة",
      lead: "رعاية طبية فورية ومتعددة اللغات داخل الفنادق والمنتجعات السياحية لدعم سلامة النزلاء ورفع مستوى الثقة وجودة الضيافة.",
      imageAlt: "عيادة طبية متكاملة متعددة اللغات داخل منتجع فندقي",
      highlightsTitle: "خدمات العيادات الفندقية والسياحية",
      highlights: [
        {
          heading: "تأسيس وتشغيل العيادات داخل الفنادق",
          text: "تجهيز وإدارة عيادات طبية متكاملة داخل الفنادق والمنتجعات وفق بروتوكولات جودة وسلامة واضحة."
        },
        {
          heading: "رعاية متعددة اللغات للسائح الأجنبي",
          text: "أطباء وممرضون مدربون على التواصل المهني الواضح مع الزوار الدوليين بروح ضيافة راقية."
        },
        {
          heading: "استشارات داخل العيادة أو الغرفة",
          text: "استجابة سريعة للحالات اليومية والطارئة مثل الإجهاد الحراري والجفاف والحرارة والإصابات البسيطة."
        },
        {
          heading: "التنسيق مع المستشفيات وشركات التأمين",
          text: "تنظيم مسارات الإحالة والتواصل المباشر مع المستشفيات المعتمدة وشركات التأمين الطبي عند الحاجة."
        }
      ],
      faqs: [
        {
          q: "هل يمكن لـ REMEDOVA تشغيل عيادة قائمة داخل الفندق؟",
          a: "نعم، يمكننا تأسيس عيادة جديدة بالكامل أو تولي تشغيل وإدارة عيادة قائمة وتوفير الطاقم الطبي."
        },
        {
          q: "هل يشمل العمل التنسيق مع شركات التأمين السياحي؟",
          a: "نعم، يتولى الفريق التنسيق المباشر مع المستشفيات المعتمدة وشركات التأمين عند الحاجة لإحالة النزيل."
        }
      ]
    }
  },
  "clinic-management": {
    requestParam: "clinic-management",
    image: "assets/images/hero-poster.webp",
    imageWidth: 1376,
    imageHeight: 768,
    en: {
      title: "Medical Clinic Management & Operations | REMEDOVA",
      description:
        "End-to-end medical clinic management for companies, hotels, and sites: facility setup, staffing, clinical governance, and infection control.",
      h1: "Medical Clinic Management & Healthcare Operations",
      eyebrow: "Additional Core Service • Operations",
      lead: "Turnkey clinical setup, staffing, governance, and day-to-day operations for corporate sites, resorts, sports venues, and medical entities.",
      imageAlt: "Modern corporate medical clinic operations and clinical management",
      highlightsTitle: "Turnkey Clinic Operations",
      highlights: [
        {
          heading: "Clinic Setup & Equipment Planning",
          text: "Practical workflow layout, essential clinical equipment guidance, and readiness preparation matched to your site risk profile."
        },
        {
          heading: "Qualified Medical Staffing",
          text: "Recruitment and scheduling of physicians, nurses, and paramedics tailored to operating hours and specialization needs."
        },
        {
          heading: "Clinical Governance & Infection Control",
          text: "Structured operating procedures, safe medical documentation, and strict infection-control practices aligned with regulatory expectations."
        },
        {
          heading: "KPI Monitoring & Operational Continuity",
          text: "Regular operational reviews and referral pathway oversight to keep your medical unit dependable year-round."
        }
      ],
      faqs: [
        {
          q: "Is this clinic management software or full physical clinic operations?",
          a: "REMEDOVA provides turnkey physical clinic management, medical staffing, and operational governance—not a standalone public SaaS EMR product."
        },
        {
          q: "Which organizations can request clinic management?",
          a: "Corporate campuses, hotels, resorts, industrial sites, sports clubs, and medical entities seeking dependable outsourced operations."
        }
      ]
    },
    ar: {
      title: "إدارة وتشغيل العيادات والمرافق الطبية | REMEDOVA",
      description:
        "خدمة متكاملة لتأسيس وتجهيز وإدارة وتشغيل العيادات الطبية للشركات والفنادق والأندية والمواقع مع توفير الكوادر والحوكمة السريرية.",
      h1: "إدارة وتشغيل العيادات والمرافق الطبية",
      eyebrow: "خدمة أساسية إضافية • التشغيل الطبي",
      lead: "تأسيس وتجهيز وتشغيل متكامل للعيادات الطبية للمؤسسات والفنادق والملاعب والمواقع الصناعية بكوادر مؤهلة وحوكمة واضحة.",
      imageAlt: "إدارة وتشغيل العيادات الطبية المؤسسية",
      highlightsTitle: "نطاق إدارة وتشغيل العيادات",
      highlights: [
        {
          heading: "تأسيس وتجهيز العيادات",
          text: "تخطيط سير العمل داخل العيادة وتحديد التجهيزات الطبية الأساسية حسب طبيعة الموقع وحجم الاستخدام."
        },
        {
          heading: "توفير الكوادر الطبية المؤهلة",
          text: "توظيف وتنسيق الأطباء والممرضين والمسعفين وفق ساعات التشغيل والتخصصات المطلوبة."
        },
        {
          heading: "الحوكمة السريرية ومكافحة العدوى",
          text: "تطبيق إجراءات تشغيل وتوثيق طبي ومكافحة عدوى متوافقة مع الاشتراطات الصحية والتنظيمية."
        },
        {
          heading: "متابعة الأداء واستمرارية التشغيل",
          text: "مراجعة دورية لمؤشرات الجودة ومسارات الإحالة لضمان استقرار الخدمة على مدار العام."
        }
      ],
      faqs: [
        {
          q: "هل تقدم REMEDOVA برنامج إدارة عيادات أم تشغيلاً فعلياً للعيادات؟",
          a: "تقدم REMEDOVA خدمات تأسيس وتشغيل وإدارة فعلية للعيادات الطبية وتوفير الكوادر والحوكمة السريرية، وليست تطبيق SaaS لإدارة العيادات الفردية."
        },
        {
          q: "من الجهات التي يمكنها طلب خدمة إدارة العيادات؟",
          a: "الشركات الكبرى، الفنادق والمنتجعات، الأندية الرياضية، المواقع الصناعية والبترولية، والمرافق الطبية."
        }
      ]
    }
  }
};

export const GUIDES_CONTENT = {
  en: {
    title: "Medical & Safety Guides for Sports, Sites & Hotels | REMEDOVA",
    description:
      "Operational healthcare guides from REMEDOVA covering pre-season football screening, remote oilfield medical readiness, and in-hotel guest care.",
    h1: "Medical & Operational Safety Guides",
    eyebrow: "Educational Healthcare Resources",
    lead: "Practical operational briefings compiled for sports clubs, HSE managers, event organizers, and hospitality leaders.",
    disclaimer:
      "Editorial notice: These guides provide general operational and preventive healthcare information for organizations only. They do not replace clinical diagnosis, individualized medical advice, or review by a licensed physician.",
    tipsHeading: "Quick Preventive Health Reminders",
    articles: [
      {
        id: "pre-season-football-screening",
        category: "Sports Medicine",
        readTime: "4 min read",
        title: "Pre-Season Medical Screening Guide for Football Clubs",
        excerpt:
          "Explore essential cardiac, orthopedic, and laboratory evaluations that verify player readiness safely.",
        paragraphs: [
          "Pre-participation medical screening is the cornerstone of modern sports medicine inside professional football clubs and academies.",
          "A structured assessment reviews personal and family medical history, cardiopulmonary physical exams, resting ECG evaluation, and musculoskeletal stability before high-intensity training begins.",
          "Early identification of risk factors empowers coaching and medical staff to tailor conditioning workloads and help reduce preventable season-interrupting injuries."
        ],
        link: "/services/sports-medicine",
        linkLabel: "Explore Sports Medicine Services"
      },
      {
        id: "remote-oilfield-construction-readiness",
        category: "Occupational Health",
        readTime: "5 min read",
        title: "Medical Readiness Essentials at Remote Oilfield & Construction Sites",
        excerpt:
          "Key standards for operating compliant site clinics and emergency evacuation plans for industrial crews.",
        paragraphs: [
          "Construction and petroleum projects require specialized occupational medical infrastructure due to demanding operational environments and remote locations.",
          "Effective site programs combine pre-employment fitness-for-duty screenings, heat-stress and hazard prevention, and resident medical teams equipped according to HSE licensing standards.",
          "Having pre-established emergency referral pathways with accredited regional hospitals supports rapid stabilization and safe transfer whenever urgent care is needed."
        ],
        link: "/services/occupational-healthcare",
        linkLabel: "Explore Occupational Healthcare"
      },
      {
        id: "in-hotel-medical-clinics",
        category: "Hotel & Travel Care",
        readTime: "3 min read",
        title: "How In-Hotel Medical Clinics Elevate Guest Safety & Hospitality",
        excerpt:
          "How on-site resort clinics deliver prompt, multilingual care and seamless hospital coordination for travelers.",
        paragraphs: [
          "International travelers increasingly choose hotels and resorts that provide reliable, accessible medical reassurance throughout their stay.",
          "An on-site hotel clinic staffed by qualified multilingual practitioners handles routine consultations, dehydration, minor injuries, and acute symptoms promptly within the property.",
          "When specialized hospital care is required, medical teams coordinate directly with accredited hospitals and travel insurers for seamless continuity of care."
        ],
        link: "/services/hotel-tourism-healthcare",
        linkLabel: "Explore Hotel & Tourism Clinics"
      }
    ],
    tips: [
      {
        num: "01",
        title: "Consistent Hydration Before & During Activity",
        text: "Regular fluid and electrolyte intake protects athletes and outdoor industrial crews against heat exhaustion and fatigue."
      },
      {
        num: "02",
        title: "Structured Warm-Up Before Matches",
        text: "Dedicating 15 minutes to dynamic warm-ups helps reduce muscle strains and joint sprains."
      },
      {
        num: "03",
        title: "Periodic Blood Pressure & Occupational Checks",
        text: "Routine preventive screenings catch health indicators early and safeguard workforce wellbeing on industrial sites."
      },
      {
        num: "04",
        title: "Early Consultation During Travel",
        text: "Hotel guests should consult the on-site medical clinic early for acute dehydration, fever, or travel-related symptoms."
      }
    ]
  },
  ar: {
    title: "الأدلة الطبية وإرشادات السلامة الميدانية | REMEDOVA",
    description:
      "أدلة وإرشادات عملية من REMEDOVA حول الفحص الطبي قبل الموسم للاعبين، جاهزية مواقع البترول والإنشاءات، ودور العيادات الفندقية.",
    h1: "الأدلة الطبية وإرشادات السلامة التشغيلية",
    eyebrow: "موارد التوعية الصحية المؤسسية",
    lead: "مواد إرشادية عملية موجّهة للأندية الرياضية ومديري السلامة المهنية ومنظمي البطولات وإدارات الفنادق.",
    disclaimer:
      "تنويه تحريري: تقدم هذه الأدلة معلومات وقائية وتشغيلية عامة للمؤسسات فقط، ولا تغني عن التشخيص السريري أو المشورة الطبية المتخصصة أو المراجعة من طبيب مرخص.",
    tipsHeading: "تذكيرات وقائية سريعة",
    articles: [
      {
        id: "pre-season-football-screening",
        category: "الطب الرياضي",
        readTime: "4 دقائق قراءة",
        title: "دليل الفحص الطبي الدوري للاعبي كرة القدم قبل بداية الموسم",
        excerpt:
          "تعرف على الفحوصات القلبية والعضلية والمخبرية الأساسية التي تضمن جاهزية اللاعبين بأمان.",
        paragraphs: [
          "يمثل الفحص الطبي قبل المشاركة الرياضية حجر الأساس في منظومة الطب الرياضي الحديث داخل الأندية والأكاديميات.",
          "يشمل البروتوكول مراجعة التاريخ الطبي والعائلي للاعب، والفحص السريري الدقيق للجهاز الدوري والتنفسي، وتخطيط القلب الكهربائي (ECG)، وتقييم المفاصل والعضلات قبل بدء الأحمال التدريبية العالية.",
          "يساعد هذا التقييم المبكر الأجهزة الفنية والطبية على وضع برامج أحمال تدريبية مخصصة لكل لاعب وتقليل احتمالية الإصابات المتكررة خلال الموسم."
        ],
        link: "/ar/services/sports-medicine",
        linkLabel: "استعرض خدمات الطب الرياضي"
      },
      {
        id: "remote-oilfield-construction-readiness",
        category: "الطب المهني",
        readTime: "5 دقائق قراءة",
        title: "أساسيات الجاهزية الطبية في المواقع الإنشائية والبترولية النائية",
        excerpt:
          "معايير تشغيل عيادات المواقع وخطط الإخلاء الطبي الطارئ لحماية فرق العمل الهندسية.",
        paragraphs: [
          "تتطلب المشروعات الإنشائية والبترولية بيئة طبية وقائية متكاملة نظراً لطبيعة الأعمال الميدانية والعمل في ظروف مناخية أو جغرافية صعبة.",
          "تشمل المنظومة فحوصات اللياقة المهنية قبل التعيين، والتثقيف حول مخاطر الإجهاد الحراري والضوضاء، وتوفير أطقم طبية مقيمة مع تجهيزات إسعافية متوافقة مع اشتراطات السلامة المهنية.",
          "كما يضمن وجود مسار إحالة واضح وموثق مع أقرب المستشفيات المعتمدة سرعة التعامل مع أي طارئ مهني دون تأخير."
        ],
        link: "/ar/services/occupational-healthcare",
        linkLabel: "استعرض الطب المهني للمواقع"
      },
      {
        id: "in-hotel-medical-clinics",
        category: "السياحة العلاجية والفندقية",
        readTime: "3 دقائق قراءة",
        title: "دور العيادات الفندقية في تعزيز ثقة السائح وجودة الضيافة",
        excerpt:
          "كيف توفر العيادة الفندقية رعاية فورية متعددة اللغات وتنسيقاً طبياً سلساً للزوار الدوليين.",
        paragraphs: [
          "يبحث السائح الأجنبي والمسافر الدولي دائماً عن الإقامة في منشآت تضمن له الأمان الصحي السريع دون تعقيدات لغوية أو إدارية.",
          "وجود عيادة طبية مرخصة داخل الفندق بطاقم طبي مؤهل يتيح التعامل الفوري مع الحالات البسيطة والطارئة مثل الإجهاد الحراري أو الحساسية أو الإصابات الطفيفة.",
          "وفي الحالات التي تستدعي رعاية متقدمة، يتولى الفريق الطبي التنسيق المباشر مع المستشفيات وشركات التأمين الطبي لضمان تجربة آمنة ومريحة للنزيل."
        ],
        link: "/ar/services/hotel-tourism-healthcare",
        linkLabel: "استعرض العيادات الفندقية والسياحية"
      }
    ],
    tips: [
      {
        num: "01",
        title: "الترطيب المستمر قبل وأثناء النشاط",
        text: "شرب الماء بانتظام يعوض السوائل والأملاح المفقودة ويحمي الرياضيين والعاملين في المواقع المكشوفة من الإجهاد الحراري."
      },
      {
        num: "02",
        title: "الإحماء التدريجي قبل المباريات",
        text: "تخصيص 15 دقيقة للإحماء الحركي يقلل بدرجة كبيرة من تمزقات العضلات والتواءات المفاصل."
      },
      {
        num: "03",
        title: "الفحص الدوري للضغط واللياقة المهنية",
        text: "المتابعة الطبية المنتظمة تكشف المؤشرات الصحية مبكراً وتحافظ على سلامة العاملين في مواقع المشروعات."
      },
      {
        num: "04",
        title: "مراجعة الطبيب فور ظهور أعراض السفر",
        text: "ينصح السياح بمراجعة عيادة الفندق مبكراً عند الشعور بالإرهاق الشديد أو اضطرابات المعدة لتلقي الرعاية السريعة."
      }
    ]
  }
};

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function safeJsonLd(obj) {
  return JSON.stringify(obj).replaceAll("<", "\\u003c");
}

export function resolveOrigin(req) {
  const configured = (process.env.APP_URL || "").trim().replace(/\/+$/, "");
  if (/^https?:\/\/[a-zA-Z0-9.-]+(:\d+)?$/.test(configured)) {
    return configured;
  }
  const proto = String(req.headers["x-forwarded-proto"] || req.protocol || "https")
    .split(",")[0]
    .trim();
  const safeProto = proto === "http" || proto === "https" ? proto : "https";
  const host = String(req.headers["x-forwarded-host"] || req.get("host") || "localhost:3000")
    .split(",")[0]
    .trim();
  const safeHost = /^[a-zA-Z0-9.-]+(:\d+)?$/.test(host) ? host : "localhost:3000";
  return `${safeProto}://${safeHost}`;
}

export function buildRobotsTxt(origin) {
  return [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /account",
    "Disallow: /account.html",
    "Disallow: /admin",
    "Disallow: /admin.html",
    "Disallow: /private_uploads/",
    "Disallow: /firebase-applet-config.json",
    "",
    `Sitemap: ${origin}/sitemap.xml`,
    ""
  ].join("\n");
}

export function buildSitemapXml(origin) {
  const lastmod = "2026-12-20";
  const entries = [
    {
      loc: `${origin}/`,
      priority: "1.0",
      changefreq: "weekly",
      alternates: [
        { hreflang: "ar", href: `${origin}/` },
        { hreflang: "en", href: `${origin}/en` },
        { hreflang: "x-default", href: `${origin}/` }
      ]
    },
    {
      loc: `${origin}/en`,
      priority: "1.0",
      changefreq: "weekly",
      alternates: [
        { hreflang: "ar", href: `${origin}/` },
        { hreflang: "en", href: `${origin}/en` },
        { hreflang: "x-default", href: `${origin}/` }
      ]
    },
    {
      loc: `${origin}/request.html`,
      priority: "0.9",
      changefreq: "monthly",
      alternates: [
        { hreflang: "en", href: `${origin}/request.html` },
        { hreflang: "ar", href: `${origin}/ar/request` },
        { hreflang: "x-default", href: `${origin}/request.html` }
      ]
    },
    {
      loc: `${origin}/ar/request`,
      priority: "0.9",
      changefreq: "monthly",
      alternates: [
        { hreflang: "en", href: `${origin}/request.html` },
        { hreflang: "ar", href: `${origin}/ar/request` },
        { hreflang: "x-default", href: `${origin}/request.html` }
      ]
    },
    {
      loc: `${origin}/guides`,
      priority: "0.8",
      changefreq: "monthly",
      alternates: [
        { hreflang: "en", href: `${origin}/guides` },
        { hreflang: "ar", href: `${origin}/ar/guides` },
        { hreflang: "x-default", href: `${origin}/guides` }
      ]
    },
    {
      loc: `${origin}/ar/guides`,
      priority: "0.8",
      changefreq: "monthly",
      alternates: [
        { hreflang: "en", href: `${origin}/guides` },
        { hreflang: "ar", href: `${origin}/ar/guides` },
        { hreflang: "x-default", href: `${origin}/guides` }
      ]
    }
  ];

  for (const slug of Object.keys(SERVICE_PAGES)) {
    const enUrl = `${origin}/services/${slug}`;
    const arUrl = `${origin}/ar/services/${slug}`;
    const alternates = [
      { hreflang: "en", href: enUrl },
      { hreflang: "ar", href: arUrl },
      { hreflang: "x-default", href: enUrl }
    ];
    entries.push({ loc: enUrl, priority: "0.9", changefreq: "monthly", alternates });
    entries.push({ loc: arUrl, priority: "0.9", changefreq: "monthly", alternates });
  }

  const urlNodes = entries
    .map((entry) => {
      const altTags = entry.alternates
        .map(
          (a) =>
            `    <xhtml:link rel="alternate" hreflang="${esc(a.hreflang)}" href="${esc(a.href)}" />`
        )
        .join("\n");
      return `  <url>\n    <loc>${esc(entry.loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n${altTags}\n  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urlNodes}\n</urlset>\n`;
}

function buildOrgNode(origin) {
  return {
    "@type": "MedicalOrganization",
    "@id": `${origin}/#organization`,
    name: "REMEDOVA Medical Services",
    alternateName: "ريميدوفا للخدمات الطبية المتكاملة",
    url: `${origin}/`,
    logo: `${origin}/assets/logo/remedova-logo.png`,
    image: `${origin}/assets/logo/remedova-og.jpg`,
    description:
      "International-standard corporate healthcare provider specializing in sports medicine, tournament medical coverage, occupational health for construction and oil & gas sites, hotel & tourism medical clinics, and turnkey clinic management.",
    telephone: "+201207878554",
    email: "recovery.clinics2@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nasr City",
      addressRegion: "Cairo",
      addressCountry: "EG"
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+201207878554",
        contactType: "customer service",
        email: "recovery.clinics2@gmail.com",
        areaServed: "EG",
        availableLanguage: ["Arabic", "English"]
      }
    ],
    areaServed: {
      "@type": "Country",
      name: "Egypt"
    },
    availableLanguage: [
      "Arabic",
      "English",
      "German",
      "French",
      "Spanish",
      "Russian",
      "Polish",
      "Italian",
      "Czech"
    ],
    medicalSpecialty: ["SportsMedicine", "OccupationalMedicine", "Emergency"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "REMEDOVA Medical Divisions",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Sports Medicine Services", url: `${origin}/services/sports-medicine` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Medical Event Coverage", url: `${origin}/services/event-coverage` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Occupational Healthcare (Construction & Oil & Gas)", url: `${origin}/services/occupational-healthcare` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Hotel & Tourism Healthcare", url: `${origin}/services/hotel-tourism-healthcare` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Medical Clinic Management", url: `${origin}/services/clinic-management` } }
      ]
    }
  };
}

function replaceMetaBlock(html, { lang, title, description, canonicalUrl, ogImageUrl, alternates, jsonLd }) {
  const dir = lang === "ar" ? "rtl" : "ltr";
  const locale = OG_LOCALES[lang] || "en_US";
  const altLocales = Object.values(OG_LOCALES).filter((l) => l !== locale);
  const robots = "index, follow, max-image-preview:large, max-snippet:-1";

  const seoHead = [
    `<meta name="description" content="${esc(description)}">`,
    `<title>${esc(title)}</title>`,
    `<meta name="robots" content="${robots}">`,
    `<link rel="canonical" href="${esc(canonicalUrl)}">`,
    `<meta name="theme-color" content="#102B4E">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="REMEDOVA Medical Services">`,
    `<meta property="og:url" content="${esc(canonicalUrl)}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    `<meta property="og:image" content="${esc(ogImageUrl)}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:locale" content="${esc(locale)}">`,
    ...altLocales.map((l) => `<meta property="og:locale:alternate" content="${esc(l)}">`),
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(title)}">`,
    `<meta name="twitter:description" content="${esc(description)}">`,
    `<meta name="twitter:image" content="${esc(ogImageUrl)}">`,
    ...alternates.map(
      (a) => `<link rel="alternate" hreflang="${esc(a.hreflang)}" href="${esc(a.href)}">`
    ),
    `<script type="application/ld+json">${safeJsonLd(jsonLd)}</script>`
  ].join("\n  ");

  let out = html.replace(/<html\s+lang="[^"]*"\s+dir="[^"]*">/i, `<html lang="${esc(lang)}" dir="${dir}">`);
  out = out.replace(/<!--\s*SEO_START\s*-->[\s\S]*?<!--\s*SEO_END\s*-->/, `<!-- SEO_START -->\n  ${seoHead}\n  <!-- SEO_END -->`);
  return out;
}

export function injectHomeSeo(html, origin, lang = "ar") {
  const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : "ar";
  const meta = HOME_META[safeLang] || HOME_META.ar;
  const canonicalUrl = safeLang === "en" ? `${origin}/en` : safeLang === "ar" ? `${origin}/` : `${origin}/?lang=${safeLang}`;
  const alternates = [
    { hreflang: "ar", href: `${origin}/` },
    { hreflang: "en", href: `${origin}/en` },
    ...SUPPORTED_LANGS.filter((l) => l !== "ar" && l !== "en").map((l) => ({
      hreflang: l,
      href: `${origin}/?lang=${l}`
    })),
    { hreflang: "x-default", href: `${origin}/` }
  ];

  const faqSource = safeLang === "ar" ? HOME_META.ar.faqs : HOME_META.en.faqs;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrgNode(origin),
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: `${origin}/`,
        name: "REMEDOVA Medical Services",
        inLanguage: SUPPORTED_LANGS,
        publisher: { "@id": `${origin}/#organization` }
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: faqSource.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a
          }
        }))
      }
    ]
  };

  let rendered = replaceMetaBlock(html, {
    lang: safeLang,
    title: meta.title,
    description: meta.description,
    canonicalUrl,
    ogImageUrl: `${origin}/assets/logo/remedova-og.jpg`,
    alternates,
    jsonLd
  });

  if (safeLang !== "ar") {
    const enFaqs = HOME_META.en.faqs
      .map(
        (f) => `<details class="faq-item">
            <summary class="faq-item__q">${esc(f.q)}</summary>
            <p class="faq-item__a">${esc(f.a)}</p>
          </details>`
      )
      .join("\n          ");
    rendered = rendered.replace(
      /<section class="section" id="faq">[\s\S]*?<\/section>/,
      `<section class="section" id="faq">
      <div class="container seo-faq-wrap">
        <header class="section-header reveal">
          <span class="section-badge">FAQ</span>
          <h2 class="section-title">${esc(HOME_META.en.faqHeading)}</h2>
          <p class="section-subtitle">${esc(HOME_META.en.faqSub)}</p>
        </header>
        <div class="faq-list">
          ${enFaqs}
        </div>
      </div>
    </section>`
    );
  }

  return rendered;
}

export function injectRequestSeo(html, origin, lang = "en") {
  const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
  const meta = safeLang === "ar" ? REQUEST_META.ar : REQUEST_META.en;
  const canonicalUrl = safeLang === "ar" ? `${origin}/ar/request` : `${origin}/request.html`;
  const homeUrl = safeLang === "ar" ? `${origin}/` : `${origin}/en`;
  const alternates = [
    { hreflang: "en", href: `${origin}/request.html` },
    { hreflang: "ar", href: `${origin}/ar/request` },
    { hreflang: "x-default", href: `${origin}/request.html` }
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrgNode(origin),
      {
        "@type": "ContactPage",
        "@id": `${canonicalUrl}#contactpage`,
        url: canonicalUrl,
        name: meta.title,
        description: meta.description,
        inLanguage: safeLang,
        isPartOf: { "@id": `${origin}/#website` }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: safeLang === "ar" ? "الرئيسية" : "Home", item: homeUrl },
          { "@type": "ListItem", position: 2, name: safeLang === "ar" ? "طلب خدمة" : "Request a Service", item: canonicalUrl }
        ]
      }
    ]
  };

  const rendered = replaceMetaBlock(html, {
    lang: safeLang,
    title: meta.title,
    description: meta.description,
    canonicalUrl,
    ogImageUrl: `${origin}/assets/logo/remedova-og.jpg`,
    alternates,
    jsonLd
  });

  if (safeLang === "ar") {
    return rendered
      .replaceAll('href="css/', 'href="/css/')
      .replaceAll('src="js/', 'src="/js/')
      .replaceAll('src="assets/', 'src="/assets/')
      .replaceAll('href="assets/', 'href="/assets/')
      .replaceAll('href="index.html', 'href="/')
      .replaceAll('href="request.html', 'href="/ar/request')
      .replaceAll('href="account.html"', 'href="/account.html"')
      .replaceAll('href="admin.html"', 'href="/admin.html"');
  }

  return rendered;
}

function renderSharedShell({
  lang,
  title,
  description,
  canonicalUrl,
  alternates,
  jsonLd,
  bodyContent,
  activeNav = "services",
  ogImagePath = "assets/logo/remedova-og.jpg",
  switchLangUrl
}) {
  const isAr = lang === "ar";
  const dir = isAr ? "rtl" : "ltr";
  const homeHref = isAr ? "/" : "/en";
  const reqHref = isAr ? "/ar/request" : "/request.html";
  const guidesHref = isAr ? "/ar/guides" : "/guides";
  const svcBase = isAr ? "/ar/services" : "/services";
  const ogImageUrl = `${canonicalUrl.split("/").slice(0, 3).join("/")}/${ogImagePath}`;

  const altTags = alternates
    .map((a) => `<link rel="alternate" hreflang="${esc(a.hreflang)}" href="${esc(a.href)}">`)
    .join("\n  ");

  return `<!DOCTYPE html>
<html lang="${esc(lang)}" dir="${dir}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${esc(description)}">
  <title>${esc(title)}</title>
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <link rel="canonical" href="${esc(canonicalUrl)}">
  <meta name="theme-color" content="#102B4E">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/logo/favicon-32.png">
  <link rel="icon" type="image/png" sizes="64x64" href="/assets/logo/favicon-64.png">
  <link rel="apple-touch-icon" href="/assets/logo/apple-touch-icon.png">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="REMEDOVA Medical Services">
  <meta property="og:url" content="${esc(canonicalUrl)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${esc(ogImageUrl)}">
  <meta property="og:locale" content="${isAr ? "ar_EG" : "en_US"}">
  <meta property="og:locale:alternate" content="${isAr ? "en_US" : "ar_EG"}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(ogImageUrl)}">
  ${altTags}
  <script type="application/ld+json">${safeJsonLd(jsonLd)}</script>
  <link rel="stylesheet" href="/css/styles.css">
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-5MF2V3LCV1"></script>
  <script src="/js/analytics.js" defer></script>
</head>
<body class="seo-page">
  <header class="site-header" id="siteHeader">
    <div class="container navbar">
      <a href="${homeHref}" class="brand" aria-label="REMEDOVA Medical Services">
        <img class="brand__mark" src="/assets/logo/remedova-mark.webp" alt="" width="59" height="54">
        <span class="brand__text">
          <span class="brand__name">REMEDOVA</span>
          <span class="brand__tagline">${isAr ? "للخدمات الطبية" : "MEDICAL SERVICES"}</span>
        </span>
      </a>
      <nav aria-label="Main Navigation">
        <ul class="nav-menu" id="navMenu">
          <li><a href="${homeHref}" class="nav-link">${isAr ? "الرئيسية" : "Home"}</a></li>
          <li><a href="${homeHref}#services" class="nav-link${activeNav === "services" ? " is-active" : ""}">${isAr ? "الخدمات الطبية" : "Services"}</a></li>
          <li><a href="${guidesHref}" class="nav-link${activeNav === "guides" ? " is-active" : ""}">${isAr ? "الأدلة الطبية" : "Guides"}</a></li>
          <li><a href="${reqHref}" class="nav-link">${isAr ? "طلب خدمة" : "Request Service"}</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <a href="${esc(switchLangUrl)}" class="nav-auth-link">${isAr ? "English" : "العربية"}</a>
        <a href="${reqHref}" class="btn btn--primary btn--sm">${isAr ? "احجز استشارتك" : "Request Quote"}</a>
      </div>
    </div>
  </header>

  <main>${bodyContent}</main>

  <footer class="site-footer" id="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="${homeHref}" class="footer-logo" aria-label="REMEDOVA Medical Services">
            <img src="/assets/logo/remedova-logo.webp" alt="REMEDOVA Medical Services" width="230" height="194" loading="lazy">
          </a>
          <p class="footer-brand__desc">${
            isAr
              ? "شركة متخصصة في الخدمات الطبية الرياضية، وتأمين البطولات، والطب المهني للمواقع الإنشائية والبترولية، والعيادات الفندقية والسياحية."
              : "Specialized corporate healthcare provider delivering Sports Medicine, Event Coverage, Industrial & Petroleum Medical Services, and Hotel & Tourism Clinics."
          }</p>
        </div>
        <div>
          <h3 class="footer-title">${isAr ? "روابط سريعة" : "Quick Links"}</h3>
          <ul class="footer-links">
            <li><a href="${homeHref}">${isAr ? "الرئيسية" : "Home"}</a></li>
            <li><a href="${guidesHref}">${isAr ? "الأدلة الطبية" : "Medical Guides"}</a></li>
            <li><a href="${reqHref}">${isAr ? "طلب خدمة" : "Request a Service"}</a></li>
            <li><a href="/account.html">${isAr ? "بوابة العملاء" : "Client Portal"}</a></li>
          </ul>
        </div>
        <div>
          <h3 class="footer-title">${isAr ? "القطاعات الطبية" : "Medical Divisions"}</h3>
          <ul class="footer-links">
            <li><a href="${svcBase}/sports-medicine">${isAr ? "الطب الرياضي" : "Sports Medicine"}</a></li>
            <li><a href="${svcBase}/event-coverage">${isAr ? "تأمين البطولات" : "Event Coverage"}</a></li>
            <li><a href="${svcBase}/occupational-healthcare">${isAr ? "الطب المهني" : "Occupational Health"}</a></li>
            <li><a href="${svcBase}/hotel-tourism-healthcare">${isAr ? "الفنادق والسياحة" : "Hotel & Tourism"}</a></li>
            <li><a href="${svcBase}/clinic-management">${isAr ? "إدارة العيادات" : "Clinic Management"}</a></li>
          </ul>
        </div>
        <div>
          <h3 class="footer-title">${isAr ? "التواصل المباشر" : "Direct Contact"}</h3>
          <ul class="footer-links">
            <li><a href="tel:+201207878554">+20 120 787 8554</a></li>
            <li><a href="https://wa.me/201207878554" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a href="mailto:recovery.clinics2@gmail.com">recovery.clinics2@gmail.com</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>${isAr ? "© 2026 ريميدوفا للخدمات الطبية المتكاملة. جميع الحقوق محفوظة." : "© 2026 REMEDOVA Integrated Medical Services. All rights reserved."}</span>
        <span>${isAr ? "مدينة نصر، القاهرة، مصر" : "Nasr City, Cairo, Egypt"}</span>
      </div>
    </div>
  </footer>

  <script src="/js/translations.js"></script>
  <script src="/js/chatbot.js" defer></script>
</body>
</html>`;
}

export function renderServicePage({ slug, lang, origin }) {
  const entry = SERVICE_PAGES[slug];
  if (!entry) return null;
  const isAr = lang === "ar";
  const content = isAr ? entry.ar : entry.en;
  const enUrl = `${origin}/services/${slug}`;
  const arUrl = `${origin}/ar/services/${slug}`;
  const canonicalUrl = isAr ? arUrl : enUrl;
  const homeUrl = isAr ? `${origin}/` : `${origin}/en`;
  const reqUrl = `${isAr ? "/ar/request" : "/request.html"}?service=${encodeURIComponent(entry.requestParam)}`;
  const svcBase = isAr ? "/ar/services" : "/services";

  const alternates = [
    { hreflang: "en", href: enUrl },
    { hreflang: "ar", href: arUrl },
    { hreflang: "x-default", href: enUrl }
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrgNode(origin),
      {
        "@type": "Service",
        "@id": `${canonicalUrl}#service`,
        name: content.h1,
        description: content.description,
        serviceType: content.h1,
        url: canonicalUrl,
        image: `${origin}/${entry.image}`,
        areaServed: { "@type": "Country", name: "Egypt" },
        provider: { "@id": `${origin}/#organization` }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: isAr ? "الرئيسية" : "Home", item: homeUrl },
          { "@type": "ListItem", position: 2, name: isAr ? "الخدمات الطبية" : "Medical Services", item: `${homeUrl}#services` },
          { "@type": "ListItem", position: 3, name: content.h1, item: canonicalUrl }
        ]
      },
      {
        "@type": "FAQPage",
        mainEntity: content.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a }
        }))
      }
    ]
  };

  const siblingCards = Object.entries(SERVICE_PAGES)
    .filter(([k]) => k !== slug)
    .map(([k, val]) => {
      const c = isAr ? val.ar : val.en;
      return `<a class="seo-sibling-card" href="${svcBase}/${k}">
        <strong>${esc(c.h1)}</strong>
        <span>${isAr ? "استعرض التفاصيل ←" : "Explore details →"}</span>
      </a>`;
    })
    .join("");

  const bodyContent = `
    <section class="request-hero seo-hero">
      <div class="container seo-hero__grid">
        <div>
          <nav class="request-breadcrumb" aria-label="Breadcrumb">
            <a href="${isAr ? "/" : "/en"}">${isAr ? "الرئيسية" : "Home"}</a>
            <span aria-hidden="true">/</span>
            <a href="${isAr ? "/#services" : "/en#services"}">${isAr ? "الخدمات الطبية" : "Medical Services"}</a>
            <span aria-hidden="true">/</span>
            <span>${esc(content.eyebrow)}</span>
          </nav>
          <span class="hero__eyebrow">${esc(content.eyebrow)}</span>
          <h1 class="request-hero__title">${esc(content.h1)}</h1>
          <p class="request-hero__desc">${esc(content.lead)}</p>
          <div class="seo-hero__actions">
            <a href="${esc(reqUrl)}" class="btn btn--primary">${isAr ? "اطلب هذه الخدمة الآن" : "Request This Service"}</a>
            <a href="${isAr ? "/ar/guides" : "/guides"}" class="btn btn--outline-white">${isAr ? "الأدلة الطبية" : "Read Safety Guides"}</a>
          </div>
        </div>
        <div class="seo-hero__media">
          <img src="/${esc(entry.image)}" alt="${esc(content.imageAlt)}" width="${entry.imageWidth}" height="${entry.imageHeight}">
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <header class="section-header">
          <h2 class="section-title">${esc(content.highlightsTitle)}</h2>
        </header>
        <div class="seo-feature-grid">
          ${content.highlights
            .map(
              (item) => `<article class="seo-feature-card">
                <h3>${esc(item.heading)}</h3>
                <p>${esc(item.text)}</p>
              </article>`
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section section--gray">
      <div class="container seo-faq-wrap">
        <h2 class="section-title">${isAr ? "الأسئلة الشائعة" : "Frequently Asked Questions"}</h2>
        <div class="faq-list">
          ${content.faqs
            .map(
              (f) => `<details class="faq-item" open>
                <summary class="faq-item__q">${esc(f.q)}</summary>
                <p class="faq-item__a">${esc(f.a)}</p>
              </details>`
            )
            .join("")}
        </div>
        <div class="seo-cta-strip">
          <div>
            <h3>${isAr ? "هل تحتاج إلى خطة تشغيل طبية مخصصة؟" : "Need a tailored medical coverage plan?"}</h3>
            <p>${isAr ? "شارك تفاصيل موقعك أو بطولتك لإعداد عرض مؤسسي مناسب." : "Share your venue, site location, or roster size for a customized corporate proposal."}</p>
          </div>
          <a href="${esc(reqUrl)}" class="btn btn--primary">${isAr ? "قدّم طلبك" : "Submit Request"}</a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title">${isAr ? "قطاعات طبية أخرى" : "Explore Other Medical Divisions"}</h2>
        <div class="seo-sibling-grid">${siblingCards}</div>
      </div>
    </section>`;

  return renderSharedShell({
    lang: isAr ? "ar" : "en",
    title: content.title,
    description: content.description,
    canonicalUrl,
    alternates,
    jsonLd,
    bodyContent,
    activeNav: "services",
    ogImagePath: entry.image,
    switchLangUrl: isAr ? `/services/${slug}` : `/ar/services/${slug}`
  });
}

export function renderGuidesPage({ lang, origin }) {
  const isAr = lang === "ar";
  const content = isAr ? GUIDES_CONTENT.ar : GUIDES_CONTENT.en;
  const enUrl = `${origin}/guides`;
  const arUrl = `${origin}/ar/guides`;
  const canonicalUrl = isAr ? arUrl : enUrl;
  const homeUrl = isAr ? `${origin}/` : `${origin}/en`;

  const alternates = [
    { hreflang: "en", href: enUrl },
    { hreflang: "ar", href: arUrl },
    { hreflang: "x-default", href: enUrl }
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrgNode(origin),
      {
        "@type": "CollectionPage",
        "@id": `${canonicalUrl}#collection`,
        url: canonicalUrl,
        name: content.title,
        description: content.description,
        inLanguage: isAr ? "ar" : "en"
      },
      ...content.articles.map((art) => ({
        "@type": "Article",
        headline: art.title,
        description: art.excerpt,
        inLanguage: isAr ? "ar" : "en",
        author: { "@id": `${origin}/#organization` },
        publisher: { "@id": `${origin}/#organization` },
        mainEntityOfPage: `${canonicalUrl}#${art.id}`
      })),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: isAr ? "الرئيسية" : "Home", item: homeUrl },
          { "@type": "ListItem", position: 2, name: isAr ? "الأدلة الطبية" : "Medical Guides", item: canonicalUrl }
        ]
      }
    ]
  };

  const bodyContent = `
    <section class="request-hero seo-hero">
      <div class="container">
        <nav class="request-breadcrumb" aria-label="Breadcrumb">
          <a href="${isAr ? "/" : "/en"}">${isAr ? "الرئيسية" : "Home"}</a>
          <span aria-hidden="true">/</span>
          <span>${isAr ? "الأدلة الطبية" : "Medical Guides"}</span>
        </nav>
        <span class="hero__eyebrow">${esc(content.eyebrow)}</span>
        <h1 class="request-hero__title">${esc(content.h1)}</h1>
        <p class="request-hero__desc">${esc(content.lead)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="seo-articles-stack">
          ${content.articles
            .map(
              (art) => `<article class="seo-article-card" id="${esc(art.id)}">
                <div class="seo-article-card__meta">
                  <span class="section-badge">${esc(art.category)}</span>
                  <span>${esc(art.readTime)}</span>
                </div>
                <h2>${esc(art.title)}</h2>
                <p class="seo-article-card__excerpt">${esc(art.excerpt)}</p>
                ${art.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
                <div class="seo-article-card__footer">
                  <a href="${esc(art.link)}" class="btn btn--outline-medical btn--sm">${esc(art.linkLabel)}</a>
                </div>
              </article>`
            )
            .join("")}
        </div>
        <aside class="seo-disclaimer" role="note">${esc(content.disclaimer)}</aside>
      </div>
    </section>

    <section class="section section--gray">
      <div class="container">
        <h2 class="section-title">${esc(content.tipsHeading)}</h2>
        <div class="seo-feature-grid">
          ${content.tips
            .map(
              (t) => `<article class="seo-feature-card">
                <span class="seo-tip-num">${esc(t.num)}</span>
                <h3>${esc(t.title)}</h3>
                <p>${esc(t.text)}</p>
              </article>`
            )
            .join("")}
        </div>
      </div>
    </section>`;

  return renderSharedShell({
    lang: isAr ? "ar" : "en",
    title: content.title,
    description: content.description,
    canonicalUrl,
    alternates,
    jsonLd,
    bodyContent,
    activeNav: "guides",
    switchLangUrl: isAr ? "/guides" : "/ar/guides"
  });
}

export function render404Page(origin) {
  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page Not Found | REMEDOVA</title>
  <meta name="robots" content="noindex, nofollow">
  <meta name="theme-color" content="#102B4E">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/logo/favicon-32.png">
  <link rel="stylesheet" href="/css/styles.css">
</head>
<body class="seo-page">
  <main class="notfound-shell">
    <div class="notfound-card">
      <img src="/assets/logo/remedova-mark.webp" alt="REMEDOVA" width="59" height="54">
      <span class="section-badge">404</span>
      <h1>Page Not Found</h1>
      <p>The page you requested does not exist or has moved. Use the links below to return to REMEDOVA Medical Services.</p>
      <div class="notfound-actions">
        <a href="${esc(origin)}/" class="btn btn--primary">الرئيسية (Arabic)</a>
        <a href="${esc(origin)}/en" class="btn btn--outline-medical">English Home</a>
        <a href="${esc(origin)}/request.html" class="btn btn--outline-medical">Request a Service</a>
      </div>
    </div>
  </main>
</body>
</html>`;
}
