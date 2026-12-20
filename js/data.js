/**
 * Modular Data Store for Medical Education (Videos, Articles, Tips, Awareness).
 * Supports 9 languages: ar, en, de, fr, es, ru, pl, it, cs.
 */

window.DEFAULT_EDUCATION_VIDEOS = [
  {
    id: "intro-company",
    src: "assets/videos/company-introduction.mp4",
    poster: "assets/images/hero_medical_branded_1796154729234.jpg",
    category: {
      ar: "التعريف بالشركة",
      en: "Company Introduction",
      de: "Unternehmensporträt",
      fr: "Présentation de l'entreprise",
      es: "Presentación corporativa",
      ru: "О компании",
      pl: "Prezentacja firmy",
      it: "Presentazione aziendale",
      cs: "Představení společnosti"
    },
    duration: "00:12",
    title: {
      ar: "REMEDOVA – نبذة عن الشركة",
      en: "Meet REMEDOVA",
      de: "REMEDOVA im Überblick",
      fr: "Découvrir REMEDOVA",
      es: "Conozca REMEDOVA",
      ru: "Знакомство с REMEDOVA",
      pl: "Poznaj REMEDOVA",
      it: "Scopri REMEDOVA",
      cs: "Poznejte REMEDOVA"
    },
    description: {
      ar: "تعرفوا على رؤيتنا في تقديم خدمات الرعاية الطبية المتكاملة، من خلال فرق مؤهلة وحلول مصممة لتلبية احتياجات المؤسسات والأفراد.",
      en: "Discover our approach to integrated medical care, delivered by qualified teams and solutions tailored to organizations and individuals.",
      de: "Entdecken Sie unseren Ansatz für integrierte medizinische Versorgung mit qualifizierten Teams und maßgeschneiderten Lösungen für Unternehmen und Einrichtungen.",
      fr: "Découvrez notre approche des soins médicaux intégrés, assurée par des équipes qualifiées et des solutions adaptées aux organisations et aux personnes.",
      es: "Descubra nuestro enfoque de atención médica integral, con equipos cualificados y soluciones adaptadas a organizaciones y personas.",
      ru: "Узнайте о нашем подходе к комплексной медицинской помощи, которую оказывают квалифицированные команды по индивидуальным решениям для организаций.",
      pl: "Poznaj nasze podejście do zintegrowanej opieki medycznej, realizowanej przez wykwalifikowane zespoły w ramach rozwiązań dopasowanych do potrzeb instytucji.",
      it: "Scopri il nostro approccio all'assistenza sanitaria integrata, garantito da équipe qualificate e soluzioni su misura per aziende e persone.",
      cs: "Seznamte se s naším přístupem k integrované zdravotní péči, kterou zajišťují kvalifikované týmy a řešení na míru organizacím i jednotlivcům."
    }
  },
  {
    id: "intro-sports",
    src: "assets/videos/sports-medicine-intro.mp4",
    poster: "assets/images/sports-medicine.webp",
    category: {
      ar: "الطب الرياضي",
      en: "Sports Medicine",
      de: "Sportmedizin",
      fr: "Médecine du sport",
      es: "Medicina deportiva",
      ru: "Спортивная медицина",
      pl: "Medycyna sportowa",
      it: "Medicina dello sport",
      cs: "Sportovní medicína"
    },
    duration: "00:12",
    title: {
      ar: "خدمات الطب الرياضي",
      en: "Sports Medicine Services",
      de: "Sportmedizinische Leistungen",
      fr: "Services de médecine du sport",
      es: "Servicios de medicina deportiva",
      ru: "Услуги спортивной медицины",
      pl: "Usługi medycyny sportowej",
      it: "Servizi di medicina dello sport",
      cs: "Služby sportovní medicíny"
    },
    description: {
      ar: "الفحوصات الطبية للرياضيين، والوقاية من الإصابات، والرعاية الطبية داخل الملاعب وخارجها.",
      en: "Athlete medical screening, injury prevention, and responsive medical care on and off the field.",
      de: "Sportärztliche Untersuchungen, Verletzungsprävention und schnelle medizinische Betreuung auf und neben dem Spielfeld.",
      fr: "Bilans médicaux des athlètes, prévention des blessures et suivi médical réactif sur le terrain comme en dehors.",
      es: "Reconocimientos médicos deportivos, prevención de lesiones y atención médica ágil dentro y fuera del campo.",
      ru: "Медицинское обследование спортсменов, профилактика травм и оперативная врачебная помощь на поле и за его пределами.",
      pl: "Badania lekarskie sportowców, profilaktyka urazów oraz szybka opieka medyczna na boisku i poza nim.",
      it: "Screening medico per atleti, prevenzione degli infortuni e assistenza sanitaria tempestiva in campo e fuori.",
      cs: "Lékařské prohlídky sportovců, prevence zranění a pohotová zdravotní péče na hřišti i mimo něj."
    }
  },
  {
    id: "intro-occupational",
    src: "assets/videos/occupational-health-intro.mp4",
    poster: "assets/images/industrial-medical.jpg",
    category: {
      ar: "الطب المهني",
      en: "Occupational Healthcare",
      de: "Arbeitsmedizin",
      fr: "Santé au travail",
      es: "Medicina laboral",
      ru: "Профессиональная медицина",
      pl: "Medycyna pracy",
      it: "Medicina del lavoro",
      cs: "Pracovní lékařství"
    },
    duration: "00:12",
    title: {
      ar: "الرعاية الصحية المهنية",
      en: "Occupational Healthcare",
      de: "Betriebliche Gesundheitsversorgung",
      fr: "Soins de santé au travail",
      es: "Atención médica ocupacional",
      ru: "Охрана здоровья на производстве",
      pl: "Opieka medycyny pracy",
      it: "Assistenza sanitaria aziendale",
      cs: "Pracovnělékařská péče"
    },
    description: {
      ar: "حلول الرعاية الصحية للعاملين والمواقع الصناعية والإنشائية، تشمل العيادات الميدانية والاستعداد للطوارئ.",
      en: "Healthcare solutions for industrial and construction workforces, including site clinics and emergency readiness.",
      de: "Gesundheitslösungen für Industrie- und Baustellenpersonal, einschließlich Standortambulanzen und Notfallbereitschaft.",
      fr: "Solutions médicales pour les équipes industrielles et de chantier, incluant cliniques de site et réponse d'urgence.",
      es: "Soluciones médicas para personal industrial y de construcción, incluyendo clínicas en obra y respuesta ante emergencias.",
      ru: "Медицинские решения для промышленных и строительных объектов, включая полевые здравпункты и экстренную готовность.",
      pl: "Rozwiązania medyczne dla pracowników przemysłu i budownictwa, w tym przychodnie zakładowe i gotowość ratunkową.",
      it: "Soluzioni sanitarie per siti industriali ed edili, comprese cliniche in loco e pronto intervento d'emergenza.",
      cs: "Zdravotnická řešení pro průmyslové provozy a staveniště včetně polních ambulancí a pohotovostní připravenosti."
    }
  },
  {
    id: "intro-events",
    src: "assets/videos/medical-events-intro.mp4",
    poster: "assets/images/sports-events.jpg",
    category: {
      ar: "التغطية الطبية للفعاليات",
      en: "Medical Event Coverage",
      de: "Veranstaltungsmedizin",
      fr: "Couverture médicale d'événements",
      es: "Cobertura médica de eventos",
      ru: "Медицинское сопровождение мероприятий",
      pl: "Zabezpieczenie medyczne wydarzeń",
      it: "Assistenza medica per eventi",
      cs: "Zdravotnické zajištění akcí"
    },
    duration: "00:12",
    title: {
      ar: "التأمين الطبي للبطولات والفعاليات",
      en: "Sports & Event Medical Coverage",
      de: "Medizinische Absicherung für Turniere & Events",
      fr: "Couverture médicale des tournois et événements",
      es: "Cobertura médica para torneos y eventos",
      ru: "Медицинское обеспечение турниров и мероприятий",
      pl: "Zabezpieczenie medyczne turniejów i imprez",
      it: "Copertura sanitaria per tornei ed eventi",
      cs: "Zdravotnické zabezpečení turnajů a akcí"
    },
    description: {
      ar: "تغطية طبية منظمة للبطولات والفعاليات، مع فرق جاهزة للتعامل مع الحالات الطارئة وفق خطط واضحة.",
      en: "Structured medical coverage for tournaments and events, with teams prepared to respond under clear action plans.",
      de: "Strukturierte medizinische Betreuung für Turniere und Großveranstaltungen mit einsatzbereiten Teams und klaren Notfallplänen.",
      fr: "Couverture médicale structurée pour tournois et événements, avec des équipes prêtes à intervenir selon des protocoles précis.",
      es: "Cobertura médica organizada para torneos y eventos, con equipos preparados para actuar según planes de emergencia claros.",
      ru: "Организованное медицинское обеспечение турниров и мероприятий с командами, готовыми действовать по чётким планам реагирования.",
      pl: "Zorganizowane zabezpieczenie medyczne turniejów i wydarzeń z zespołami gotowymi do działania według jasnych procedur.",
      it: "Copertura sanitaria strutturata per tornei ed eventi, con team pronti a intervenire secondo piani operativi chiari.",
      cs: "Strukturované zdravotnické zajištění turnajů a akcí s týmy připravenými zasáhnout podle jasných pohotovostních plánů."
    }
  },
  {
    id: "intro-tourism",
    src: "assets/videos/hotel-tourism-care-intro.mp4",
    poster: "assets/images/tourism-medical.jpg",
    category: {
      ar: "الرعاية الطبية للفنادق والسياحة",
      en: "Hotel & Tourism Healthcare",
      de: "Hotel- & Tourismusmedizin",
      fr: "Santé hôtelière et touristique",
      es: "Asistencia médica hotelera y turística",
      ru: "Медицина для отелей и туризма",
      pl: "Opieka medyczna dla hoteli i turystyki",
      it: "Sanità alberghiera e turistica",
      cs: "Zdravotní péče pro hotely a turismus"
    },
    duration: "00:12",
    title: {
      ar: "الرعاية الطبية للفنادق والسياحة",
      en: "Hotel & Tourism Healthcare",
      de: "Medizinische Versorgung für Hotels & Resorts",
      fr: "Soins médicaux pour l'hôtellerie et le tourisme",
      es: "Atención médica para hoteles y turismo",
      ru: "Медицинское обслуживание отелей и курортов",
      pl: "Opieka medyczna dla hoteli i turystyki",
      it: "Assistenza sanitaria per hotel e turismo",
      cs: "Zdravotní péče pro hotely a cestovní ruch"
    },
    description: {
      ar: "خدمات طبية داعمة للفنادق والمنتجعات، لتوفير رعاية سريعة ومنظمة للنزلاء والزوار.",
      en: "Responsive, coordinated medical support for hotels and resorts, helping care for guests and visitors.",
      de: "Schnelle, koordinierte medizinische Unterstützung für Hotels und Resorts zur optimalen Versorgung von Gästen und Reisenden.",
      fr: "Assistance médicale rapide et coordonnée pour hôtels et complexes touristiques, au service des clients et visiteurs.",
      es: "Asistencia médica ágil y coordinada para hoteles y complejos turísticos, garantizando el cuidado de huéspedes y visitantes.",
      ru: "Оперативная и скоординированная медицинская поддержка для отелей и курортов для заботы о гостях и туристах.",
      pl: "Szybkie i skoordynowane wsparcie medyczne dla hoteli i kurortów zapewniające troskliwą opiekę gościom i turystom.",
      it: "Supporto medico rapido e coordinato per hotel e resort, per garantire assistenza immediata a ospiti e visitatori.",
      cs: "Pohotová a koordinovaná zdravotnická podpora pro hotely a resorty zajišťující rychlou péči o hosty a návštěvníky."
    }
  }
];

window.EDUCATION_ARTICLES = [
  {
    id: "art-1",
    category: {
      ar: "الطب الرياضي",
      en: "Sports Medicine",
      de: "Sportmedizin",
      fr: "Médecine du sport",
      es: "Medicina deportiva",
      ru: "Спортивная медицина",
      pl: "Medycyna sportowa",
      it: "Medicina dello sport",
      cs: "Sportovní medicína"
    },
    readTime: {
      ar: "4 دقائق قراءة",
      en: "4 min read",
      de: "4 Min. Lesezeit",
      fr: "4 min de lecture",
      es: "4 min de lectura",
      ru: "4 мин чтения",
      pl: "4 min czytania",
      it: "4 min di lettura",
      cs: "4 min čtení"
    },
    title: {
      ar: "دليل الفحص الطبي الدوري للاعبي كرة القدم قبل بداية الموسم",
      en: "Pre-Season Medical Screening Guide for Football Clubs",
      de: "Leitfaden für medizinische Vorsorgeuntersuchungen vor der Fußballsaison",
      fr: "Guide du bilan médical de pré-saison pour les clubs de football",
      es: "Guía de reconocimiento médico de pretemporada para clubes de fútbol",
      ru: "Руководство по предсезонному медосмотру для футбольных клубов",
      pl: "Przewodnik po przedsezonowych badaniach lekarskich dla klubów piłkarskich",
      it: "Guida allo screening medico pre-stagionale per i club calcistici",
      cs: "Průvodce předsezónní lékařskou prohlídkou pro fotbalové kluby"
    },
    excerpt: {
      ar: "تعرف على الفحوصات القلبية والعضلية والمخبرية الأساسية التي تضمن جاهزية اللاعبين بأمان.",
      en: "Explore essential cardiac, orthopedic, and laboratory evaluations that verify player readiness safely.",
      de: "Erfahren Sie, welche kardiologischen, orthopädischen und Laboruntersuchungen die sichere Einsatzfähigkeit der Spieler bestätigen.",
      fr: "Découvrez les examens cardiaques, orthopédiques et biologiques essentiels pour valider l'aptitude des joueurs en toute sécurité.",
      es: "Conozca las evaluaciones cardiológicas, musculoesqueléticas y analíticas clave que garantizan la aptitud segura del jugador.",
      ru: "Узнайте об основных кардиологических, ортопедических и лабораторных обследованиях для безопасного допуска игроков.",
      pl: "Poznaj kluczowe badania kardiologiczne, ortopedyczne i laboratoryjne potwierdzające bezpieczną gotowość zawodników.",
      it: "Scopri le valutazioni cardiologiche, ortopediche e di laboratorio essenziali per certificare in sicurezza l'idoneità degli atleti.",
      cs: "Seznamte se se zásadními kardiologickými, ortopedickými a laboratorními vyšetřeními, která bezpečně ověří připravenost hráčů."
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
      ],
      de: [
        "Die medizinische Eingangsuntersuchung (Pre-Participation Screening) bildet das Fundament der modernen Sportmedizin in professionellen Fußballvereinen und Nachwuchsakademien.",
        "Ein strukturiertes Protokoll umfasst die Eigen- und Familienanamnese, eine gründliche kardiopulmonale Untersuchung, ein Ruhe-EKG sowie die Beurteilung von Gelenken und Muskulatur vor Beginn intensiver Trainingsbelastungen.",
        "Die frühzeitige Erkennung von Risikofaktoren ermöglicht es Trainer- und Ärzteteams, Belastungsprogramme individuell zu steuern und vermeidbare Saisonausfälle deutlich zu reduzieren."
      ],
      fr: [
        "Le bilan médical de pré-participation constitue la pierre angulaire de la médecine du sport moderne au sein des clubs professionnels et des académies.",
        "Une évaluation structurée analyse les antécédents personnels et familiaux, l'examen cardiopulmonaire, l'ECG de repos ainsi que la stabilité musculo-squelettique avant la reprise des entraînements intensifs.",
        "L'identification précoce des facteurs de risque permet aux staffs techniques et médicaux d'adapter les charges de travail et de réduire sensiblement les blessures évitables."
      ],
      es: [
        "El reconocimiento médico previo a la competición es la base de la medicina deportiva moderna en clubes profesionales y academias de fútbol.",
        "Un protocolo estructurado revisa los antecedentes médicos personales y familiares, la exploración cardiopulmonar, el ECG en reposo y la estabilidad musculoesquelética antes de iniciar entrenamientos de alta intensidad.",
        "La detección temprana de factores de riesgo permite a los cuerpos técnicos y médicos ajustar las cargas de entrenamiento y reducir significativamente las lesiones prevenibles durante la temporada."
      ],
      ru: [
        "Предварительный медицинский скрининг (Pre-Participation Screening) является основой современной спортивной медицины в профессиональных футбольных клубах и академиях.",
        "Структурированное обследование включает анализ личного и семейного анамнеза, кардиореспираторный осмотр, ЭКГ в покое и оценку опорно-двигательного аппарата до начала высоких тренировочных нагрузок.",
        "Раннее выявление факторов риска позволяет тренерскому и медицинскому штабу индивидуализировать нагрузки и существенно снизить риск предотвратимых травм в течение сезона."
      ],
      pl: [
        "Przedsezonowe badania kwalifikacyjne (Pre-Participation Screening) stanowią fundament nowoczesnej medycyny sportowej w profesjonalnych klubach i akademiach piłkarskich.",
        "Ustrukturyzowana ocena obejmuje wywiad osobisty i rodzinny, badanie układu krążenia i oddechowego, spoczynkowe EKG oraz ocenę narządu ruchu przed rozpoczęciem intensywnych treningów.",
        "Wczesne wykrycie czynników ryzyka pozwala sztabom szkoleniowym i medycznym dopasować obciążenia treningowe i znacząco ograniczyć liczbę możliwych do uniknięcia kontuzji."
      ],
      it: [
        "Lo screening medico pre-partecipazione rappresenta il pilastro della moderna medicina dello sport nei club calcistici professionisti e nelle accademie.",
        "Una valutazione strutturata esamina l'anamnesi personale e familiare, l'esame obiettivo cardiopolmonare, l'ECG a riposo e la stabilità muscolo-scheletrica prima dell'avvio dei carichi di allenamento elevati.",
        "L'individuazione precoce dei fattori di rischio consente allo staff tecnico e medico di personalizzare i carichi di lavoro e ridurre in modo significativo gli infortuni prevenibili durante la stagione."
      ],
      cs: [
        "Vstupní preventivní prohlídka (Pre-Participation Screening) je základním kamenem moderní sportovní medicíny v profesionálních fotbalových klubech i akademiích.",
        "Strukturované vyšetření zahrnuje osobní a rodinnou anamnézu, kardiopulmonální fyzikální vyšetření, klidové EKG a posouzení pohybového aparátu ještě před zahájením intenzivní zátěže.",
        "Včasná identifikace rizikových faktorů umožňuje trenérům a lékařům nastavit individuální tréninkovou zátěž a výrazně snížit riziko zbytečných zranění v průběhu sezóny."
      ]
    }
  },
  {
    id: "art-2",
    category: {
      ar: "الطب المهني",
      en: "Occupational Health",
      de: "Arbeitsmedizin",
      fr: "Santé au travail",
      es: "Salud ocupacional",
      ru: "Охрана труда и медицина",
      pl: "Medycyna pracy",
      it: "Medicina del lavoro",
      cs: "Pracovní lékařství"
    },
    readTime: {
      ar: "5 دقائق قراءة",
      en: "5 min read",
      de: "5 Min. Lesezeit",
      fr: "5 min de lecture",
      es: "5 min de lectura",
      ru: "5 мин чтения",
      pl: "5 min czytania",
      it: "5 min di lettura",
      cs: "5 min čtení"
    },
    title: {
      ar: "أساسيات الجاهزية الطبية في المواقع الإنشائية والبترولية النائية",
      en: "Medical Readiness Essentials at Remote Oilfield & Construction Sites",
      de: "Grundlagen der medizinischen Einsatzbereitschaft auf abgelegenen Öl- und Baustellen",
      fr: "L'essentiel de la préparation médicale sur les chantiers isolés et sites pétroliers",
      es: "Claves de preparación médica en yacimientos petrolíferos y obras remotas",
      ru: "Основы медицинской готовности на удалённых нефтяных и строительных объектах",
      pl: "Podstawy gotowości medycznej na odległych budowach i polach naftowych",
      it: "Elementi essenziali di prontezza sanitaria nei cantieri remoti e siti petroliferi",
      cs: "Základy zdravotnické připravenosti na odlehlých ropných a stavebních provozech"
    },
    excerpt: {
      ar: "معايير تشغيل عيادات المواقع وخطط الإخلاء الطبي الطارئ لحماية فرق العمل الهندسية.",
      en: "Key standards for operating compliant site clinics and emergency evacuation plans for industrial crews.",
      de: "Wichtige Standards für den Betrieb normgerechter Baustellenambulanzen und Notfallevakuierungspläne für Industrieteams.",
      fr: "Normes clés pour exploiter des cliniques de site conformes et organiser l'évacuation d'urgence des équipes industrielles.",
      es: "Estándares clave para operar clínicas en obra conformes a la normativa y planes de evacuación médica para cuadrillas industriales.",
      ru: "Ключевые стандарты работы сертифицированных здравпунктов и планов экстренной медицинской эвакуации персонала.",
      pl: "Kluczowe standardy prowadzenia przychodni zakładowych i planów ewakuacji medycznej dla zespołów inżynieryjnych.",
      it: "Standard fondamentali per gestire ambulatori di cantiere conformi e piani di evacuazione sanitaria per team industriali.",
      cs: "Klíčové standardy pro provoz certifikovaných pracovištních ambulancí a plány nouzové evakuace technických týmů."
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
      ],
      de: [
        "Bau- und Erdölprojekte erfordern aufgrund anspruchsvoller Einsatzbedingungen und abgelegener Standorte eine spezialisierte arbeitsmedizinische Infrastruktur.",
        "Wirksame Standortprogramme verbinden Einstellungsuntersuchungen zur Arbeitstauglichkeit, Prävention von Hitzestress und Gefahren sowie feste Ärzteteams nach HSE-Vorgaben.",
        "Vordefinierte Notfall-Überweisungswege zu akkreditierten regionalen Kliniken gewährleisten im Ernstfall eine schnelle Stabilisierung und einen sicheren Transport."
      ],
      fr: [
        "Les projets de construction et pétroliers exigent une infrastructure médicale spécialisée en raison de conditions opérationnelles exigeantes et de sites isolés.",
        "Les programmes efficaces associent examens d'aptitude à l'embauche, prévention du stress thermique et des risques, et équipes médicales sur place conformes aux normes HSE.",
        "Des filières d'évacuation d'urgence préétablies vers des hôpitaux régionaux accrédités garantissent une stabilisation rapide et un transfert sécurisé."
      ],
      es: [
        "Los proyectos de construcción y petróleo exigen una infraestructura médica ocupacional especializada debido a entornos exigentes y ubicaciones remotas.",
        "Los programas eficaces combinan exámenes de aptitud laboral previos a la contratación, prevención del estrés térmico y riesgos, y equipos médicos residentes bajo normas HSE.",
        "Contar con rutas de derivación de emergencia preestablecidas con hospitales regionales acreditados garantiza una estabilización rápida y un traslado seguro."
      ],
      ru: [
        "Строительные и нефтегазовые проекты требуют специализированной производственно-медицинской инфраструктуры из-за сложных условий труда и удалённости объектов.",
        "Эффективные программы включают предсменные и предварительные медосмотры, профилактику теплового стресса и дежурный медперсонал, оснащённый по стандартам HSE.",
        "Заранее выстроенные маршруты экстренной эвакуации в аккредитованные региональные клиники гарантируют быструю стабилизацию и безопасную транспортировку пострадавших."
      ],
      pl: [
        "Projekty budowlane i naftowe wymagają wyspecjalizowanej infrastruktury medycyny pracy ze względu na trudne warunki operacyjne i oddalone lokalizacje.",
        "Skuteczne programy obejmują wstępne badania zdolności do pracy, profilaktykę stresu cieplnego i zagrożeń oraz stałe zespoły medyczne wyposażone zgodnie z wymogami BHP/HSE.",
        "Wcześniej ustalone ścieżki pilnego transportu do akredytowanych szpitali regionalnych zapewniają szybką stabilizację pacjenta i bezpieczną ewakuację."
      ],
      it: [
        "I progetti edili e petroliferi richiedono un'infrastruttura sanitaria occupazionale dedicata a causa di ambienti operativi impegnativi e aree remote.",
        "I programmi più efficaci combinano visite preventive di idoneità lavorativa, prevenzione dello stress termico e dei rischi, e presidi medici residenti conformi agli standard HSE.",
        "Disporre di protocolli di trasferimento d'emergenza predefiniti verso ospedali regionali accreditati garantisce stabilizzazione rapida e trasporto sicuro."
      ],
      cs: [
        "Stavební a ropné projekty vyžadují specializovanou infrastrukturu pracovního lékařství vzhledem k náročným provozním podmínkám a odlehlým lokalitám.",
        "Účinné programy spojují vstupní prohlídky zdravotní způsobilosti, prevenci tepelného stresu a rizik a stálé zdravotnické týmy vybavené podle norem HSE.",
        "Předem stanovené postupy pro neodkladný převoz do akreditovaných regionálních nemocnic zajišťují rychlou stabilizaci a bezpečný transport pacienta."
      ]
    }
  },
  {
    id: "art-3",
    category: {
      ar: "السياحة العلاجية والفندقية",
      en: "Hotel & Travel Care",
      de: "Hotel- & Reisemedizin",
      fr: "Santé hôtelière et voyage",
      es: "Asistencia hotelera y viaje",
      ru: "Отельная и туристическая медицина",
      pl: "Opieka hotelowa i podróżna",
      it: "Assistenza hotel e viaggi",
      cs: "Hotelová a cestovní péče"
    },
    readTime: {
      ar: "3 دقائق قراءة",
      en: "3 min read",
      de: "3 Min. Lesezeit",
      fr: "3 min de lecture",
      es: "3 min de lectura",
      ru: "3 мин чтения",
      pl: "3 min czytania",
      it: "3 min di lettura",
      cs: "3 min čtení"
    },
    title: {
      ar: "دور العيادات الفندقية في تعزيز ثقة السائح وجودة الضيافة",
      en: "How In-Hotel Medical Clinics Elevate Guest Safety & Hospitality",
      de: "Wie Hotelkliniken die Gästesicherheit und Servicequalität steigern",
      fr: "Comment les cliniques hôtelières renforcent la sécurité et la confiance des voyageurs",
      es: "Cómo las clínicas hoteleras elevan la seguridad del huésped y la hospitalidad",
      ru: "Как медицинские клиники при отелях повышают безопасность туристов и уровень сервиса",
      pl: "Jak kliniki hotelowe podnoszą bezpieczeństwo gości i standard gościnności",
      it: "Come le cliniche alberghiere migliorano la sicurezza degli ospiti e l'ospitalità",
      cs: "Jak hotelové kliniky zvyšují bezpečnost hostů a kvalitu pohostinství"
    },
    excerpt: {
      ar: "كيف توفر العيادة الفندقية رعاية فورية متعددة اللغات وتنسيقاً طبياً سلساً للزوار الدوليين.",
      en: "How on-site resort clinics deliver prompt, multilingual care and seamless hospital coordination for travelers.",
      de: "Wie hoteleigene Resort-Kliniken schnelle, mehrsprachige Versorgung und nahtlose Krankenhauskoordination für Reisende bieten.",
      fr: "Comment les cliniques intégrées offrent des soins multilingues rapides et une coordination hospitalière fluide aux voyageurs.",
      es: "Cómo las clínicas en resorts brindan atención multilingüe inmediata y coordinación hospitalaria fluida para viajeros.",
      ru: "Как отельные клиники обеспечивают быструю многоязычную помощь и чёткое взаимодействие с госпиталями для туристов.",
      pl: "Jak przyhotelowe kliniki zapewniają szybką, wielojęzyczną opiekę i sprawną koordynację szpitalną dla podróżnych.",
      it: "Come gli ambulatori nei resort offrono cure tempestive multilingue e coordinamento ospedaliero fluido per i viaggiatori.",
      cs: "Jak hotelové kliniky poskytují pohotovou vícejazyčnou péči a plynulou koordinaci s nemocnicemi pro zahraniční hosty."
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
      ],
      de: [
        "Internationale Reisende wählen zunehmend Hotels und Resorts, die während des gesamten Aufenthalts zuverlässige medizinische Sicherheit bieten.",
        "Eine hoteleigene Klinik mit mehrsprachigem Fachpersonal behandelt Routinekonsultationen, Dehydrierung, leichte Verletzungen und akute Beschwerden direkt vor Ort.",
        "Ist eine fachärztliche Klinikbehandlung erforderlich, koordiniert unser Team direkt mit akkreditierten Krankenhäusern und Reiseversicherern eine reibungslose Weiterversorgung."
      ],
      fr: [
        "Les voyageurs internationaux privilégient de plus en plus les hôtels et complexes garantissant une sérénité médicale fiable tout au long du séjour.",
        "Une clinique hôtelière dotée de praticiens multilingues qualifiés prend en charge rapidement consultations courantes, déshydratation, petites blessures et symptômes aigus sur place.",
        "Lorsque des soins hospitaliers spécialisés s'imposent, notre équipe coordonne directement avec les hôpitaux accrédités et les assureurs voyage."
      ],
      es: [
        "Los viajeros internacionales eligen cada vez más hoteles y resorts que ofrecen respaldo médico fiable y accesible durante toda su estancia.",
        "Una clínica dentro del hotel atendida por profesionales multilingües resuelve con rapidez consultas habituales, deshidratación, lesiones leves y cuadros agudos sin salir del complejo.",
        "Cuando se requiere atención hospitalaria especializada, nuestro equipo coordina directamente con hospitales acreditados y aseguradoras de viaje."
      ],
      ru: [
        "Международные туристы всё чаще выбирают отели и курорты, обеспечивающие надёжную и доступную медицинскую защиту на протяжении всего отдыха.",
        "Собственная клиника при отеле с квалифицированным многоязычным персоналом оперативно помогает при обычных обращениях, обезвоживании, лёгких травмах и острых симптомах.",
        "При необходимости специализированного лечения наша команда напрямую взаимодействует с аккредитованными клиниками и страховыми компаниями."
      ],
      pl: [
        "Podróżni z całego świata coraz częściej wybierają hotele i kurorty zapewniające niezawodne, łatwo dostępne bezpieczeństwo medyczne przez cały pobyt.",
        "Wewnętrzna klinika hotelowa z wielojęzycznym personelem szybko udziela konsultacji, pomaga w odwodnieniu, drobnych urazach i nagłych dolegliwościach na miejscu.",
        "Gdy potrzebna jest opieka szpitalna, nasz zespół medyczny bezpośrednio koordynuje przyjęcie z akredytowanymi szpitalami i ubezpieczycielami."
      ],
      it: [
        "I viaggiatori internazionali scelgono sempre più spesso hotel e resort capaci di garantire sicurezza sanitaria affidabile e immediata per tutto il soggiorno.",
        "Una clinica interna con personale medico qualificato multilingue gestisce tempestivamente visite, disidratazione, piccoli traumi e sintomi acuti direttamente in struttura.",
        "Quando occorrono cure ospedaliere specialistiche, il nostro team coordina direttamente con ospedali accreditati e assicurazioni di viaggio."
      ],
      cs: [
        "Zahraniční cestovatelé stále častěji volí hotely a resorty, které po celou dobu pobytu poskytují spolehlivou a dostupnou zdravotnickou jistotu.",
        "Hotelová klinika s kvalifikovaným vícejazyčným personálem přímo v areálu pohotově řeší běžné konzultace, dehydrataci, drobná poranění i akutní obtíže.",
        "Pokud je nutná specializovaná nemocniční péče, náš tým zajistí přímou koordinaci s akreditovanými nemocnicemi a cestovními pojišťovnami."
      ]
    }
  }
];

window.HEALTH_TIPS = [
  {
    num: "01",
    title: {
      ar: "الترطيب المستمر قبل وأثناء النشاط",
      en: "Consistent Hydration Before & During Activity",
      de: "Regelmäßige Flüssigkeitszufuhr vor & während der Aktivität",
      fr: "Hydratation régulière avant et pendant l'effort",
      es: "Hidratación constante antes y durante la actividad",
      ru: "Регулярная гидратация до и во время нагрузок",
      pl: "Regularne nawadnianie przed i w trakcie aktywności",
      it: "Idratazione costante prima e durante l'attività",
      cs: "Průběžná hydratace před aktivitou i během ní"
    },
    text: {
      ar: "شرب الماء بانتظام يعوض السوائل والأملاح المفقودة ويحمي الرياضيين والعاملين في المواقع المكشوفة من الإجهاد الحراري.",
      en: "Regular fluid and electrolyte intake protects athletes and outdoor industrial crews against heat exhaustion and fatigue.",
      de: "Regelmäßige Flüssigkeits- und Elektrolytzufuhr schützt Sportler sowie Baustellen- und Außendienstteams vor Hitzeerschöpfung.",
      fr: "Un apport régulier en eau et électrolytes protège les sportifs et les équipes en extérieur contre l'épuisement thermique.",
      es: "La ingesta periódica de líquidos y electrolitos protege a deportistas y trabajadores al aire libre frente al agotamiento por calor.",
      ru: "Регулярное восполнение воды и электролитов защищает спортсменов и сотрудников открытых площадок от теплового истощения.",
      pl: "Regularne uzupełnianie płynów i elektrolitów chroni sportowców oraz załogi pracujące na zewnątrz przed przegrzaniem.",
      it: "L'assunzione regolare di acqua ed elettroliti protegge atleti e squadre operative all'aperto dall'esaurimento da calore.",
      cs: "Pravidelný příjem tekutin a elektrolytů chrání sportovce i venkovní pracovní čety před vyčerpáním z horka."
    }
  },
  {
    num: "02",
    title: {
      ar: "الإحماء التدريجي قبل المباريات",
      en: "Structured Warm-Up Before Matches",
      de: "Strukturiertes Aufwärmen vor Wettkämpfen",
      fr: "Échauffement progressif avant les matchs",
      es: "Calentamiento estructurado antes de los partidos",
      ru: "Поэтапная разминка перед матчами",
      pl: "Ustrukturyzowana rozgrzewka przed meczami",
      it: "Riscaldamento strutturato prima delle gare",
      cs: "Systematické rozcvičení před utkáním"
    },
    text: {
      ar: "تخصيص 15 دقيقة للإحماء الحركي يقلل بدرجة كبيرة من تمزقات العضلات والتواءات المفاصل.",
      en: "Dedicating 15 minutes to dynamic warm-ups significantly reduces muscle strains and joint sprains.",
      de: "Ein 15-minütiges dynamisches Aufwärmprogramm senkt das Risiko von Muskelzerrungen und Gelenkverstauchungen erheblich.",
      fr: "Consacrer 15 minutes à un échauffement dynamique réduit nettement les claquages musculaires et entorses articulaires.",
      es: "Dedicar 15 minutos a un calentamiento dinámico reduce notablemente las distensiones musculares y los esguinces articulares.",
      ru: "15 минут динамической разминки значительно снижают вероятность мышечных растяжений и травм связок.",
      pl: "Poświęcenie 15 minut na dynamiczną rozgrzewkę wyraźnie zmniejsza ryzyko naciągnięć mięśni i skręceń stawów.",
      it: "Dedicare 15 minuti al riscaldamento dinamico riduce sensibilmente stiramenti muscolari e distorsioni articolari.",
      cs: "Věnování 15 minut dynamickému rozcvičení výrazně snižuje riziko svalových natažení a podvrtnutí kloubů."
    }
  },
  {
    num: "03",
    title: {
      ar: "الفحص الدوري للضغط واللياقة المهنية",
      en: "Periodic Blood Pressure & Occupational Checks",
      de: "Regelmäßige Blutdruck- und Eignungskontrollen",
      fr: "Suivi périodique de la tension et de l'aptitude",
      es: "Controles periódicos de tensión y aptitud laboral",
      ru: "Регулярный контроль давления и профпригодности",
      pl: "Okresowa kontrola ciśnienia i zdolności do pracy",
      it: "Controlli periodici di pressione e idoneità",
      cs: "Pravidelné kontroly tlaku a pracovní způsobilosti"
    },
    text: {
      ar: "المتابعة الطبية المنتظمة تكشف المؤشرات الصحية مبكراً وتحافظ على سلامة العاملين في مواقع المشروعات.",
      en: "Routine preventive screenings catch health indicators early and safeguard workforce wellbeing on industrial sites.",
      de: "Regelmäßige Vorsorgeuntersuchungen erkennen Gesundheitsrisiken frühzeitig und schützen die Belegschaft auf Industrieprojekten.",
      fr: "Les bilans préventifs réguliers détectent précocement les signaux d'alerte et préservent la santé des équipes sur site.",
      es: "Los chequeos preventivos periódicos detectan a tiempo alteraciones de salud y protegen al personal en obra.",
      ru: "Плановые профилактические осмотры выявляют отклонения на ранней стадии и берегут здоровье персонала на объектах.",
      pl: "Regularne badania profilaktyczne wcześnie wykrywają nieprawidłowości i chronią zdrowie załóg na terenach przemysłowych.",
      it: "Gli screening preventivi periodici individuano precocemente eventuali segnali clinici e tutelano la salute nei cantieri.",
      cs: "Pravidelné preventivní prohlídky včas odhalí zdravotní odchylky a chrání zdraví pracovníků na stavbách a provozech."
    }
  },
  {
    num: "04",
    title: {
      ar: "مراجعة الطبيب فور ظهور أعراض السفر",
      en: "Early Consultation During Travel",
      de: "Frühzeitige ärztliche Konsultation auf Reisen",
      fr: "Consultation rapide dès les premiers symptômes en voyage",
      es: "Consulta temprana ante síntomas durante el viaje",
      ru: "Раннее обращение к врачу во время поездки",
      pl: "Wczesna konsultacja lekarska podczas podróży",
      it: "Consulto medico tempestivo in viaggio",
      cs: "Včasná konzultace při cestovních obtížích"
    },
    text: {
      ar: "ينصح السياح بمراجعة عيادة الفندق مبكراً عند الشعور بالإرهاق الشديد أو اضطرابات المعدة لتلقي الرعاية السريعة.",
      en: "Hotel guests should consult the on-site medical clinic early for acute dehydration, fever, or travel-related symptoms.",
      de: "Hotelgäste sollten bei starker Erschöpfung, Fieber oder Magen-Darm-Beschwerden frühzeitig die Hotelklinik aufsuchen.",
      fr: "Il est conseillé aux clients de consulter rapidement la clinique de l'hôtel en cas de déshydratation, fièvre ou troubles digestifs.",
      es: "Se recomienda a los huéspedes acudir pronto a la clínica del hotel ante deshidratación aguda, fiebre o malestar digestivo.",
      ru: "Гостям отелей рекомендуется своевременно обращаться в клинику при отеле при обезвоживании, температуре или недомогании.",
      pl: "Goście hotelowi powinni wcześnie zgłosić się do kliniki na miejscu w razie odwodnienia, gorączki lub dolegliwości podróżnych.",
      it: "Agli ospiti si consiglia di rivolgersi subito alla clinica dell'hotel in caso di disidratazione, febbre o disturbi da viaggio.",
      cs: "Hostům hotelů se doporučuje včas navštívit hotelovou kliniku při dehydrataci, horečce či zažívacích potížích."
    }
  }
];

window.AWARENESS_CONTENT = [
  {
    tag: {
      ar: "توعية الملاعب",
      en: "Stadium Safety",
      de: "Stadionsicherheit",
      fr: "Sécurité en stade",
      es: "Seguridad en estadios",
      ru: "Безопасность на стадионах",
      pl: "Bezpieczeństwo na stadionach",
      it: "Sicurezza negli stadi",
      cs: "Bezpečnost na stadionech"
    },
    title: {
      ar: "خطة الطوارئ الطبية للبطولات والفعاليات الجماهيرية",
      en: "Emergency Medical Action Plan for Tournaments",
      de: "Medizinischer Notfallplan für Turniere & Großevents",
      fr: "Plan d'action médicale d'urgence pour les tournois",
      es: "Plan de acción médica de emergencia para torneos",
      ru: "План экстренной медицинской помощи для турниров",
      pl: "Medyczny plan działania kryzysowego dla turniejów",
      it: "Piano d'azione medica d'emergenza per tornei",
      cs: "Krizový zdravotnický plán pro turnaje a hromadné akce"
    },
    excerpt: {
      ar: "يجب توزيع نقاط الإسعافات الأولية بوضوح وتحديد مسارات إخلاء خالية لسيارات الإسعاف قبل انطلاق أي مباراة.",
      en: "First-aid posts must be clearly signposted with unobstructed ambulance access corridors prior to kickoff.",
      de: "Erste-Hilfe-Stationen müssen eindeutig ausgeschildert und Rettungswege für Krankenwagen vor Anpfiff frei zugänglich sein.",
      fr: "Les postes de secours doivent être clairement signalés avec des couloirs d'accès ambulance dégagés avant le coup d'envoi.",
      es: "Los puestos de primeros auxilios deben estar señalizados con pasillos de acceso despejados para ambulancias antes del inicio.",
      ru: "Пункты первой помощи должны быть чётко обозначены, а проезды для машин скорой помощи — свободны до начала матча.",
      pl: "Punkty pierwszej pomocy muszą być wyraźnie oznakowane, a korytarze dojazdowe dla karetek drożne przed rozpoczęciem meczu.",
      it: "I punti di primo soccorso devono essere chiaramente segnalati con corsie libere per le ambulanze prima del fischio d'inizio.",
      cs: "Stanoviště první pomoci musí být zřetelně označena a příjezdové trasy pro sanitky zcela průjezdné ještě před zahájením utkání."
    }
  },
  {
    tag: {
      ar: "السلامة المهنية HSE",
      en: "Industrial HSE",
      de: "Industrie-HSE",
      fr: "HSE Industriel",
      es: "HSE Industrial",
      ru: "Промышленная безопасность HSE",
      pl: "Przemysłowe BHP / HSE",
      it: "Sicurezza HSE industriale",
      cs: "Průmyslová bezpečnost HSE"
    },
    title: {
      ar: "الوقاية من الإجهاد الحراري في مواقع الإنشاءات والبترول",
      en: "Heat Stress Prevention in Oilfield & Construction Sites",
      de: "Prävention von Hitzestress auf Baustellen & Ölfeldern",
      fr: "Prévention du stress thermique sur chantiers et sites pétroliers",
      es: "Prevención del estrés térmico en obras y yacimientos petrolíferos",
      ru: "Профилактика теплового стресса на строительных и нефтяных объектах",
      pl: "Zapobieganie stresowi cieplnemu na budowach i polach naftowych",
      it: "Prevenzione dello stress termico nei cantieri edili e petroliferi",
      cs: "Prevence tepelného stresu na staveništích a ropných provozech"
    },
    excerpt: {
      ar: "تطبيق فترات الراحة المظللة وفحص العلامات الحيوية للعاملين في الأجواء الحارة يمنع المضاعفات الطارئة.",
      en: "Scheduled shaded rest breaks and vital-sign monitoring in high-temperature zones prevent heat emergencies.",
      de: "Geplante Ruhepausen im Schatten und die Überwachung der Vitalwerte in Hitzezonen beugen akuten Hitzeschäden vor.",
      fr: "Des pauses planifiées à l'ombre et le suivi des constantes vitales en zone chaude préviennent les urgences thermiques.",
      es: "Las pausas programadas a la sombra y el control de signos vitales en zonas calurosas previenen emergencias por calor.",
      ru: "Регламентированные перерывы в тени и контроль жизненных показателей в жарких зонах предотвращают тепловые удары.",
      pl: "Zaplanowane przerwy w cieniu oraz monitorowanie parametrów życiowych w strefach upału zapobiegają nagłym stanom cieplnym.",
      it: "Pause programmate all'ombra e monitoraggio dei parametri vitali nelle aree ad alta temperatura prevengono le emergenze da calore.",
      cs: "Plánované přestávky ve stínu a sledování životních funkcí v horkých zónách předcházejí akutním kolapsům z přehřátí."
    }
  },
  {
    tag: {
      ar: "سلامة المسافرين",
      en: "Traveler Health",
      de: "Reisegesundheit",
      fr: "Santé des voyageurs",
      es: "Salud del viajero",
      ru: "Здоровье путешественников",
      pl: "Zdrowie podróżnych",
      it: "Salute dei viaggiatori",
      cs: "Zdraví cestovatelů"
    },
    title: {
      ar: "إرشادات طبية للسياح في المنتجعات الساحلية",
      en: "Health Guidelines for Guests at Coastal Resorts",
      de: "Gesundheitstipps für Gäste in Küstenresorts",
      fr: "Recommandations médicales pour les vacanciers en stations balnéaires",
      es: "Recomendaciones médicas para huéspedes en resorts costeros",
      ru: "Медицинские рекомендации для туристов на прибрежных курортах",
      pl: "Zalecenia zdrowotne dla gości kurortów nadmorskich",
      it: "Linee guida sanitarie per gli ospiti nei resort costieri",
      cs: "Zdravotní doporučení pro hosty v přímořských resortech"
    },
    excerpt: {
      ar: "تجنب التعرض المباشر للشمس وقت الذروة والحفاظ على شرب المياه المعدنية المعبأة وتوفر رقم عيادة الفندق.",
      en: "Avoid peak midday sun exposure, stay hydrated with sealed drinking water, and keep the hotel clinic contact handy.",
      de: "Vermeiden Sie direkte Mittagssonne, trinken Sie versiegeltes Mineralwasser und halten Sie die Nummer der Hotelklinik bereit.",
      fr: "Évitez le soleil aux heures de pointe, hydratez-vous avec de l'eau scellée et gardez le contact de la clinique de l'hôtel.",
      es: "Evite la exposición solar en las horas centrales, hidrátese con agua embotellada y tenga a mano el contacto de la clínica del hotel.",
      ru: "Избегайте прямого солнца в полдень, пейте бутилированную воду и держите под рукой контакт клиники отеля.",
      pl: "Unikaj słońca w godzinach szczytu, pij fabrycznie zamkniętą wodę i miej pod ręką kontakt do kliniki hotelowej.",
      it: "Evita l'esposizione diretta nelle ore centrali, idratati con acqua sigillata e tieni a portata di mano il contatto della clinica dell'hotel.",
      cs: "Vyhýbejte se polednímu slunci, pijte balenou vodu a mějte po ruce kontakt na hotelovou kliniku."
    }
  }
];