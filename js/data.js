/**
 * Modular Data Store for Medical Education (Videos, Articles, Tips, Awareness).
 *
 * Company introduction videos are self-hosted in assets/videos.
 * Simply add a new object to `window.DEFAULT_EDUCATION_VIDEOS` below with:
 * - id: unique string
 * - category: { ar: "...", en: "..." }
 * - duration: "05:30"
 * - title: { ar: "...", en: "..." }
 * - description: { ar: "...", en: "..." }
 */

window.DEFAULT_EDUCATION_VIDEOS = [
  { id: "intro-company", src: "assets/videos/company-introduction.mp4", poster: "assets/images/hero-medical.jpg", category: { ar: "التعريف بالشركة", en: "Company Introduction" }, duration: "00:12", title: { ar: "REMEDOVA – نبذة عن الشركة", en: "Meet REMEDOVA" }, description: { ar: "تعرفوا على رؤيتنا في تقديم خدمات الرعاية الطبية المتكاملة، من خلال فرق مؤهلة وحلول مصممة لتلبية احتياجات المؤسسات والأفراد.", en: "Discover our approach to integrated medical care, delivered by qualified teams and solutions tailored to organizations and individuals." } },
  { id: "intro-sports", src: "assets/videos/sports-medicine-intro.mp4", poster: "assets/images/sports-medicine.webp", category: { ar: "الطب الرياضي", en: "Sports Medicine" }, duration: "00:12", title: { ar: "خدمات الطب الرياضي", en: "Sports Medicine Services" }, description: { ar: "الفحوصات الطبية للرياضيين، والوقاية من الإصابات، والرعاية الطبية داخل الملاعب وخارجها.", en: "Athlete medical screening, injury prevention, and responsive medical care on and off the field." } },
  { id: "intro-occupational", src: "assets/videos/occupational-health-intro.mp4", poster: "assets/images/industrial-medical.jpg", category: { ar: "الطب المهني", en: "Occupational Healthcare" }, duration: "00:12", title: { ar: "الرعاية الصحية المهنية", en: "Occupational Healthcare" }, description: { ar: "حلول الرعاية الصحية للعاملين والمواقع الصناعية والإنشائية، تشمل العيادات الميدانية والاستعداد للطوارئ.", en: "Healthcare solutions for industrial and construction workforces, including site clinics and emergency readiness." } },
  { id: "intro-events", src: "assets/videos/medical-events-intro.mp4", poster: "assets/images/sports-events.jpg", category: { ar: "التغطية الطبية للفعاليات", en: "Medical Event Coverage" }, duration: "00:12", title: { ar: "التأمين الطبي للبطولات والفعاليات", en: "Sports & Event Medical Coverage" }, description: { ar: "تغطية طبية منظمة للبطولات والفعاليات، مع فرق جاهزة للتعامل مع الحالات الطارئة وفق خطط واضحة.", en: "Structured medical coverage for tournaments and events, with teams prepared to respond under clear action plans." } },
  { id: "intro-tourism", src: "assets/videos/hotel-tourism-care-intro.mp4", poster: "assets/images/tourism-medical.jpg", category: { ar: "الرعاية الطبية للفنادق والسياحة", en: "Hotel & Tourism Healthcare" }, duration: "00:12", title: { ar: "الرعاية الطبية للفنادق والسياحة", en: "Hotel & Tourism Healthcare" }, description: { ar: "خدمات طبية داعمة للفنادق والمنتجعات، لتوفير رعاية سريعة ومنظمة للنزلاء والزوار.", en: "Responsive, coordinated medical support for hotels and resorts, helping care for guests and visitors." } }
];

window.EDUCATION_ARTICLES = [
  {
    id: "art-1",
    category: { ar: "الطب الرياضي", en: "Sports Medicine" },
    readTime: { ar: "4 دقائق قراءة", en: "4 min read" },
    title: {
      ar: "دليل الفحص الطبي الدوري للاعبي كرة القدم قبل بداية الموسم",
      en: "Pre-Season Medical Screening Guide for Football Clubs"
    },
    excerpt: {
      ar: "تعرف على الفحوصات القلبية والعضلية والمخبرية الأساسية التي تضمن جاهزية اللاعبين بأمان.",
      en: "Explore essential cardiac, orthopedic, and laboratory evaluations that verify player readiness safely."
    },
    content: {
      ar: [
        "يمثل الفحص الطبي قبل المشاركة الرياضية (Pre-Participation Screening) حجر الأساس في منظومة الطب الرياضي الحديث داخل الأندية والأكاديميات.",
        "يشمل البروتوكول مراجعة التاريخ الطبي والعائلي للاعب، والفحص السريري الدقيق للجهاز الدوري والتنفسي، وتخطيط القلب الكهربائي (ECG)، وتقييم المفاصل والعضلات لاكتشاف أي نقاط ضعف قبل بدء الأحمال التدريبية العالية.",
        "يساعد هذا التقييم المبكر الأجهزة الفنية والطبية على وضع برامج أحمال تدريبية مخصصة لكل لاعب وتقليل احتمالية الإصابات المتكررة خلال الموسم."
      ],
      en: [
        "Pre-participation medical screening is the cornerstone of modern sports medicine inside professional football clubs and academies.",
        "A structured assessment reviews personal and family medical history, cardiopulmonary physical exams, resting ECG evaluation, and musculoskeletal stability before high-intensity training begins.",
        "Early identification of risk factors empowers coaching and medical staff to tailor conditioning workloads and significantly reduce preventable season-interrupting injuries."
      ]
    }
  },
  {
    id: "art-2",
    category: { ar: "الطب المهني", en: "Occupational Health" },
    readTime: { ar: "5 دقائق قراءة", en: "5 min read" },
    title: {
      ar: "أساسيات الجاهزية الطبية في المواقع الإنشائية والبترولية النائية",
      en: "Medical Readiness Essentials at Remote Oilfield & Construction Sites"
    },
    excerpt: {
      ar: "معايير تشغيل عيادات المواقع وخطط الإخلاء الطبي الطارئ لحماية فرق العمل الهندسية.",
      en: "Key standards for operating compliant site clinics and emergency evacuation plans for industrial crews."
    },
    content: {
      ar: [
        "تتطلب المشروعات الإنشائية والبترولية بيئة طبية وقائية متكاملة نظراً لطبيعة الأعمال الميدانية والعمل في ظروف مناخية أو جغرافية صعبة.",
        "تشمل المنظومة فحوصات اللياقة المهنية قبل التعيين، والتثقيف حول مخاطر الإجهاد الحراري والضوضاء، وتوفير أطقم طبية مقيمة مع تجهيزات إسعافية متوافقة مع اشتراطات السلامة المهنية.",
        "كما يضمن وجود مسار إحالة واضح وموثق مع أقرب المستشفيات المعتمدة سرعة التعامل مع أي طارئ مهني دون تأخير."
      ],
      en: [
        "Construction and petroleum projects require specialized occupational medical infrastructure due to demanding operational environments and remote locations.",
        "Effective site programs combine pre-employment fitness-for-duty screenings, heat-stress and hazard prevention, and resident medical teams equipped according to HSE licensing standards.",
        "Having pre-established emergency referral pathways with accredited regional hospitals ensures rapid stabilization and safe transfer whenever urgent care is needed."
      ]
    }
  },
  {
    id: "art-3",
    category: { ar: "السياحة العلاجية والفندقية", en: "Hotel & Travel Care" },
    readTime: { ar: "3 دقائق قراءة", en: "3 min read" },
    title: {
      ar: "دور العيادات الفندقية في تعزيز ثقة السائح وجودة الضيافة",
      en: "How In-Hotel Medical Clinics Elevate Guest Safety & Hospitality"
    },
    excerpt: {
      ar: "كيف توفر العيادة الفندقية رعاية فورية متعددة اللغات وتنسيقاً طبياً سلساً للزوار الدوليين.",
      en: "How on-site resort clinics deliver prompt, multilingual care and seamless hospital coordination for travelers."
    },
    content: {
      ar: [
        "يبحث السائح الأجنبي والمسافر الدولي دائماً عن الإقامة في منشآت تضمن له الأمان الصحي السريع دون تعقيدات لغوية أو إدارية.",
        "وجود عيادة طبية مرخصة داخل الفندق بطاقم طبي مؤهل يتيح التعامل الفوري مع الحالات البسيطة والطارئة مثل الإجهاد الحراري، أو الحساسية، أو الإصابات الطفيفة.",
        "وفي الحالات التي تستدعي رعاية متقدمة، يتولى الفريق الطبي التنسيق المباشر مع المستشفيات وشركات التأمين الطبي لضمان تجربة آمنة ومريحة للنزيل."
      ],
      en: [
        "International travelers increasingly choose hotels and resorts that provide reliable, accessible medical reassurance throughout their stay.",
        "An on-site hotel clinic staffed by qualified multilingual practitioners handles routine consultations, dehydration, minor injuries, and acute symptoms promptly within the property.",
        "When specialized hospital care is required, our medical team coordinates directly with accredited hospitals and travel insurers for seamless continuity of care."
      ]
    }
  }
];

window.HEALTH_TIPS = [
  {
    num: "01",
    title: { ar: "الترطيب المستمر قبل وأثناء النشاط", en: "Consistent Hydration Before & During Activity" },
    text: {
      ar: "شرب الماء بانتظام يعوض السوائل والأملاح المفقودة ويحمي الرياضيين والعاملين في المواقع المكشوفة من الإجهاد الحراري.",
      en: "Regular fluid and electrolyte intake protects athletes and outdoor industrial crews against heat exhaustion and fatigue."
    }
  },
  {
    num: "02",
    title: { ar: "الإحماء التدريجي قبل المباريات", en: "Structured Warm-Up Before Matches" },
    text: {
      ar: "تخصيص 15 دقيقة للإحماء الحركي يقلل بدرجة كبيرة من تمزقات العضلات والتواءات المفاصل.",
      en: "Dedicating 15 minutes to dynamic warm-ups significantly reduces muscle strains and joint sprains."
    }
  },
  {
    num: "03",
    title: { ar: "الفحص الدوري للضغط واللياقة المهنية", en: "Periodic Blood Pressure & Occupational Checks" },
    text: {
      ar: "المتابعة الطبية المنتظمة تكشف المؤشرات الصحية مبكراً وتحافظ على سلامة العاملين في مواقع المشروعات.",
      en: "Routine preventive screenings catch health indicators early and safeguard workforce wellbeing on industrial sites."
    }
  },
  {
    num: "04",
    title: { ar: "مراجعة الطبيب فور ظهور أعراض السفر", en: "Early Consultation During Travel" },
    text: {
      ar: "ينصح السياح بمراجعة عيادة الفندق مبكراً عند الشعور بالإرهاق الشديد أو اضطرابات المعدة لتلقي الرعاية السريعة.",
      en: "Hotel guests should consult the on-site medical clinic early for acute dehydration, fever, or travel-related symptoms."
    }
  }
];

window.AWARENESS_CONTENT = [
  {
    tag: { ar: "توعية الملاعب", en: "Stadium Safety" },
    title: { ar: "خطة الطوارئ الطبية للبطولات والفعاليات الجماهيرية", en: "Emergency Medical Action Plan for Tournaments" },
    excerpt: {
      ar: "يجب توزيع نقاط الإسعافات الأولية بوضوح وتحديد مسارات إخلاء خالية لسيارات الإسعاف قبل انطلاق أي مباراة.",
      en: "First-aid posts must be clearly signposted with unobstructed ambulance access corridors prior to kickoff."
    }
  },
  {
    tag: { ar: "السلامة المهنية HSE", en: "Industrial HSE" },
    title: { ar: "الوقاية من الإجهاد الحراري في مواقع الإنشاءات والبترول", en: "Heat Stress Prevention in Oilfield & Construction Sites" },
    excerpt: {
      ar: "تطبيق فترات الراحة المظللة وفحص العلامات الحيوية للعاملين في الأجواء الحارة يمنع المضاعفات الطارئة.",
      en: "Scheduled shaded rest breaks and vital-sign monitoring in high-temperature zones prevent heat emergencies."
    }
  },
  {
    tag: { ar: "سلامة المسافرين", en: "Traveler Health" },
    title: { ar: "إرشادات طبية للسياح في المنتجعات الساحلية", en: "Health Guidelines for Guests at Coastal Resorts" },
    excerpt: {
      ar: "تجنب التعرض المباشر للشمس وقت الذروة والحفاظ على شرب المياه المعدنية المعبأة وتوفر رقم عيادة الفندق.",
      en: "Avoid peak midday sun exposure, stay hydrated with sealed drinking water, and keep the hotel clinic contact handy."
    }
  }
];