/*
  Every word Tawash shows a person, in English and Arabic.

  The tests hold both languages to the same rules: nothing missing, the same
  placeholders on both sides, no Latin letters in Arabic outside backticks or
  the proper nouns listed below, Arabic punctuation, and a period only at the
  end of an Arabic sentence. Text between backticks is code, such as a domain.
*/

/* Proper nouns that may appear in Arabic text as they are. */
export const LATIN_NAMES = [
  "DNS", "Google", "Public", "Cloudflare", "MIT", "GitHub", "MISP", "STIX", "CSV",
  "JSON", "TLS", "HTTPS", "RDAP", "IANA", "WhoisDS", "CIRCL", "openSquat", "Node.js"
];

export const STRINGS = {
  algorithm: {
    homoglyph: {
      name: { en: "Lookalike characters", ar: "حروف متشابهة الشكل" },
      about: {
        en: "Letters that look alike, such as o and 0, l and 1, rn and m, or Cyrillic and Greek letters that pass for Latin ones.",
        ar: "حروف متشابهة الشكل مثل `o` و`0` و`l` و`1` و`rn` و`m`، أو حروف كيريلية ويونانية تشبه الحروف اللاتينية."
      }
    },
    transliteration: {
      name: { en: "Other Latin spellings", ar: "كتابات لاتينية أخرى" },
      about: {
        en: "Other ways to write an Arabic name in Latin letters, such as u for ou, g for q, or an added or dropped al.",
        ar: "طرق أخرى لكتابة الاسم العربي بالحروف اللاتينية، مثل `u` بدل `ou` و`g` بدل `q`، أو إضافة `al` إلى الاسم أو حذفها منه."
      }
    },
    "kuwait-affix": {
      name: { en: "Kuwait lure words", ar: "كلمات استدراج كويتية" },
      about: {
        en: "The name joined to words that scams in Kuwait use, such as kw, q8, pay and login.",
        ar: "الاسم ومعه كلمة يستعملها المحتالون في الكويت مثل `kw` و`q8` و`pay` و`login`."
      }
    },
    omission: {
      name: { en: "Missing letter", ar: "حرف محذوف" },
      about: { en: "One letter left out.", ar: "حذف حرف واحد من الاسم." }
    },
    repetition: {
      name: { en: "Repeated letter", ar: "حرف مكرر" },
      about: { en: "One letter typed twice.", ar: "كتابة أحد الحروف مرتين." }
    },
    transposition: {
      name: { en: "Swapped letters", ar: "حرفان متبادلان" },
      about: { en: "Two neighbouring letters swapped.", ar: "حرفان متجاوران تبادلا مكانيهما." }
    },
    replacement: {
      name: { en: "Neighbouring key", ar: "مفتاح مجاور" },
      about: {
        en: "One letter replaced by a key next to it on QWERTY, QWERTZ or AZERTY keyboards.",
        ar: "استبدال حرف بحرف يجاوره على لوحات المفاتيح `QWERTY` و`QWERTZ` و`AZERTY`."
      }
    },
    "double-replacement": {
      name: { en: "Doubled letter replaced", ar: "حرف مكرر مستبدل" },
      about: {
        en: "A doubled letter replaced by a neighbouring key, both times.",
        ar: "استبدال الحرفين المتكررين معا بحرف مجاور لهما على لوحة المفاتيح."
      }
    },
    "vowel-swap": {
      name: { en: "Vowel swap", ar: "تبديل حروف العلة" },
      about: {
        en: "One vowel swapped for another, leaving the first letter alone.",
        ar: "استبدال حرف علة بآخر مع إبقاء الحرف الأول كما هو."
      }
    },
    addition: {
      name: { en: "Extra character", ar: "حرف زائد" },
      about: { en: "One extra letter or digit.", ar: "إضافة حرف أو رقم واحد." }
    },
    "add-dash": {
      name: { en: "Added hyphen", ar: "واصلة مضافة" },
      about: { en: "A hyphen added inside the name.", ar: "إضافة واصلة داخل الاسم." }
    },
    "strip-dash": {
      name: { en: "Removed hyphen", ar: "واصلة محذوفة" },
      about: { en: "A hyphen taken out of the name.", ar: "حذف الواصلة من الاسم." }
    },
    plural: {
      name: { en: "Singular and plural", ar: "المفرد والجمع" },
      about: { en: "The name made plural or singular.", ar: "تحويل الاسم إلى صيغة الجمع أو المفرد." }
    },
    misspelling: {
      name: { en: "Common misspelling", ar: "خطأ إملائي شائع" },
      about: {
        en: "Common misspellings of English words in the name, Kuwait included.",
        ar: "أخطاء إملائية شائعة في الكلمات الإنجليزية داخل الاسم، ومنها كلمة `kuwait`."
      }
    },
    homophones: {
      name: { en: "Words that sound alike", ar: "كلمات متشابهة النطق" },
      about: { en: "Words that sound the same, such as buy and bye.", ar: "كلمات يتشابه نطقها مثل `buy` و`bye`." }
    },
    "numeral-swap": {
      name: { en: "Digits and words", ar: "الأرقام والكلمات" },
      about: {
        en: "Digits written as words and words written as digits.",
        ar: "كتابة الأرقام بالحروف وكتابة الكلمات بالأرقام."
      }
    },
    subdomain: {
      name: { en: "Split by a dot", ar: "اسم مقسوم بنقطة" },
      about: {
        en: "A dot inside the name, which turns part of it into a subdomain.",
        ar: "نقطة داخل الاسم تجعل جزءا منه نطاقا فرعيا."
      }
    },
    "missing-dot": {
      name: { en: "Missing dot", ar: "نقطة محذوفة" },
      about: { en: "A dot left out, as in wwwexample.com.", ar: "حذف إحدى النقاط كما في `wwwexample.com`." }
    },
    "dot-to-dash": {
      name: { en: "Dot turned into a hyphen", ar: "نقطة صارت واصلة" },
      about: { en: "A dot turned into a hyphen, as in example-gov-kw.com.", ar: "تحويل النقطة إلى واصلة كما في `example-gov-kw.com`." }
    },
    "wrong-sld": {
      name: { en: "Other second level", ar: "نهاية فرعية أخرى" },
      about: {
        en: "Another second level ending, such as org.kw in place of com.kw.",
        ar: "نهاية فرعية أخرى مثل `org.kw` بدل `com.kw`."
      }
    },
    "wrong-tld": {
      name: { en: "Other ending", ar: "نهاية أخرى" },
      about: {
        en: "Another top level ending, Gulf ones included.",
        ar: "نهاية عليا أخرى، ومنها نهايات دول الخليج العربي."
      }
    },
    "add-tld": {
      name: { en: "Added country code", ar: "رمز دولة مضاف" },
      about: {
        en: "A country code added after the whole domain, as in example.com.ae.",
        ar: "رمز دولة بعد النطاق كاملا كما في `example.com.ae`."
      }
    },
    "dynamic-dns": {
      name: { en: "Dynamic DNS", ar: "خدمات DNS الديناميكي" },
      about: { en: "The name under a free dynamic DNS service such as duckdns.org.", ar: "الاسم تحت خدمة مجانية من خدمات DNS الديناميكي مثل `duckdns.org`." }
    },
    bitsquatting: {
      name: { en: "Flipped bit", ar: "بت مقلوب" },
      about: {
        en: "One bit flipped in one character, the error a faulty memory chip makes.",
        ar: "بت واحد مقلوب في أحد الحروف، وهو خطأ تسببه شريحة ذاكرة معطوبة."
      }
    }
  },

  status: {
    live: { en: "Live", ar: "نشط" },
    registered: { en: "Registered", ar: "مسجل" },
    known: { en: "Yours", ar: "تابع لك" },
    absent: { en: "Not found", ar: "غير موجود" },
    unknown: { en: "Unknown", ar: "غير معروف" },
    unchecked: { en: "Not checked", ar: "لم يفحص" }
  },

  statusAbout: {
    live: { en: "Answers with a web address, so a site can run on it.", ar: "له عنوان إنترنت، أي يمكن أن يعمل عليه موقع." },
    registered: { en: "Exists in DNS but has no web address yet.", ar: "موجود في نظام أسماء النطاقات، لكن ليس له عنوان إنترنت حتى الآن." },
    known: {
      en: "Shares name or mail servers with the domain you entered, so it most likely has the same owner.",
      ar: "يشترك مع نطاقك في خوادم الأسماء أو البريد، فالأرجح أن مالكهما واحد."
    },
    absent: { en: "Nobody has registered it.", ar: "لم يسجله أحد حتى الآن." },
    unknown: { en: "The DNS lookup failed, so check it again later.", ar: "لم يجب نظام أسماء النطاقات عنه، فأعد فحصه لاحقا." },
    unchecked: { en: "On the search list but not looked up yet.", ar: "في قائمة البحث ولم يأت دوره بعد." }
  },

  level: {
    high: { en: "High", ar: "عالية" },
    medium: { en: "Medium", ar: "متوسطة" },
    low: { en: "Low", ar: "منخفضة" },
    none: { en: "None", ar: "لا شيء" }
  },

  reason: {
    registered: { en: "exists in DNS", ar: "موجود في نظام أسماء النطاقات" },
    resolves: { en: "has a web address ({ips})", ar: "له عنوان إنترنت (`{ips}`)" },
    mail: { en: "can receive email ({mx})", ar: "يستقبل البريد الإلكتروني (`{mx}`)" },
    "known-owner": { en: "its name servers sit inside the original domain", ar: "خوادم أسمائه داخل النطاق الأصلي" },
    "known-ns": { en: "uses exactly the original's name servers", ar: "خوادم أسمائه هي خوادم النطاق الأصلي" },
    "known-mx": { en: "uses one of the original's mail servers", ar: "يستقبل بريده على خادم من خوادم النطاق الأصلي" },
    "known-list": { en: "uses a server you listed as yours", ar: "يستخدم خادما ذكرت أنه لك" },
    lure: { en: "carries lure words: {words}", ar: "في اسمه كلمات استدراج: `{words}`" },
    kuwait: { en: "points at Kuwait in the name", ar: "في اسمه إشارة إلى الكويت" },
    idn: { en: "uses letters from other alphabets that pass for Latin ones", ar: "فيه حروف من أبجدية أخرى تشبه الحروف اللاتينية" },
    "risky-tld": { en: "uses a cheap ending common in scams (.{tld})", ar: "نهايته رخيصة ويكثر استعمالها في الاحتيال (`.{tld}`)" },
    "free-host": { en: "sits on free hosting ({host})", ar: "مستضاف مجانا على `{host}`" },
    "one-edit": { en: "one character away from the original", ar: "يختلف عن الأصل بحرف واحد" },
    "web-similar": { en: "its page title resembles the original's ({pct}%)", ar: "عنوان صفحته يشبه عنوان صفحة الأصل بنسبة {pct}%" },
    "names-brand": { en: "its page names the organisation ({names})", ar: "في صفحته اسم الجهة ({names})" },
    cert: { en: "has a recent TLS certificate ({date})", ar: "له شهادة TLS حديثة (`{date}`)" },
    "dns-error": { en: "the DNS lookup failed", ar: "لم يجب نظام أسماء النطاقات عنه" },
    parked: { en: "parked with a parking service", ar: "محجوز بلا موقع لدى خدمة إيقاف نطاقات" },
    lame: { en: "its name servers do not answer", ar: "خوادم أسمائه لا تجيب" },
    new: { en: "registered in the last 30 days ({date})", ar: "تاريخ تسجيله خلال الأيام الثلاثين الأخيرة (`{date}`)" },
    recent: { en: "registered in the last year ({date})", ar: "تاريخ تسجيله خلال السنة الأخيرة (`{date}`)" },
    since: { en: "registered on {date}", ar: "مسجل منذ `{date}`" },
    nrd: { en: "newly registered ({date})", ar: "مسجل حديثا (`{date}`)" },
    ct: { en: "seen in certificate logs ({date})", ar: "ظهر في سجلات شفافية الشهادات (`{date}`)" }
  },

  how: {
    "official-label": { en: "carries an official domain inside its name", ar: "يحمل نطاقا رسميا داخل اسمه" },
    exact: { en: "the same name on another ending", ar: "الاسم نفسه بنهاية مختلفة" },
    homoglyph: { en: "the same name in lookalike characters", ar: "الاسم نفسه بحروف متشابهة الشكل" },
    glued: { en: "the name joined to {word}", ar: "الاسم ملصوق بكلمة `{word}`" },
    token: { en: "the name as a separate word", ar: "الاسم كلمة مستقلة" },
    transliteration: { en: "another Latin spelling of the name", ar: "كتابة لاتينية أخرى للاسم" },
    typo1: { en: "one character away from the name", ar: "يختلف عن الاسم بحرف واحد" },
    typo2: { en: "two characters away from the name", ar: "يختلف عن الاسم بحرفين" },
    contains: { en: "contains the name", ar: "يتضمن الاسم" },
    similar: { en: "spelled much like the name", ar: "كتابته قريبة جدا من الاسم" }
  },

  ui: {
    title: { en: "Tawash, lookalike domain finder for Kuwait", ar: "طواش، كاشف النطاقات الشبيهة في الكويت" },
    brand: { en: "Tawash", ar: "طواش" },
    tagline: {
      en: "Finds the domains made to pass for Kuwait's real ones",
      ar: "يكشف النطاقات التي تقلد نطاقات الكويت"
    },
    lede: {
      en: "Type a domain and Tawash searches for the names registered to look like it, from typos and swapped letters to foreign characters and other Latin spellings of an Arabic name. It asks DNS about each one.",
      ar: "اكتب نطاقا، فيبحث طواش عن الأسماء المسجلة التي تشبهه، من أخطاء الكتابة والحروف المبدلة إلى الحروف الأجنبية والكتابات اللاتينية للأسماء العربية، ثم يسأل نظام أسماء النطاقات عن كل اسم منها."
    },
    label: { en: "Domain", ar: "النطاق" },
    scan: { en: "Find lookalikes", ar: "ابحث عن الشبيه" },
    stop: { en: "Stop", ar: "أوقف البحث" },
    options: { en: "Options", ar: "خيارات" },
    techniques: { en: "Techniques", ar: "الأساليب" },
    all: { en: "All", ar: "الكل" },
    none: { en: "None", ar: "إلغاء الكل" },
    knownNs: { en: "Your name servers", ar: "خوادم الأسماء لديك" },
    knownMx: { en: "Your mail servers", ar: "خوادم البريد لديك" },
    knownHint: {
      en: "Lookalikes that use these are marked as yours. Tawash reads the servers of the domain you enter by itself.",
      ar: "كل نطاق شبيه يستخدم هذه الخوادم يظهر تابعا لك، ويقرأ طواش خوادم النطاق الذي تكتبه دون أن تذكرها."
    },
    allTlds: {
      en: "Search every ending IANA lists, about 1,400 of them, which takes longer",
      ar: "ابحث في كل النهايات المدرجة لدى IANA، وعددها نحو 1400، وهذا يأخذ وقتا أطول"
    },
    tldsFailed: {
      en: "The IANA list could not be loaded, so the usual endings were searched.",
      ar: "تعذر تحميل قائمة IANA، فاقتصر البحث على النهايات المعتادة."
    },
    exclude: { en: "Leave these out", ar: "استبعد هذه النطاقات" },
    excludeHint: { en: "One domain per line", ar: "نطاق واحد في كل سطر" },
    invalid: { en: "That is not a domain name. Write it like example.com.", ar: "هذا ليس اسم نطاق، فاكتبه على صورة `example.com`." },
    noTechniques: { en: "Pick at least one technique.", ar: "اختر أسلوبا واحدا على الأقل." },
    learning: { en: "Reading the name and mail servers of {domain}", ar: "قراءة خوادم الأسماء والبريد للنطاق `{domain}`" },
    filterFound: { en: "Exist", ar: "الموجودة" },
    filterLive: { en: "Live", ar: "النشطة" },
    filterKnown: { en: "Yours", ar: "التابعة لك" },
    filterAll: { en: "Every name searched", ar: "كل الأسماء" },
    download: { en: "Download", ar: "تنزيل النتائج" },
    why: { en: "Why", ar: "الأسباب" },
    technique: { en: "Technique", ar: "الأسلوب" },
    score: { en: "Score", ar: "الدرجة" },
    original: { en: "Original", ar: "الأصل" },
    addresses: { en: "Addresses", ar: "العناوين" },
    nameServers: { en: "Name servers", ar: "خوادم الأسماء" },
    mailServers: { en: "Mail servers", ar: "خوادم البريد" },
    nothing: { en: "none", ar: "لا يوجد" },
    certificates: { en: "Certificates on crt.sh", ar: "شهاداته في `crt.sh`" },
    copyLink: { en: "Copy link to this scan", ar: "انسخ رابط هذا الفحص" },
    copied: { en: "Link copied.", ar: "صار الرابط في الحافظة." },
    copiedButton: { en: "Link copied", ar: "الرابط في الحافظة" },
    idle: {
      en: "The search runs in your browser, and nothing about it reaches Tawash.",
      ar: "البحث كله في متصفحك، ولا يصل إلى طواش شيء منه."
    },
    clean: {
      en: "None of the lookalikes exist yet. Check again next week.",
      ar: "لا يوجد نطاق شبيه مسجل حتى الآن، فأعد الفحص بعد أسبوع."
    },
    emptyFilter: { en: "No results in this view.", ar: "لا نتائج في هذا العرض." },
    stopped: { en: "Stopped. These are the results so far.", ar: "توقف الفحص، وهذه النتائج التي ظهرت حتى الآن." },
    dnsFailed: {
      en: "Google and Cloudflare both stopped answering. Wait a minute and try again.",
      ar: "توقفت خدمتا Google وCloudflare عن الإجابة، فانتظر دقيقة ثم أعد المحاولة."
    },
    originalMissing: {
      en: "{domain} itself does not exist in DNS, so nothing can be marked as yours.",
      ar: "النطاق `{domain}` نفسه غير موجود في نظام أسماء النطاقات، فلن يظهر أي نطاق تابعا لك."
    },
    scoreAbout: {
      en: "The score adds up the evidence listed under each lookalike. It tells you where to look first, not whether a site is a scam.",
      ar: "تجمع الدرجة الأدلة المذكورة تحت كل نطاق شبيه، فترشدك إلى ما تبدأ به، لكنها لا تحكم بأن الموقع احتيالي."
    },
    statusesTitle: { en: "What the statuses mean", ar: "معنى الحالات" },
    aboutTitle: { en: "Why the name", ar: "سبب التسمية" },
    about: {
      en: "In Kuwait's pearling days the tawash was the pearl merchant who sailed out to the diving ships and examined every pearl before he paid for it. Tawash examines domains the same way, to tell the imitation from the real one.",
      ar: "كان الطواش في زمن الغوص تاجر لؤلؤ يبحر إلى سفن الغوص، ويفحص كل لؤلؤة قبل أن يدفع ثمنها، وهكذا يفحص طواش النطاقات حتى يفرز المقلد من الأصلي."
    },
    privacyTitle: { en: "Privacy", ar: "الخصوصية" },
    privacy: {
      en: "Your browser asks Google Public DNS about each lookalike, or Cloudflare when Google does not answer, and asks the domain registries for registration dates. Nothing about your search reaches Tawash. Lookalikes are shown as text, never as links, so nobody opens one by accident.",
      ar: "يسأل متصفحك خدمة Google Public DNS عن كل نطاق شبيه، أو Cloudflare إن لم تجب Google، ثم يسأل سجلات النطاقات عن تواريخ التسجيل، ولا يصل إلى طواش شيء من بحثك، وتظهر النطاقات الشبيهة نصا لا روابط حتى لا يفتحها أحد بالخطأ."
    },
    cliTitle: { en: "From the command line", ar: "من سطر الأوامر" },
    cli: {
      en: "The same engine runs from the command line, where it can also watch newly registered domains and certificate logs, which a browser cannot reach.",
      ar: "المحرك نفسه يعمل من سطر الأوامر، ويراقب هناك أيضا النطاقات المسجلة حديثا وسجلات شفافية الشهادات، وهي مصادر لا يصل إليها المتصفح."
    },
    disclaimerTitle: { en: "Disclaimer", ar: "إخلاء المسؤولية" },
    disclaimer: {
      en: "Tawash is for demonstration and testing: it shows how lookalike domains can be found. Its results come from public DNS and registry data at the moment of the search, may be incomplete or out of date, and are not a judgement about any domain or its owner.",
      ar: "طواش للعرض والتجربة، ويبين كيف يكون البحث عن النطاقات الشبيهة، ونتائجه من البيانات العامة لنظام أسماء النطاقات وسجلات التسجيل وقت البحث، فقد تكون ناقصة أو قديمة، وهي ليست حكما على نطاق ولا على مالكه."
    },
    terms: {
      en: "It is provided as is, without any warranty, and its author accepts no liability for its use or for any decision based on it.",
      ar: "الأداة مقدمة كما هي دون أي ضمان، ولا يتحمل مطورها أي مسؤولية عن استخدامها ولا عن قرار يبنى عليها."
    },
    licence: { en: "MIT licence", ar: "رخصة MIT" },
    source: { en: "Source on GitHub", ar: "الشيفرة على GitHub" },
    progress: { en: "Scan progress", ar: "تقدم الفحص" },
    results: { en: "Results", ar: "النتائج" },
    lookalike: { en: "Lookalike", ar: "الشبيه" },
    specimenTitle: { en: "How a result reads", ar: "كيف تقرأ النتيجة" },
    specimenNote: {
      en: "An example on the domain reserved for examples, not a finding.",
      ar: "مثال على النطاق المحجوز للأمثلة، وليس نتيجة فحص."
    },
    optionsState: { en: "Techniques: {n} of {total}", ar: "الأساليب: {n} من {total}" },
    tldsUsual: { en: "usual endings", ar: "النهايات المعتادة" },
    tldsEvery: { en: "every ending IANA lists", ar: "كل نهايات IANA" },
    filtersLabel: { en: "Filter the results", ar: "تصفية النتائج" },
    byTechnique: { en: "Results by technique", ar: "النتائج حسب الأسلوب" },
    otherTechniques: { en: "Other techniques", ar: "أساليب أخرى" },
    more: { en: "Show more", ar: "اعرض المزيد" },
    shownOf: { en: "Showing {shown} of {total}", ar: "المعروض {shown} من {total}" },
    letter: { en: "{cp}, {script}", ar: "{cp}، {script}" }
  },

  script: {
    cyrillic: { en: "Cyrillic", ar: "كيريلي" },
    greek: { en: "Greek", ar: "يوناني" },
    armenian: { en: "Armenian", ar: "أرمني" },
    latin: { en: "Latin with a diacritic", ar: "لاتيني بعلامة فوقه" },
    other: { en: "another alphabet", ar: "أبجدية أخرى" }
  },

  cli: {
    nrdCount: { en: "Newly registered domains on {date}: {count}", ar: "النطاقات المسجلة في `{date}`: {count}" },
    matches: { en: "Matches: {count}", ar: "المطابقات: {count}" },
    ctCount: { en: "Names from certificate logs: {count}", ar: "أسماء وردت في سجلات الشهادات: {count}" },
    ctUnreachable: {
      en: "The certificate log source could not be reached, so nothing was checked there.",
      ar: "تعذر الوصول إلى مصدر سجلات الشهادات، فلم يشمله الفحص."
    },
    nrdUnreachable: {
      en: "The newly registered domains list could not be downloaded, so nothing was checked there.",
      ar: "تعذر تنزيل قائمة النطاقات المسجلة حديثا، فلم يشملها الفحص."
    },
    wrote: { en: "Wrote {file}", ar: "الملف المحفوظ: `{file}`" },
    watchlist: { en: "Watchlist: {count} brand names and {domains} official domains", ar: "قائمة المراقبة: {count} من أسماء العلامات و{domains} من النطاقات الرسمية" },
    noWatchlist: {
      en: "Give a watchlist with --asli, --keywords <file> or --keyword <word>.",
      ar: "حدد قائمة مراقبة بالخيار `--asli` أو `--keywords` أو `--keyword`."
    },
    badDomain: { en: "Not a domain name: {input}", ar: "هذا ليس اسم نطاق: `{input}`" },
    badAlgorithm: { en: "Unknown technique: {list}", ar: "أسلوب غير معروف: `{list}`" },
    reportTitle: { en: "Tawash report", ar: "تقرير طواش" },
    reportFor: { en: "Lookalikes of {domain}", ar: "النطاقات الشبيهة بالنطاق `{domain}`" },
    reportWatch: { en: "Watch on {date}", ar: "مراقبة يوم `{date}`" },
    reportNote: {
      en: "These are candidates for a person to review, not verdicts. Do not publish them before someone has looked.",
      ar: "هذه نطاقات مرشحة للمراجعة وليست أحكاما، فلا تنشرها قبل أن يراجعها شخص."
    },
    colScore: { en: "Score", ar: "الدرجة" },
    colStatus: { en: "Status", ar: "الحالة" },
    colDomain: { en: "Lookalike", ar: "النطاق الشبيه" },
    colHow: { en: "How", ar: "وجه الشبه" },
    colWhy: { en: "Why", ar: "السبب" },
    nothingFound: { en: "Nothing found.", ar: "لا توجد نتائج." }
  },

  plural: {
    searched: {
      en: { one: "Searched {n} possible lookalike", other: "Searched {n} possible lookalikes" },
      ar: {
        zero: "لم يشمل البحث أي اسم",
        one: "شمل البحث اسما واحدا",
        two: "شمل البحث اسمين",
        few: "شمل البحث {n} أسماء",
        many: "شمل البحث {n} اسما",
        other: "شمل البحث {n} اسم"
      }
    },
    listed: {
      en: { one: "{n} name on the search list", other: "{n} names on the search list" },
      ar: {
        zero: "لا توجد أسماء في قائمة البحث",
        one: "اسم واحد في قائمة البحث",
        two: "اسمان في قائمة البحث",
        few: "{n} أسماء في قائمة البحث",
        many: "{n} اسما في قائمة البحث",
        other: "{n} اسم في قائمة البحث"
      }
    },
    found: {
      en: { one: "{n} lookalike exists", other: "{n} lookalikes exist" },
      ar: {
        zero: "لا يوجد أي نطاق شبيه مسجل",
        one: "يوجد نطاق شبيه واحد مسجل",
        two: "يوجد نطاقان شبيهان مسجلان",
        few: "يوجد {n} نطاقات شبيهة مسجلة",
        many: "يوجد {n} نطاقا شبيها مسجلا",
        other: "يوجد {n} نطاق شبيه مسجل"
      }
    }
  }
};

/*
  The command line help, row by row. The README tests read these rows too, so a
  command or option cannot exist without being documented in both languages.
*/
export const HELP = {
  intro: {
    en: "Tawash is a threat intelligence tool that searches for the lookalike domains passing for Kuwait's real ones.",
    ar: "طواش أداة لرصد التهديدات تبحث عن النطاقات الشبيهة التي تقلد نطاقات الكويت."
  },
  sections: [
    {
      id: "commands",
      title: { en: "Commands", ar: "الأوامر" },
      rows: [
        ["scan <domain>", { en: "search for the registered lookalikes of a domain", ar: "يبحث عن الأسماء المسجلة التي تشبه نطاقا تحدده" }],
        ["candidates <domain>", { en: "list the names a scan searches for, without looking them up", ar: "يسرد الأسماء التي يبحث عنها الأمر `scan` دون أن يسأل عن أي منها" }],
        ["nrd", { en: "match newly registered domains against a watchlist", ar: "يطابق النطاقات المسجلة حديثا مع قائمة المراقبة" }],
        ["ct <keyword>", { en: "search certificate logs for names that carry a brand", ar: "يبحث في سجلات شفافية الشهادات عن أسماء تحمل علامة تحددها" }],
        ["watch", { en: "run nrd and ct for a watchlist and write a report", ar: "يشغل الأمرين `nrd` و`ct` لقائمة المراقبة ويكتب تقريرا" }],
        ["algorithms", { en: "list the impersonation techniques Tawash searches for", ar: "يسرد أساليب الانتحال التي يبحث عنها طواش" }]
      ]
    },
    {
      id: "watchlist",
      title: { en: "Watchlist for nrd, ct and watch", ar: "قائمة المراقبة للأوامر `nrd` و`ct` و`watch`" },
      rows: [
        ["--asli", { en: "every official body in the Asli registry", ar: "كل الجهات الرسمية في سجل أصلي" }],
        ["--keywords <file>", { en: "one brand token or domain per line", ar: "اسم علامة أو نطاق واحد في كل سطر" }],
        ["--keyword <word>", { en: "a single brand token, repeatable", ar: "اسم علامة واحد، ويمكن تكراره" }]
      ]
    },
    {
      id: "options",
      title: { en: "Options", ar: "الخيارات" },
      rows: [
        ["--format <f>", { en: "table, json, csv, misp, stix or md", ar: "`table` أو `json` أو `csv` أو `misp` أو `stix` أو `md`" }],
        ["--out <path>", { en: "write to a file, or a folder for watch", ar: "يكتب النتيجة في ملف أو في مجلد مع الأمر `watch`" }],
        ["--lang <en|ar>", { en: "language of statuses and reasons", ar: "لغة الحالات والأسباب" }],
        ["--algorithms <list>", { en: "comma separated techniques for scan and candidates", ar: "أساليب مفصولة بفواصل للأمرين `scan` و`candidates`" }],
        ["--all", { en: "show every lookalike, not only the ones that exist", ar: "يعرض كل الأسماء وليس الموجودة منها فقط" }],
        ["--doh <google|cloudflare>", { en: "resolve over DNS over HTTPS", ar: "يرسل استعلامات DNS في اتصال HTTPS" }],
        ["--resolver <ip,ip>", { en: "use these DNS servers", ar: "خوادم DNS التي يسألها" }],
        ["--concurrency <n>", { en: "parallel lookups, 32 by default and 8 with --doh", ar: "عدد الاستعلامات في وقت واحد، وهو 32 افتراضيا و8 مع `--doh`" }],
        ["--known-ns <list>", { en: "name servers that are yours", ar: "خوادم الأسماء التابعة لك" }],
        ["--known-mx <list>", { en: "mail servers that are yours", ar: "خوادم البريد التابعة لك" }],
        ["--exclude <file>", { en: "domains to leave out, one per line", ar: "نطاقات مستبعدة، واحد في كل سطر" }],
        ["--all-tlds", { en: "search every top level ending IANA lists, about 1,400, which takes longer", ar: "يبحث في كل النهايات المدرجة لدى IANA، وعددها نحو 1400، وهذا يأخذ وقتا أطول" }],
        ["--web", { en: "fetch live lookalikes and compare their pages with the original", ar: "يجلب صفحات النطاقات النشطة ويقارنها بصفحة الأصل" }],
        ["--certs", { en: "look up recent certificates of live lookalikes", ar: "يبحث عن الشهادات الحديثة للنطاقات النشطة" }],
        ["--claim <text>", { en: "a name the organisation goes by, looked for on lookalike pages, repeatable", ar: "اسم آخر للجهة يبحث عنه في صفحات النطاقات الشبيهة، ويمكن تكراره" }],
        ["--no-age", { en: "skip registration dates from RDAP", ar: "يتخطى تواريخ التسجيل من خدمة RDAP" }],
        ["--sweep", { en: "watch also sweeps DNS for lookalikes of every official domain", ar: "يبحث الأمر `watch` أيضا في نظام أسماء النطاقات عن شبيه كل نطاق رسمي" }],
        ["--date <yyyy-mm-dd>", { en: "day of the newly registered list, yesterday by default", ar: "يوم قائمة النطاقات المسجلة حديثا، وهو أمس افتراضيا" }],
        ["--feed <file>", { en: "read newly registered domains from a text or zip file", ar: "يقرأ النطاقات المسجلة حديثا من ملف نصي أو مضغوط" }],
        ["--confidence <0-4>", { en: "0 is strictest and 4 finds most, 1 by default", ar: "من 0 وهو الأشد إلى 4 وهو الأوسع، والافتراضي 1" }],
        ["--dns", { en: "check nrd and ct matches in DNS", ar: "يفحص مطابقات `nrd` و`ct` في نظام أسماء النطاقات" }],
        ["--ct", { en: "include certificate logs in watch", ar: "يضيف سجلات الشهادات إلى الأمر `watch`" }],
        ["--days <n>", { en: "how far back certificate logs go, 3 by default", ar: "عدد الأيام التي يشملها البحث في سجلات الشهادات، وهو 3 افتراضيا" }],
        ["--alert-at <score>", { en: "watch writes alert.md when a score reaches this, 50 by default", ar: "يكتب الأمر `watch` الملف `alert.md` حين تبلغ درجة هذا الحد، وهو 50 افتراضيا" }],
        ["--fail-on <score>", { en: "exit with code 3 when a score reaches this", ar: "ينتهي التشغيل بالرمز 3 حين تبلغ درجة هذا الحد" }],
        ["--version", { en: "print the version", ar: "يطبع رقم الإصدار" }],
        ["--help", { en: "print this help", ar: "يطبع هذه المساعدة" }]
      ]
    },
    {
      id: "examples",
      title: { en: "Examples", ar: "أمثلة" },
      rows: [
        ["tawash scan example.com", { en: "the lookalikes of one domain that exist today", ar: "النطاقات الشبيهة الموجودة اليوم لنطاق واحد" }],
        ["tawash scan example.gov.kw --web --format csv --out report.csv", { en: "the same, with page checks, saved for a spreadsheet", ar: "الفحص نفسه ومعه فحص الصفحات، ونتيجته لجدول بيانات" }],
        ["tawash nrd --asli --dns", { en: "yesterday's new domains that borrow an official Kuwaiti name", ar: "نطاقات الأمس الجديدة التي تستعير اسما رسميا كويتيا" }],
        ["tawash watch --asli --ct --out reports", { en: "the daily watch, written to a folder", ar: "المراقبة اليومية، وتقاريرها في مجلد" }]
      ]
    }
  ]
};

/* Replaces {name} placeholders. Missing values become empty strings. */
export function fill(template, vars = {}) {
  return String(template).replace(/\{(\w+)\}/g, (_, k) => (vars[k] == null ? "" : String(vars[k])));
}

function lookup(path) {
  return path.split(".").reduce((node, key) => (node == null ? node : node[key]), STRINGS);
}

/* t("reason.mail", "ar", { mx }) returns the filled string, or the path when it is missing. */
export function t(path, lang = "en", vars) {
  const node = lookup(path);
  if (!node) return path;
  const text = node[lang] ?? node.en;
  return fill(text, vars);
}

const RULES = {};
function rules(lang) {
  if (!RULES[lang]) RULES[lang] = new Intl.PluralRules(lang === "ar" ? "ar" : "en");
  return RULES[lang];
}

/* plural("found", 12, "ar") picks the Arabic form a count of twelve needs. */
export function plural(key, n, lang = "en", format = (x) => String(x)) {
  const forms = STRINGS.plural[key][lang] || STRINGS.plural[key].en;
  const category = rules(lang).select(n);
  const text = forms[category] ?? forms.other;
  return fill(text, { n: format(n) });
}

export function reasonText(reason, lang = "en") {
  return t("reason." + reason.key, lang, reason);
}

export function howText(match, lang = "en") {
  return t("how." + match.how, lang, match);
}

/* Code spans written with backticks, flattened for a terminal. */
export function plainText(text) {
  return String(text).replace(/`([^`]*)`/g, "$1");
}
