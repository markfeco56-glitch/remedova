/**
 * REMEDOVA AI Chat Assistant — Reusable Floating Corporate Support Component
 * Integrates seamlessly with both index.html and request.html, supports all 9 site languages
 * with automatic Arabic RTL / LTR detection, and communicates exclusively with /api/chat.
 */
(function () {
  "use strict";

  if (document.getElementById("remedovaChatRoot")) return;

  const STORAGE_CHAT_KEY = "remedova_chat_state_v1";
  const MAX_STORED_MESSAGES = 24;

  const CHAT_UI = {
    en: {
      launcherLabel: "REMEDOVA AI",
      launcherAria: "Open REMEDOVA AI Assistant",
      title: "REMEDOVA AI Assistant",
      subtitle: "Healthcare with Confidence. Excellence with Purpose.",
      statusOnline: "Online",
      resetTitle: "Reset conversation",
      closeTitle: "Close chat",
      welcome:
        "Welcome to REMEDOVA! Healthcare with Confidence. Excellence with Purpose. How can we assist you today?",
      suggestionsLabel: "Suggested Questions",
      suggestions: [
        "Tell me about REMEDOVA.",
        "What services do you provide?",
        "I need occupational healthcare services.",
        "I need medical coverage for an event.",
        "I am interested in a business partnership.",
        "Contact your team."
      ],
      inputPlaceholder: "Ask about REMEDOVA services, coverage, or partnerships...",
      sendLabel: "Send message",
      typingLabel: "REMEDOVA Assistant is typing",
      disclaimer:
        "Corporate healthcare assistant • For medical emergencies, please call your local emergency services immediately.",
      retryBtn: "Retry",
      requestLinkLabel: "Open Request a Service",
      offlineHeading: "AI Assistant Activation Pending",
      offlineActionLabel: "Request a Service Instead",
      networkError:
        "Unable to reach the REMEDOVA AI server right now. Please check your connection and try again.",
      errors: {
        AI_NOT_CONFIGURED:
          "AI service is not activated yet. Please set GEMINI_API_KEY in the server .env file (or environment secrets) and restart the server to enable live REMEDOVA AI responses.",
        RATE_LIMITED:
          "Too many messages in a short period. Please wait a few seconds and try again.",
        INVALID_INPUT: "Please enter a valid question before sending.",
        API_KEY_INVALID:
          "The configured server GEMINI_API_KEY appears invalid. Please verify the key on the server.",
        PERMISSION_DENIED:
          "The configured server AI key does not have permission for this model.",
        RESOURCE_EXHAUSTED:
          "The AI service is temporarily busy. Please try again in a moment.",
        MODEL_NOT_FOUND:
          "The configured AI model is unavailable on this key. Please verify GEMINI_MODEL.",
        UPSTREAM_ERROR:
          "We could not complete your AI request right now. Please try again shortly or use the Request a Service page."
      }
    },
    ar: {
      launcherLabel: "مساعد REMEDOVA",
      launcherAria: "فتح مساعد REMEDOVA الذكي",
      title: "مساعد REMEDOVA الذكي",
      subtitle: "رعاية صحية بثقة، وتميز هادف.",
      statusOnline: "متصل الآن",
      resetTitle: "إعادة تعيين المحادثة",
      closeTitle: "إغلاق المحادثة",
      welcome:
        "مرحباً بكم في REMEDOVA! رعاية صحية بثقة، وتميز هادف. كيف يمكننا مساعدتكم اليوم؟",
      suggestionsLabel: "أسئلة مقترحة",
      suggestions: [
        "عرّفني على شركة REMEDOVA.",
        "ما هي الخدمات الطبية التي تقدمونها؟",
        "أحتاج إلى خدمات الرعاية الصحية المهنية.",
        "أحتاج إلى تغطية طبية لفعالية أو بطولة.",
        "أنا مهتم بشراكة عمل معكم.",
        "كيف أتواصل مع فريقكم؟"
      ],
      inputPlaceholder: "اسأل عن خدمات REMEDOVA، التغطية الطبية، أو الشراكات...",
      sendLabel: "إرسال الرسالة",
      typingLabel: "مساعد REMEDOVA يكتب الرد",
      disclaimer:
        "مساعد معلومات مؤسسية • في الحالات الطبية الطارئة يرجى الاتصال بخدمات الطوارئ المحلية فوراً.",
      retryBtn: "إعادة المحاولة",
      requestLinkLabel: "فتح صفحة طلب الخدمة",
      offlineHeading: "تفعيل المساعد الذكي قيد الانتظار",
      offlineActionLabel: "تقديم طلب خدمة مباشرة",
      networkError:
        "تعذر الاتصال بخادم المساعد الذكي حالياً. يرجى التحقق من الاتصال والمحاولة مرة أخرى.",
      errors: {
        AI_NOT_CONFIGURED:
          "خدمة الذكاء الاصطناعي غير مفعّلة بعد على الخادم. يرجى إضافة مفتاح GEMINI_API_KEY في ملف .env على الخادم ثم إعادة تشغيله لتفعيل الردود الفورية.",
        RATE_LIMITED:
          "تم إرسال عدد كبير من الرسائل خلال وقت قصير. يرجى الانتظار قليلاً ثم المحاولة مرة أخرى.",
        INVALID_INPUT: "يرجى كتابة سؤال واضح قبل الإرسال.",
        API_KEY_INVALID:
          "مفتاح GEMINI_API_KEY المضبوط على الخادم غير صالح. يرجى التحقق منه على الخادم.",
        PERMISSION_DENIED:
          "مفتاح الخادم لا يمتلك صلاحية الوصول إلى نموذج الذكاء الاصطناعي المحدد.",
        RESOURCE_EXHAUSTED:
          "خدمة الذكاء الاصطناعي مزدحمة مؤقتاً. يرجى المحاولة بعد لحظات.",
        MODEL_NOT_FOUND:
          "نموذج الذكاء الاصطناعي المحدد غير متاح. يرجى التحقق من إعداد GEMINI_MODEL على الخادم.",
        UPSTREAM_ERROR:
          "تعذر إتمام الرد عبر الذكاء الاصطناعي حالياً. يرجى المحاولة مرة أخرى أو استخدام صفحة طلب الخدمة."
      }
    },
    de: {
      launcherLabel: "REMEDOVA KI",
      launcherAria: "REMEDOVA KI-Assistent öffnen",
      title: "REMEDOVA KI-Assistent",
      subtitle: "Healthcare with Confidence. Excellence with Purpose.",
      statusOnline: "Online",
      resetTitle: "Gespräch zurücksetzen",
      closeTitle: "Chat schließen",
      welcome:
        "Willkommen bei REMEDOVA! Healthcare with Confidence. Excellence with Purpose. Wie können wir Ihnen heute helfen?",
      suggestionsLabel: "Vorgeschlagene Fragen",
      suggestions: [
        "Erzählen Sie mir über REMEDOVA.",
        "Welche medizinischen Leistungen bieten Sie an?",
        "Ich benötige arbeitsmedizinische Betreuung.",
        "Ich brauche medizinische Absicherung für ein Event.",
        "Ich bin an einer Geschäftspartnerschaft interessiert.",
        "Team kontaktieren."
      ],
      inputPlaceholder: "Fragen Sie nach REMEDOVA-Leistungen oder Partnerschaften...",
      sendLabel: "Nachricht senden",
      typingLabel: "REMEDOVA Assistent schreibt",
      disclaimer:
        "Unternehmens-Infoassistent • Bei medizinischen Notfällen wenden Sie sich sofort an den lokalen Notruf.",
      retryBtn: "Erneut versuchen",
      requestLinkLabel: "Serviceanfrage öffnen",
      offlineHeading: "KI-Aktivierung ausstehend",
      offlineActionLabel: "Direkt Service anfragen",
      networkError: "Verbindung zum KI-Server fehlgeschlagen. Bitte versuchen Sie es erneut."
    },
    fr: {
      launcherLabel: "Assistant REMEDOVA",
      launcherAria: "Ouvrir l'assistant IA REMEDOVA",
      title: "Assistant IA REMEDOVA",
      subtitle: "Healthcare with Confidence. Excellence with Purpose.",
      statusOnline: "En ligne",
      resetTitle: "Réinitialiser la conversation",
      closeTitle: "Fermer le chat",
      welcome:
        "Bienvenue chez REMEDOVA ! Healthcare with Confidence. Excellence with Purpose. Comment pouvons-nous vous aider aujourd'hui ?",
      suggestionsLabel: "Questions suggérées",
      suggestions: [
        "Parlez-moi de REMEDOVA.",
        "Quels services médicaux proposez-vous ?",
        "J'ai besoin de services de santé au travail.",
        "J'ai besoin d'une couverture médicale pour un événement.",
        "Je souhaite établir un partenariat.",
        "Contacter votre équipe."
      ],
      inputPlaceholder: "Posez votre question sur nos services médicaux...",
      sendLabel: "Envoyer",
      typingLabel: "L'assistant REMEDOVA écrit",
      disclaimer:
        "Assistant d'information d'entreprise • En cas d'urgence médicale, contactez immédiatement les secours locaux.",
      retryBtn: "Réessayer",
      requestLinkLabel: "Ouvrir Demander un service",
      offlineHeading: "Activation IA en attente",
      offlineActionLabel: "Demander un service",
      networkError: "Impossible de joindre le serveur IA pour le moment. Veuillez réessayer."
    },
    es: {
      launcherLabel: "Asistente REMEDOVA",
      launcherAria: "Abrir asistente de IA REMEDOVA",
      title: "Asistente IA REMEDOVA",
      subtitle: "Healthcare with Confidence. Excellence with Purpose.",
      statusOnline: "En línea",
      resetTitle: "Reiniciar conversación",
      closeTitle: "Cerrar chat",
      welcome:
        "¡Bienvenido a REMEDOVA! Healthcare with Confidence. Excellence with Purpose. ¿Cómo podemos ayudarle hoy?",
      suggestionsLabel: "Preguntas sugeridas",
      suggestions: [
        "Cuéntame sobre REMEDOVA.",
        "¿Qué servicios médicos ofrecen?",
        "Necesito servicios de salud ocupacional.",
        "Necesito cobertura médica para un evento.",
        "Me interesa una alianza comercial.",
        "Contactar con su equipo."
      ],
      inputPlaceholder: "Consulte sobre servicios médicos, cobertura o alianzas...",
      sendLabel: "Enviar mensaje",
      typingLabel: "El asistente de REMEDOVA está escribiendo",
      disclaimer:
        "Asistente informativo corporativo • Ante emergencias médicas, llame a los servicios de emergencia locales.",
      retryBtn: "Reintentar",
      requestLinkLabel: "Ir a Solicitar Servicio",
      offlineHeading: "Activación de IA pendiente",
      offlineActionLabel: "Solicitar un servicio",
      networkError: "No se pudo conectar con el servidor de IA en este momento."
    },
    ru: {
      launcherLabel: "Ассистент REMEDOVA",
      launcherAria: "Открыть ИИ-ассистент REMEDOVA",
      title: "ИИ-ассистент REMEDOVA",
      subtitle: "Healthcare with Confidence. Excellence with Purpose.",
      statusOnline: "В сети",
      resetTitle: "Сбросить диалог",
      closeTitle: "Закрыть чат",
      welcome:
        "Добро пожаловать в REMEDOVA! Healthcare with Confidence. Excellence with Purpose. Чем мы можем вам помочь сегодня?",
      suggestionsLabel: "Популярные вопросы",
      suggestions: [
        "Расскажите о компании REMEDOVA.",
        "Какие медицинские услуги вы оказываете?",
        "Мне нужны услуги медицины труда.",
        "Нужно медицинское сопровождение мероприятия.",
        "Интересует деловое партнерство.",
        "Связаться с вашей командой."
      ],
      inputPlaceholder: "Задайте вопрос об услугах REMEDOVA...",
      sendLabel: "Отправить",
      typingLabel: "Ассистент REMEDOVA печатает",
      disclaimer:
        "Корпоративный инфо-ассистент • При неотложных состояниях немедленно обратитесь в экстренные службы.",
      retryBtn: "Повторить",
      requestLinkLabel: "Перейти к заявке",
      offlineHeading: "Ожидается активация ИИ",
      offlineActionLabel: "Оформить заявку",
      networkError: "Не удалось подключиться к серверу ИИ. Попробуйте позже."
    },
    pl: {
      launcherLabel: "Asystent REMEDOVA",
      launcherAria: "Otwórz asystenta AI REMEDOVA",
      title: "Asystent AI REMEDOVA",
      subtitle: "Healthcare with Confidence. Excellence with Purpose.",
      statusOnline: "Online",
      resetTitle: "Resetuj rozmowę",
      closeTitle: "Zamknij czat",
      welcome:
        "Witamy w REMEDOVA! Healthcare with Confidence. Excellence with Purpose. W czym możemy dziś pomóc?",
      suggestionsLabel: "Sugerowane pytania",
      suggestions: [
        "Opowiedz mi o firmie REMEDOVA.",
        "Jakie usługi medyczne świadczycie?",
        "Potrzebuję opieki medycyny pracy.",
        "Potrzebuję zabezpieczenia medycznego wydarzenia.",
        "Jestem zainteresowany współpracą biznesową.",
        "Skontaktuj się z zespołem."
      ],
      inputPlaceholder: "Zapytaj o usługi REMEDOVA lub współpracę...",
      sendLabel: "Wyślij",
      typingLabel: "Asystent REMEDOVA pisze",
      disclaimer:
        "Korporacyjny asystent informacyjny • W nagłych wypadkach medycznych wezwij lokalne służby ratunkowe.",
      retryBtn: "Ponów",
      requestLinkLabel: "Przejdź do formularza",
      offlineHeading: "Oczekiwanie na aktywację AI",
      offlineActionLabel: "Zamów usługę",
      networkError: "Nie udało się połączyć z serwerem AI. Spróbuj ponownie."
    },
    it: {
      launcherLabel: "Assistente REMEDOVA",
      launcherAria: "Apri assistente IA REMEDOVA",
      title: "Assistente IA REMEDOVA",
      subtitle: "Healthcare with Confidence. Excellence with Purpose.",
      statusOnline: "Online",
      resetTitle: "Ripristina conversazione",
      closeTitle: "Chiudi chat",
      welcome:
        "Benvenuti in REMEDOVA! Healthcare with Confidence. Excellence with Purpose. Come possiamo assistervi oggi?",
      suggestionsLabel: "Domande suggerite",
      suggestions: [
        "Parlami di REMEDOVA.",
        "Quali servizi medici offrite?",
        "Ho bisogno di servizi di medicina del lavoro.",
        "Ho bisogno di copertura medica per un evento.",
        "Sono interessato a una partnership aziendale.",
        "Contatta il vostro team."
      ],
      inputPlaceholder: "Chiedi informazioni sui servizi REMEDOVA...",
      sendLabel: "Invia messaggio",
      typingLabel: "L'assistente REMEDOVA sta scrivendo",
      disclaimer:
        "Assistente informativo aziendale • Per emergenze mediche contattare subito i servizi di emergenza locali.",
      retryBtn: "Riprova",
      requestLinkLabel: "Richiedi un servizio",
      offlineHeading: "Attivazione IA in attesa",
      offlineActionLabel: "Richiedi un servizio",
      networkError: "Impossibile raggiungere il server IA in questo momento."
    },
    cs: {
      launcherLabel: "Asistent REMEDOVA",
      launcherAria: "Otevřít AI asistenta REMEDOVA",
      title: "AI Asistent REMEDOVA",
      subtitle: "Healthcare with Confidence. Excellence with Purpose.",
      statusOnline: "Online",
      resetTitle: "Resetovat konverzaci",
      closeTitle: "Zavřít chat",
      welcome:
        "Vítejte v REMEDOVA! Healthcare with Confidence. Excellence with Purpose. Jak vám dnes můžeme pomoci?",
      suggestionsLabel: "Navrhované dotazy",
      suggestions: [
        "Řekněte mi více o společnosti REMEDOVA.",
        "Jaké zdravotnické služby poskytujete?",
        "Potřebuji služby pracovního lékařství.",
        "Potřebuji zdravotnické zajištění akce.",
        "Mám zájem o obchodní partnerství.",
        "Kontaktovat váš tým."
      ],
      inputPlaceholder: "Zeptejte se na služby REMEDOVA nebo spolupráci...",
      sendLabel: "Odeslat zprávu",
      typingLabel: "Asistent REMEDOVA píše",
      disclaimer:
        "Firemní informační asistent • V případě zdravotní nouze ihned volejte místní záchrannou službu.",
      retryBtn: "Zkusit znovu",
      requestLinkLabel: "Přejít na poptávku",
      offlineHeading: "Čeká se na aktivaci AI",
      offlineActionLabel: "Poptat službu",
      networkError: "Nepodařilo se spojit se serverem AI. Zkuste to prosím znovu."
    }
  };

  function getActiveLang() {
    const htmlLang = (document.documentElement.getAttribute("lang") || "").trim().toLowerCase();
    if (CHAT_UI[htmlLang]) return htmlLang;
    try {
      const saved = (localStorage.getItem("promed_lang") || "").trim().toLowerCase();
      if (CHAT_UI[saved]) return saved;
    } catch (_err) {
      // Ignore storage access errors
    }
    return "en";
  }

  function getUi(lang) {
    return CHAT_UI[lang] || CHAT_UI.en;
  }

  function hasArabicScript(text) {
    return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(String(text || ""));
  }

  function formatTime(isoString, lang) {
    try {
      const d = isoString ? new Date(isoString) : new Date();
      return d.toLocaleTimeString(lang === "ar" ? "ar-EG" : lang || "en", {
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (_err) {
      return "";
    }
  }

  function loadStoredState() {
    try {
      const raw = sessionStorage.getItem(STORAGE_CHAT_KEY);
      if (!raw) return { messages: [] };
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.messages)) return { messages: [] };
      const cleaned = parsed.messages
        .filter(
          (m) =>
            m &&
            (m.role === "user" || m.role === "model") &&
            typeof m.text === "string" &&
            m.text.trim()
        )
        .slice(-MAX_STORED_MESSAGES);
      return { messages: cleaned };
    } catch (_err) {
      return { messages: [] };
    }
  }

  function saveStoredState(messages) {
    try {
      sessionStorage.setItem(
        STORAGE_CHAT_KEY,
        JSON.stringify({ messages: messages.slice(-MAX_STORED_MESSAGES) })
      );
    } catch (_err) {
      // Ignore storage quota errors
    }
  }

  function getLocalizedError(ui, code, serverMessage) {
    if (ui && ui.errors && code && ui.errors[code]) {
      return ui.errors[code];
    }
    return serverMessage || (ui && ui.networkError) || CHAT_UI.en.networkError;
  }

  function isAllowlistedUrl(rawUrl) {
    const url = String(rawUrl || "").trim();
    return (
      /^request\.html(?:\?service=[a-z-]+)?$/i.test(url) ||
      /^index\.html(?:#[a-z-]+)?$/i.test(url) ||
      /^mailto:info@pro-medservices\.example$/i.test(url) ||
      /^tel:\+201000000000$/.test(url) ||
      /^https:\/\/wa\.me\/201000000000$/.test(url)
    );
  }

  // Safely render formatted plain text (paragraphs, bullet lists, **bold**, safe REMEDOVA links)
  function renderFormattedContent(container, rawText) {
    const lines = String(rawText || "").replace(/\r\n/g, "\n").split("\n");
    let listEl = null;

    function appendInlineNodes(parent, text) {
      const tokenRegex =
        /(\[[^\]\n]+\]\([^)\s]+\)|\*\*[^*]+\*\*|request\.html(?:\?service=[a-z-]+)?|info@pro-medservices\.example|\+20\s?100\s?000\s?0000)/gi;
      let lastIndex = 0;
      let match;

      while ((match = tokenRegex.exec(text)) !== null) {
        if (match.index > lastIndex) {
          parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
        }
        const token = match[0];
        if (token.startsWith("[") && token.includes("](") && token.endsWith(")")) {
          const mdMatch = token.match(/^\[([^\]\n]+)\]\(([^)\s]+)\)$/);
          if (mdMatch && isAllowlistedUrl(mdMatch[2])) {
            const link = document.createElement("a");
            link.href = mdMatch[2].trim();
            link.className = "remedova-chat__inline-link";
            link.textContent = mdMatch[1];
            if (link.href.startsWith("https://")) {
              link.target = "_blank";
              link.rel = "noopener noreferrer";
            }
            parent.appendChild(link);
          } else {
            parent.appendChild(document.createTextNode(mdMatch ? mdMatch[1] : token));
          }
        } else if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
          const strong = document.createElement("strong");
          strong.textContent = token.slice(2, -2);
          parent.appendChild(strong);
        } else if (token.toLowerCase().startsWith("request.html")) {
          const link = document.createElement("a");
          link.href = token;
          link.className = "remedova-chat__inline-link";
          link.textContent = token;
          parent.appendChild(link);
        } else if (token.toLowerCase() === "info@pro-medservices.example") {
          const mail = document.createElement("a");
          mail.href = "mailto:info@pro-medservices.example";
          mail.className = "remedova-chat__inline-link";
          mail.textContent = token;
          parent.appendChild(mail);
        } else if (token.replace(/\s+/g, "") === "+201000000000") {
          const tel = document.createElement("a");
          tel.href = "tel:+201000000000";
          tel.className = "remedova-chat__inline-link";
          tel.textContent = token;
          parent.appendChild(tel);
        } else {
          parent.appendChild(document.createTextNode(token));
        }
        lastIndex = tokenRegex.lastIndex;
      }

      if (lastIndex < text.length) {
        parent.appendChild(document.createTextNode(text.slice(lastIndex)));
      }
    }

    lines.forEach((rawLine) => {
      const trimmed = rawLine.trim();
      if (!trimmed) {
        listEl = null;
        return;
      }

      const bulletMatch = trimmed.match(/^[-*•]\s+(.+)$/);
      const numMatch = trimmed.match(/^\d+[.)]\s+(.+)$/);
      if (bulletMatch || numMatch) {
        if (!listEl) {
          listEl = document.createElement("ul");
          listEl.className = "remedova-chat__list";
          container.appendChild(listEl);
        }
        const li = document.createElement("li");
        appendInlineNodes(li, (bulletMatch || numMatch)[1]);
        listEl.appendChild(li);
      } else {
        listEl = null;
        const p = document.createElement("p");
        p.className = "remedova-chat__para";
        appendInlineNodes(p, trimmed);
        container.appendChild(p);
      }
    });
  }

  // State
  const state = {
    isOpen: false,
    isLoading: false,
    lang: getActiveLang(),
    messages: loadStoredState().messages,
    lastFailedUserMessage: "",
    lastError: null
  };

  // Build root DOM cleanly
  const root = document.createElement("div");
  root.id = "remedovaChatRoot";
  root.className = "remedova-chat-root";

  root.innerHTML = `
    <section
      id="remedovaChatWindow"
      class="remedova-chat-window"
      role="dialog"
      aria-modal="false"
      aria-labelledby="remedovaChatTitle"
      aria-hidden="true"
    >
      <header class="remedova-chat-header">
        <div class="remedova-chat-header__brand">
          <div class="remedova-chat-header__avatar">
            <img src="assets/logo/remedova-mark.webp" alt="REMEDOVA" width="36" height="33">
          </div>
          <div class="remedova-chat-header__titles">
            <div class="remedova-chat-header__title-row">
              <h2 class="remedova-chat-header__title" id="remedovaChatTitle"></h2>
              <span class="remedova-chat-header__status">
                <span class="remedova-chat-header__dot" aria-hidden="true"></span>
                <span id="remedovaChatStatusText"></span>
              </span>
            </div>
            <p class="remedova-chat-header__sub" id="remedovaChatSub"></p>
          </div>
        </div>
        <div class="remedova-chat-header__actions">
          <button type="button" class="remedova-chat-icon-btn" id="remedovaChatReset" aria-label="Reset conversation">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="23 4 23 10 17 10"/>
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
            </svg>
          </button>
          <button type="button" class="remedova-chat-icon-btn" id="remedovaChatClose" aria-label="Close chat">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </header>

      <div class="remedova-chat-messages" id="remedovaChatMessages" aria-live="polite"></div>

      <div class="remedova-chat-composer">
        <form class="remedova-chat-form" id="remedovaChatForm">
          <textarea
            id="remedovaChatInput"
            class="remedova-chat-input"
            rows="1"
            maxlength="1500"
            aria-label="Message REMEDOVA AI Assistant"
          ></textarea>
          <button type="submit" class="remedova-chat-send" id="remedovaChatSend" disabled>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </form>
        <p class="remedova-chat-disclaimer" id="remedovaChatDisclaimer"></p>
      </div>
    </section>

    <button
      type="button"
      id="remedovaChatToggle"
      class="remedova-chat-launcher"
      aria-expanded="false"
      aria-controls="remedovaChatWindow"
    >
      <span class="remedova-chat-launcher__ring" aria-hidden="true"></span>
      <span class="remedova-chat-launcher__icon remedova-chat-launcher__icon--open" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          <path d="M8 10h8"/>
          <path d="M8 14h5"/>
        </svg>
      </span>
      <span class="remedova-chat-launcher__icon remedova-chat-launcher__icon--close" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </span>
      <span class="remedova-chat-launcher__label" id="remedovaChatLauncherLabel"></span>
    </button>
  `;

  document.body.appendChild(root);

  // Cached element references
  const chatWindow = document.getElementById("remedovaChatWindow");
  const toggleBtn = document.getElementById("remedovaChatToggle");
  const closeBtn = document.getElementById("remedovaChatClose");
  const resetBtn = document.getElementById("remedovaChatReset");
  const messagesEl = document.getElementById("remedovaChatMessages");
  const chatForm = document.getElementById("remedovaChatForm");
  const inputEl = document.getElementById("remedovaChatInput");
  const sendBtn = document.getElementById("remedovaChatSend");
  const titleEl = document.getElementById("remedovaChatTitle");
  const statusTextEl = document.getElementById("remedovaChatStatusText");
  const subEl = document.getElementById("remedovaChatSub");
  const disclaimerEl = document.getElementById("remedovaChatDisclaimer");
  const launcherLabelEl = document.getElementById("remedovaChatLauncherLabel");

  function syncUiLanguage() {
    state.lang = getActiveLang();
    const ui = getUi(state.lang);
    const isRtl = state.lang === "ar";

    chatWindow.setAttribute("dir", isRtl ? "rtl" : "ltr");
    titleEl.textContent = ui.title;
    subEl.textContent = ui.subtitle;
    statusTextEl.textContent = ui.statusOnline;
    disclaimerEl.textContent = ui.disclaimer;
    launcherLabelEl.textContent = ui.launcherLabel;
    toggleBtn.setAttribute("aria-label", ui.launcherAria);
    resetBtn.setAttribute("title", ui.resetTitle);
    resetBtn.setAttribute("aria-label", ui.resetTitle);
    closeBtn.setAttribute("title", ui.closeTitle);
    closeBtn.setAttribute("aria-label", ui.closeTitle);
    inputEl.setAttribute("placeholder", ui.inputPlaceholder);
    inputEl.setAttribute("aria-label", ui.inputPlaceholder);
    sendBtn.setAttribute("title", ui.sendLabel);
    sendBtn.setAttribute("aria-label", ui.sendLabel);

    renderMessages();
  }

  function createBubbleNode(role, text, timestamp) {
    const isUser = role === "user";
    const row = document.createElement("div");
    row.className = `remedova-chat-msg ${isUser ? "remedova-chat-msg--user" : "remedova-chat-msg--bot"}`;
    const msgDir = hasArabicScript(text) ? "rtl" : state.lang === "ar" && !isUser && text === getUi("ar").welcome ? "rtl" : "ltr";
    row.setAttribute("dir", msgDir);

    if (!isUser) {
      const avatar = document.createElement("div");
      avatar.className = "remedova-chat-msg__avatar";
      const img = document.createElement("img");
      img.src = "assets/logo/remedova-mark.webp";
      img.alt = "REMEDOVA";
      img.width = 22;
      img.height = 20;
      avatar.appendChild(img);
      row.appendChild(avatar);
    }

    const col = document.createElement("div");
    col.className = "remedova-chat-msg__content";

    const bubble = document.createElement("div");
    bubble.className = "remedova-chat-bubble";
    if (isUser) {
      bubble.textContent = text;
    } else {
      renderFormattedContent(bubble, text);
    }
    col.appendChild(bubble);

    if (timestamp) {
      const time = document.createElement("span");
      time.className = "remedova-chat-msg__time";
      time.textContent = formatTime(timestamp, hasArabicScript(text) ? "ar" : state.lang);
      col.appendChild(time);
    }

    row.appendChild(col);
    return row;
  }

  function renderMessages() {
    const ui = getUi(state.lang);
    messagesEl.innerHTML = "";

    // Welcome bubble always leads the thread
    const welcomeRow = createBubbleNode("model", ui.welcome, null);
    messagesEl.appendChild(welcomeRow);

    // Quick suggested prompts when conversation has not started yet
    if (state.messages.length === 0 && !state.isLoading) {
      const suggestWrap = document.createElement("div");
      suggestWrap.className = "remedova-chat-suggestions";

      const suggestTitle = document.createElement("div");
      suggestTitle.className = "remedova-chat-suggestions__label";
      suggestTitle.textContent = ui.suggestionsLabel;
      suggestWrap.appendChild(suggestTitle);

      const chipList = document.createElement("div");
      chipList.className = "remedova-chat-suggestions__list";

      ui.suggestions.forEach((question) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "remedova-chat-chip";
        chip.textContent = question;
        chip.addEventListener("click", () => {
          sendMessage(question);
        });
        chipList.appendChild(chip);
      });

      suggestWrap.appendChild(chipList);
      messagesEl.appendChild(suggestWrap);
    }

    // Conversation messages
    state.messages.forEach((msg) => {
      messagesEl.appendChild(createBubbleNode(msg.role, msg.text, msg.timestamp));
    });

    // Typing indicator
    if (state.isLoading) {
      const typingRow = document.createElement("div");
      typingRow.className = "remedova-chat-msg remedova-chat-msg--bot";
      typingRow.setAttribute("aria-label", ui.typingLabel);

      const avatar = document.createElement("div");
      avatar.className = "remedova-chat-msg__avatar";
      const img = document.createElement("img");
      img.src = "assets/logo/remedova-mark.webp";
      img.alt = "REMEDOVA";
      img.width = 22;
      img.height = 20;
      avatar.appendChild(img);
      typingRow.appendChild(avatar);

      const bubble = document.createElement("div");
      bubble.className = "remedova-chat-bubble remedova-chat-bubble--typing";
      bubble.innerHTML = "<span></span><span></span><span></span>";
      typingRow.appendChild(bubble);

      messagesEl.appendChild(typingRow);
    }

    // Error / Not configured notice
    if (state.lastError) {
      const errCard = document.createElement("div");
      errCard.className = "remedova-chat-alert";
      errCard.setAttribute("role", "alert");

      if (state.lastError.code === "AI_NOT_CONFIGURED") {
        const heading = document.createElement("strong");
        heading.textContent = ui.offlineHeading;
        errCard.appendChild(heading);
      }

      const p = document.createElement("p");
      p.textContent = state.lastError.message;
      errCard.appendChild(p);

      const actions = document.createElement("div");
      actions.className = "remedova-chat-alert__actions";

      if (state.lastFailedUserMessage && state.lastError.code !== "AI_NOT_CONFIGURED") {
        const retryBtn = document.createElement("button");
        retryBtn.type = "button";
        retryBtn.className = "remedova-chat-alert__btn";
        retryBtn.textContent = ui.retryBtn;
        retryBtn.addEventListener("click", () => {
          const retryText = state.lastFailedUserMessage;
          state.lastError = null;
          requestAiReply(retryText, { skipAppendUser: true });
        });
        actions.appendChild(retryBtn);
      }

      const reqLink = document.createElement("a");
      reqLink.href = "request.html";
      reqLink.className = "remedova-chat-alert__link";
      reqLink.textContent =
        state.lastError.code === "AI_NOT_CONFIGURED"
          ? ui.offlineActionLabel
          : ui.requestLinkLabel;
      actions.appendChild(reqLink);

      errCard.appendChild(actions);
      messagesEl.appendChild(errCard);
    }

    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function updateComposerState() {
    const hasText = inputEl.value.trim().length > 0;
    sendBtn.disabled = state.isLoading || !hasText;
  }

  function autoResizeInput() {
    inputEl.style.height = "auto";
    inputEl.style.height = `${Math.min(inputEl.scrollHeight, 112)}px`;
  }

  function setChatOpen(open) {
    state.isOpen = Boolean(open);
    root.classList.toggle("is-open", state.isOpen);
    chatWindow.setAttribute("aria-hidden", String(!state.isOpen));
    toggleBtn.setAttribute("aria-expanded", String(state.isOpen));

    if (state.isOpen) {
      messagesEl.scrollTop = messagesEl.scrollHeight;
      setTimeout(() => {
        inputEl.focus();
      }, 160);
    }
  }

  function resetConversation() {
    state.messages = [];
    state.lastError = null;
    state.lastFailedUserMessage = "";
    state.isLoading = false;
    saveStoredState([]);
    updateComposerState();
    renderMessages();
    inputEl.focus();
  }

  async function requestAiReply(userText, options = {}) {
    const ui = getUi(state.lang);

    if (!options.skipAppendUser) {
      state.messages.push({
        role: "user",
        text: userText,
        timestamp: new Date().toISOString()
      });
      saveStoredState(state.messages);
    }

    state.lastError = null;
    state.lastFailedUserMessage = userText;
    state.isLoading = true;
    updateComposerState();
    renderMessages();

    const pageType = window.location.pathname.includes("request") ? "request" : "home";

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: state.messages.map((m) => ({ role: m.role, text: m.text })),
          lang: state.lang,
          page: pageType
        })
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok || !data.reply) {
        const errorCode = data.code || "UPSTREAM_ERROR";
        state.lastError = {
          code: errorCode,
          message: getLocalizedError(ui, errorCode, data.error)
        };
      } else {
        state.lastFailedUserMessage = "";
        state.messages.push({
          role: "model",
          text: data.reply,
          timestamp: data.timestamp || new Date().toISOString()
        });
        saveStoredState(state.messages);
      }
    } catch (_err) {
      state.lastError = {
        code: "NETWORK_ERROR",
        message: ui.networkError
      };
    } finally {
      state.isLoading = false;
      updateComposerState();
      renderMessages();
    }
  }

  function sendMessage(rawText) {
    if (state.isLoading) return;
    const text = String(rawText || inputEl.value || "").trim();
    if (!text) return;

    inputEl.value = "";
    autoResizeInput();
    updateComposerState();
    requestAiReply(text);
  }

  // Event bindings
  toggleBtn.addEventListener("click", () => setChatOpen(!state.isOpen));
  closeBtn.addEventListener("click", () => {
    setChatOpen(false);
    toggleBtn.focus();
  });
  resetBtn.addEventListener("click", resetConversation);

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    sendMessage();
  });

  inputEl.addEventListener("input", () => {
    autoResizeInput();
    updateComposerState();
  });

  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      sendMessage();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.isOpen) {
      setChatOpen(false);
      toggleBtn.focus();
    }
  });

  // Sync automatically whenever main.js / request.js changes <html lang="..."> or dir
  const langObserver = new MutationObserver(() => {
    const active = getActiveLang();
    if (active !== state.lang) {
      syncUiLanguage();
    }
  });
  langObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang", "dir"]
  });

  // Initial render
  syncUiLanguage();
  updateComposerState();
})();
