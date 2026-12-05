/**
 * CARE OS AI — Multilingual Copilot Voice & Translation Engine
 * ============================================================
 * Provides:
 *   1. 35+ built-in world & Indian languages + dynamic browser TTS voice discovery
 *   2. Script & keyword-based language auto-detection
 *   3. Cross-language clinical intent mapping (so queries in any language match CARE OS records)
 *   4. Offline-first clinical response localization + optional fast online translation fallback
 *   5. Unified promise-based SpeechSynthesis engine (speakAsync / stopSpeaking)
 */

(function () {
  'use strict';

  const PREFS_KEY = 'careos_copilot_voice_prefs';

  const LANGUAGES = [
    { code: 'auto',  label: 'Auto-Detect (All Languages)', native: 'Auto' },
    { code: 'en-US', label: 'English (United States)',      native: 'English (US)' },
    { code: 'en-GB', label: 'English (United Kingdom)',     native: 'English (UK)' },
    { code: 'en-IN', label: 'English (India)',              native: 'English (IN)' },
    { code: 'hi-IN', label: 'Hindi',                        native: 'हिन्दी' },
    { code: 'te-IN', label: 'Telugu',                       native: 'తెలుగు' },
    { code: 'ta-IN', label: 'Tamil',                        native: 'தமிழ்' },
    { code: 'kn-IN', label: 'Kannada',                      native: 'ಕನ್ನಡ' },
    { code: 'ml-IN', label: 'Malayalam',                    native: 'മലയാളം' },
    { code: 'bn-IN', label: 'Bengali',                      native: 'বাংলা' },
    { code: 'mr-IN', label: 'Marathi',                      native: 'मराठी' },
    { code: 'gu-IN', label: 'Gujarati',                     native: 'ગુજરાતી' },
    { code: 'pa-IN', label: 'Punjabi',                      native: 'ਪੰਜਾਬੀ' },
    { code: 'ur-PK', label: 'Urdu',                         native: 'اردو', rtl: true },
    { code: 'es-ES', label: 'Spanish',                      native: 'Español' },
    { code: 'fr-FR', label: 'French',                       native: 'Français' },
    { code: 'de-DE', label: 'German',                       native: 'Deutsch' },
    { code: 'it-IT', label: 'Italian',                      native: 'Italiano' },
    { code: 'pt-BR', label: 'Portuguese',                   native: 'Português' },
    { code: 'nl-NL', label: 'Dutch',                        native: 'Nederlands' },
    { code: 'ru-RU', label: 'Russian',                      native: 'Русский' },
    { code: 'uk-UA', label: 'Ukrainian',                    native: 'Українська' },
    { code: 'pl-PL', label: 'Polish',                       native: 'Polski' },
    { code: 'tr-TR', label: 'Turkish',                      native: 'Türkçe' },
    { code: 'sv-SE', label: 'Swedish',                      native: 'Svenska' },
    { code: 'el-GR', label: 'Greek',                        native: 'Ελληνικά' },
    { code: 'ar-SA', label: 'Arabic',                       native: 'العربية', rtl: true },
    { code: 'he-IL', label: 'Hebrew',                       native: 'עברית', rtl: true },
    { code: 'fa-IR', label: 'Persian',                      native: 'فارسی', rtl: true },
    { code: 'zh-CN', label: 'Chinese (Simplified)',         native: '中文 (简体)' },
    { code: 'zh-TW', label: 'Chinese (Traditional)',        native: '中文 (繁體)' },
    { code: 'ja-JP', label: 'Japanese',                     native: '日本語' },
    { code: 'ko-KR', label: 'Korean',                       native: '한국어' },
    { code: 'th-TH', label: 'Thai',                         native: 'ไทย' },
    { code: 'vi-VN', label: 'Vietnamese',                   native: 'Tiếng Việt' },
    { code: 'id-ID', label: 'Indonesian',                   native: 'Bahasa Indonesia' },
    { code: 'ms-MY', label: 'Malay',                        native: 'Bahasa Melayu' },
    { code: 'fil-PH',label: 'Filipino',                     native: 'Filipino' }
  ];

  const GREETINGS = {
    'en-US': 'Hello, I am Mr. X, your CARE OS clinical copilot. How can I help you today?',
    'en-GB': 'Good day. I am Mr. X, your clinical assistant. How may I assist you?',
    'en-IN': 'Hello! I am Mr. X, your CARE OS clinical copilot. How can I help?',
    'hi-IN': 'नमस्ते, मैं मिस्टर डॉक हूँ, आपका केयर ओएस क्लिनिकल कोपायलट। मैं आपकी क्या मदद कर सकता हूँ?',
    'te-IN': 'నమస్కారం, నేను మిస్టర్ డాక్, మీ కేర్ ఓఎస్ క్లినికల్ కోపైలట్. నేను మీకు ఎలా సహాయపడగలను?',
    'ta-IN': 'வணக்கம், நான் மிஸ்டர் டாக், உங்கள் கேர் ஓஎஸ் மருத்துவ உதவியாளர். நான் உங்களுக்கு எவ்வாறு உதவ முடியும்?',
    'kn-IN': 'ನಮಸ್ಕಾರ, ನಾನು ಮಿಸ್ಟರ್ ಡಾಕ್, ನಿಮ್ಮ ಕೇರ್ ಓಎಸ್ ಕ್ಲಿನಿಕಲ್ ಸಹಾಯಕ. ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
    'ml-IN': 'നമസ്കാരം, ഞാൻ മിസ്റ്റർ ഡോക്, നിങ്ങളുടെ കെയർ ഒഎസ് ക്ലിനിക്കൽ സഹായി. എനിക്ക് എങ്ങനെ സഹായിക്കാനാകും?',
    'bn-IN': 'নমস্কার, আমি মিস্টার ডক, আপনার কেয়ার ওএস ক্লিনিক্যাল কোপাইলট। আমি কীভাবে সাহায্য করতে পারি?',
    'mr-IN': 'नमस्कार, मी मिस्टर डॉक, तुमचा केअर ओएस क्लिनिकल सहाय्यक. मी तुम्हाला कशी मदत करू शकतो?',
    'gu-IN': 'નમસ્તે, હું મિસ્ટર ડોક છું, તમારો કેર ઓએસ ક્લિનિકલ સહાયક. હું તમને કેવી રીતે મદદ કરી શકું?',
    'pa-IN': 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਮੈਂ ਮਿਸਟਰ ਡੌਕ ਹਾਂ। ਮੈਂ ਤੁਹਾਡੀ ਕੀ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?',
    'ur-PK': 'السلام علیکم، میں مسٹر ڈاک ہوں۔ میں آپ کی کیا مدد کر سکتا ہوں؟',
    'es-ES': 'Hola, soy Mr. X, tu copiloto clínico de CARE OS. ¿Cómo puedo ayudarte hoy?',
    'fr-FR': 'Bonjour, je suis Mr. X, votre copilote clinique CARE OS. Comment puis-je vous aider ?',
    'de-DE': 'Guten Tag, ich bin Mr. X, Ihr klinischer CARE-OS-Copilot. Wie kann ich Ihnen helfen?',
    'it-IT': 'Ciao, sono Mr. X, il tuo copilota clinico CARE OS. Come posso aiutarti?',
    'pt-BR': 'Olá, eu sou o Mr. X, seu copiloto clínico do CARE OS. Como posso ajudar?',
    'nl-NL': 'Hallo, ik ben Mr. X, uw klinische CARE OS-assistent. Hoe kan ik u helpen?',
    'ru-RU': 'Здравствуйте, я Mr. X, ваш клинический ассистент CARE OS. Чем я могу помочь?',
    'uk-UA': 'Вітаю, я Mr. X, ваш клінічний асистент CARE OS. Чим можу допомогти?',
    'pl-PL': 'Cześć, jestem Mr. X, Twój asystent kliniczny CARE OS. W czym mogę pomóc?',
    'tr-TR': 'Merhaba, ben Mr. X, CARE OS klinik asistanınız. Size nasıl yardımcı olabilirim?',
    'sv-SE': 'Hej, jag är Mr. X, din kliniska CARE OS-assistent. Hur kan jag hjälpa dig?',
    'el-GR': 'Γεια σας, είμαι ο Mr. X, ο κλινικός βοηθός CARE OS. Πώς μπορώ να σας βοηθήσω;',
    'ar-SA': 'مرحباً، أنا مستر دوك، مساعدك السريري في نظام CARE OS. كيف يمكنني مساعدتك اليوم؟',
    'he-IL': 'שלום, אני Mr. X, העוזר הקליני שלך. איך אוכל לעזור לך היום?',
    'fa-IR': 'سلام، من مستر داک هستم، دستیار بالینی شما. چطور می‌توانم کمکتان کنم؟',
    'zh-CN': '您好，我是 Mr. X，您的 CARE OS 临床助手。今天我能为您做些什么？',
    'zh-TW': '您好，我是 Mr. X，您的 CARE OS 臨床助手。請問有什麼我可以幫忙的嗎？',
    'ja-JP': 'こんにちは、CARE OS 臨床コパイロットの Mr. X です。本日はどのようなご用件でしょうか？',
    'ko-KR': '안녕하세요, CARE OS 임상 코파일럿 Mr. X입니다. 오늘 무엇을 도와드릴까요?',
    'th-TH': 'สวัสดีครับ ผม Mr. X ผู้ช่วยคลินิก CARE OS วันนี้ให้ผมช่วยเรื่องอะไรดีครับ?',
    'vi-VN': 'Xin chào, tôi là Mr. X, trợ lý lâm sàng CARE OS của bạn. Tôi có thể giúp gì hôm nay?',
    'id-ID': 'Halo, saya Mr. X, kopilot klinis CARE OS Anda. Ada yang bisa saya bantu?',
    'ms-MY': 'Hai, saya Mr. X, pembantu klinikal CARE OS anda. Bagaimana saya boleh membantu?',
    'fil-PH': 'Kumusta, ako si Mr. X, ang iyong CARE OS clinical copilot. Paano ako makakatulong?'
  };

  // UI labels used by the ladder climber bubble & status
  const UI_LABELS = {
    en: { reading: 'Reading question…', youAsked: 'You asked:', analyzing: 'Analyzing CARE OS records…', hereIs: 'Here is what the records show:' },
    hi: { reading: 'प्रश्न पढ़ रहा हूँ…', youAsked: 'आपने पूछा:', analyzing: 'CARE OS रिकॉर्ड की जाँच हो रही है…', hereIs: 'रिकॉर्ड के अनुसार जानकारी:' },
    te: { reading: 'ప్రశ్న చదువుతున్నాను…', youAsked: 'మీరు అడిగారు:', analyzing: 'CARE OS రికార్డులు పరిశీలిస్తున్నాను…', hereIs: 'రికార్డుల ప్రకారం వివరాలు:' },
    ta: { reading: 'கேள்வியைப் படிக்கிறேன்…', youAsked: 'நீங்கள் கேட்டது:', analyzing: 'CARE OS பதிவுகளை ஆய்வு செய்கிறேன்…', hereIs: 'பதிவுகளின் விவரம்:' },
    kn: { reading: 'ಪ್ರಶ್ನೆಯನ್ನು ಓದುತ್ತಿದ್ದೇನೆ…', youAsked: 'ನೀವು ಕೇಳಿದ್ದೀರಿ:', analyzing: 'CARE OS ದಾಖಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇನೆ…', hereIs: 'ದಾಖಲೆಗಳ ವಿವರ:' },
    ml: { reading: 'ചോദ്യം വായിക്കുന്നു…', youAsked: 'നിങ്ങൾ ചോദിച്ചു:', analyzing: 'CARE OS രേഖകൾ പരിശോധിക്കുന്നു…', hereIs: 'രേഖകൾ പ്രകാരമുള്ള വിവരം:' },
    bn: { reading: 'প্রশ্ন পড়ছি…', youAsked: 'আপনি জিজ্ঞাসা করেছেন:', analyzing: 'CARE OS রেকর্ড পরীক্ষা করা হচ্ছে…', hereIs: 'রেকর্ড অনুযায়ী তথ্য:' },
    es: { reading: 'Leyendo pregunta…', youAsked: 'Preguntaste:', analyzing: 'Analizando registros de CARE OS…', hereIs: 'Esto muestran los registros:' },
    fr: { reading: 'Lecture de la question…', youAsked: 'Vous avez demandé :', analyzing: 'Analyse des dossiers CARE OS…', hereIs: 'Voici ce que montrent les dossiers :' },
    de: { reading: 'Frage wird gelesen…', youAsked: 'Sie fragten:', analyzing: 'CARE OS-Daten werden geprüft…', hereIs: 'Das zeigen die Aufzeichnungen:' },
    ar: { reading: 'جاري قراءة السؤال…', youAsked: 'سؤالك:', analyzing: 'جاري تحليل سجلات CARE OS…', hereIs: 'إليك ما تظهره السجلات:' },
    zh: { reading: '正在读取问题…', youAsked: '您问：', analyzing: '正在分析 CARE OS 记录…', hereIs: '记录显示如下：' },
    ja: { reading: '質問を読んでいます…', youAsked: 'ご質問：', analyzing: 'CARE OS 記録を分析中…', hereIs: '記録の内容はこちらです：' },
    ko: { reading: '질문을 읽는 중…', youAsked: '질문:', analyzing: 'CARE OS 기록 분석 중…', hereIs: '기록 확인 결과:' }
  };

  // Clinical dictionary for instant offline localization of grounded CARE OS phrases
  const CLINICAL_PHRASES = {
    hi: {
      'Live room registry': 'लाइव कमरा रजिस्ट्री',
      'Bed & room status': 'बेड और कमरे की स्थिति',
      'Admitted patients': 'भर्ती मरीज़',
      'Rooms with free beds': 'खाली बेड वाले कमरे',
      'Occupied': 'भरे हुए',
      'Available': 'उपलब्ध',
      'Beds': 'बेड',
      'Patients': 'मरीज़',
      'Doctors': 'डॉक्टर',
      'Appointments': 'अपॉइंटमेंट',
      'Pharmacy': 'फार्मेसी',
      'Low stock': 'कम स्टॉक',
      'Billing': 'बिलिंग',
      'Paid': 'भुगतान पूर्ण',
      'Pending': 'बकाया',
      'Summary': 'सारांश',
      'Overview': 'अवलोकन'
    },
    te: {
      'Live room registry': 'లైవ్ గదుల రిజిస్ట్రీ',
      'Bed & room status': 'పడకలు మరియు గదుల స్థితి',
      'Admitted patients': 'చేరిన రోగులు',
      'Rooms with free beds': 'ఖాళీ పడకలు ఉన్న గదులు',
      'Occupied': 'నిండినవి',
      'Available': 'అందుబాటులో',
      'Beds': 'పడకలు',
      'Patients': 'రోగులు',
      'Doctors': 'వైద్యులు',
      'Appointments': 'అపాయింట్‌మెంట్లు',
      'Pharmacy': 'ఫార్మసీ',
      'Low stock': 'తక్కువ స్టాక్',
      'Billing': 'బిల్లింగ్',
      'Paid': 'చెల్లించబడింది',
      'Pending': 'బాకీ ఉంది',
      'Summary': 'సారాంశం'
    },
    ta: {
      'Live room registry': 'நேரடி அறைப் பதிவு',
      'Bed & room status': 'படுக்கை மற்றும் அறை நிலை',
      'Admitted patients': 'அனுமதிக்கப்பட்ட நோயாளிகள்',
      'Rooms with free beds': 'காலி படுக்கைகள் உள்ள அறைகள்',
      'Occupied': 'நிரம்பியது',
      'Available': 'காலியாக உள்ளது',
      'Beds': 'படுக்கைகள்',
      'Patients': 'நோயாளிகள்',
      'Doctors': 'மருத்துவர்கள்',
      'Appointments': 'சந்திப்புகள்',
      'Pharmacy': 'மருந்தகம்',
      'Low stock': 'குறைந்த கையிருப்பு',
      'Billing': 'பில்லிங்',
      'Paid': 'செலுத்தப்பட்டது',
      'Pending': 'நிலுவையில்',
      'Summary': 'சுருக்கம்'
    },
    es: {
      'Live room registry': 'Registro de habitaciones en vivo',
      'Bed & room status': 'Estado de camas y habitaciones',
      'Admitted patients': 'Pacientes ingresados',
      'Rooms with free beds': 'Habitaciones con camas libres',
      'Occupied': 'Ocupadas',
      'Available': 'Disponibles',
      'Beds': 'Camas',
      'Patients': 'Pacientes',
      'Doctors': 'Médicos',
      'Appointments': 'Citas',
      'Pharmacy': 'Farmacia',
      'Low stock': 'Stock bajo',
      'Billing': 'Facturación',
      'Paid': 'Pagado',
      'Pending': 'Pendiente',
      'Summary': 'Resumen'
    },
    fr: {
      'Live room registry': 'Registre des chambres en direct',
      'Bed & room status': 'État des lits et des chambres',
      'Admitted patients': 'Patients hospitalisés',
      'Rooms with free beds': 'Chambres avec lits disponibles',
      'Occupied': 'Occupés',
      'Available': 'Disponibles',
      'Beds': 'Lits',
      'Patients': 'Patients',
      'Doctors': 'Médecins',
      'Appointments': 'Rendez-vous',
      'Pharmacy': 'Pharmacie',
      'Low stock': 'Stock faible',
      'Billing': 'Facturation',
      'Paid': 'Payé',
      'Pending': 'En attente',
      'Summary': 'Résumé'
    },
    de: {
      'Live room registry': 'Live-Zimmerregister',
      'Bed & room status': 'Betten- & Zimmerstatus',
      'Admitted patients': 'Aufgenommene Patienten',
      'Rooms with free beds': 'Zimmer mit freien Betten',
      'Occupied': 'Belegt',
      'Available': 'Verfügbar',
      'Beds': 'Betten',
      'Patients': 'Patienten',
      'Doctors': 'Ärzte',
      'Appointments': 'Termine',
      'Pharmacy': 'Apotheke',
      'Low stock': 'Niedriger Bestand',
      'Billing': 'Abrechnung',
      'Paid': 'Bezahlt',
      'Pending': 'Ausstehend',
      'Summary': 'Zusammenfassung'
    },
    ar: {
      'Live room registry': 'سجل الغرف المباشر',
      'Bed & room status': 'حالة الأسرّة والغرف',
      'Admitted patients': 'المرضى المنومون',
      'Rooms with free beds': 'غرف بها أسرّة شاغرة',
      'Occupied': 'مشغول',
      'Available': 'متاح',
      'Beds': 'أسرّة',
      'Patients': 'المرضى',
      'Doctors': 'الأطباء',
      'Appointments': 'المواعيد',
      'Pharmacy': 'الصيدلية',
      'Low stock': 'مخزون منخفض',
      'Billing': 'الفواتير',
      'Paid': 'مدفوع',
      'Pending': 'قيد الانتظار',
      'Summary': 'ملخص'
    },
    ru: {
      'Live room registry': 'Реестр палат в реальном времени',
      'Bed & room status': 'Статус коек и палат',
      'Admitted patients': 'Госпитализированные пациенты',
      'Rooms with free beds': 'Палаты со свободными местами',
      'Occupied': 'Занято',
      'Available': 'Доступно',
      'Beds': 'Койки',
      'Patients': 'Пациенты',
      'Doctors': 'Врачи',
      'Appointments': 'Приемы',
      'Pharmacy': 'Аптека',
      'Low stock': 'Низкий запас',
      'Billing': 'Счета',
      'Paid': 'Оплачено',
      'Pending': 'В ожидании',
      'Summary': 'Сводка'
    },
    zh: {
      'Live room registry': '实时病房登记',
      'Bed & room status': '床位与病房状态',
      'Admitted patients': '住院患者',
      'Rooms with free beds': '有空床的病房',
      'Occupied': '已占用',
      'Available': '可用',
      'Beds': '床位',
      'Patients': '患者',
      'Doctors': '医生',
      'Appointments': '预约',
      'Pharmacy': '药房',
      'Low stock': '库存不足',
      'Billing': '账单',
      'Paid': '已支付',
      'Pending': '待支付',
      'Summary': '摘要'
    },
    ja: {
      'Live room registry': 'リアルタイム病室登録',
      'Bed & room status': '病床・病室の状況',
      'Admitted patients': '入院患者',
      'Rooms with free beds': '空床のある病室',
      'Occupied': '使用中',
      'Available': '空きあり',
      'Beds': '病床',
      'Patients': '患者',
      'Doctors': '医師',
      'Appointments': '予約',
      'Pharmacy': '薬局',
      'Low stock': '在庫少',
      'Billing': '請求',
      'Paid': '支払済',
      'Pending': '未払い',
      'Summary': '概要'
    },
    ko: {
      'Live room registry': '실시간 병실 현황',
      'Bed & room status': '병상 및 병실 상태',
      'Admitted patients': '입원 환자',
      'Rooms with free beds': '빈 병상이 있는 병실',
      'Occupied': '사용 중',
      'Available': '사용 가능',
      'Beds': '병상',
      'Patients': '환자',
      'Doctors': '의사',
      'Appointments': '예약',
      'Pharmacy': '약국',
      'Low stock': '재고 부족',
      'Billing': '청구',
      'Paid': '결제 완료',
      'Pending': '미결제',
      'Summary': '요약'
    },
    pt: {
      'Live room registry': 'Registro de quartos ao vivo',
      'Bed & room status': 'Status de leitos e quartos',
      'Admitted patients': 'Pacientes internados',
      'Rooms with free beds': 'Quartos com leitos livres',
      'Occupied': 'Ocupados',
      'Available': 'Disponíveis',
      'Beds': 'Leitos',
      'Patients': 'Pacientes',
      'Doctors': 'Médicos',
      'Appointments': 'Consultas',
      'Pharmacy': 'Farmácia',
      'Low stock': 'Estoque baixo',
      'Billing': 'Faturamento',
      'Paid': 'Pago',
      'Pending': 'Pendente',
      'Summary': 'Resumo'
    },
    kn: {
      'Occupied': 'ಭರ್ತಿಯಾಗಿದೆ',
      'Available': 'ಲಭ್ಯವಿದೆ',
      'Beds': 'ಹಾಸಿಗೆಗಳು',
      'Patients': 'ರೋಗಿಗಳು',
      'Doctors': 'ವೈದ್ಯರು',
      'Appointments': 'ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಳು',
      'Pharmacy': 'ಫಾರ್ಮಸಿ',
      'Billing': 'ಬಿಲ್ಲಿಂಗ್',
      'Summary': 'ಸಾರಾಂಶ'
    },
    ml: {
      'Occupied': 'നിറഞ്ഞിരിക്കുന്നു',
      'Available': 'ലഭ്യമാണ്',
      'Beds': 'കിടക്കകൾ',
      'Patients': 'രോഗികൾ',
      'Doctors': 'ഡോക്ടർമാർ',
      'Appointments': 'അപ്പോയിന്റ്മെന്റുകൾ',
      'Pharmacy': 'ഫാർമസി',
      'Billing': 'ബില്ലിംഗ്',
      'Summary': 'സംഗ്രഹം'
    },
    bn: {
      'Occupied': 'ভর্তি',
      'Available': 'উপলব্ধ',
      'Beds': 'বেড',
      'Patients': 'রোগী',
      'Doctors': 'ডাক্তার',
      'Appointments': 'অ্যাপয়েন্টমেন্ট',
      'Pharmacy': 'ফার্মেসি',
      'Billing': 'বিলিং',
      'Summary': 'সারাংশ'
    }
  };

  // Non-English clinical keyword mapping so queries in other languages hit the right CARE OS domain
  const INTENT_KEYWORDS = [
    { re: /बिस्तर|बेड|कमरा|वार्ड|భర్తీ|పడక|గది|படுக்கை|அறை|cama|habitaci|lit|chambre|bett|zimmer|سرير|غرفة|ベッド|病床|침대/i, en: 'bed room occupancy' },
    { re: /मरीज़|रोगी|రోగి|రోగులు|நோயாளி|paciente|patient|kranke|مريض|患者|환자/i, en: 'patient records' },
    { re: /डॉक्टर|चिकित्सक|వైద్యుడు|మருத்துவர்|மருத்துவர்|médico|docteur|arzt|طبيب|医師|医生|의사/i, en: 'doctor availability' },
    { re: /दवा|फार्मेसी|स्टॉक|మందు|ఫార్మసీ|மருந்து|farmacia|médicament|apotheke|صيدلية|薬|药|약국/i, en: 'pharmacy stock inventory' },
    { re: /बिल|भुगतान|बकाया|బిల్లు|பில்|factura|paiement|rechnung|فاتورة|請求|账单|청구/i, en: 'billing invoices' },
    { re: /अपॉइंटमेंट|मिलना|అపాయింట్|நேரம்|cita|rendez-vous|termin|موعد|予約|预约|예약/i, en: 'appointment schedule' },
    { re: /आपातकाल|गंभीर|अतिरिक्त|అత్యవసర|அவசர|urgencia|urgence|notfall|طوارئ|緊急|紧急|응급/i, en: 'emergency critical care' }
  ];

  const DEFAULT_PREFS = {
    lang: 'en-US',
    voiceURI: '',
    rate: 1.0,
    pitch: 1.0,
    autoRead: 'both', // 'both' | 'answer' | 'question' | 'none'
    handsFree: false,
    autoSendVoice: true
  };

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) return { ...DEFAULT_PREFS };
      return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
    } catch (e) {
      return { ...DEFAULT_PREFS };
    }
  }

  let prefs = loadPrefs();
  let activeUtteranceCancel = null;

  function savePrefs() {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (e) {}
  }

  function detectLanguageFromText(text) {
    const s = String(text || '');
    if (/[\u0900-\u097F]/.test(s)) return 'hi-IN'; // Devanagari (Hindi/Marathi)
    if (/[\u0C00-\u0C7F]/.test(s)) return 'te-IN'; // Telugu
    if (/[\u0B80-\u0BFF]/.test(s)) return 'ta-IN'; // Tamil
    if (/[\u0C80-\u0CFF]/.test(s)) return 'kn-IN'; // Kannada
    if (/[\u0D00-\u0D7F]/.test(s)) return 'ml-IN'; // Malayalam
    if (/[\u0980-\u09FF]/.test(s)) return 'bn-IN'; // Bengali
    if (/[\u0A80-\u0AFF]/.test(s)) return 'gu-IN'; // Gujarati
    if (/[\u0A00-\u0A7F]/.test(s)) return 'pa-IN'; // Gurmukhi (Punjabi)
    if (/[\u0600-\u06FF]/.test(s)) return 'ar-SA'; // Arabic/Urdu/Persian
    if (/[\u0590-\u05FF]/.test(s)) return 'he-IL'; // Hebrew
    if (/[\u0400-\u04FF]/.test(s)) return 'ru-RU'; // Cyrillic
    if (/[\u0370-\u03FF]/.test(s)) return 'el-GR'; // Greek
    if (/[\u3040-\u30FF]/.test(s)) return 'ja-JP'; // Japanese
    if (/[\uAC00-\uD7AF]/.test(s)) return 'ko-KR'; // Korean
    if (/[\u4E00-\u9FFF]/.test(s)) return 'zh-CN'; // Chinese
    if (/[\u0E00-\u0E7F]/.test(s)) return 'th-TH'; // Thai
    // Latin-script heuristics
    if (/\b(hola|buenos|cómo|cuántos|pacientes|camas|gracias|por favor)\b/i.test(s)) return 'es-ES';
    if (/\b(bonjour|salut|combien|médecins|lits|merci|s'il vous plaît)\b/i.test(s)) return 'fr-FR';
    if (/\b(hallo|guten|wie viele|betten|ärzte|danke|bitte)\b/i.test(s)) return 'de-DE';
    if (/\b(ciao|buongiorno|quanti|letti|medici|grazie)\b/i.test(s)) return 'it-IT';
    if (/\b(olá|bom dia|quantos|leitos|médicos|obrigado)\b/i.test(s)) return 'pt-BR';
    if (/\b(merhaba|nasılsın|yatak|doktor|teşekkür)\b/i.test(s)) return 'tr-TR';
    if (/\b(halo|selamat|berapa|pasien|dokter|terima kasih)\b/i.test(s)) return 'id-ID';
    if (/\b(xin chào|cảm ơn|bệnh nhân|bác sĩ)\b/i.test(s)) return 'vi-VN';
    return 'en-US';
  }

  function resolveEffectiveLang(sampleText) {
    if (prefs.lang && prefs.lang !== 'auto') return prefs.lang;
    return detectLanguageFromText(sampleText || '');
  }

  function getUiLabels(lang) {
    const code = (lang || resolveEffectiveLang()).split('-')[0].toLowerCase();
    return UI_LABELS[code] || UI_LABELS.en;
  }

  function mapQueryForLookup(query) {
    const raw = String(query || '').trim();
    if (!raw) return raw;
    const hints = [];
    for (let i = 0; i < INTENT_KEYWORDS.length; i++) {
      if (INTENT_KEYWORDS[i].re.test(raw)) hints.push(INTENT_KEYWORDS[i].en);
    }
    return hints.length ? `${raw} ${hints.join(' ')}` : raw;
  }

  function applyOfflinePhrasebook(text, targetLang) {
    const prefix = String(targetLang || 'en').split('-')[0].toLowerCase();
    const dict = CLINICAL_PHRASES[prefix];
    if (!dict) return text;
    let out = String(text || '');
    Object.keys(dict).forEach(enKey => {
      const re = new RegExp(`\\b${enKey.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
      out = out.replace(re, dict[enKey]);
    });
    return out;
  }

  async function translateAnswer(text, targetLang) {
    const lang = targetLang || resolveEffectiveLang(text);
    const prefix = String(lang).split('-')[0].toLowerCase();
    if (!text || prefix === 'en') return text;

    // Fast online translation with strict 1.8s timeout, falling back to offline phrasebook
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 1800);
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(lang.split('-')[0])}&dt=t&q=${encodeURIComponent(text)}`;
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && Array.isArray(data[0])) {
          const translated = data[0].map(seg => (Array.isArray(seg) ? seg[0] : '')).join('');
          if (translated && translated.trim()) return translated;
        }
      }
    } catch (e) {
      // Offline or blocked: seamlessly use built-in clinical phrasebook
    }

    return applyOfflinePhrasebook(text, lang);
  }

  function cleanTextForSpeech(text) {
    return String(text || '')
      .replace(/\*\*/g, '')
      .replace(/[`#*_~]/g, '')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ')
      .replace(/[•–—|]/g, ', ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function splitIntoSentences(clean) {
    if (!clean) return [];
    // Split on English, Devanagari (।), CJK (。！？), Arabic (؟) sentence boundaries
    const parts = clean.match(/[^.!?।。！？؟]+[.!?।。！？؟]*/g) || [clean];
    return parts.map(s => s.trim()).filter(Boolean).slice(0, 10);
  }

  function getAllVoices() {
    if (!window.speechSynthesis) return [];
    return window.speechSynthesis.getVoices() || [];
  }

  function pickBestVoice(lang) {
    const voices = getAllVoices();
    if (!voices.length) return null;
    if (prefs.voiceURI) {
      const exact = voices.find(v => v.voiceURI === prefs.voiceURI);
      if (exact) return exact;
    }
    const norm = String(lang || 'en-US').replace('_', '-');
    const prefix = norm.split('-')[0].toLowerCase();
    return (
      voices.find(v => v.lang.replace('_', '-').toLowerCase() === norm.toLowerCase()) ||
      voices.find(v => v.lang.replace('_', '-').toLowerCase().startsWith(prefix + '-')) ||
      voices.find(v => v.lang.replace('_', '-').toLowerCase() === prefix) ||
      voices.find(v => /google|natural|neural/i.test(v.name) && v.lang.toLowerCase().startsWith(prefix)) ||
      voices.find(v => /^en/i.test(v.lang)) ||
      voices[0]
    );
  }

  function stopSpeaking() {
    if (activeUtteranceCancel) {
      activeUtteranceCancel();
      activeUtteranceCancel = null;
    }
    try {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    } catch (e) {}
    if (window.AudioVisualizer) window.AudioVisualizer.setSpeaking(false);
    const stopBtn = document.getElementById('ai-stop-voice-btn');
    if (stopBtn) stopBtn.hidden = true;
  }

  function speakAsync(text, emotion, langOverride) {
    return new Promise(resolve => {
      if (!window.speechSynthesis) { resolve(); return; }
      stopSpeaking();

      const clean = cleanTextForSpeech(text);
      if (!clean) { resolve(); return; }

      const targetLang = langOverride || resolveEffectiveLang(clean);
      const sentences = splitIntoSentences(clean);
      if (!sentences.length) { resolve(); return; }

      let cancelled = false;
      activeUtteranceCancel = () => { cancelled = true; resolve(); };

      const stopBtn = document.getElementById('ai-stop-voice-btn');
      if (stopBtn) stopBtn.hidden = false;
      if (window.AudioVisualizer) window.AudioVisualizer.setSpeaking(true);

      const profiles = (typeof window.AI_VOICE_PROFILES !== 'undefined' && window.AI_VOICE_PROFILES) || {
        speak: { rate: 1.0, pitch: 1.0, volume: 0.95 }
      };
      const profile = profiles[emotion] || profiles.speak || { rate: 1.0, pitch: 1.0, volume: 0.95 };

      let idx = 0;
      const finish = () => {
        if (cancelled) return;
        cancelled = true;
        activeUtteranceCancel = null;
        if (window.AudioVisualizer) window.AudioVisualizer.setSpeaking(false);
        if (stopBtn) stopBtn.hidden = true;
        resolve();
      };

      const speakNext = () => {
        if (cancelled || idx >= sentences.length) {
          finish();
          return;
        }
        const sentence = sentences[idx++];
        const u = new SpeechSynthesisUtterance(sentence);
        const voice = pickBestVoice(targetLang);
        if (voice) u.voice = voice;
        u.lang = targetLang;
        u.rate = Math.max(0.5, Math.min(2.0, (profile.rate || 1.0) * (prefs.rate || 1.0)));
        u.pitch = Math.max(0.5, Math.min(2.0, (profile.pitch || 1.0) * (prefs.pitch || 1.0)));
        u.volume = profile.volume != null ? profile.volume : 0.95;

        let advanced = false;
        let safetyTimer = null;
        const advance = () => {
          if (advanced || cancelled) return;
          advanced = true;
          clearTimeout(safetyTimer);
          setTimeout(speakNext, 120);
        };
        u.onend = advance;
        u.onerror = advance;
        safetyTimer = setTimeout(advance, Math.min(20000, 2200 + sentence.length * 110));

        try {
          window.speechSynthesis.speak(u);
        } catch (e) {
          advance();
        }
      };

      const start = () => {
        if (!cancelled) speakNext();
      };

      if (getAllVoices().length) start();
      else {
        let started = false;
        window.speechSynthesis.onvoiceschanged = () => {
          populateVoiceSelect();
          if (!started) { started = true; start(); }
        };
        setTimeout(() => { if (!started) { started = true; start(); } }, 350);
      }
    });
  }

  function populateLanguageSelect() {
    const sel = document.getElementById('ai-lang-select');
    if (!sel) return;
    const knownCodes = new Set(LANGUAGES.map(l => l.code.toLowerCase()));
    const voices = getAllVoices();
    const extraLangs = [];
    voices.forEach(v => {
      const code = (v.lang || '').replace('_', '-');
      if (code && !knownCodes.has(code.toLowerCase())) {
        knownCodes.add(code.toLowerCase());
        extraLangs.push({ code, label: `${v.name} (${code})`, native: code });
      }
    });

    const all = LANGUAGES.concat(extraLangs);
    sel.innerHTML = all.map(l =>
      `<option value="${l.code}">${l.label}${l.native && l.native !== l.label && l.code !== 'auto' ? ' — ' + l.native : ''}</option>`
    ).join('');
    sel.value = prefs.lang || 'en-US';
    window.selectedLang = sel.value;
  }

  function hasNativeVoice(lang) {
    const voices = getAllVoices();
    const prefix = String(lang || 'en').split('-')[0].toLowerCase();
    return voices.some(v => v.lang.replace('_', '-').toLowerCase().startsWith(prefix));
  }

  function populateVoiceSelect() {
    const sel = document.getElementById('ai-voice-select');
    if (!sel) return;
    const voices = getAllVoices();
    const eff = resolveEffectiveLang();
    const prefix = eff.split('-')[0].toLowerCase();

    const matching = voices.filter(v => v.lang.replace('_', '-').toLowerCase().startsWith(prefix));
    const list = matching.length ? matching : voices;

    sel.innerHTML = '<option value="">Auto (Best Available Voice)</option>' +
      list.map(v => `<option value="${v.voiceURI.replace(/"/g, '&quot;')}">${v.name} (${v.lang})</option>`).join('');
    if (prefs.voiceURI) sel.value = prefs.voiceURI;

    const statusEl = document.getElementById('ai-voice-status');
    if (statusEl) {
      if (prefs.lang === 'auto') {
        statusEl.textContent = `🌐 Auto-detect active · ${voices.length} browser voices ready`;
        statusEl.className = 'ai-voice-status ok';
      } else if (matching.length) {
        statusEl.textContent = `✓ ${matching.length} native voice${matching.length > 1 ? 's' : ''} ready for ${eff}`;
        statusEl.className = 'ai-voice-status ok';
      } else {
        statusEl.textContent = `⚡ Using fallback voice for ${eff} (no OS voice pack installed)`;
        statusEl.className = 'ai-voice-status warn';
      }
    }
  }

  function testVoice() {
    const eff = resolveEffectiveLang('');
    const msg = GREETINGS[eff] || GREETINGS['en-US'];
    return speakAsync(msg, 'wave', eff);
  }

  function matchVoiceCommand(transcript) {
    const t = String(transcript || '').trim().toLowerCase();
    if (!t) return null;
    if (/^(stop|quiet|silence|mute|रुको|बंद करो|ఆపు|நிறுத்து|detente|arrête|stopp)$/.test(t)) {
      return { action: 'stop' };
    }
    if (/^(repeat|say again|read again|दोहराओ|మళ్ళీ చెప్పు|மீண்டும் சொல்|repite|répète)$/.test(t)) {
      return { action: 'repeat' };
    }
    if (/^(clear chat|new chat|reset chat)$/.test(t)) {
      return { action: 'clear' };
    }
    if (/^(ladder on|enable ladder)$/.test(t)) {
      return { action: 'ladder', value: true };
    }
    if (/^(ladder off|disable ladder)$/.test(t)) {
      return { action: 'ladder', value: false };
    }
    const navMatch = t.match(/^(?:open|go to|show)\s+(dashboard|patients|doctors|appointments|departments|allotments|schedule|billing|inventory|messages)\b/);
    if (navMatch) {
      return { action: 'navigate', page: navMatch[1] };
    }
    return null;
  }

  function getFollowUpSuggestions(query, answer) {
    const q = String(query || '').toLowerCase();
    const a = String(answer || '').toLowerCase();
    if (/bed|room|ward|occup|admit/.test(q) || /room registry|occupied/.test(a)) {
      return ['List admitted patients', 'Which rooms have free beds?', 'Check ICU occupancy'];
    }
    if (/pharmacy|stock|medicine|inventory|drug/.test(q) || /low stock|reorder/.test(a)) {
      return ['Show all pharmacy stock', 'Pending billing invoices', 'List admitted patients'];
    }
    if (/bill|invoice|payment|revenue/.test(q) || /invoice|outstanding/.test(a)) {
      return ['Show paid vs pending bills', 'Today appointments schedule', 'Show bed and room occupancy'];
    }
    if (/doctor|staff|duty|schedule/.test(q)) {
      return ['Today appointments schedule', 'Show bed and room occupancy', 'Check pharmacy low stock'];
    }
    return ['Show bed and room occupancy', 'Check pharmacy low stock', 'Today appointments schedule'];
  }

  function syncPrefsUI() {
    populateLanguageSelect();
    populateVoiceSelect();
    const rateEl = document.getElementById('ai-voice-rate');
    const rateVal = document.getElementById('ai-voice-rate-val');
    if (rateEl) rateEl.value = String(prefs.rate);
    if (rateVal) rateVal.textContent = `${Number(prefs.rate).toFixed(1)}x`;

    const pitchEl = document.getElementById('ai-voice-pitch');
    const pitchVal = document.getElementById('ai-voice-pitch-val');
    if (pitchEl) pitchEl.value = String(prefs.pitch);
    if (pitchVal) pitchVal.textContent = Number(prefs.pitch).toFixed(1);

    const readEl = document.getElementById('ai-autoread-select');
    if (readEl) readEl.value = prefs.autoRead || 'both';

    const hfEl = document.getElementById('ai-handsfree-toggle');
    if (hfEl) hfEl.checked = !!prefs.handsFree;

    const hfBtn = document.getElementById('handsfree-toggle-btn');
    if (hfBtn) {
      hfBtn.classList.toggle('active', !!prefs.handsFree);
      hfBtn.innerHTML = `<span class="hf-dot"></span><span>${prefs.handsFree ? 'Voice Call: ON' : 'Voice Call: OFF'}</span>`;
    }

    const autoSendEl = document.getElementById('ai-autosend-toggle');
    if (autoSendEl) autoSendEl.checked = prefs.autoSendVoice !== false;
  }

  window.CopilotMultilingual = {
    LANGUAGES,
    GREETINGS,
    get prefs() { return prefs; },
    setLang(lang) {
      prefs.lang = lang || 'en-US';
      prefs.voiceURI = '';
      window.selectedLang = prefs.lang;
      savePrefs();
      populateVoiceSelect();
    },
    setVoiceURI(uri) { prefs.voiceURI = uri || ''; savePrefs(); },
    setRate(val) { prefs.rate = Number(val) || 1.0; savePrefs(); },
    setPitch(val) { prefs.pitch = Number(val) || 1.0; savePrefs(); },
    setAutoRead(val) { prefs.autoRead = val || 'both'; savePrefs(); },
    setHandsFree(val) { prefs.handsFree = !!val; savePrefs(); syncPrefsUI(); },
    setAutoSendVoice(val) { prefs.autoSendVoice = !!val; savePrefs(); syncPrefsUI(); },
    hasNativeVoice,
    testVoice,
    matchVoiceCommand,
    getFollowUpSuggestions,
    detectLanguageFromText,
    resolveEffectiveLang,
    getUiLabels,
    mapQueryForLookup,
    translateAnswer,
    speakAsync,
    stopSpeaking,
    syncPrefsUI,
    populateLanguageSelect,
    populateVoiceSelect,
    getAllVoices,
    pickBestVoice
  };

  if (window.speechSynthesis) {
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      populateLanguageSelect();
      populateVoiceSelect();
    });
  }
})();
