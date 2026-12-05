/* ═══════════════════════════════════════════════════════════════════════
   MR.CARE — CARE OS AI ASSISTANT
   ----------------------------------------------------------------------
   The same layered Mr.Doc character, warm clinical voice and multilingual
   behaviour, rebuilt for the CARE OS hospital workspace:

     • layered character rig (idle, watching, thinking, talking, happy)
     • multilingual voice (auto-detect + 20 languages) with Gemini TTS
       when the server has a key, and the browser voice as a fallback
     • live hospital record answers from the CARE OS data store
     • optional AI provider answers when the server is configured
     • voice input (microphone) and medical-report upload/explanation
     • conversation persisted with the CARE OS SQLite backend
   ═══════════════════════════════════════════════════════════════════════ */
(() => {
  "use strict";

  const THREAD_ID = "mr-care";
  const LEGACY_THREAD_ID = "main";
  const HISTORY_LIMIT = 200;
  const PREFS_KEY = "careos_mrcare_voice";
  const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
  const API_BASE = window.location.protocol === "file:" ? "http://localhost:8080" : "";

  /* ── Character assets (shared with the Mr.Doc project) ─────────────── */
  const IMG = {
    h: {
      happy: "assets/h_happy.png",
      gaze: "assets/h_gaze_embedded.png",
      blink: "assets/h_blink_embedded.png",
      say_c: "assets/h_say_c_embedded.png",
      say_b: "assets/h_say_b_embedded.png",
      say_a: "assets/h_say_a_embedded.png"
    },
    b: {
      b_down: "assets/b_b_down.png",
      b_left: "assets/b_b_left.png",
      b_open: "assets/b_b_open.png",
      b_wide: "assets/b_b_wide.png",
      back: "assets/b_back.png"
    }
  };

  const EXP = {
    idle:     { h: "happy", b: "b_down", label: "Idle · Ready to help" },
    greeting: { h: "happy", b: "b_wide", label: "Greeting · Welcome!" },
    watching: { h: "gaze",  b: "b_down", label: "Watching · Reading your message" },
    thinking: { h: "gaze",  b: "b_down", label: "Thinking · Checking records" },
    talking:  { h: "happy", b: "b_open", label: "Talking · Explaining" },
    happy:    { h: "say_a", b: "b_wide", label: "Happy · Glad to help" },
    worried:  { h: "gaze",  b: "b_down", label: "Alert · Please check this" }
  };

  const LANGUAGES = [
    { code: "auto",  label: "Auto-detect", native: "All languages" },
    { code: "en-IN", label: "English (India)", native: "English" },
    { code: "en-US", label: "English (US)", native: "English" },
    { code: "hi-IN", label: "Hindi", native: "हिन्दी" },
    { code: "te-IN", label: "Telugu", native: "తెలుగు" },
    { code: "ta-IN", label: "Tamil", native: "தமிழ்" },
    { code: "kn-IN", label: "Kannada", native: "ಕನ್ನಡ" },
    { code: "ml-IN", label: "Malayalam", native: "മലയാളം" },
    { code: "bn-IN", label: "Bengali", native: "বাংলা" },
    { code: "mr-IN", label: "Marathi", native: "मराठी" },
    { code: "gu-IN", label: "Gujarati", native: "ગુજરાતી" },
    { code: "pa-IN", label: "Punjabi", native: "ਪੰਜਾਬੀ" },
    { code: "ur-PK", label: "Urdu", native: "اردو" },
    { code: "es-ES", label: "Spanish", native: "Español" },
    { code: "fr-FR", label: "French", native: "Français" },
    { code: "de-DE", label: "German", native: "Deutsch" },
    { code: "ar-SA", label: "Arabic", native: "العربية" },
    { code: "ru-RU", label: "Russian", native: "Русский" },
    { code: "zh-CN", label: "Chinese", native: "中文" },
    { code: "ja-JP", label: "Japanese", native: "日本語" },
    { code: "ko-KR", label: "Korean", native: "한국어" }
  ];

  const LANG_NAMES = {
    en: "English", hi: "Hindi", te: "Telugu", ta: "Tamil", kn: "Kannada",
    ml: "Malayalam", bn: "Bengali", mr: "Marathi", gu: "Gujarati", pa: "Punjabi",
    ur: "Urdu", es: "Spanish", fr: "French", de: "German", ar: "Arabic",
    ru: "Russian", zh: "Chinese", ja: "Japanese", ko: "Korean"
  };

  const DEFAULT_PREFS = { lang: "auto", voiceURI: "", rate: 1, pitch: 1, enabled: true };

  /* ── Localised labels ──────────────────────────────────────────────── */
  const T = {
    en: {
      apptTitle: "**Appointments ({n})**",
      confirmed: "Confirmed", pending: "Pending", cancelled: "Cancelled",
      patientTitle: "**Patient registry ({n})**", active: "Active", admittedNow: "Currently admitted",
      doctorTitle: "**Doctor roster ({n})**", available: "available", notAvailable: "unavailable",
      bedTitle: "**Beds & rooms**", admitted: "Admitted patients", wardsInUse: "Wards in use", freeSlots: "Free bed entries",
      stockTitle: "**Pharmacy stock ({n})**", lowStock: "Low or critical items",
      billTitle: "**Billing ({n})**", paid: "Paid", overdue: "Overdue", outstanding: "Outstanding", billed: "Total billed",
      snapshot: "**CARE OS snapshot**",
      greeting: "Hello! I'm **Mr.Care**, your CARE OS clinical copilot. I can see your chat and check live hospital records right now: **{p} patients**, **{a} appointments**, **{d} doctors** and **{r} bed records**. What would you like to check?",
      thanks: "You're very welcome! I'm always here for hospital stats, patient summaries and clinical questions.",
      fallback: "I read your message: **\"{q}\"**. Right now CARE OS has **{p} patients**, **{a} appointments**, **{d} doctors**, **{r} bed records** and **{i} pharmacy items**. Ask me about any of those, or upload a medical report for a plain-language explanation.",
      uploadNeedKey: "I can read and explain medical reports, but the CARE OS server needs a **Gemini API key** for document analysis. Add `GEMINI_API_KEY` to `.env`, restart the server, then upload the report again.",
      uploadTitle: "**Report analysis**",
      uploadNotRead: "I could not read that document. Please try a clearer photo or a smaller PDF.",
      voiceUnsupported: "Voice input is not available in this browser. Chrome or Edge works best.",
      noVoice: "No matching system voice was found; using the closest available voice.",
      room: "Room", bed: "Bed", doctor: "Doctor",
      noRecords: "No matching records found."
    },
    hi: {
      apptTitle: "**अपॉइंटमेंट ({n})**",
      confirmed: "पुष्ट", pending: "लंबित", cancelled: "रद्द",
      patientTitle: "**मरीज़ सूची ({n})**", active: "सक्रिय", admittedNow: "वर्तमान में भर्ती",
      doctorTitle: "**डॉक्टर सूची ({n})**", available: "उपलब्ध", notAvailable: "अनुपलब्ध",
      bedTitle: "**बेड और कमरे**", admitted: "भर्ती मरीज़", wardsInUse: "उपयोग में वार्ड", freeSlots: "खाली बेड प्रविष्टियाँ",
      stockTitle: "**फार्मेसी स्टॉक ({n})**", lowStock: "कम या गंभीर स्टॉक",
      billTitle: "**बिलिंग ({n})**", paid: "भुगतान हुआ", overdue: "अतिदेय", outstanding: "बकाया", billed: "कुल बिल",
      snapshot: "**CARE OS सारांश**",
      greeting: "नमस्ते! मैं **Mr.Care** हूँ, आपका CARE OS क्लिनिकल सहायक। मैं आपकी बातचीत देख सकता हूँ और लाइव अस्पताल रिकॉर्ड जाँच सकता हूँ: **{p} मरीज़**, **{a} अपॉइंटमेंट**, **{d} डॉक्टर** और **{r} बेड रिकॉर्ड**। आप क्या जाँचना चाहेंगे?",
      thanks: "आपका बहुत स्वागत है! अस्पताल के आँकड़े, मरीज़ सारांश और क्लिनिकल सवालों के लिए मैं हमेशा उपलब्ध हूँ।",
      fallback: "मैंने आपका संदेश पढ़ा: **\"{q}\"**। अभी CARE OS में **{p} मरीज़**, **{a} अपॉइंटमेंट**, **{d} डॉक्टर**, **{r} बेड रिकॉर्ड** और **{i} फार्मेसी आइटम** हैं। इनके बारे में पूछें या मेडिकल रिपोर्ट अपलोड करें।",
      uploadNeedKey: "मैं मेडिकल रिपोर्ट पढ़ सकता हूँ, लेकिन दस्तावेज़ विश्लेषण के लिए CARE OS सर्वर में **Gemini API key** चाहिए। `.env` में `GEMINI_API_KEY` जोड़ें और सर्वर पुनः चालू करें।",
      uploadTitle: "**रिपोर्ट विश्लेषण**",
      uploadNotRead: "मैं यह दस्तावेज़ नहीं पढ़ सका। कृपया स्पष्ट फ़ोटो या छोटी PDF आज़माएँ।",
      voiceUnsupported: "इस ब्राउज़र में आवाज़ इनपुट उपलब्ध नहीं है। Chrome या Edge बेहतर है।",
      noVoice: "कोई मिलती आवाज़ नहीं मिली; निकटतम उपलब्ध आवाज़ का उपयोग हो रहा है।",
      room: "कमरा", bed: "बेड", doctor: "डॉक्टर",
      noRecords: "कोई मिलता रिकॉर्ड नहीं मिला।"
    },
    te: {
      apptTitle: "**అపాయింట్‌మెంట్‌లు ({n})**",
      confirmed: "నిర్ధారిత", pending: "పెండింగ్", cancelled: "రద్దు",
      patientTitle: "**రోగుల జాబితా ({n})**", active: "క్రియాశీల", admittedNow: "ప్రస్తుతం చేరినవారు",
      doctorTitle: "**వైద్యుల జాబితా ({n})**", available: "అందుబాటులో", notAvailable: "అందుబాటులో లేరు",
      bedTitle: "**పడకలు మరియు గదులు**", admitted: "చేరిన రోగులు", wardsInUse: "ఉపయోగంలో ఉన్న వార్డులు", freeSlots: "ఖాళీ పడకలు",
      stockTitle: "**ఫార్మసీ నిల్వ ({n})**", lowStock: "తక్కువ లేదా క్లిష్టమైన నిల్వ",
      billTitle: "**బిల్లింగ్ ({n})**", paid: "చెల్లించారు", overdue: "గడువు మించింది", outstanding: "బాకీ", billed: "మొత్తం బిల్లు",
      snapshot: "**CARE OS సారాంశం**",
      greeting: "నమస్కారం! నేను **Mr.Care**, మీ CARE OS క్లినికల్ సహాయకుడు. మీ సంభాషణను చూసి లైవ్ ఆసుపత్రి రికార్డులను తనిఖీ చేయగలను: **{p} రోగులు**, **{a} అపాయింట్‌మెంట్‌లు**, **{d} వైద్యులు**, **{r} పడక రికార్డులు**. ఏమి చూడాలనుకుంటున్నారు?",
      thanks: "మీకు స్వాగతం! ఆసుపత్రి గణాంకాలు, రోగి సారాంశాలు మరియు క్లినికల్ ప్రశ్నలకు నేను ఎప్పుడూ సిద్ధం.",
      fallback: "మీ సందేశం చదివాను: **\"{q}\"**. ప్రస్తుతం CARE OSలో **{p} రోగులు**, **{a} అపాయింట్‌మెంట్‌లు**, **{d} వైద్యులు**, **{r} పడక రికార్డులు**, **{i} ఫార్మసీ వస్తువులు** ఉన్నాయి. వాటి గురించి అడగండి లేదా మెడికల్ రిపోర్ట్ అప్‌లోడ్ చేయండి.",
      uploadNeedKey: "నేను మెడికల్ రిపోర్ట్‌లను చదవగలను, కానీ పత్ర విశ్లేషణకు CARE OS సర్వర్‌లో **Gemini API key** అవసరం. `.env`లో `GEMINI_API_KEY` జోడించి సర్వర్‌ను పునఃప్రారంభించండి.",
      uploadTitle: "**రిపోర్ట్ విశ్లేషణ**",
      uploadNotRead: "ఆ పత్రాన్ని చదవలేకపోయాను. స్పష్టమైన ఫోటో లేదా చిన్న PDF ప్రయత్నించండి.",
      voiceUnsupported: "ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు. Chrome లేదా Edge ఉత్తమం.",
      noVoice: "సరిపోయే సిస్టమ్ వాయిస్ లేదు; దగ్గరి వాయిస్ ఉపయోగిస్తున్నాను.",
      room: "గది", bed: "పడక", doctor: "వైద్యుడు",
      noRecords: "సరిపోయే రికార్డులు లేవు."
    },
    ta: {
      apptTitle: "**சந்திப்புகள் ({n})**",
      confirmed: "உறுதி", pending: "நிலுவை", cancelled: "ரத்து",
      patientTitle: "**நோயாளர் பட்டியல் ({n})**", active: "செயலில்", admittedNow: "தற்போது அனுமதிக்கப்பட்டவர்கள்",
      doctorTitle: "**மருத்துவர் பட்டியல் ({n})**", available: "கிடைக்கிறார்கள்", notAvailable: "கிடைக்கவில்லை",
      bedTitle: "**படுக்கைகள் & அறைகள்**", admitted: "அனுமதிக்கப்பட்ட நோயாளர்கள்", wardsInUse: "பயன்பாட்டில் உள்ள வார்டுகள்", freeSlots: "காலி படுக்கைகள்",
      stockTitle: "**மருந்தக இருப்பு ({n})**", lowStock: "குறைவு அல்லது ஆபத்தான இருப்பு",
      billTitle: "**பில்லிங் ({n})**", paid: "செலுத்தப்பட்டது", overdue: "தாமதம்", outstanding: "நிலுவை", billed: "மொத்த பில்",
      snapshot: "**CARE OS சுருக்கம்**",
      greeting: "வணக்கம்! நான் **Mr.Care**, உங்கள் CARE OS மருத்துவ உதவியாளர். உங்கள் உரையாடலைப் பார்த்து நேரடி மருத்துவமனை பதிவுகளைச் சரிபார்க்க முடியும்: **{p} நோயாளர்கள்**, **{a} சந்திப்புகள்**, **{d} மருத்துவர்கள்**, **{r} படுக்கை பதிவுகள்**. எதைப் பார்க்க விரும்புகிறீர்கள்?",
      thanks: "மிக்க நன்றி! மருத்துவமனை புள்ளிவிவரங்கள், நோயாளர் சுருக்கங்கள் மற்றும் மருத்துவ கேள்விகளுக்கு நான் எப்போதும் தயார்.",
      fallback: "உங்கள் செய்தியைப் படித்தேன்: **\"{q}\"**. இப்போது CARE OS-ல் **{p} நோயாளர்கள்**, **{a} சந்திப்புகள்**, **{d} மருத்துவர்கள்**, **{r} படக்கை பதிவுகள்**, **{i} மருந்தக பொருட்கள்** உள்ளன. அவற்றைப் பற்றிக் கேளுங்கள் அல்லது மருத்துவ அறிக்கையைப் பதிவேற்றுங்கள்.",
      uploadNeedKey: "மருத்துவ அறிக்கைகளைப் படிக்க முடியும், ஆனால் ஆவண பகுப்பாய்வுக்கு CARE OS சேவையகத்தில் **Gemini API key** தேவை. `.env`-ல் `GEMINI_API_KEY` சேர்த்து சேவையகத்தை மீண்டும் தொடங்குங்கள்.",
      uploadTitle: "**அறிக்கை பகுப்பாய்வு**",
      uploadNotRead: "அந்த ஆவணத்தைப் படிக்க முடியவில்லை. தெளிவான புகைப்படம் அல்லது சிறிய PDF முயற்சிக்கவும்.",
      voiceUnsupported: "இந்த உலாவியில் குரல் உள்ளீடு இல்லை. Chrome அல்லது Edge சிறந்தது.",
      noVoice: "பொருத்தமான குரல் இல்லை; அருகிலுள்ள குரலைப் பயன்படுத்துகிறேன்.",
      room: "அறை", bed: "படுக்கை", doctor: "மருத்துவர்",
      noRecords: "பொருத்தமான பதிவுகள் இல்லை."
    }
  };

  /* ── Module state ──────────────────────────────────────────────────── */
  let initialized = false;
  let busy = false;
  let currentState = "idle";
  let blinkTimer = null;
  let mouthTimer = null;
  let gestureTimer = null;
  let idleResetTimer = null;
  let streamTimer = null;
  let streamBot = null;
  let replyToken = 0;
  let currentAudio = null;
  let speechActive = false;
  let recognition = null;
  let listening = false;
  let aiStatus = { chat: false, tts: false, vision: false, configured: false };
  let aiStatusChecked = false;
  let prefs = loadPrefs();
  let voiceEnabled = prefs.enabled !== false;
  let lastLang = "";

  let headEl, bodyEl, stageEl;

  /* ── Small helpers ─────────────────────────────────────────────────── */
  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      return raw ? { ...DEFAULT_PREFS, ...JSON.parse(raw) } : { ...DEFAULT_PREFS };
    } catch (e) {
      return { ...DEFAULT_PREFS };
    }
  }

  function savePrefs() {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (e) {}
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatReplyHtml(text) {
    const safe = escapeHtml(text)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
    const lines = safe.split("\n").map((line) => {
      if (/^\s*[•–]\s+/.test(line)) return `<li>${line.replace(/^\s*[•–]\s+/, "")}</li>`;
      return line;
    });
    let html = "";
    let inList = false;
    lines.forEach((line) => {
      if (line.startsWith("<li>")) {
        if (!inList) { html += "<ul>"; inList = true; }
        html += line;
      } else {
        if (inList) { html += "</ul>"; inList = false; }
        html += (html ? "<br>" : "") + line;
      }
    });
    if (inList) html += "</ul>";
    return html;
  }

  function clockStr(ts) {
    try {
      return new Date(ts || Date.now()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      return "";
    }
  }

  function langPrefix(lang) {
    return String(lang || "en").split("-")[0].toLowerCase();
  }

  function L(lang, key) {
    const prefix = langPrefix(lang);
    const dict = T[prefix] || T.en;
    return dict[key] != null ? dict[key] : (T.en[key] || key);
  }

  function fill(template, vars) {
    return String(template).replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));
  }

  function money(n) {
    let per = 60;
    try {
      if (typeof INR_PER_UNIT !== "undefined" && Number(INR_PER_UNIT)) per = Number(INR_PER_UNIT);
    } catch (e) {}
    try { return "₹" + (Number(n || 0) * per).toLocaleString("en-IN", { maximumFractionDigits: 0 }); }
    catch (e) { return "₹" + n; }
  }

  function detectLanguage(text) {
    const s = String(text || "");
    if (/[\u0900-\u097F]/.test(s)) return "hi-IN";
    if (/[\u0C00-\u0C7F]/.test(s)) return "te-IN";
    if (/[\u0B80-\u0BFF]/.test(s)) return "ta-IN";
    if (/[\u0C80-\u0CFF]/.test(s)) return "kn-IN";
    if (/[\u0D00-\u0D7F]/.test(s)) return "ml-IN";
    if (/[\u0980-\u09FF]/.test(s)) return "bn-IN";
    if (/[\u0A80-\u0AFF]/.test(s)) return "gu-IN";
    if (/[\u0A00-\u0A7F]/.test(s)) return "pa-IN";
    if (/[\u0600-\u06FF]/.test(s)) return "ar-SA";
    if (/[\u0400-\u04FF]/.test(s)) return "ru-RU";
    if (/[\u3040-\u30FF]/.test(s)) return "ja-JP";
    if (/[\uAC00-\uD7AF]/.test(s)) return "ko-KR";
    if (/[\u4E00-\u9FFF]/.test(s)) return "zh-CN";
    if (/\b(hola|buenos|cómo|cuántos|pacientes|camas|gracias)\b/i.test(s)) return "es-ES";
    if (/\b(bonjour|salut|combien|médecins|lits|merci)\b/i.test(s)) return "fr-FR";
    if (/\b(hallo|guten|wie viele|betten|ärzte|danke)\b/i.test(s)) return "de-DE";
    return "en-IN";
  }

  function effectiveLang(sampleText) {
    if (prefs.lang && prefs.lang !== "auto") return prefs.lang;
    return detectLanguage(sampleText || "");
  }

  function langName(lang) {
    return LANG_NAMES[langPrefix(lang)] || "English";
  }

  /* app.js declares DATA and Store with top-level const, so they are global
     lexical bindings rather than window properties. Read them safely. */
  function appData() {
    try {
      if (typeof DATA !== "undefined" && DATA) return DATA;
    } catch (e) {}
    return window.DATA || {};
  }

  function storeApi() {
    try {
      if (typeof Store !== "undefined" && Store) return Store;
    } catch (e) {}
    return window.Store || null;
  }

  /* ── Character rig ─────────────────────────────────────────────────── */
  function buildCharacter() {
    headEl = document.getElementById("mrcare-head");
    bodyEl = document.getElementById("mrcare-body");
    stageEl = document.getElementById("chibi-stage");
    if (!headEl || !bodyEl || headEl.dataset.ready) return;

    Object.keys(IMG.b).forEach((key) => {
      const img = document.createElement("img");
      img.src = IMG.b[key];
      img.alt = "";
      img.dataset.k = key;
      img.addEventListener("error", () => {
        img.onerror = null;
        if (img.src.includes("b_b_")) img.src = img.src.replace("b_b_", "b_");
      });
      bodyEl.appendChild(img);
    });
    Object.keys(IMG.h).forEach((key) => {
      const img = document.createElement("img");
      img.src = IMG.h[key];
      img.alt = "";
      img.dataset.k = key;
      headEl.appendChild(img);
    });
    headEl.dataset.ready = "1";
    showHead("happy");
    showBody("b_down");
  }

  function showHead(key) {
    if (!headEl) return;
    headEl.querySelectorAll("img").forEach((img) => {
      img.classList.toggle("on", img.dataset.k === key);
    });
  }

  function showBody(key) {
    if (!bodyEl) return;
    bodyEl.querySelectorAll("img").forEach((img) => {
      img.classList.toggle("on", img.dataset.k === key);
    });
  }

  function setMouthTalking(on) {
    if (mouthTimer) { clearInterval(mouthTimer); mouthTimer = null; }
    if (gestureTimer) { clearInterval(gestureTimer); gestureTimer = null; }
    if (!on) {
      showHead(EXP[currentState] ? EXP[currentState].h : "happy");
      showBody(EXP[currentState] ? EXP[currentState].b : "b_down");
      return;
    }
    const frames = ["say_a", "say_b", "say_c", "say_a", "happy", "say_b", "say_c", "happy"];
    let n = 0;
    showBody("b_open");
    mouthTimer = setInterval(() => showHead(frames[n++ % frames.length]), 130);
    const bodies = ["b_open", "b_wide", "b_open"];
    let m = 0;
    gestureTimer = setInterval(() => showBody(bodies[++m % bodies.length]), 1800);
  }

  function triggerBlink() {
    if (!headEl) return;
    const page = document.getElementById("page-ai-assistant");
    if (document.hidden || !page || !page.classList.contains("active")) return;
    if (currentState === "talking" || currentState === "greeting") return;
    const current = headEl.querySelector("img.on");
    showHead("blink");
    setTimeout(() => {
      if (currentState !== "talking" && currentState !== "greeting") {
        showHead(current ? current.dataset.k : "happy");
      }
    }, 130);
  }

  function startBlinkLoop() {
    if (blinkTimer) clearInterval(blinkTimer);
    blinkTimer = setInterval(triggerBlink, 3400);
  }

  function setCharacterState(state, bubbleText) {
    currentState = EXP[state] ? state : "idle";
    const expr = EXP[currentState];
    stageEl = stageEl || document.getElementById("chibi-stage");
    if (stageEl) stageEl.setAttribute("data-state", currentState);

    const label = document.getElementById("chibi-state-label");
    if (label) label.textContent = expr.label;
    const bubble = document.getElementById("chibi-bubble");
    if (bubble && bubbleText) bubble.textContent = bubbleText;

    if (currentState === "talking") {
      setMouthTalking(true);
    } else {
      setMouthTalking(false);
      showHead(expr.h);
      showBody(expr.b);
    }
  }

  function scheduleReturnToIdle(ms) {
    clearTimeout(idleResetTimer);
    idleResetTimer = setTimeout(() => {
      if (!busy && !listening) setCharacterState("idle", "How can I help you today? 💙");
    }, ms || 4200);
  }

  /* ── Voice preferences & browser voices ────────────────────────────── */
  function getAllVoices() {
    if (!window.speechSynthesis) return [];
    return window.speechSynthesis.getVoices() || [];
  }

  function pickBestVoice(lang) {
    const voices = getAllVoices();
    if (!voices.length) return null;
    if (prefs.voiceURI) {
      const exact = voices.find((v) => v.voiceURI === prefs.voiceURI);
      if (exact) return exact;
    }
    const wanted = String(lang || "en-IN").replace("_", "-").toLowerCase();
    const prefix = langPrefix(wanted);
    return (
      voices.find((v) => v.lang.replace("_", "-").toLowerCase() === wanted) ||
      voices.find((v) => v.lang.replace("_", "-").toLowerCase().startsWith(prefix + "-")) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ||
      voices.find((v) => /google|natural|neural/i.test(v.name) && v.lang.toLowerCase().startsWith(prefix)) ||
      voices.find((v) => /^en/i.test(v.lang)) ||
      voices[0]
    );
  }

  function populateLanguageSelect() {
    const sel = document.getElementById("mrcare-lang");
    if (!sel) return;
    sel.innerHTML = LANGUAGES.map((l) =>
      `<option value="${l.code}">${l.label}${l.code !== "auto" && l.native && l.native !== l.label ? " — " + l.native : ""}</option>`
    ).join("");
    sel.value = prefs.lang || "auto";
  }

  function populateVoiceSelect() {
    const sel = document.getElementById("mrcare-voice");
    if (!sel) return;
    const voices = getAllVoices();
    const eff = lastLang || effectiveLang("");
    const prefix = langPrefix(eff);
    const matching = voices.filter((v) => v.lang.replace("_", "-").toLowerCase().startsWith(prefix));
    const list = matching.length ? matching : voices;
    sel.innerHTML = '<option value="">Auto (best available voice)</option>' +
      list.map((v) => `<option value="${String(v.voiceURI).replace(/"/g, "&quot;")}">${escapeHtml(v.name)} (${escapeHtml(v.lang)})</option>`).join("");
    if (prefs.voiceURI) sel.value = prefs.voiceURI;

    const status = document.getElementById("mrcare-voice-status");
    if (status) {
      if (!voices.length) {
        status.textContent = "Browser voices are still loading…";
        status.className = "mrcare-voice-status warn";
      } else if (matching.length) {
        status.textContent = `✓ ${matching.length} native voice${matching.length > 1 ? "s" : ""} for ${eff}${aiStatus.tts ? " · Gemini voice ready" : ""}`;
        status.className = "mrcare-voice-status ok";
      } else {
        status.textContent = `⚡ No OS voice pack for ${eff}; using the closest voice.`;
        status.className = "mrcare-voice-status warn";
      }
    }
  }

  function syncVoicePrefsUI() {
    const rate = document.getElementById("mrcare-rate");
    const rateVal = document.getElementById("mrcare-rate-val");
    if (rate) rate.value = String(prefs.rate);
    if (rateVal) rateVal.textContent = `${Number(prefs.rate).toFixed(1)}x`;
  }

  function textForSpeech(text) {
    return String(text || "")
      .replace(/\*\*/g, "")
      .replace(/[`#*_~]/g, "")
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, " ")
      .replace(/[•–—|]/g, ", ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function setStopVisible(visible) {
    const btn = document.getElementById("ai-stop-voice-btn");
    if (btn) btn.hidden = !visible;
  }

  let speechToken = 0;

  function cancelSpeechOnly() {
    speechToken += 1;
    speechActive = false;
    try {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    } catch (e) {}
    if (currentAudio) {
      try { currentAudio.pause(); currentAudio.onended = currentAudio.onerror = null; } catch (e) {}
      currentAudio = null;
    }
    setStopVisible(false);
  }

  function stopAiSpeech() {
    replyToken += 1;
    if (streamTimer) { clearInterval(streamTimer); streamTimer = null; }
    streamBot = null;
    cancelSpeechOnly();
    busy = false;
    setCharacterState("happy", "Stopped. What else can I check?");
    scheduleReturnToIdle(2600);
  }

  // The user sent a new message while a reply was still streaming or being
  // spoken: finish what is on screen, drop the tail, and let the new turn run.
  function interruptReply() {
    replyToken += 1;
    if (streamTimer) { clearInterval(streamTimer); streamTimer = null; }
    if (streamBot) {
      if (streamBot.bubble) streamBot.bubble.innerHTML = formatReplyHtml(streamBot.text);
      streamBot = null;
    }
    cancelSpeechOnly();
    busy = false;
  }

  function playAudioBase64(base64) {
    return new Promise((resolve, reject) => {
      try {
        const audio = new Audio("data:audio/wav;base64," + base64);
        currentAudio = audio;
        audio.onended = () => { currentAudio = null; resolve(); };
        audio.onerror = () => { currentAudio = null; reject(new Error("audio")); };
        audio.play().then(() => {}).catch(reject);
      } catch (e) {
        reject(e);
      }
    });
  }

  async function speakReply(text, mood, lang) {
    if (!voiceEnabled) return;
    if (!aiStatusChecked) {
      try { await refreshAiStatus(); } catch (e) {}
    }
    cancelSpeechOnly();
    const token = speechToken;
    speechActive = true;
    setStopVisible(true);
    setCharacterState("talking", "Speaking with you…");

    const targetLang = lang || effectiveLang(text);
    const clean = textForSpeech(text);
    if (!clean) { speechActive = false; setStopVisible(false); return; }

    if (aiStatus.tts) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 22000);
        const res = await fetch(API_BASE + "/api/ai/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: clean, language: targetLang }),
          signal: controller.signal
        });
        clearTimeout(timer);
        if (token !== speechToken) return;
        if (res.ok) {
          const data = await res.json();
          if (token !== speechToken) return;
          if (data && data.audio) {
            await playAudioBase64(data.audio);
            if (token !== speechToken) return;
            speechActive = false;
            setStopVisible(false);
            if (!busy) { setCharacterState("happy", "Hope that helps! 💙"); scheduleReturnToIdle(3200); }
            return;
          }
        }
      } catch (e) {
        // fall through to the browser voice
      }
    }

    if (token !== speechToken) return;

    if (!("speechSynthesis" in window)) {
      speechActive = false;
      setStopVisible(false);
      if (!busy) { setCharacterState("happy", "Hope that helps! 💙"); scheduleReturnToIdle(3200); }
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(clean);
      let voice = null;
      if (window.CopilotMultilingual && typeof window.CopilotMultilingual.pickBestVoice === 'function') {
        voice = window.CopilotMultilingual.pickBestVoice(targetLang);
      }
      if (voice) utter.voice = voice;
      utter.lang = targetLang;
      utter.rate = Math.max(0.6, Math.min(1.6, Number(prefs.rate) || 1));
      utter.pitch = Math.max(0.7, Math.min(1.5, Number(prefs.pitch) || 1));
      utter.onend = () => {
        if (token !== speechToken) return;
        speechActive = false;
        setStopVisible(false);
        if (!busy) { setCharacterState(mood === "worried" ? "worried" : "happy", "Hope that helps! 💙"); scheduleReturnToIdle(3400); }
      };
      utter.onerror = () => {
        if (token !== speechToken) return;
        speechActive = false;
        setStopVisible(false);
        if (!busy) { setCharacterState("idle", "Ready whenever you are 💙"); }
      };
      window.speechSynthesis.speak(utter);
    } catch (e) {
      speechActive = false;
      setStopVisible(false);
    }
  }

  /* ── Conversation persistence ──────────────────────────────────────── */
  function getThread() {
    const data = appData();
    if (!Array.isArray(data.copilot)) data.copilot = [];
    let thread = data.copilot.find((t) => t && t.id === THREAD_ID);
    if (!thread) {
      const legacy = data.copilot.find((t) => t && t.id === LEGACY_THREAD_ID && Array.isArray(t.messages) && t.messages.length);
      thread = legacy
        ? { id: THREAD_ID, created: legacy.created || new Date().toISOString(), updated: new Date().toISOString(), messages: legacy.messages.slice(-HISTORY_LIMIT) }
        : { id: THREAD_ID, created: new Date().toISOString(), updated: new Date().toISOString(), messages: [] };
      data.copilot.push(thread);
    }
    if (!Array.isArray(thread.messages)) thread.messages = [];
    // One-time identity migration: the earlier Mr.Doc-branded transcript must
    // not survive into Mr.Care's conversation.
    if (thread.messages.some((m) => /Mr\.?\s*Doc/i.test(String((m && m.text) || "")))) {
      thread.messages = [];
      thread.updated = new Date().toISOString();
    }
    // The retired "main" transcript belonged to the removed copilot page.
    const legacyIndex = data.copilot.findIndex((t) => t && t.id === LEGACY_THREAD_ID);
    if (legacyIndex !== -1 && data.copilot.some((t) => t && t.id === THREAD_ID)) {
      data.copilot.splice(legacyIndex, 1);
    }
    return thread;
  }

  function dataCounts() {
    const d = appData();
    return {
      p: (d.patients || []).length,
      a: (d.appointments || []).length,
      d: (d.doctors || []).length,
      r: (d.allotments || []).length,
      i: (d.inventory || []).length
    };
  }

  function persistThread() {
    const thread = getThread();
    thread.updated = new Date().toISOString();
    if (thread.messages.length > HISTORY_LIMIT) thread.messages = thread.messages.slice(-HISTORY_LIMIT);
    try {
      const store = storeApi();
      if (store && typeof store.mark === "function") store.mark("copilot");
    } catch (e) {}
  }

  function persistMessage(role, text) {
    const thread = getThread();
    thread.messages.push({ role, text, at: Date.now() });
    persistThread();
  }

  /* ── Live hospital knowledge engine ────────────────────────────────── */
  function dataSnapshot() {
    const d = appData();
    const patients = Array.isArray(d.patients) ? d.patients : [];
    const doctors = Array.isArray(d.doctors) ? d.doctors : [];
    const appts = Array.isArray(d.appointments) ? d.appointments : [];
    const allotments = Array.isArray(d.allotments) ? d.allotments : [];
    const inventory = Array.isArray(d.inventory) ? d.inventory : [];
    const invoices = Array.isArray(d.billing) ? d.billing : [];

    return {
      hospital: "CARE OS AI — WellNest Health System",
      generatedAt: new Date().toISOString(),
      counts: {
        patients: patients.length,
        doctors: doctors.length,
        appointments: appts.length,
        activeAdmissions: allotments.filter((a) => /admit/i.test(a.status)).length,
        inventoryItems: inventory.length,
        invoices: invoices.length
      },
      patients: patients.slice(0, 12).map((p) => ({
        name: p.name, age: p.age, gender: p.gender, status: p.status,
        conditions: p.conditions, allergies: p.allergies, medicines: p.meds
      })),
      doctors: doctors.slice(0, 12).map((doc) => ({
        name: doc.name, specialty: doc.specialty, status: doc.status, hours: doc.hours
      })),
      appointments: appts.slice(0, 12).map((a) => ({
        patient: a.patient, doctor: a.doctor, date: a.date, time: a.time,
        treatment: a.treatment, status: a.status
      })),
      admissions: allotments.slice(0, 12).map((a) => ({
        patient: a.patient_name, room: a.room_number, bed: a.bed_number,
        ward: a.ward, doctor: a.doctor_assigned, condition: a.condition, status: a.status
      })),
      lowStock: inventory
        .filter((i) => /LOW|CRITICAL/i.test(i.status) || Number(i.stock) <= Number(i.reorder))
        .slice(0, 12)
        .map((i) => ({ name: i.name, stock: i.stock, reorder: i.reorder, status: i.status })),
      pendingBills: invoices
        .filter((i) => /pending|overdue/i.test(i.status))
        .slice(0, 12)
        .map((i) => ({ id: i.id, patient: i.patient, amount: i.amount, status: i.status }))
    };
  }

  function generateHospitalReply(query, lang) {
    const q = String(query || "").toLowerCase();
    const d = appData();
    const patients = Array.isArray(d.patients) ? d.patients : [];
    const doctors = Array.isArray(d.doctors) ? d.doctors : [];
    const appts = Array.isArray(d.appointments) ? d.appointments : [];
    const allotments = Array.isArray(d.allotments) ? d.allotments : [];
    const inventory = Array.isArray(d.inventory) ? d.inventory : [];
    const invoices = Array.isArray(d.billing) ? d.billing : [];
    const counts = { p: patients.length, a: appts.length, d: doctors.length, r: allotments.length, i: inventory.length };

    if (/(^|\b)(hi|hello|hey|good morning|good afternoon|good evening|namaste|namaskar|నమస్కారం|வணக்கம்)\b/i.test(q) && q.length < 40) {
      return { mood: "greeting", text: fill(L(lang, "greeting"), counts) };
    }

    if (/(thank|thanks|awesome|great job|nice work|धन्यवाद|ధన్యవాద|நன்றி)/i.test(q)) {
      return { mood: "happy", text: L(lang, "thanks") };
    }

    if (/appoint|schedule|booking|visit|opd|अपॉइंट|అపాయింట్|சந்திப்ப|அப்பாயின்ட்/.test(q)) {
      const confirmed = appts.filter((a) => /confirm/i.test(a.status)).length;
      const pending = appts.filter((a) => /pending/i.test(a.status)).length;
      const cancelled = appts.filter((a) => /cancelled/i.test(a.status)).length;
      const top = appts.slice(0, 5).map((a) => `• **${a.patient}** — ${a.doctor} (${a.time || "Scheduled"} · ${a.status})`).join("\n");
      return {
        mood: "talking",
        text: `${fill(L(lang, "apptTitle"), { n: appts.length })}\n` +
          `${L(lang, "confirmed")}: **${confirmed}** · ${L(lang, "pending")}: **${pending}** · ${L(lang, "cancelled")}: **${cancelled}**\n\n` +
          (top || L(lang, "noRecords"))
      };
    }

    if (/patient|admit|ward|inpatient|रोगी|मरीज़|రోగి|நோயாள/.test(q)) {
      const active = patients.filter((p) => String(p.status || "").toLowerCase() === "active").length;
      const admitted = allotments.filter((a) => /admit/i.test(a.status));
      const sample = patients.slice(0, 5).map((p) =>
        `• **${p.name}** (${p.age || "—"}y, ${(p.conditions || []).join(", ") || "General"}) — ${p.status}`
      ).join("\n");
      const admissions = admitted.slice(0, 4).map((a) =>
        `• **${a.patient_name}** — ${L(lang, "room")} ${a.room_number} (${a.bed_number}, ${a.ward}) · ${a.condition}`
      ).join("\n");
      return {
        mood: "talking",
        text: `${fill(L(lang, "patientTitle"), { n: patients.length })}\n` +
          `${L(lang, "active")}: **${active}** · ${L(lang, "admittedNow")}: **${admitted.length}**\n\n` +
          (sample || L(lang, "noRecords")) +
          (admissions ? `\n\n**${L(lang, "admitted")}**\n${admissions}` : "")
      };
    }

    if (/doctor|staff|specialist|available|duty|डॉक्टर|वैद्य|వైద్య|மருத்துவ/.test(q)) {
      const available = doctors.filter((doc) => String(doc.status || "").toLowerCase() === "available");
      const list = (available.length ? available : doctors).slice(0, 6).map((doc) =>
        `• **${doc.name}** — ${doc.specialty || "Specialist"} (${doc.status}${doc.hours ? " · " + doc.hours : ""})`
      ).join("\n");
      return {
        mood: available.length ? "happy" : "talking",
        text: `${fill(L(lang, "doctorTitle"), { n: doctors.length })}\n` +
          `${L(lang, "available")}: **${available.length}**\n\n` +
          (list || L(lang, "noRecords"))
      };
    }

    if (/bed|room|occupancy|icu|ward|बेड|कमरा|పడక|గది|படுக்கை|அறை/.test(q)) {
      const admitted = allotments.filter((a) => /admit/i.test(a.status));
      const wards = Array.from(new Set(admitted.map((a) => a.ward).filter(Boolean)));
      const list = admitted.slice(0, 6).map((a) =>
        `• **${a.patient_name}** — ${L(lang, "room")} ${a.room_number} · ${L(lang, "bed")} ${a.bed_number} (${a.ward})\n   ${L(lang, "doctor")}: ${a.doctor_assigned} · ${a.condition}`
      ).join("\n");
      return {
        mood: "talking",
        text: `${L(lang, "bedTitle")}\n` +
          `${L(lang, "admitted")}: **${admitted.length}** · ${L(lang, "wardsInUse")}: **${wards.length}**\n\n` +
          (list || L(lang, "noRecords"))
      };
    }

    if (/stock|pharmacy|medicine|drug|inventory|low|फार्मेसी|दवा|ఫార్మసీ|మందు|மருந்தக|மருந்து/.test(q)) {
      const low = inventory.filter((i) => /LOW|CRITICAL/i.test(i.status) || Number(i.stock) <= Number(i.reorder));
      const list = (low.length ? low : inventory.slice(0, 5)).slice(0, 6).map((i) =>
        `• **${i.name}** — ${i.stock} ${i.unit || "units"} (${i.status || "OK"}) · ${money(i.price)}`
      ).join("\n");
      return {
        mood: low.length ? "worried" : "talking",
        text: `${fill(L(lang, "stockTitle"), { n: inventory.length })}\n` +
          `${L(lang, "lowStock")}: **${low.length}**\n\n` +
          (list || L(lang, "noRecords"))
      };
    }

    if (/bill|invoice|payment|revenue|pending|billing|बिल|भुगतान|బిల్లు|பில்/.test(q)) {
      const pending = invoices.filter((i) => /pending/i.test(i.status));
      const overdue = invoices.filter((i) => /overdue/i.test(i.status));
      const paid = invoices.filter((i) => /paid/i.test(i.status));
      const total = invoices.reduce((sum, i) => sum + Number(i.amount || 0), 0);
      const list = (pending.concat(overdue).length ? pending.concat(overdue) : invoices.slice(0, 5)).slice(0, 6).map((i) =>
        `• **${i.id}** — ${i.patient}: ${money(i.amount)} (${i.status})`
      ).join("\n");
      return {
        mood: overdue.length ? "worried" : "talking",
        text: `${fill(L(lang, "billTitle"), { n: invoices.length })}\n` +
          `${L(lang, "paid")}: **${paid.length}** · ${L(lang, "pending")}: **${pending.length}** · ${L(lang, "overdue")}: **${overdue.length}**\n` +
          `${L(lang, "billed")}: **${money(total)}**\n\n` +
          (list || L(lang, "noRecords"))
      };
    }

    if (/(summary|overview|snapshot|status|hospital|सारांश|सार|సారాంశ|சுருக்கம்)/i.test(q)) {
      return { mood: "talking", text: fill(L(lang, "fallback"), { ...counts, q: query }) };
    }

    return { mood: "talking", text: fill(L(lang, "fallback"), { ...counts, q: query }) };
  }

  /* ── Server AI (optional) ──────────────────────────────────────────── */
  async function refreshAiStatus() {
    if (aiStatusChecked) return aiStatus;
    try {
      const res = await fetch(API_BASE + "/api/ai/status", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        aiStatus = {
          chat: !!data.chat,
          tts: !!data.tts,
          vision: !!data.vision,
          configured: !!data.configured
        };
      }
    } catch (e) {
      aiStatus = { chat: false, tts: false, vision: false, configured: false };
    }
    aiStatusChecked = true;
    populateVoiceSelect();
    return aiStatus;
  }

  async function askServerChat(prompt, lang, signal) {
    // The endpoint works in both modes: it returns a provider-written answer
    // when a key is configured, and a SQLite answer (or an empty reply) when
    // it is not. An empty reply means the local record engine should answer.
    try {
      const res = await fetch(API_BASE + "/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: prompt,
          language: langName(lang),
          languageCode: lang,
          context: dataSnapshot()
        }),
        signal
      });
      if (!res.ok) return null;
      const data = await res.json();
      if (data && data.reply && String(data.reply).trim()) return String(data.reply).trim();
      return null;
    } catch (e) {
      return null;
    }
  }

  /* ── Chat rendering ────────────────────────────────────────────────── */
  function appendMessage(role, text, ts, isStreaming) {
    const list = document.getElementById("ai-messages");
    if (!list) return null;
    const isUser = role === "user";
    const row = document.createElement("div");
    row.className = "chibi-msg " + (isUser ? "is-user" : "is-bot");
    if (isUser) {
      row.addEventListener("mouseenter", () => {
        if (!busy) setCharacterState("watching", "Reading your message…");
      });
    }
    const avatarHtml = isUser
      ? '<div class="chibi-msg-ava user">AD</div>'
      : '<div class="chibi-msg-ava bot">MC</div>';

    row.innerHTML = `
      ${avatarHtml}
      <div class="chibi-msg-body">
        <div class="chibi-msg-bubble">${isStreaming ? "" : formatReplyHtml(text)}</div>
        <div class="chibi-msg-meta">${isUser ? "You" : "Mr.Care"} · ${clockStr(ts)}</div>
      </div>
    `;
    list.appendChild(row);
    list.scrollTop = list.scrollHeight;
    return row;
  }

  function botNotice(text) {
    appendMessage("bot", text, Date.now(), false);
    persistMessage("bot", text);
  }

  function streamBotReply(text, mood, lang) {
    if (streamTimer) { clearInterval(streamTimer); streamTimer = null; }
    const botRow = appendMessage("bot", "", Date.now(), true);
    const bubbleEl = botRow ? botRow.querySelector(".chibi-msg-bubble") : null;
    const list = document.getElementById("ai-messages");
    streamBot = { bubble: bubbleEl, text: text };
    setCharacterState("talking", "Here's what I found!");
    speakReply(text, mood, lang);
    persistMessage("bot", text);

    const words = String(text).split(" ");
    let idx = 0;
    streamTimer = setInterval(() => {
      idx += 3;
      if (bubbleEl) bubbleEl.innerHTML = formatReplyHtml(words.slice(0, idx).join(" "));
      if (list) list.scrollTop = list.scrollHeight;
      if (idx >= words.length) {
        clearInterval(streamTimer);
        streamTimer = null;
        streamBot = null;
        if (bubbleEl) bubbleEl.innerHTML = formatReplyHtml(text);
        const speaking = speechActive || (window.speechSynthesis && window.speechSynthesis.speaking) || currentAudio;
        if (!speaking) {
          busy = false;
          setCharacterState(mood === "worried" ? "worried" : "happy", "Hope that helps! 💙");
          scheduleReturnToIdle(3600);
        } else {
          busy = false;
        }
      }
    }, 34);
  }

  /* ── Send / compose handlers ───────────────────────────────────────── */
  window.sendAiMessage = function () {
    const input = document.getElementById("ai-input");
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;
    if (busy) interruptReply();

    input.value = "";
    input.style.height = "auto";
    busy = true;
    const token = ++replyToken;

    const lang = effectiveLang(text);
    lastLang = lang;
    const userRow = appendMessage("user", text, Date.now(), false);
    if (userRow) userRow.classList.add("is-seen");
    persistMessage("user", text);
    setCharacterState("thinking", "Reading your message…");

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 26000);

    (async () => {
      let reply = null;
      reply = await askServerChat(text, lang, controller.signal);
      clearTimeout(timer);
      if (userRow) userRow.classList.remove("is-seen");
      if (token !== replyToken) return;

      const result = reply
        ? { mood: "talking", text: reply }
        : generateHospitalReply(text, lang);

      // Without a provider the offline engine only has en/hi/te/ta copy, so
      // speak the English fallback with an English voice rather than reading
      // English text through, say, a Spanish voice.
      const replyLang = reply
        ? lang
        : (T[langPrefix(lang)] ? lang : "en-IN");
      streamBotReply(result.text, result.mood, replyLang);
    })();
  };

  window.askAiPrompt = function (promptText) {
    const input = document.getElementById("ai-input");
    if (input) input.value = promptText;
    window.sendAiMessage();
  };

  window.onAiInputFocus = function (focused) {
    if (busy) return;
    if (focused) setCharacterState("watching", "I'm watching the chat — go ahead!");
    else scheduleReturnToIdle(2500);
  };

  window.onAiInputChange = function (el) {
    if (el) {
      el.style.height = "auto";
      el.style.height = Math.min(el.scrollHeight, 120) + "px";
    }
    if (busy) return;
    const val = el ? el.value.trim() : "";
    setCharacterState("watching", val ? "Seeing what you're typing…" : "Ready for your message…");
  };

  window.handleAiKey = function (e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      window.sendAiMessage();
    }
  };

  window.clearAiChat = function () {
    stopAiSpeech();
    const thread = getThread();
    thread.messages = [];
    persistThread();
    const list = document.getElementById("ai-messages");
    if (list) list.innerHTML = "";
    const lang = effectiveLang("");
    const welcome = fill(L(lang, "greeting"), dataCounts());
    appendMessage("bot", welcome, Date.now(), false);
    persistMessage("bot", welcome);
    setCharacterState("greeting", "Fresh chat ready! 💙");
    scheduleReturnToIdle(3200);
  };

  /* ── Voice controls exposed to the page ────────────────────────────── */
  window.toggleAiVoice = function () {
    voiceEnabled = !voiceEnabled;
    prefs.enabled = voiceEnabled;
    savePrefs();
    const btn = document.getElementById("chibi-voice-toggle");
    if (btn) btn.textContent = voiceEnabled ? "🔊 Voice: On" : "🔇 Voice: Off";
    if (!voiceEnabled) stopAiSpeech();
  };

  window.toggleAiVoiceTools = function (btn) {
    const panel = document.getElementById("ai-voice-tools");
    if (!panel) return;
    const open = panel.classList.toggle("is-open");
    if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) populateVoiceSelect();
  };

  window.stopAiSpeech = stopAiSpeech;

  window.setAiLanguage = function (lang) {
    prefs.lang = lang || "auto";
    prefs.voiceURI = "";
    window.selectedLang = prefs.lang;
    savePrefs();
    populateVoiceSelect();
    const sampleLang = effectiveLang("");
    const status = document.getElementById("mrcare-voice-status");
    if (status) {
      status.textContent = prefs.lang === "auto"
        ? "Auto-detect on · I follow the language you write in."
        : `Language set to ${sampleLang}.`;
      status.className = "mrcare-voice-status ok";
    }
  };

  window.setAiVoiceURI = function (uri) {
    prefs.voiceURI = uri || "";
    savePrefs();
  };

  window.setAiVoiceRate = function (val) {
    prefs.rate = Math.max(0.7, Math.min(1.4, Number(val) || 1));
    savePrefs();
    const label = document.getElementById("mrcare-rate-val");
    if (label) label.textContent = `${prefs.rate.toFixed(1)}x`;
  };

  window.testAiVoice = function () {
    const lang = effectiveLang("");
    const samples = {
      en: "Hello, I am Mr.Care, your CARE OS clinical copilot. I am ready to help.",
      hi: "नमस्ते, मैं Mr.Care हूँ, आपका CARE OS क्लिनिकल सहायक। मैं मदद के लिए तैयार हूँ।",
      te: "నమస్కారం, నేను Mr.Care, మీ CARE OS క్లినికల్ సహాయకుడు. నేను సహాయానికి సిద్ధంగా ఉన్నాను.",
      ta: "வணக்கம், நான் Mr.Care, உங்கள் CARE OS மருத்துவ உதவியாளர். நான் உதவ தயார்."
    };
    speakReply(samples[langPrefix(lang)] || samples.en, "happy", lang);
  };

  /* ── Microphone input ──────────────────────────────────────────────── */
  window.toggleAiMic = function () {
    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Rec) {
      botNotice(L(effectiveLang(""), "voiceUnsupported"));
      setCharacterState("worried", "Voice input is not available here.");
      return;
    }
    const btn = document.getElementById("ai-mic");

    if (listening && recognition) {
      try { recognition.stop(); } catch (e) {}
      return;
    }

    stopAiSpeech();
    recognition = new Rec();
    recognition.lang = lastLang || effectiveLang("");
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      listening = true;
      if (btn) { btn.classList.add("listening"); btn.setAttribute("aria-pressed", "true"); }
      setCharacterState("watching", "Listening… speak now 🎤");
    };
    recognition.onresult = (event) => {
      const transcript = event.results && event.results[0] && event.results[0][0]
        ? event.results[0][0].transcript
        : "";
      if (transcript) {
        const input = document.getElementById("ai-input");
        if (input) input.value = transcript;
        window.sendAiMessage();
      }
    };
    recognition.onerror = () => {
      setCharacterState("worried", "I couldn't hear that. Please try again.");
    };
    recognition.onend = () => {
      listening = false;
      if (btn) { btn.classList.remove("listening"); btn.setAttribute("aria-pressed", "false"); }
    };
    try { recognition.start(); } catch (e) {}
  };

  /* ── Medical report upload ─────────────────────────────────────────── */
  function readFileAsBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("read"));
      reader.readAsDataURL(file);
    });
  }

  async function handleReportUpload(file) {
    if (!file) return;
    const lang = effectiveLang("");
    lastLang = lang;
    if (file.size > MAX_UPLOAD_BYTES) {
      botNotice("That file is larger than 10 MB. Please upload a smaller image or PDF.");
      return;
    }

    busy = true;
    appendMessage("user", `📄 Uploaded report: ${file.name}`, Date.now(), false);
    persistMessage("user", `📄 Uploaded report: ${file.name}`);
    setCharacterState("thinking", "Reading your medical report…");

    let dataUrl;
    try {
      dataUrl = await readFileAsBase64(file);
    } catch (e) {
      busy = false;
      botNotice(L(lang, "uploadNotRead"));
      return;
    }

    const match = dataUrl.match(/^data:([^;]+);base64,(.*)$/);
    if (!match) {
      busy = false;
      botNotice(L(lang, "uploadNotRead"));
      return;
    }

    try {
      await refreshAiStatus();
      if (!aiStatus.vision) {
        busy = false;
        botNotice(L(lang, "uploadNeedKey"));
        setCharacterState("worried", "Document analysis needs a Gemini API key.");
        scheduleReturnToIdle(4200);
        return;
      }

      const res = await fetch(API_BASE + "/api/ai/analyze-document", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image: match[2],
          mimeType: match[1],
          language: langName(lang),
          languageCode: lang
        })
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (!data || !data.reply) throw new Error("empty");

      streamBotReply(`${L(lang, "uploadTitle")}\n\n${data.reply}`, "talking", lang);
      busy = false;
    } catch (e) {
      busy = false;
      botNotice(L(lang, "uploadNotRead"));
      setCharacterState("worried", "I couldn't read that report.");
      scheduleReturnToIdle(4200);
    }
  }

  /* ── Initialisation ───────────────────────────────────────────────── */
  window.initAiAssistant = function () {
    buildCharacter();
    startBlinkLoop();
    populateLanguageSelect();
    populateVoiceSelect();
    syncVoicePrefsUI();
    refreshAiStatus();

    const badge = document.getElementById("ai-chat-badge");
    if (badge) {
      const store = storeApi();
      badge.textContent = store && typeof store.isOnline === "function" && store.isOnline() ? "Saved to CARE OS" : "Saved in this tab";
    }

    const voiceBtn = document.getElementById("chibi-voice-toggle");
    if (voiceBtn) voiceBtn.textContent = voiceEnabled ? "🔊 Voice: On" : "🔇 Voice: Off";

    const fileInput = document.getElementById("mrcare-file");
    if (fileInput && !fileInput.dataset.ready) {
      fileInput.dataset.ready = "1";
      fileInput.addEventListener("change", () => {
        if (fileInput.files && fileInput.files[0]) handleReportUpload(fileInput.files[0]);
        fileInput.value = "";
      });
    }

    if (!initialized) {
      initialized = true;
      const list = document.getElementById("ai-messages");
      if (list) list.innerHTML = "";
      const thread = getThread();
      if (!thread.messages.length) {
        const lang = effectiveLang("");
        const welcome = fill(L(lang, "greeting"), dataCounts());
        appendMessage("bot", welcome, Date.now(), false);
        persistMessage("bot", welcome);
      } else {
        thread.messages.forEach((m) => appendMessage(m.role, m.text, m.at, false));
      }
      setCharacterState("greeting", "Hello! I'm Mr.Care 💙");
      scheduleReturnToIdle(3600);
    } else {
      setCharacterState("idle", "Ready whenever you are! 💙");
    }
  };

  if (window.speechSynthesis) {
    const onVoicesChanged = () => {
      populateVoiceSelect();
      populateLanguageSelect();
    };
    if (typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", onVoicesChanged);
    } else {
      window.speechSynthesis.onvoiceschanged = onVoicesChanged;
    }
  }
})();
