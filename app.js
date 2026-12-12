/* Baqer Ali — portfolio interactions (i18n, gallery, menu, reveal) */

(function () {
  "use strict";

  var I18N = {
    ar: {
      "meta.title": "باقر علي — مطوّر برمجيات | متاح للفرص الوظيفية",
      "meta.desc": "باقر علي (noone313) — مطوّر برمجيات متعدد المنصات: تطبيقات سطح مكتب أصلية، تطبيقات أندرويد، وأنظمة ويب متكاملة. 41+ مستودعاً عاماً. للتواصل واتساب: 0777 218 5225.",
      "a11y.skip": "تخطَّ إلى المحتوى",
      "a11y.menuOpen": "فتح القائمة",
      "a11y.menuClose": "إغلاق القائمة",
      "a11y.wa": "تواصل عبر واتساب",
      "brand.name": "باقر علي",
      "brand.role": "مهندس برمجيات",
      "nav.aria": "التنقل الرئيسي",
      "nav.capabilities": "القدرات",
      "nav.work": "المشاريع",
      "nav.archive": "الأرشيف",
      "nav.skills": "المهارات",
      "nav.about": "عني",
      "nav.contact": "تواصل",
      "hero.eyebrow": "متاح للفرص الوظيفية",
      "hero.title1": "مطوّر برمجيات يبني",
      "hero.titleAccent": "منتجات متكاملة",
      "hero.title2": "من الفكرة إلى النشر.",
      "hero.sub": "تطبيقات سطح مكتب أصلية بـ C++ وC#، تطبيقات أندرويد بـ Kotlin وCompose، وأنظمة ويب متكاملة بـ Node.js وPostgreSQL — مع اهتمام خاص بالأداء وتجارب عربية سليمة RTL. وأمامك الدليل: أعمال منشورة وأكواد مفتوحة.",
      "hero.cta": "شاهد أعمالي",
      "hero.wa": "تواصل عبر واتساب",
      "stats.repos": "مستودعاً عاماً",
      "stats.langs": "لغة برمجة",
      "stats.featured": "مشاريع مميزة",
      "stats.platforms": "منصات رئيسية",
      "capabilities.eyebrow": "01 — القدرات",
      "capabilities.title": "ماذا أستطيع أن أبني؟",
      "capabilities.sub": "قدرات عملية مثبتة بمشاريع حقيقية — من تطبيقات أصلية تُنزَّل وتُستخدم، إلى أنظمة ويب تخدم أعمالاً فعلاً. كل بطاقة هنا يمكنك التحقق منها في قسم المشاريع.",
      "capabilities.c1t": "تطبيقات سطح مكتب أصلية",
      "capabilities.c1d": "تطبيقات ويندوز بـ C++ وC# وRust تتعامل مع النظام مباشرة: تشغيل الوسائط، إدارة ملايين الملفات، تكامل WebView2 وواجهات Win32 — بذاكرة مضبوطة واستجابة فورية.",
      "capabilities.c2t": "تطبيقات أندرويد",
      "capabilities.c2d": "تطبيقات Kotlin بـ Jetpack Compose: خدمات خلفية، حساسات، وخدمات إمكانية وصول — بتصميم يعمل على الأجهزة المتواضعة، وبخصوصية أولاً حيث لا حاجة لخدمات خارجية.",
      "capabilities.c3t": "أنظمة ويب متكاملة",
      "capabilities.c3d": "من الواجهة إلى قاعدة البيانات: Express وEJS/React وPostgreSQL — مصادقة وجلسات، لوحات تحكم لإدارة المتاجر والأعمال، تقارير ومحاسبة وديون بمنطق FIFO.",
      "capabilities.c4t": "هندسة الأداء والبيانات",
      "capabilities.c4d": "فهرسة ملايين الملفات في أجزاء من الثانية عبر USN/MFT وذاكرة ثنائية، تحديثات لحظية بـ WebSocket، وتسريع بـ Redis — أهندس البيانات من أجل السرعة.",
      "capabilities.c5t": "واجهات عربية أولاً",
      "capabilities.c5d": "تخطيط RTL بخصائص CSS منطقية، توطين التواريخ والأرقام، وخطوط عربية متقنة — كل منتج أعمل عليه يستحق عربية صحيحة، لا ترجمة ملصقة في النهاية.",
      "capabilities.c6t": "النشر والتشغيل",
      "capabilities.c6d": "دورة نشر كاملة: GitHub Actions، إصدارات موقعة للمستخدمين، استضافة Railway، تخزين على Amazon S3، وإدارة بيئات التشغيل بالمتغيرات والمفاتيح الآمنة.",
      "projects.eyebrow": "02 — منتقى الأعمال",
      "projects.title": "أعمال مختارة",
      "projects.sub": "ثمانية مشاريع تعمل فعلاً — دليل عملي على ما أستطيع بناءه: تطبيقات سطح مكتب وأندرويد بإصدارات قابلة للتنزيل، ومنصات ويب وباكند موزّع. البقية في الأرشيف بالأسفل.",
      "g.aria": "معرض لقطات نور السفانا",
      "g.alt1": "الصفحة الرئيسية لموقع نور السفانا",
      "g.cap1": "الصفحة الرئيسية",
      "g.cap2": "حلول المنازل الذكية",
      "g.cap3": "قدرات التنفيذ",
      "g.cap4": "مشاريع منجزة",
      "g.cap5": "الشركاء ومن نحن",
      "tag.flagship": "مشروع مميز",
      "tag.android": "أندرويد",
      "tag.desktop": "سطح المكتب",
      "tag.web": "ويب",
      "tag.backend": "باكند",
      "link.code": "الكود",
      "link.download": "التنزيل",
      "link.visit": "زيارة الموقع",
      "link.docs": "موقع التوثيق",
      "cover.velo": "غلاف تطبيق Velo",
      "cover.wall": "مشهد خلفية متحركة",
      "cover.matjari": "متجر إلكتروني متعدد التجار",
      "cover.mazadat": "منصة مزادات على الويب",
      "cover.madar": "لقطة من تطبيق مدار",
      "cover.pos": "نظام نقاط البيع بكسل",
      "cover.storefront": "شعار مشروع المتجر الموزّع",
      "p.madar.cat": "مستكشف ملفات لويندوز بفهرس فوري",
      "p.madar.desc": "مستكشف ملفات على طريقة Everything: ابحث في مليون ملف أثناء الكتابة، شجرة مشاريع ذكية تجمّع مستودعاتك تلقائياً، ثيم داكن/فاتح مع Mica، وواجهة عربية كاملة RTL — مبني بـ Tauri 2 وRust وReact.",
      "p.madar.note": "تحميل فهرس ~950 ألف ملف في نحو 70ms — الأداء هنا ميزة أساسية.",
      "p.velo.cat": "رجّة الهاتف = تمرير",
      "p.velo.desc": "حوّل رجّة الهاتف إلى تمرير: تصفّح الريلز والـ Shorts بيد واحدة دون لمس الشاشة. خدمة إمكانية وصول ترسل إيماءات فقط — بلا إنترنت، بلا حسابات، وبلا قراءة شاشة.",
      "p.wall.cat": "خلفيات سطح مكتب متحركة",
      "p.wall.desc": "خلفيات سطح مكتب متحركة أصلية لويندوز: تشغيل فيديو عبر Media Foundation، وخلفيات ويب محلية عبر WebView2، مع دعم شاشات متعددة ووضع توفير طاقة.",
      "p.matjari.cat": "منصة متاجر إلكترونية متعددة التجار",
      "p.matjari.desc": "منصة متاجر متعددة التجار: واجهة متجر للزبائن ولوحة تحكم للتاجر — منتجات وطلبات وخصومات وإشعارات Push — TypeScript وExpress 5 وReact وPostgreSQL (Drizzle).",
      "p.mazadat.cat": "منصة مزادات على الويب",
      "p.mazadat.desc": "منصة مزادات على الويب: عرض المنتجات وإدارة المزادات والمزايدات بواجهات خادم سريعة — Node.js وExpress وقوالب EJS.",
      "p.noor.cat": "موقع شركة منازل ذكية + لوحة تحكم",
      "p.noor.desc": "موقع شركة نور السفانا للأنظمة والمنازل الذكية — منشور مباشرة للجمهور: لوحة تحكم كاملة، إدارة محتوى، رفع صور إلى Amazon S3، ونشر تلقائي على Railway — Node.js (Express 5) وEJS وSequelize/PostgreSQL.",
      "p.pos.cat": "نقاط بيع ومخازن ومحاسبة",
      "p.pos.desc": "نظام نقاط بيع ومخازن كامل: تقارير مبيعات تفاعلية، تنبيهات نقص المخزون، كشوف ديون للعملاء والموردين بمنطق FIFO، ووضع ليلي/نهاري — Node.js وExpress وPostgreSQL وSequelize وTailwind وChart.js.",
      "p.storefront.cat": "باكند متجر بخمس خدمات مستقلة",
      "p.storefront.desc": "خمس خدمات مستقلة (مصادقة، منتجات، طلبات، دفع، بوابة) بحدود بيانات حقيقية: صندوق صادر داخل المعاملة، إعادة وعزل للرسائل، حجوزات مخزون، ساغا شراء، ومطابقة دفع دورية — مع تتبع موزع ولوحات مراقبة و116 اختبارًا واختبار حمل بعشرين مستخدمًا.",
      "p.storefront.note": "موقع توثيق تفاعلي يشرح 8 حوادث هندسية حقيقية ونتائج الحمل — لا مجرد صفحة README.",
      "archive.eyebrow": "03 — الأرشيف",
      "archive.title": "بقية الأدوات والتجارب",
      "archive.sub": "خمسة مشاريع أخرى تستحق نظرة — أدوات وخدمات جادة بنيتها على الطريق. والبقية الكاملة (40+ مستودعاً) على GitHub.",
      "archive.all": "كل المستودعات على GitHub (41)",
      "a.birthcake": "تطبيق موبايل مبني بـ Flutter لتجربة طلبات المناسبات.",
      "a.otp": "نظام تحقق برمز لمرة واحدة: توليد OTP، إرساله بالبريد، والتحقق منه عبر Redis بصلاحية قصيرة.",
      "a.remote": "نظام إدارة مهام ومراسلات مع حضور وغياب، وتحديثات لحظية عبر WebSocket وRedis.",
      "a.fileshare": "مشاركة ملفات إلى Amazon S3 بروابط محمية بكلمة مرور وتاريخ انتهاء صلاحية.",
      "a.terminal": "إطار لبناء تطبيقات طرفية بلغة Python — مع موقع تجريبي حي.",
      "skills.eyebrow": "04 — الحصيلة التقنية",
      "skills.title": "ما أبنيه ومنه",
      "skills.sub": "حزمة تقنيات تغطي الرحلة كاملة: من بنية الذاكرة في C++ إلى واجهة المستخدم في Compose وخادم Node.js.",
      "skills.g1": "سطح المكتب",
      "skills.g2": "أندرويد",
      "skills.g3": "الويب والخوادم",
      "skills.g4": "أدوات وبنية تحتية",
      "about.eyebrow": "05 — نبذة",
      "about.title": "مطوّر واحد، منتج كامل.",
      "about.p1": "أنا باقر علي. أبني منتجات برمجية من أول سطر: تطبيق سطح مكتب أصلي بلغة C++ أو C#، تطبيق أندرويد بـ Kotlin، ثم خادم Node.js وقاعدة بيانات PostgreSQL خلفه.",
      "about.p2": "أهتم بالتفاصيل التي تُحسّ ولا تُرى: فهرسة مليون ملف في وقت النقر، تحرير ذاكرة دقيق في المتصفح، واجهات عربية سليمة RTL، وتجربة خفيفة تعمل حتى على الأجهزة المتواضعة.",
      "about.factsTitle": "لمحة سريعة",
      "about.f1": "7 مشاريع مميزة، منها 3 تطبيقات بإصدارات تنزيل مباشرة من GitHub",
      "about.f2": "41 مستودعاً عاماً و12 لغة برمجة على GitHub",
      "about.f3": "واجهات عربية RTL أصلية في كل منتج، لا ترجمة لاحقة",
      "about.f4": "من الفكرة إلى النشر: CI وإصدارات موقعة واستضافة سحابية",
      "contact.eyebrow": "06 — تواصل",
      "contact.title": "لنتحدث عن الفرص.",
      "contact.sub": "منفتح على الأدوار الكاملة والتعاقد. أسرع طريق للوصول إليّ هو واتساب، وأعمالي وأكوادي كاملة على GitHub.",
      "contact.wa": "راسلني على واتساب",
      "contact.numberLabel": "واتساب",
      "footer.rights": "© {year} باقر علي — جميع الحقوق محفوظة.",
      "footer.built": "صُنعت يدوياً بـ HTML وCSS وJavaScript — بلا أطر عمل."
    },

    en: {
      "meta.title": "Baqer Ali — Software Developer | Open to opportunities",
      "meta.desc": "Baqer Ali (noone313) — a multi-platform software developer: native desktop apps, Android apps and full-stack web systems. 41+ public repositories. WhatsApp: +964 777 218 5225.",
      "a11y.skip": "Skip to content",
      "a11y.menuOpen": "Open menu",
      "a11y.menuClose": "Close menu",
      "a11y.wa": "Chat on WhatsApp",
      "brand.name": "Baqer Ali",
      "brand.role": "Software Engineer",
      "nav.aria": "Main navigation",
      "nav.capabilities": "Capabilities",
      "nav.work": "Projects",
      "nav.archive": "Archive",
      "nav.skills": "Skills",
      "nav.about": "About",
      "nav.contact": "Contact",
      "hero.eyebrow": "Open to opportunities",
      "hero.title1": "Software developer building",
      "hero.titleAccent": "complete products",
      "hero.title2": "from idea to deployment.",
      "hero.sub": "Native desktop apps in C++ and C#, Android apps in Kotlin and Compose, and full-stack web systems with Node.js and PostgreSQL — with a focus on performance and first-class Arabic RTL experiences. The proof is right below: shipped products and open source.",
      "hero.cta": "View my work",
      "hero.wa": "Chat on WhatsApp",
      "stats.repos": "public repositories",
      "stats.langs": "languages",
      "stats.featured": "featured projects",
      "stats.platforms": "core platforms",
      "capabilities.eyebrow": "01 — Capabilities",
      "capabilities.title": "What can I build for you?",
      "capabilities.sub": "Hands-on capabilities proven by real projects — from native apps that people download and use, to web systems that run real businesses. Every card here is verifiable in the projects section.",
      "capabilities.c1t": "Native desktop apps",
      "capabilities.c1d": "Windows apps in C++, C# and Rust that talk to the system directly: media playback, managing millions of files, WebView2 and Win32 integration — with tight memory and instant response.",
      "capabilities.c2t": "Android apps",
      "capabilities.c2d": "Kotlin apps with Jetpack Compose: background services, sensors and accessibility services — designed to run on modest devices, and privacy-first wherever external services are avoidable.",
      "capabilities.c3t": "Full-stack web systems",
      "capabilities.c3d": "From the UI to the database: Express, EJS/React and PostgreSQL — auth and sessions, dashboards for managing stores and businesses, reporting, accounting and FIFO debt ledgers.",
      "capabilities.c4t": "Performance & data engineering",
      "capabilities.c4d": "Indexing millions of files in milliseconds via USN/MFT and binary caches, realtime updates over WebSocket, and Redis acceleration — I engineer data for speed.",
      "capabilities.c5t": "Arabic-first interfaces",
      "capabilities.c5d": "True RTL layout with logical CSS properties, localized dates and numbers, and careful Arabic typography — every product I work on deserves real Arabic, not a last-minute translation.",
      "capabilities.c6t": "Shipping & operations",
      "capabilities.c6d": "A complete release pipeline: GitHub Actions, signed builds for users, Railway hosting, Amazon S3 storage, and runtime environments managed with safe variables and secrets.",
      "projects.eyebrow": "02 — Selected work",
      "projects.title": "Selected work",
      "projects.sub": "Eight projects that actually run — practical proof of what I can build: desktop and Android apps with downloadable releases, web platforms and a distributed backend. More in the archive below.",
      "g.aria": "Noor Al-Safana screenshot gallery",
      "g.alt1": "Noor Al-Safana home page",
      "g.cap1": "Home page",
      "g.cap2": "Smart-home solutions",
      "g.cap3": "Why Noor Al-Safana",
      "g.cap4": "Completed projects",
      "g.cap5": "Partners & about",
      "tag.flagship": "Flagship project",
      "tag.android": "Android",
      "tag.desktop": "Desktop",
      "tag.web": "Web",
      "tag.backend": "Backend",
      "link.code": "Code",
      "link.download": "Download",
      "link.visit": "Visit site",
      "link.docs": "Docs site",
      "cover.velo": "Velo app cover",
      "cover.wall": "Animated wallpaper scene",
      "cover.matjari": "Multi-merchant e-commerce store",
      "cover.mazadat": "Web auction platform",
      "cover.madar": "Madar app screenshot",
      "cover.pos": "Pixel POS system",
      "cover.storefront": "Storefront Microservices logo",
      "p.madar.cat": "Windows file explorer with an instant index",
      "p.madar.desc": "An Everything-style file explorer: search a million files as you type, a smart project tree that auto-groups your repositories, dark/light themes with Mica, and a fully Arabic RTL UI — built with Tauri 2, Rust and React.",
      "p.madar.note": "A ~950k-entry index loads in about 70ms — performance is a core feature here.",
      "p.velo.cat": "Shake to scroll",
      "p.velo.desc": "Turn a phone shake into a swipe: browse Reels and Shorts one-handed without touching the screen. An accessibility service that only sends gestures — no internet, no accounts, no screen reading.",
      "p.wall.cat": "Animated desktop wallpapers",
      "p.wall.desc": "Native animated desktop wallpapers for Windows: video playback via Media Foundation and local web wallpapers via WebView2, with multi-monitor layouts and battery-aware performance.",
      "p.matjari.cat": "Multi-merchant e-commerce platform",
      "p.matjari.desc": "A multi-merchant platform: customer storefront plus merchant dashboard — products, orders, discounts and push notifications — TypeScript, Express 5, React and PostgreSQL (Drizzle).",
      "p.mazadat.cat": "Web auction platform",
      "p.mazadat.desc": "A web auction platform: product listings, auction management and bidding through a fast server-rendered UI — Node.js, Express and EJS templates.",
      "p.noor.cat": "Smart-home company site + dashboard",
      "p.noor.desc": "The Noor Al-Safana smart-home company website — live to the public: a full admin dashboard, content management, image uploads to Amazon S3 and automatic deploys on Railway — Node.js (Express 5), EJS and Sequelize/PostgreSQL.",
      "p.pos.cat": "Point of sale, inventory & accounting",
      "p.pos.desc": "A complete point-of-sale and inventory system: interactive sales reports, low-stock alerts, FIFO customer and supplier ledgers, and a light/dark UI — Node.js, Express, PostgreSQL, Sequelize, Tailwind and Chart.js.",
      "p.storefront.cat": "Five-service storefront backend",
      "p.storefront.desc": "Five independent services (auth, product, order, payment, gateway) with real data boundaries: transactional outbox, bounded retries and dead letters, stock reservations, a checkout saga and periodic payment reconciliation — plus distributed tracing, dashboards, 116 tests and a 20-VU load run.",
      "p.storefront.note": "An interactive docs site covering eight real engineering incidents and the load evidence — not just a README.",
      "archive.eyebrow": "03 — Archive",
      "archive.title": "More tools and experiments",
      "archive.sub": "Five more projects worth a look — serious tools and services built along the way. The full set (40+ repositories) is on GitHub.",
      "archive.all": "All repositories on GitHub (41)",
      "a.birthcake": "A mobile app built with Flutter for celebration cake ordering.",
      "a.otp": "One-time-password auth: generate OTP codes, deliver them by email and verify via Redis with short expiry.",
      "a.remote": "Task and messaging system with attendance tracking, updated in realtime over WebSocket and Redis.",
      "a.fileshare": "S3 file sharing with password-protected links and expiry dates.",
      "a.terminal": "A Python framework for building terminal apps — with a live demo site.",
      "skills.eyebrow": "04 — Tech stack",
      "skills.title": "What I build with",
      "skills.sub": "A toolset spanning the whole journey — from memory layout in C++ to UI in Compose and a Node.js server.",
      "skills.g1": "Desktop",
      "skills.g2": "Android",
      "skills.g3": "Web & Backend",
      "skills.g4": "Tooling & Infra",
      "about.eyebrow": "05 — About",
      "about.title": "One developer, a whole product.",
      "about.p1": "I'm Baqer Ali. I build software products from the first line: a native desktop app in C++ or C#, an Android app in Kotlin, then the Node.js server and PostgreSQL database behind it.",
      "about.p2": "I care about the details you feel but don't see: indexing a million files the instant you click, precise memory cleanup in a browser, correct Arabic RTL interfaces, and a light experience that runs even on modest hardware.",
      "about.factsTitle": "At a glance",
      "about.f1": "7 featured projects, including 3 apps with direct download releases on GitHub",
      "about.f2": "41 public repositories and 12 programming languages on GitHub",
      "about.f3": "Native Arabic RTL interfaces in every product — never a late translation",
      "about.f4": "From idea to deployment: CI, signed releases and cloud hosting",
      "contact.eyebrow": "06 — Contact",
      "contact.title": "Let's talk about opportunities.",
      "contact.sub": "Open to full-time roles and contract work. The fastest way to reach me is WhatsApp; my work and code live on GitHub.",
      "contact.wa": "Message me on WhatsApp",
      "contact.numberLabel": "WhatsApp",
      "footer.rights": "© {year} Baqer Ali — All rights reserved.",
      "footer.built": "Hand-built with HTML, CSS and JavaScript — no frameworks."
    }
  };

  var root = document.documentElement;
  var langToggle = document.getElementById("langToggle");
  var langLabel = document.getElementById("langLabel");
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  var header = document.querySelector(".site-header");
  var y = new Date().getFullYear();

  function t(lang, key) {
    var v = I18N[lang] && I18N[lang][key];
    return typeof v === "string" ? v.replace("{year}", String(y)) : v;
  }

  var currentLang = "ar";

  function applyLang(lang) {
    currentLang = lang === "en" ? "en" : "ar";
    root.lang = currentLang;
    root.dir = currentLang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var val = t(currentLang, el.getAttribute("data-i18n"));
      if (typeof val === "string") el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var val = t(currentLang, el.getAttribute("data-i18n-alt"));
      if (typeof val === "string") el.setAttribute("alt", val);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var val = t(currentLang, el.getAttribute("data-i18n-aria"));
      if (typeof val === "string") el.setAttribute("aria-label", val);
    });

    document.title = t(currentLang, "meta.title");
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t(currentLang, "meta.desc"));

    if (langLabel) langLabel.textContent = currentLang === "ar" ? "EN" : "عربي";
    if (langToggle) {
      langToggle.setAttribute(
        "aria-label",
        currentLang === "ar" ? "Switch to English" : "التبديل إلى العربية"
      );
    }

    updateMenuLabel();
    updateCaption();

    try { localStorage.setItem("ba-lang", currentLang); } catch (e) { /* private mode */ }
  }

  /* ---------- Gallery ---------- */

  var gallMain = document.getElementById("gallMain");
  var gallCaption = document.getElementById("gallCaption");
  var thumbs = Array.prototype.slice.call(document.querySelectorAll(".gall-thumbs button"));

  function updateCaption() {
    if (!gallCaption || !thumbs.length) return;
    var active = thumbs.filter(function (b) { return b.classList.contains("is-active"); })[0] || thumbs[0];
    var capKey = active.getAttribute("data-cap");
    var text = t(currentLang, capKey);
    if (typeof text === "string") {
      gallCaption.textContent = text;
      if (gallMain) gallMain.setAttribute("alt", text);
    }
    thumbs.forEach(function (b) {
      var label = t(currentLang, b.getAttribute("data-cap"));
      if (typeof label === "string") b.setAttribute("aria-label", label);
    });
  }

  thumbs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      thumbs.forEach(function (b) {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      var img = btn.querySelector("img");
      if (img && gallMain) gallMain.src = img.getAttribute("src");
      updateCaption();
    });
  });

  /* ---------- Language toggle ---------- */

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      applyLang(currentLang === "ar" ? "en" : "ar");
    });
  }

  /* ---------- Mobile menu ---------- */

  function updateMenuLabel() {
    if (!menuBtn) return;
    var open = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-label", t(currentLang, open ? "a11y.menuClose" : "a11y.menuOpen"));
  }

  function setMenu(open) {
    if (!menuBtn || !nav) return;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("open", open);
    updateMenuLabel();
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });
  }

  if (nav) {
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  document.addEventListener("click", function (e) {
    if (!nav || !menuBtn) return;
    if (!nav.classList.contains("open")) return;
    if (nav.contains(e.target) || menuBtn.contains(e.target)) return;
    setMenu(false);
  });

  /* ---------- Header state ---------- */

  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */

  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Init ---------- */

  var saved = "ar";
  try { saved = localStorage.getItem("ba-lang") || "ar"; } catch (e) { /* noop */ }
  applyLang(saved === "en" ? "en" : "ar");
})();
