import { ServiceItem, ProjectItem, ArticleItem, FaqItem, ProcessStage } from './types';

export const servicesData: ServiceItem[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  // 01. CODE: Custom Website Development
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'custom-websites',
    titleEn: 'Website Design & Development',
    titleAr: 'تصميم وتطوير المواقع المخصصة',
    taglineEn: 'Bilingual, hand-coded architectures engineered to rank, convert, and scale.',
    taglineAr: 'مواقع مخصصة ثنائية اللغة مبنية بأكواد نقية وسرعة قياسية للظهور وتحقيق المبيعات.',
    descriptionEn: 'We engineer bespoke corporate portals, responsive websites, and high-velocity web platforms using Next.js, React, and TypeScript. Zero templates, fluid micro-interactions, full RTL Arabic typography, and sub-second loading speeds.',
    descriptionAr: 'نصمم ونبني مواقع الشركات والمنصات الرقمية من الصفر بأحدث تقنيات الويب العالمية. بدون أي قوالب مسبقة، تجربة تصفح فائقة السلاسة، دعم كامل للعربية والإنجليزية، وسرعة تحميل فورية.',
    accentColor: '#00E5FF',
    badge: 'CODE & WEB',
    category: 'web',
    iconName: 'Code2',
    timeline: '3 - 6 Weeks',
    whatsIncludedEn: [
      { title: 'User-Centered UI/UX Architecture', desc: 'Bespoke wireframes and interactive prototypes tested for optimal conversion.' },
      { title: 'Full Bilingual Localization', desc: 'Flawless Arabic RTL and English typography crafted with pixel precision.' },
      { title: 'Cross-Device Responsiveness', desc: 'Seamless adaptability across smartphones, tablets, laptops, and ultra-wide screens.' },
      { title: 'Custom Headless Admin Panel', desc: 'Intuitive CMS to update content, team, case studies, and media effortlessly.' },
      { title: 'Core Web Vitals & SEO Tuning', desc: 'Sub-second speeds with 95+ Google Lighthouse scores and structured schema.' },
      { title: 'Hosting & Security Hardening', desc: 'Automated CI/CD pipelines, SSL certificates, edge CDN, and 24/7 uptime monitoring.' }
    ],
    whatsIncludedAr: [
      { title: 'هندسة واجهات وتجربة المستخدم', desc: 'مخططات هيكلية ونماذج تفاعلية مدروسة لتحقيق أعلى نسب تحويل وتفاعل.' },
      { title: 'دعم ثنائي اللغة احترافي (عربي/إنجليزي)', desc: 'تنسيق طباعي مريح يراعي اتجاه القراءة العربي RTL والإنجليزية بدقة متناهية.' },
      { title: 'توافق كامل مع جميع الشاشات', desc: 'تجربة انسيابية على الهواتف الذكية والأجهزة اللوحية وشاشات الحواسب المكتبية.' },
      { title: 'لوحة تحكم إدارية مخصصة', desc: 'إدارة سهلة وفورية لكافة النصوص والصور والمدونات وقوائم المنتجات دون تعقيد.' },
      { title: 'سرعة قياسية وتهيئة لمحركات البحث', desc: 'نتائج 95+ في مؤشرات Google وتجهيز كامل لأرشفة وتصدر نتائج البحث.' },
      { title: 'استضافة وحماية وأمان متقدم', desc: 'شهادات أمان SSL وتوزيع سحابي عالمي CDN مع مراقبة مدار الساعة للحفاظ على الاستقرار.' }
    ],
    solutionsBuiltEn: [
      { title: 'Corporate & Holding Portals', desc: 'Executive digital presence establishing authority for multi-regional conglomerates.', tag: '01. CORPORATE' },
      { title: 'Product & SaaS Web Apps', desc: 'Interactive feature showcases with documentation, pricing tables, and onboarding.', tag: '02. SAAS & TECH' },
      { title: 'High-Conversion Landing Architectures', desc: 'Performance-focused pages engineered to convert ad traffic into qualified enterprise leads.', tag: '03. CAMPAIGNS' },
      { title: 'Interactive Educational Hubs', desc: 'Knowledge bases, course directories, and multi-format resource libraries.', tag: '04. EDUCATION' },
      { title: 'Multi-Branch Service Directories', desc: 'Location finders, service catalogs, and integrated quotation enquiry workflows.', tag: '05. SERVICES' }
    ],
    solutionsBuiltAr: [
      { title: 'بوابات الشركات والمجموعات القابضة', desc: 'حضور رقمي قيادي يعكس قوة ومكانة المؤسسات الكبرى في السوق الإقليمي.', tag: '01. شركات كبرى' },
      { title: 'مواقع منصات السحاب والتقنية (SaaS)', desc: 'عروض تفاعلية للميزات مع جداول الأسعار وحسابات العائد ونماذج التسجيل الفوري.', tag: '02. منتجات رقمية' },
      { title: 'صفحات هبوط تسويقية فائقة التحويل', desc: 'صفحات مصممة لاقتناص العملاء من الإعلانات الممولة وتحقيق أعلى عائد إنفاق.', tag: '03. حملات إعلانية' },
      { title: 'بوابات تعليمية ومراكز تدريبية', desc: 'مكتبات محتوى متكاملة وأدلة برامج ودورات تدريبية سهلة التصفح والتسجيل.', tag: '04. تعليم وتدريب' },
      { title: 'أدلة الخدمات والمكاتب متعددة الفروع', desc: 'خرائط فروع تفاعلية، كتالوجات خدمات، ومسارات طلب عروض أسعار ذكية.', tag: '05. فروع وخدمات' }
    ],
    problemEn: 'Templates from theme marketplaces look identical to competitors, bloat your bundle with unused code, fail Google Core Web Vitals, and break under heavy traffic.',
    problemAr: 'القوالب الجاهزة تعاني من بطء شديد وتشابه قاتل مع المنافسين، وتحتوي على أكواد زائدة تؤدي لفقدان العملاء وهبوط الترتيب في محركات البحث.',
    solutionEn: 'We construct pure custom codebases with clean component boundaries, optimized asset pipelines, headless CMS integration, and precision typography that elevates your brand.',
    solutionAr: 'نبني موقعك من الصفر بأكواد نقية ومعمارية هندسية مرنة تضمن سرعة البرق وتجربة بصرية تعزز مكانتك التجارية.',
    deliverablesEn: ['Custom Next.js App', 'Design Tokens & UI Kit', 'Headless CMS Integration', 'Core Web Vitals 95+', 'Full Source Code & Git Repo'],
    deliverablesAr: ['تطبيق Next.js مخصص بالكامل', 'نظام تصميم وهوية بصرية رقمية', 'لوحة إدارة محتوى CMS متطورة', 'درجات أداء وسرعة 95+ في Google', 'تسليم كامل الكود المصدري ومستودع Git'],
    technologies: ['Next.js 15', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vercel / Cloud Run']
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 02. CODE: Mobile App Development
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'mobile-apps',
    titleEn: 'Mobile App Development (iOS & Android)',
    titleAr: 'تطوير تطبيقات الهواتف الذكية (iOS & Android)',
    taglineEn: 'Native-feel cross-platform & native apps with robust offline sync and push notifications.',
    taglineAr: 'تطبيقات هواتف فائقة السرعة والأداء للآيفون والأندرويد مع لوحة إدارة مركزية شاملة.',
    descriptionEn: 'End-to-end design, development, and store publication for iOS and Android apps. From frictionless consumer onboarding and real-time live tracking to enterprise field tools and web admin dashboards.',
    descriptionAr: 'تطوير شامل لتطبيقات الهواتف الذكية على متجري Apple App Store و Google Play. نوفر واجهات مستخدم مذهلة، إشعارات فورية، بوابات دفع آمنة، ولوحات تحكم ويب متكاملة.',
    accentColor: '#38BDF8',
    badge: 'MOBILE ENGINEERING',
    category: 'mobile',
    iconName: 'Smartphone',
    timeline: '6 - 12 Weeks',
    whatsIncludedEn: [
      { title: 'User-Centered Mobile UI/UX', desc: 'Thumb-friendly ergonomic screens designed according to Apple Human Interface and Material 3.' },
      { title: 'Bilingual (RTL & LTR) Interfaces', desc: 'Seamless Arabic and English in-app localization with instant switch and tailored layouts.' },
      { title: 'Store Publishing & Compliance', desc: 'End-to-end handling of App Store and Google Play reviews, certificates, and compliance.' },
      { title: 'Admin Web Console & Dashboard', desc: 'Cloud web dashboard to control users, push notifications, orders, and content updates.' },
      { title: 'Push Notifications & Deep Linking', desc: 'Automated segmented messaging with Firebase Cloud Messaging and smart deep links.' },
      { title: 'Live Analytics & Crash Telemetry', desc: 'Real-time telemetry tracking active sessions, conversion funnels, and zero-crash reliability.' }
    ],
    whatsIncludedAr: [
      { title: 'تصميم واجهات جوال مريحة ومبتكرة', desc: 'شاشات مصممة بأعلى معايير آبل وجوجل تضمن راحة وسهولة تصفح فائقة بيد واحدة.' },
      { title: 'دعم ثنائي اللغة كامل مع التبديل الفوري', desc: 'واجهات عربية متقنة RTL وإنجليزية LTR تتغير لحظياً بلمسة زر.' },
      { title: 'نشر التطبيق على App Store و Google Play', desc: 'إدارة كاملة لإجراءات الاعتماد والمراجعة والشهادات الأمنية على المتاجر الرسمية.' },
      { title: 'لوحة تحكم ويب سحابية مركزية', desc: 'لوحة تحكم متطورة لإدارة المستخدمين، الطلبات، المنتجات، وإرسال الإشعارات.' },
      { title: 'نظام إشعارات فورية وروابط ذكية', desc: 'إرسال إشعارات مخصصة للعملاء مع توجيههم لصفحات محددة داخل التطبيق.' },
      { title: 'تحليلات حية وتقارير استقرار النظام', desc: 'مراقبة فورية لأداء التطبيق، نسب التحويل، وتنبيهات فورية تمنع أي انقطاع.' }
    ],
    solutionsBuiltEn: [
      { title: 'Enterprise & Field Operations Apps', desc: 'Internal workforce tools for reporting, inspecting, field orders, and inventory audits.', tag: '01. ENTERPRISE' },
      { title: 'E-Commerce & Retail Apps', desc: 'Synchronized inventory catalog, one-tap mobile checkout, and automated parcel tracking.', tag: '02. COMMERCE' },
      { title: 'Booking & Appointment Apps', desc: 'Calendar scheduling, doctor or salon bookings, online payments, and SMS reminders.', tag: '03. BOOKING' },
      { title: 'On-Demand & Delivery Ecosystems', desc: 'Three-sided apps for customers, couriers, and dispatchers with live GPS routing.', tag: '04. LOGISTICS' },
      { title: 'EdTech & Learning Portals', desc: 'Video lectures, interactive quizzes, student progress trackers, and certificate issuance.', tag: '05. EDTECH' }
    ],
    solutionsBuiltAr: [
      { title: 'تطبيقات إدارة الأعمال والفرق الميدانية', desc: 'أدوات للموظفين لتسجيل الزيارات، فحص المخزون، ورفع التقارير الميدانية لحظياً.', tag: '01. شركات وأعمال' },
      { title: 'تطبيقات التجارة والتسوق الإلكتروني', desc: 'مزامنة حية للمنتجات، شراء بضغطة زر عبر Apple Pay وMada، وتتبع الشحنات.', tag: '02. متاجر وتسوق' },
      { title: 'تطبيقات الحجوزات والمواعيد', desc: 'جدولة حجوزات العيادات والمراكز والمطاعم مع دفع إلكتروني ورسائل تأكيد ذكية.', tag: '03. حجوزات ومواعيد' },
      { title: 'منظومات التوصيل والخدمات عند الطلب', desc: 'تطبيق للعميل، تطبيق للمندوب، ولوحة تحكم للإدارة مع تتبع GPS حي على الخريطة.', tag: '04. توصيل ونقل' },
      { title: 'تطبيقات التعليم والدورات التدريبية', desc: 'مشاهدة الدروس، حل الاختبارات التفاعلية، ومتابعة تقدم الطلاب وإصدار الشهادات.', tag: '05. تعليم ذكي' }
    ],
    problemEn: 'Hybrid apps built on weak wrappers suffer from stuttery scroll performance, broken push notifications, and high battery consumption, driving uninstalls.',
    problemAr: 'التطبيقات الضعيفة المبنية بدون أسس هندسية تعاني من بطء التمرير، تعطل الإشعارات، واستهلاك البطارية مما يدفع المستخدمين لحذفها سريعاً.',
    solutionEn: 'We engineer compiled native and high-performance Flutter/React Native codebases connected to scalable cloud APIs, delivering butter-smooth 60fps animations.',
    solutionAr: 'نعتمد تقنيات برمجية حديثة تضمن سرعة استجابة مذهلة (60 إطار في الثانية) مع واجهات خفيفة وآمنة تعمل بكفاءة على جميع الأجهزة.',
    deliverablesEn: ['iOS App (.ipa)', 'Android App (.aab)', 'Web Admin Panel', 'API Backend Code', 'Push Notifications Setup'],
    deliverablesAr: ['تطبيق iOS معتمد للمتجر', 'تطبيق Android معتمد لجوجل بلاي', 'لوحة تحكم إدارية سحابية', 'واجهات برمجية API سريعة وآمنة', 'إعداد نظام الإشعارات والتحليلات'],
    technologies: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Firebase', 'Node.js API']
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 03. DESIGN: Branding & Corporate Identity
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'branding-identity',
    titleEn: 'Branding & Corporate Identity',
    titleAr: 'الهوية البصرية وتصميم العلامات التجارية',
    taglineEn: 'Timeless visual identity systems engineered to command prestige and authority.',
    taglineAr: 'هويات بصرية استثنائية ونظم علامات تجارية راقية تصنع لك مكانة مرموقة وتفرض هيبتك في السوق.',
    descriptionEn: 'Comprehensive brand strategy, logo design, typography systems, color theory, and multi-touchpoint brand guidelines. We build brands that linger in memory and drive measurable market premiums.',
    descriptionAr: 'استراتيجيات بناء الهوية، تصميم الشعارات، النظم الطباعية، وباليت الألوان، مع كتيب إرشادات شامل للعلامة التجارية يضمن حضوراً متناسقاً عبر كافة القنوات والمنصات.',
    accentColor: '#A855F7',
    badge: 'BRAND ARCHITECTURE',
    category: 'growth',
    iconName: 'Palette',
    timeline: '2 - 5 Weeks',
    whatsIncludedEn: [
      { title: 'Strategic Market Positioning', desc: 'Deep competitive audit and brand narrative clarifying your unfair advantage.' },
      { title: 'Master Brandmark & Iconography', desc: 'Crafted logo mark with responsive adaptations for favicon, app icon, and print.' },
      { title: 'Bilingual Typography Suite', desc: 'Curated premium Arabic and Latin typefaces ensuring harmonized brand voice.' },
      { title: 'Precision Color System', desc: 'High-contrast palette calibrated for digital accessibility (WCAG) and luxury print.' },
      { title: 'Comprehensive Brand Guidelines', desc: '80+ page manual detailing correct usage, negative space, and visual rules.' },
      { title: 'Stationery & Collateral Pack', desc: 'Business cards, letterheads, email signatures, presentation decks, and social kits.' }
    ],
    whatsIncludedAr: [
      { title: 'التموضع الاستراتيجي للعلامة', desc: 'دراسة السوق والمنافسين وتحديد القيمة الفريدة التي تميز شركتك في أذهان العملاء.' },
      { title: 'الشعار الرئيسي والأيقونات التعبيرية', desc: 'تصميم الشعار مع نسخ متجاوبة للاستخدام الرقمي والمطبوعات والأيقونات.' },
      { title: 'حزمة الخطوط الطباعية المتناسقة', desc: 'اختيار وتنسيق خطوط عربية وإنجليزية راقية تتحدث بنفس النبرة والفخامة.' },
      { title: 'منظومة الألوان المتناغمة', desc: 'باليت ألوان مدروس نفسياً وتقنياً يلبي معايير التباين الرقمي والمطبوعات الفاخرة.' },
      { title: 'كتيب إرشادات الهوية (Brand Guideline)', desc: 'دليل شامل يوضح قواعد استخدام الشعار، المساحات الآمنة، والمحاذير الفنية.' },
      { title: 'حزمة المطبوعات والتطبيقات المكتبية', desc: 'كروت العمل، الأوراق الرسمية، قوالب العروض التقديمية، وتوقيعات البريد الإلكتروني.' }
    ],
    solutionsBuiltEn: [
      { title: 'Corporate Conglomerate Rebranding', desc: 'Modernizing legacy brands with decades of heritage without losing customer equity.', tag: '01. ENTERPRISE' },
      { title: 'Tech Startup Brand Architecture', desc: 'Edgy, futuristic identities built to attract venture capital and early adopters.', tag: '02. STARTUPS' },
      { title: 'Luxury & Hospitality Identities', desc: 'Minimalist elegance crafted for luxury real estate, fine dining, and boutique hotels.', tag: '03. LUXURY' },
      { title: 'Retail & Consumer Packaged Goods', desc: 'Shelf-stopping visual identities, label designs, and packaging systems.', tag: '04. RETAIL' },
      { title: 'Fintech & Security Visual Systems', desc: 'Trust-inducing visual languages that communicate ironclad institutional reliability.', tag: '05. FINTECH' }
    ],
    solutionsBuiltAr: [
      { title: 'تجديد هويات الشركات والمؤسسات العريقة', desc: 'ترقية الهويات القديمة مع الحفاظ على إرثها وتاريخها الراسخ في السوق.', tag: '01. كبرى الشركات' },
      { title: 'هويات الشركات الناشئة والتقنية', desc: 'هويات مستقبلية جريئة مصممة لجذب المستثمرين والعملاء الأوائل بقوة.', tag: '02. شركات ناشئة' },
      { title: 'العلامات الفاخرة والضيافة والعقارات', desc: 'أناقة وبساطة راقية تناسب المطورين العقاريين والفنادق والمطاعم الراقية.', tag: '03. منتجات فاخرة' },
      { title: 'المنتجات الاستهلاكية والتجزئة', desc: 'تصاميم جذابة للأغلفة والعلب تفرض نفسها على أرفف المتاجر وتلفت الأنظار.', tag: '04. تجزئة وتغليف' },
      { title: 'الأنظمة المالية والتكنولوجيا الآمنة', desc: 'لغة بصرية توحي بالثقة والأمان والمصداقية العالية للمؤسسات المالية.', tag: '05. تقنية مالية' }
    ],
    problemEn: 'Inconsistent graphics, disjointed fonts, and generic Canva logos destroy perceived credibility and force businesses to compete on price rather than value.',
    problemAr: 'الشعارات المكررة والخطوط غير المتناسقة تفقد الشركة هيبتها وتجعلها تبدو ككيان هاوٍ يضطر لحرق الأسعار بدلاً من فرض جودته.',
    solutionEn: 'We implement disciplined grid systems, golden ratios, and bespoke typographic harmonies that command respect and position your business at the pinnacle of your sector.',
    solutionAr: 'نصمم منظومة هوية هندسية متكاملة تبرز احترافيتك وتمنح شركتك وزناً وقيمة تجارية ملموسة تعزز ثقة كبار العملاء.',
    deliverablesEn: ['Vector Logo Assets (AI, SVG, PNG)', 'Bilingual Brandbook PDF', 'Social Media Templates', 'Stationery Pack Print Files', 'Custom Typography Licensing Guide'],
    deliverablesAr: ['ملفات الشعار المصدري المفتوحة (AI, SVG, PDF)', 'دليل الهوية الكامل في كتاب PDF أنيق', 'قوالب السوشيال ميديا القابلة للتعديل', 'ملفات المطبوعات الجاهزة للمطبعة فوراً', 'دليل خطوط العلامة التجارية وتراخيصها'],
    technologies: ['Adobe Illustrator', 'Figma', 'Typography Engineering', 'Brand Strategy', 'Print Spec Ops']
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 04. CODE: E-Commerce Platforms
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'ecommerce-platforms',
    titleEn: 'E-Commerce Platforms & Online Stores',
    titleAr: 'تطوير منصات ومتاجر التجارة الإلكترونية',
    taglineEn: 'Headless, lightning-fast storefronts built for instant checkout and multi-million volume.',
    taglineAr: 'متاجر إلكترونية فائقة السرعة بدون قيود، مصممة لشراء فوري وإدارة ملايين الطلبات بسلاسة.',
    descriptionEn: 'High-conversion commerce experiences integrating regional payment gateways (Mada, Apple Pay, Tabby, Tamara, Stripe), custom product configurators, localized multi-currency support, and instantaneous checkout flows.',
    descriptionAr: 'منصات تجارة إلكترونية متطورة تدعم بوابات الدفع في مصر والخليج (مدى، آبل باي، تابي، تمارا، سترايب)، مع مزامنة المخزون، وتجربة شراء سلسة ترفع معدلات التحويل.',
    accentColor: '#0EA5E9',
    badge: 'HEADLESS COMMERCE',
    category: 'web',
    iconName: 'ShoppingBag',
    timeline: '4 - 8 Weeks',
    whatsIncludedEn: [
      { title: 'Sub-Second Product Browsing', desc: 'Instant page loads that prevent bounce rates and maximize average order value.' },
      { title: 'Gulf & Global Payment Gateways', desc: 'Seamless integration with Mada, Apple Pay, KNET, Fawry, Tabby, and Tamara.' },
      { title: 'Automated Inventory & ERP Sync', desc: 'Live multi-warehouse synchronization preventing stockouts and double-selling.' },
      { title: 'One-Page Sliding Checkout', desc: 'Frictionless checkout flow engineered to slash cart abandonment by up to 35%.' },
      { title: 'Multi-Currency & Tax Localization', desc: 'Automated VAT invoicing for Egypt, Saudi Arabia, and UAE standards.' },
      { title: 'Automated Courier Shipping Integration', desc: 'Direct API dispatch with Aramex, DHL, Bosta, and SMSA with live parcel tracking.' }
    ],
    whatsIncludedAr: [
      { title: 'تصفح فوري للمنتجات بأقل من ثانية', desc: 'سرعة استجابة فائقة تمنع مغادرة الزبائن وترفع متوسط قيمة المشتريات.' },
      { title: 'ربط بوابات الدفع الإقليمية والعالمية', desc: 'تكامل كامل مع مدى، Apple Pay، فوري، كي نت، وخطط التقسيط تابي وتمارا.' },
      { title: 'مزامنة حية للمخزون مع أنظمة ERP', desc: 'تحديث فوري لكميات المنتجات عبر عدة مستودعات لمنع تضارب الطلبات.' },
      { title: 'صفحة إتمام شراء سريعة ومختصرة', desc: 'خطوات دفع مبسطة في شاشة واحدة تخفض نسبة التخلي عن السلة بنسبة 35%.' },
      { title: 'تعدد العملات وحساب الضرائب تلقائياً', desc: 'فواتير ضريبية إلكترونية متوافقة مع متطلبات هيئة الزكاة والضرائب المصرية والخليجية.' },
      { title: 'ربط شركات الشحن والتوصيل آلياً', desc: 'إصدار بوالص الشحن تلقائياً مع أرامكس، بوسطة، وسمسا مع تتبع خطوة بخطوة للعميل.' }
    ],
    solutionsBuiltEn: [
      { title: 'Direct-to-Consumer (D2C) Stores', desc: 'Luxury lifestyle and fashion commerce with visual storytelling and lookbooks.', tag: '01. FASHION & D2C' },
      { title: 'B2B Wholesale Portals', desc: 'Tiered wholesale pricing, bulk ordering, invoice credit terms, and custom quotation requests.', tag: '02. WHOLESALE B2B' },
      { title: 'Multi-Vendor Marketplace Architectures', desc: 'Platform ecosystems with dedicated vendor stores, automated fee commissions, and payouts.', tag: '03. MARKETPLACE' },
      { title: 'Digital Goods & Subscription Stores', desc: 'Recurring automated memberships, license key distribution, and software delivery.', tag: '04. SUBSCRIPTIONS' },
      { title: 'Omnichannel Retail Storefronts', desc: 'Unified online and physical POS inventory synchronization across retail store branches.', tag: '05. OMNICHANNEL' }
    ],
    solutionsBuiltAr: [
      { title: 'متاجر البراندات المباشرة (D2C)', desc: 'متاجر أزياء وعطور ومنتجات استهلاكية بتصميم يعتمد على الإبهار البصري وزيادة الرغبة في الشراء.', tag: '01. براندات وتجزئة' },
      { title: 'منصات تجارة الجملة والشركات (B2B)', desc: 'أسعار مخصصة لكل شريحة عملاء، طلبات كميات ضخمة، وإصدار أوامر شراء آلية.', tag: '02. تجارة جملة' },
      { title: 'منصات المتاجر المتعددة (Marketplace)', desc: 'بوابات تجمع عدة بائعين مع حسابات مستقلة وتوزيع تلقائي لنسب العمولات والأرباح.', tag: '03. منصات تجار' },
      { title: 'متاجر المنتجات الرقمية والاشتراكات', desc: 'بيع الاشتراكات الشهرية المتجددة، التراخيص البرمجية، وتنزيل الملفات الفوري.', tag: '04. اشتراكات رقمية' },
      { title: 'متاجر الربط الشامل مع نقاط البيع (POS)', desc: 'ربط موحد بين مبيعات المتجر الإلكتروني وفروع المتاجر الواقعية على الأرض.', tag: '05. ربط الفروع' }
    ],
    problemEn: 'Traditional WooCommerce and monolithic platforms crash during Black Friday sales events, suffer from multi-second load times, and force customers through confusing checkout mazes.',
    problemAr: 'المتاجر التقليدية تنهار عند إطلاق العروض الترويجية وتتحمل ثوانٍ طويلة في التحميل مما يتسبب في إلغاء أكثر من نصف المشتريات وخسارة مبيعات مؤكدة.',
    solutionEn: 'We build headless commerce architectures decoupling frontend presentation from order processing, resulting in instant transitions, 99.99% uptime, and frictionless checkout.',
    solutionAr: 'نعتمد تقنية Headless Commerce الحديثة التي تفصل واجهة العرض عن محرك الأوامر، مما يمنح متجرك سرعة استثنائية واستقراراً لا يتأثر بذروة الزيارات.',
    deliverablesEn: ['High-Velocity Storefront', 'Integrated Payment Gateways', 'Courier Shipping APIs', 'Automated Invoicing Engine', 'Store Management Training'],
    deliverablesAr: ['متجر إلكتروني عالي السرعة', 'بوابات الدفع الإلكتروني مفعلة', 'ربط شركات الشحن وإصدار البوالص', 'نظام فواتير ضريبية إلكترونية معتمد', 'جلسة تدريب شاملة لفريق العمل لإدارة المتجر'],
    technologies: ['Shopify Storefront API', 'Next.js Commerce', 'Stripe', 'Mada / Tabby / Tamara', 'PostgreSQL', 'Tailwind CSS']
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 05. CODE: Custom Software Engineering
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'custom-software',
    titleEn: 'Custom Software Engineering',
    titleAr: 'تطوير البرمجيات والأنظمة المخصصة',
    taglineEn: 'Mission-critical enterprise software, SaaS platforms, and bespoke microservices.',
    taglineAr: 'بناء منصات سحابية وأنظمة برمجية متطورة تلبي أدق متطلبات عملك وتحقق لك ميزة تنافسية كبرى.',
    descriptionEn: 'End-to-end engineering of bespoke software systems tailored to your unique operational processes. We architect resilient relational databases, secure authentication, microservices APIs, and robust administrative portals.',
    descriptionAr: 'تطوير برمجيات مخصصة بالكامل تتماشى 100% مع دورة العمل الفريدة لشركتك. نصمم قواعد بيانات آمنة، وواجهات برمجة API سريعة، ولوحات تحكم متطورة تمكنك من قيادة عملياتك بكفاءة متناهية.',
    accentColor: '#0066FF',
    badge: 'CUSTOM SYSTEMS',
    category: 'system',
    iconName: 'Cpu',
    timeline: '6 - 16 Weeks',
    whatsIncludedEn: [
      { title: 'Full Architectural Blueprint', desc: 'Thorough technical specification and database ERD mapping all business logic.' },
      { title: 'Role-Based Access Control (RBAC)', desc: 'Granular permissions, multi-tenant isolation, and complete audit trail logs.' },
      { title: 'High-Throughput REST & GraphQL APIs', desc: 'Documented endpoints engineered for rapid responses and easy third-party integration.' },
      { title: 'Interactive Administrative Dashboards', desc: 'Real-time charts, telemetry, exportable Excel/PDF reports, and bulk operations.' },
      { title: 'Automated CI/CD & Cloud Infrastructure', desc: 'Containerized deployment on AWS / GCP with autoscaling and zero-downtime releases.' },
      { title: 'Enterprise Security & Penetration Testing', desc: 'OWASP top 10 compliance, encrypted data storage at rest and in transit.' }
    ],
    whatsIncludedAr: [
      { title: 'المخطط الهندسي والمعماري المتكامل', desc: 'توثيق دقيق لكافة مسارات النظام ومخطط قواعد البيانات العلائقية قبل كتابة الكود.' },
      { title: 'إدارة صلاحيات المستخدمين بدقة (RBAC)', desc: 'صلاحيات مفصلة لكل دور وظيفي مع سجل مراقبة وتتبع شامل لكافة العمليات الحساسة.' },
      { title: 'واجهات برمجية API عالية السرعة', desc: 'واجهات REST و GraphQL موثقة تتيح الربط السلس مع أي أنظمة أخرى بكل سهولة.' },
      { title: 'لوحات قيادة ومتابعة تفاعلية', desc: 'مخططات بيانية حية، تصدير تقارير Excel و PDF، وإجراء تعديلات مجمعة بنقرة واحدة.' },
      { title: 'بنية سحابية ونشر آلي مستمر (CI/CD)', desc: 'نشر النظام على خوادم AWS / Google Cloud مع ترقية سريعة دون أي انقطاع في الخدمة.' },
      { title: 'أمان مؤسسي وفحص ثغرات متقدم', desc: 'تطبيق أعلى معايير الحماية والتشفير لحماية بيانات الشركة الحساسة من أي اختراق.' }
    ],
    solutionsBuiltEn: [
      { title: 'Enterprise Resource Planning (ERP)', desc: 'Bespoke ERP unifying inventory, human resources, procurement, and financial reporting.', tag: '01. ENTERPRISE' },
      { title: 'SaaS Multi-Tenant Platforms', desc: 'Subscription cloud software with automated billing, customer onboarding, and tenant separation.', tag: '02. SAAS' },
      { title: 'Operations & Workflow Automation', desc: 'Paperless digital workflows replacing error-prone manual spreadsheets and email chains.', tag: '03. AUTOMATION' },
      { title: 'Data Analytics & Telemetry Consoles', desc: 'Aggregation engines transforming raw company data into actionable predictive insights.', tag: '04. ANALYTICS' },
      { title: 'Healthcare & Patient Management Portals', desc: 'HIPAA-compliant EHR portals, doctor scheduling, and laboratory report delivery.', tag: '05. HEALTHCARE' }
    ],
    solutionsBuiltAr: [
      { title: 'أنظمة تخطيط الموارد المخصصة (ERP)', desc: 'نظام موحد يربط المستودعات، المشتريات، الحسابات، وإدارة الموظفين تحت مظلة واحدة.', tag: '01. أنظمة مؤسسية' },
      { title: 'منصات البرمجيات كخدمة (SaaS)', desc: 'تطبيقات سحابية تعمل بنظام الاشتراكات مع فصل تام لبيانات المشتركين وتوليد الفواتير آلياً.', tag: '02. برمجيات SaaS' },
      { title: 'أتمتة العمليات ودورات العمل الداخلية', desc: 'تحويل الإجراءات الورقية المعقدة إلى دورات عمل رقمية آلية تلغي الأخطاء البشرية تماماً.', tag: '03. أتمتة شاملة' },
      { title: 'لوحات تحليلات البيانات والذكاء التشغيلي', desc: 'محركات تجمع بيانات الشركة من شتى الفروع وتعرضها في مؤشرات أداء تفاعلية لصناع القرار.', tag: '04. تحليلات ذكية' },
      { title: 'بوابات الرعاية الصحية وإدارة المرضى', desc: 'إدارة السجلات الطبية، مواعيد الأطباء، وإصدار نتائج التحاليل بأعلى معايير السرية.', tag: '05. قطاع طبي' }
    ],
    problemEn: 'Off-the-shelf software forces companies to bend their real-world processes to rigid software limits, resulting in expensive workarounds and lost productivity.',
    problemAr: 'البرمجيات الجاهزة تفرض قيوداً تعسفية لا تناسب طبيعة أعمالك الفعلية، مما يضطر فريقك لاستخدام حلول بديلة مكلفة وغير منضبطة.',
    solutionEn: 'We engineer tailor-made software that mirrors your exact operational blueprint, eliminating unnecessary clicks and scaling effortlessly with your growth.',
    solutionAr: 'نصمم ونبني برمجيات مفصلة خصيصاً لتناسب خطوات عملك بالمليمتر، مما يوفر آلاف الساعات ويرفع الإنتاجية إلى أقصى حد.',
    deliverablesEn: ['Production Web & Mobile Software', 'API Documentation & Swagger', 'Database Schemas & ERD', 'Security & Penetration Audit', 'Complete Intellectual Property Transfer'],
    deliverablesAr: ['النظام البرمجي كاملاً في بيئة الإنتاج', 'توثيق تقني شامل للواجهات البرمجية Swagger', 'مخططات قواعد البيانات والشيفرة المصدرية', 'تقرير فحص الأمان واختبارات الجودة', 'نقل الملكية الفكرية الكاملة وحقوق الكود للعميل'],
    technologies: ['TypeScript', 'Node.js', 'PostgreSQL', 'Next.js', 'Redis', 'Docker', 'AWS']
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 06. CUSTOM SYSTEMS: School Management System
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'school-management',
    titleEn: 'School Management & Campus Systems',
    titleAr: 'أنظمة إدارة المدارس والجامعات المتكاملة',
    taglineEn: 'End-to-end digital campus operating system connecting teachers, students, and parents.',
    taglineAr: 'نظام رقمي مدرسي شامل يربط الإدارة التعليمية، المعلمين، الطلاب، وأولياء الأمور في منصة واحدة.',
    descriptionEn: 'A unified campus administration platform managing student admissions, automated gradebooks, attendance tracking, tuition billing with online payment, exam generation, and parent mobile portals.',
    descriptionAr: 'منظومة إدارة تعليمية ذكية تغطي قبول وتسجيل الطلاب، رصد الدرجات التلقائي، تتبع الحضور والغياب، سداد المصروفات المدرسية إلكترونياً، وجداول الامتحانات مع تطبيق مخصص لأولياء الأمور.',
    accentColor: '#10B981',
    badge: 'EDUTECH SYSTEMS',
    category: 'system',
    iconName: 'GraduationCap',
    timeline: '6 - 12 Weeks',
    whatsIncludedEn: [
      { title: 'Student Admissions & Lifecycle', desc: 'Online application workflows, document uploads, and automated enrollment numbering.' },
      { title: 'Teacher Gradebook & Reports', desc: 'Instant calculation of weighted exam scores, report card generation, and remarks.' },
      { title: 'Tuition Invoicing & Online Pay', desc: 'Installment plans, automated reminder SMS/WhatsApp, and integrated payment gateway.' },
      { title: 'Parent & Student Mobile Portals', desc: 'Dedicated mobile apps to track daily homework, timetable changes, and bus tracking.' },
      { title: 'Biometric Attendance Tracking', desc: 'Instant sync with campus gate biometric scanners with real-time absence alerts.' },
      { title: 'Ministry & Regulatory Compliance', desc: 'Standardized transcript exports meeting Egyptian and Gulf educational authority requirements.' }
    ],
    whatsIncludedAr: [
      { title: 'بوابة القبول والتسجيل الإلكتروني', desc: 'استقبال طلبات الالتحاق ورفع المستندات وتوليد أرقام القيد الأكاديمي آلياً.' },
      { title: 'دفتر درجات المعلم وإصدار الشهادات', desc: 'حساب المعدلات التراكمية وطباعة شهادات الدرجات بتنسيق رسمي معتمد بضغطة زر.' },
      { title: 'إدارة المصروفات والسداد الإلكتروني', desc: 'جدولة الأقساط المدرسية وإرسال تذكيرات عبر واتساب مع رابط دفع مباشر.' },
      { title: 'بوابة وتطبيق أولياء الأمور والطلاب', desc: 'متابعة الواجبات المدرسية اليومية، الملاحظات السلوكية، وتتبع حافلات التوصيل حياً.' },
      { title: 'حضور وغياب ذكي بأجهزة البصمة', desc: 'ربط بوابات الدخول وأجهزة الحضور مع إشعار فوري لولي الأمر عند تأخر أو غياب الطالب.' },
      { title: 'التوافق مع متطلبات الوزارات التعليمية', desc: 'تصدير التقارير وسجلات الطلاب بالتنسيقات الرسمية المعتمدة لدى وزارات التربية والتعليم.' }
    ],
    solutionsBuiltEn: [
      { title: 'K-12 Private School Campuses', desc: 'Complete software suite adapted for single or multi-branch private educational institutions.', tag: '01. K-12 SCHOOLS' },
      { title: 'University & College SIS', desc: 'Credit-hour registration systems, prerequisite validations, and faculty tenure management.', tag: '02. UNIVERSITIES' },
      { title: 'International Baccalaureate & American Schools', desc: 'Specialized rubric grading, GPA calculations, and international accreditation reporting.', tag: '03. INTERNATIONAL' },
      { title: 'Language & Specialized Academies', desc: 'Modular course management, batch scheduling, and digital skill credentialing.', tag: '04. ACADEMIES' },
      { title: 'Nursery & Early Education Portals', desc: 'Daily activity photo sharing, meal monitoring, and direct caregiver communication.', tag: '05. NURSERIES' }
    ],
    solutionsBuiltAr: [
      { title: 'المدارس الخاصة والأهلية (K-12)', desc: 'منظومة كاملة تغطي كافة المراحل الدراسية للمدارس ذات الفرع الواحد أو الفروع المتعددة.', tag: '01. مدارس خاصة' },
      { title: 'الجامعات والكليات والمعاهد العليا', desc: 'إدارة نظام الساعات المعتمدة، استيفاء المتطلبات السابقة، ومتابعة أعضاء هيئة التدريس.', tag: '02. جامعات وكليات' },
      { title: 'المدارس الدولية (IG / American / IB)', desc: 'حساب معدلات GPA المعقدة، وتقييم المعايير الدولية ومتطلبات جهات الاعتماد الخارجية.', tag: '03. مدارس دولية' },
      { title: 'أكاديميات اللغات والمراكز التدريبية', desc: 'إدارة الدورات قصيرة المدى، توزيع المجموعات، وإصدار شهادات الحضور المعتمدة.', tag: '04. أكاديميات ومراكز' },
      { title: 'رياض الأطفال ومراكز الطفولة المبكرة', desc: 'مشاركة صور الأنشطة اليومية، مواعيد الوجبات، والتواصل المباشر مع أولياء الأمور.', tag: '05. رياض أطفال' }
    ],
    problemEn: 'Schools struggling with paper ledgers, fragmented WhatsApp groups, and clunky legacy software waste hundreds of administrative hours and frustrate fee collection.',
    problemAr: 'اعتماد المدارس على الدفاتر الورقية وجروبات الواتساب العشوائية يتسبب في فوضى إدارية وضياع لسجلات الطلاب وصعوبة بالغة في تحصيل الأقساط.',
    solutionEn: 'We engineer an elegant, centralized campus platform uniting operations, academic assessment, and financial billing into one intuitive, secure web and mobile ecosystem.',
    solutionAr: 'نوفر منصة تعليمية وإدارية موحدة تربط كل العمليات الأكاديمية والمالية بدقة وأناقة، وتمنح مدرستك واجهة مشرفة أمام أولياء الأمور.',
    deliverablesEn: ['Campus Web Admin Portal', 'Teacher Web Console', 'Parent Mobile App', 'Student Portal', 'Payment Gateway Integration'],
    deliverablesAr: ['لوحة تحكم الإدارة العامة للمدرسة', 'بوابة المعلم لرصد الدرجات والواجبات', 'تطبيق ولي الأمر للهواتف الذكية', 'بوابة الطالب الأكاديمية', 'ربط الدفع الإلكتروني لسداد المصروفات'],
    technologies: ['Next.js', 'PostgreSQL', 'Node.js', 'React Native', 'Tailwind CSS', 'AWS']
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 07. CUSTOM SYSTEMS: Headless CMS Integration
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'cms',
    titleEn: 'Headless CMS Integration',
    titleAr: 'أنظمة إدارة المحتوى المرنة (Headless CMS)',
    taglineEn: 'Decoupled content engines giving marketing teams total publishing autonomy.',
    taglineAr: 'منصات محتوى حديثة تمنح فريق التسويق حرية النشر الفوري دون الحاجة لكتابة أي كود.',
    descriptionEn: 'We implement high-speed headless CMS architectures (Sanity, Strapi, Contentful) decoupled from your web frontend. Enjoy instant live previews, custom content modeling, multi-language publishing, and military-grade security.',
    descriptionAr: 'نربط مواقعك وتطبيقاتك بأقوى أنظمة إدارة المحتوى العالمية التي تتيح لك نشر وتعديل الصفحات والمقالات والمحتوى ثنائي اللغة بلحظة واحدة مع معاينة حية ومباشرة.',
    accentColor: '#14B8A6',
    badge: 'CONTENT INFRASTRUCTURE',
    category: 'system',
    iconName: 'FileCode2',
    timeline: '2 - 4 Weeks',
    whatsIncludedEn: [
      { title: 'Bespoke Content Modeling', desc: 'Custom tailored schemas matching your marketing workflows without generic rigid templates.' },
      { title: 'Visual Live Preview', desc: 'See real-time changes rendered exactly as visitors will experience before publishing.' },
      { title: 'Multi-Language Field Sync', desc: 'Synchronized Arabic and English content fields preventing translation desync.' },
      { title: 'Media Asset Optimization', desc: 'Automated on-the-fly image cropping, WebP compression, and CDN caching.' },
      { title: 'Editorial Workflows & Drafts', desc: 'Permission-based drafts, reviews, approvals, and scheduled automated publication.' },
      { title: 'Webhook Triggered Instant Rebuilds', desc: 'Sub-second incremental static regeneration (ISR) on every published change.' }
    ],
    whatsIncludedAr: [
      { title: 'هيكلة نماذج المحتوى المخصصة', desc: 'حقول مخصصة تناسب أسلوب كتابتك دون التقيد بقوالب المقالات التقليدية الجامدة.' },
      { title: 'المعاينة الحية الفورية قبل النشر', desc: 'مشاهدة شكل الصفحة النهائي كما سيراها الزائر في نفس اللحظة أثناء كتابة النص.' },
      { title: 'تزامن الحقول ثنائية اللغة', desc: 'ربط ذكي للمحتوى العربي والإنجليزي يمنع ظهور صفحات غير مترجمة أو ناقصة.' },
      { title: 'معالجة الصور والوسائط سحابياً', desc: 'قص ذكي للصور وضغط تلقائي لصيغ الويب الحديثة لضمان بقاء الموقع فائق السرعة.' },
      { title: 'مسارات اعتماد ومسودات النشر', desc: 'صلاحيات للكتاب والمدققين، وجدولة نشر المقالات في تواريخ محددة تلقائياً.' },
      { title: 'تحديث فوري للصفحات (ISR)', desc: 'تحديث محتوى الموقع في أجزاء من الثانية بمجرد الضغط على زر نشر دون إعادة بناء الكود.' }
    ],
    solutionsBuiltEn: [
      { title: 'Enterprise Digital Newsrooms', desc: 'High-throughput publication portals for financial, tech, and media organizations.', tag: '01. PUBLISHING' },
      { title: 'Global Multi-Region Corporate Sites', desc: 'Centralized content hub distributing regional messaging across Egypt, UAE, and KSA.', tag: '02. CORPORATE' },
      { title: 'Knowledge Bases & Documentation Hubs', desc: 'Versioned technical documentation with full-text search and category indexing.', tag: '03. DOCS' },
      { title: 'Campaign Landing Page Builders', desc: 'Modular drag-and-drop block systems for marketers to spin up campaign pages in minutes.', tag: '04. MARKETING' },
      { title: 'Product Catalog Management', desc: 'Rich specifications, downloadable spec sheets, and cross-channel content distribution.', tag: '05. CATALOGS' }
    ],
    solutionsBuiltAr: [
      { title: 'بوابات الأخبار والمراكز الإعلامية', desc: 'مواقع إخبارية ومجلات رقمية سريعة تستوعب مئات المقالات اليومية وآلاف الزيارات المتزامنة.', tag: '01. مراكز إعلامية' },
      { title: 'مواقع الشركات الإقليمية متعددة الأسواق', desc: 'إدارة موحدة للمحتوى تسمح بتخصيص الأخبار والخدمات حسب كل دولة على حدة.', tag: '02. شركات دولية' },
      { title: 'مراكز التوثيق وقواعد المعرفة التقنية', desc: 'أدلة إرشادية مفصلة مع بحث فوري ذكي وتصنيف مرن للمقالات التقنية.', tag: '03. توثيق ودعم' },
      { title: 'منشئ صفحات الهبوط التسويقية السريع', desc: 'بلوكات تصميم مرنة تتيح لفريق التسويق إطلاق صفحة هبوط جديدة خلال 15 دقيقة فقط.', tag: '04. تسويق رقمي' },
      { title: 'كتالوجات المنتجات والمواصفات الفنية', desc: 'إدارة بيانات المنتجات ومواصفاتها وتوفير كتيبات PDF للتحميل المباشر للعملاء.', tag: '05. كتالوجات' }
    ],
    problemEn: 'Traditional CMS platforms like WordPress expose businesses to security exploits, suffer from constant plugin breakage, and crawl with 4-second loading times.',
    problemAr: 'أنظمة إدارة المحتوى القديمة مثل ووردبريس تعاني من ثغرات أمنية خطيرة وبطء شديد وتعطل دائم بسبب تضارب الإضافات الخارجية.',
    solutionEn: 'Headless CMS separates content from code. Your website stays light, secure, and instant, while your team enjoys an intuitive, modern editing interface.',
    solutionAr: 'فصل لوحة المحتوى عن الكود يمنحك أقصى درجات الأمان والسرعة، ويتيح لفريقك واجهة تحرير عصرية بدون أي تعقيدات تقنية.',
    deliverablesEn: ['Headless CMS Workspace', 'Content Schema Architecture', 'Live Preview Setup', 'Webhook Automated Sync', 'Editorial Training Documentation'],
    deliverablesAr: ['بيئة عمل لوحة التحكم CMS مهيأة بالكامل', 'هيكلة نماذج المحتوى المخصصة', 'إعداد المعاينة الفورية المباشرة', 'ربط التحديث التلقائي السريع مع الموقع', 'دليل تدريب فيديو ومستندات لفريق المحتوى'],
    technologies: ['Sanity.io', 'Strapi', 'Contentful', 'Next.js 15', 'GraphQL', 'Edge CDN']
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 08. CUSTOM SYSTEMS: eLearning Platforms
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'elearning',
    titleEn: 'eLearning Platforms & Academies',
    titleAr: 'منصات التعليم الإلكتروني والأكاديميات الرقمية',
    taglineEn: 'High-retention learning management platforms with video protection and certificates.',
    taglineAr: 'منصات تعليمية تفاعلية تحمي فيديوهاتك وتوفر اختبارات ذكية وإصدار شهادات معتمدة تلقائياً.',
    descriptionEn: 'Custom learning management systems (LMS) built for commercial academies, corporate training, and independent educators. Features DRM encrypted video streaming, dynamic quizzes, course progress tracking, and instant graduation certificates.',
    descriptionAr: 'بناء منصات تعليم إلكتروني متكاملة للمدربين والمراكز والأكاديميات. نوفر حماية فائقة للمحتوى المرئي لمنع التسريب، واختبارات متدرجة الصعوبة، ولوحة متابعة لأولياء الأمور أو الإدارة.',
    accentColor: '#6366F1',
    badge: 'EDUTECH LMS',
    category: 'system',
    iconName: 'BookOpen',
    timeline: '4 - 10 Weeks',
    whatsIncludedEn: [
      { title: 'Anti-Piracy DRM Video Streaming', desc: 'Encrypted video delivery with dynamic user email/phone watermarking preventing recording.' },
      { title: 'Interactive Quizzes & Assessments', desc: 'Multiple choice, coding exercises, timers, and automatic passing grade validation.' },
      { title: 'Automated Verifiable Certificates', desc: 'Instant PDF graduation certificate with unique QR code verification portal.' },
      { title: 'Curriculum & Drip Content System', desc: 'Unlock lessons sequentially or by schedule based on student progress.' },
      { title: 'Student Discussion & Q&A Forums', desc: 'Direct lesson-attached questions and answers between students and instructors.' },
      { title: 'Integrated Payment & Installments', desc: 'Support for card payments, Vodafone Cash, Fawry, and Gulf debit networks.' }
    ],
    whatsIncludedAr: [
      { title: 'حماية وتشفير الفيديوهات ومنع القرصنة', desc: 'بث مشفر يمنع تصوير الشاشة مع طباعة رقم هاتف المشترك متحركاً على الفيديو لحماية حقوقك.' },
      { title: 'اختبارات تقييمية تفاعلية ومؤقتات زمنية', desc: 'أسئلة متعددة وتصحيح آلي فوري يحدد أهلية الطالب للانتقال للدرس التالي.' },
      { title: 'إصدار شهادات التخرج مع رمز QR تحقق', desc: 'توليد شهادات إلكترونية فورية تحتوي على رابط تحقق رسمي لمنع تزوير الشهادات.' },
      { title: 'جدولة ونشر المحتوى التدريجي (Drip)', desc: 'فتح الدروس بالتتابع أو في تواريخ محددة لضمان التزام الطلاب بالخطة التعليمية.' },
      { title: 'مجتمعات ونقاشات مخصصة لكل درس', desc: 'إمكانية طرح الأسئلة والتواصل المباشر بين الطلاب والمحاضر تحت كل فيديو.' },
      { title: 'سداد فوري ودعم المحافظ الإلكترونية', desc: 'دفع بالبطاقات البنكية، فودافون كاش، فوري، ومدى، وتفعيل الكورسات لحظياً.' }
    ],
    solutionsBuiltEn: [
      { title: 'Commercial Course Academies', desc: 'Creator and influencer learning platforms selling premium masterclasses and cohort courses.', tag: '01. CREATOR LMS' },
      { title: 'Corporate Staff Onboarding Portals', desc: 'Internal compliance, safety, and skills training for enterprise workforces.', tag: '02. CORPORATE' },
      { title: 'Vocational & Certification Programs', desc: 'In-depth multi-month diploma programs with homework submission and tutor grading.', tag: '03. CERTIFICATION' },
      { title: 'Language Learning Portals', desc: 'Audio recording submissions, speech exercises, and vocabulary flashcard systems.', tag: '04. LANGUAGES' },
      { title: 'Subscription Video Learning Hubs', desc: 'Netflix-style monthly membership giving access to full masterclass catalogs.', tag: '05. SUBSCRIPTION' }
    ],
    solutionsBuiltAr: [
      { title: 'أكاديميات المدربين وصناع المحتوى', desc: 'منصات احترافية لبيع الكورسات المسجلة والمباشرة وبناء قاعدة طلابية وفية.', tag: '01. أكاديميات خاصة' },
      { title: 'بوابات تدريب الموظفين والشركات', desc: 'تأهيل وتدريب الكفاءات الجديدة ومتابعة استيفاء معايير الجودة والأمان الداخلي.', tag: '02. تدريب مؤسسي' },
      { title: 'الدبلومات والبرامج المهنية المعتمدة', desc: 'برامج تعليمية شاملة تشمل تسليم مشاريع التخرج وتصحيحها ومراجعتها يدوياً.', tag: '03. دبلومات مهنية' },
      { title: 'منصات تعليم اللغات الأجنبية', desc: 'تسجيل التمارين الصوتية، التدريب على النطق الصحيح، والبطاقات التفاعلية للكلمات.', tag: '04. تعليم لغات' },
      { title: 'منصات الاشتراك الشهري غير المحدود', desc: 'نموذج اشتراك يشبه نتفليكس يتيح للطلاب تصفح مكتبة الدروس كاملة باشتراك شهري.', tag: '05. اشتراكات شهرية' }
    ],
    problemEn: 'Relying on platforms like Teachable or Udemy leaves your videos vulnerable to theft, takes massive revenue commissions, and locks you out of your customer data.',
    problemAr: 'الاعتماد على المنصات الجاهزة يقتطع نسباً ضخمة من أرباحك، ويسهل سرقة فيديوهاتك، ويحرمك من السيطرة الكاملة على بيانات وتواصل طلابك.',
    solutionEn: 'We engineer your own branded, proprietary academy where you retain 100% of course revenue, own all student relationships, and protect your intellectual property.',
    solutionAr: 'نبني لك منصتك التعليمية الخاصة تحت اسم علامتك التجارية، لتحتفظ بـ 100% من أرباحك مع حماية حديدية لمحتواك التدريبي.',
    deliverablesEn: ['Academy Web Platform', 'Video CDN & DRM Pipeline', 'Payment Gateways Connected', 'Instructor Management Portal', 'Certificate Generation Engine'],
    deliverablesAr: ['المنصة التعليمية كاملة بهويتك المستقلة', 'خوادم بث مشفرة لحماية الفيديوهات', 'ربط بوابات الدفع والمحافظ الإلكترونية', 'لوحة تحكم المعلم وإدارة الطلاب', 'محرك إصدار الشهادات المعتمدة والتحقق'],
    technologies: ['Next.js', 'PostgreSQL', 'Mux / Cloudflare Stream', 'Node.js', 'Tailwind CSS', 'Redis']
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 09. CUSTOM SYSTEMS: Time & Attendance Tracking
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'time-management',
    titleEn: 'Time & Attendance Management Systems',
    titleAr: 'أنظمة إدارة الوقت والحضور والعمليات',
    taglineEn: 'Real-time geofenced clock-in, automated shift scheduling, and payroll calculations.',
    taglineAr: 'تسجيل الحضور بالبصمة والموقع الجغرافي، مع جدولة المناوبات وحساب الرواتب والبدلات تلقائياً.',
    descriptionEn: 'An integrated workforce management system handling GPS geofenced mobile clock-in, biometric gate synchronization, overtime approvals, leave requests, and instant payroll calculations compliant with local labor laws.',
    descriptionAr: 'منظومة ذكية لإدارة القوى العاملة وساعات العمل. تتيح إثبات الحضور عبر GPS من الهاتف، ربط أجهزة البصمة، إدارة طلبات الإجازات، وحساب الرواتب والخصومات والبدلات آلياً وفقاً لقانون العمل.',
    accentColor: '#0EA5E9',
    badge: 'WORKFORCE OPS',
    category: 'system',
    iconName: 'Clock',
    timeline: '4 - 8 Weeks',
    whatsIncludedEn: [
      { title: 'GPS Geofenced Mobile Punching', desc: 'Employees check in via smartphone strictly within verified project work zones.' },
      { title: 'Biometric Machine Cloud Sync', desc: 'Live data pull from ZKTeco and facial recognition devices across multi-branch offices.' },
      { title: 'Shift Scheduling & Rotations', desc: 'Visual shift planner with automated notifications for changes and swapping requests.' },
      { title: 'Leave & Vacation Request Portal', desc: 'Paperless request, approval workflows, and automated annual leave balance ledger.' },
      { title: 'Automated Payroll & Overtime Engine', desc: 'Instant calculation of net salaries, allowances, penalties, and WPS banking exports.' },
      { title: 'Comprehensive HR Dashboard', desc: 'Live attendance telemetry, late arrival metrics, and exportable government audit reports.' }
    ],
    whatsIncludedAr: [
      { title: 'إثبات الحضور بالهاتف والموقع الجغرافي (GPS)', desc: 'تسجيل الحضور عبر تطبيق الجوال مع التحقق المشدد من تواجد الموظف داخل موقع العمل.' },
      { title: 'مزامنة سحابية مع أجهزة البصمة والوجه', desc: 'ربط مباشر ولحظي مع أجهزة البصمة في جميع الفروع لعرض حركة الحضور مركزياً.' },
      { title: 'جدولة الورديات والمناوبات بمرونة', desc: 'مخطط مرئي لتوزيع المناوبات الأسبوعية مع إشعار الموظفين فورياً بأي تغيير.' },
      { title: 'بوابة طلبات الإجازات والأذونات', desc: 'دورة موافقات رقمية لإجازات الموظفين مع تحديث رصيد الإجازات السنوي تلقائياً.' },
      { title: 'محرك حساب الرواتب والعمل الإضافي', desc: 'احتساب دقيق لصافي المرتبات والبدلات والخصومات وتصدير ملف مسيرات الرواتب للبنوك.' },
      { title: 'لوحة قيادة وتقارير الموارد البشرية HR', desc: 'مؤشرات فورية لنسب الالتزام، ساعات التأخير، وتقارير رسمية جاهزة للتفتيش.' }
    ],
    solutionsBuiltEn: [
      { title: 'Multi-Branch Retail Chains', desc: 'Tracking thousands of store cashiers and sales staff across dozens of shopping malls.', tag: '01. RETAIL' },
      { title: 'Construction & Field Engineering', desc: 'Strict site boundary GPS geofencing and daily labor headcount verification.', tag: '02. CONSTRUCTION' },
      { title: 'Corporate Offices & Hybrid Workforces', desc: 'Seamless mix of remote, hybrid, and physical office time attendance tracking.', tag: '03. CORPORATE' },
      { title: 'Hospital & Healthcare Facilities', desc: '24/7 rotating shifts, on-call doctor management, and emergency coverage coordination.', tag: '04. HEALTHCARE' },
      { title: 'Logistics & Warehouse Operations', desc: 'Shift clocking tied to distribution hub productivity and overtime incentives.', tag: '05. LOGISTICS' }
    ],
    solutionsBuiltAr: [
      { title: 'سلاسل التجزئة والمتاجر متعددة الفروع', desc: 'متابعة التزام آلاف موظفي المبيعات في المراكز التجارية وربطها بساعات الدوام الفعلية.', tag: '01. سلاسل تجزئة' },
      { title: 'شركات المقاولات والمشاريع الميدانية', desc: 'تحديد النطاق الجغرافي للمشاريع بدقة وضبط حضور العمالة اليومية والمهندسين.', tag: '02. مقاولات وهندسة' },
      { title: 'المقرات الإدارية والعمل الهجين (عن بُعد)', desc: 'نظام مرن يجمع بين موظفي المقر وموظفي العمل عن بُعد مع تسجيل ساعات الإنتاجية.', tag: '03. شركات ومقرات' },
      { title: 'المستشفيات والقطاع الطبي', desc: 'إدارة مناوبات الأطباء والتمريض على مدار 24 ساعة وتغطية النوبات الطارئة.', tag: '04. مراكز طبية' },
      { title: 'المستودعات ومراكز الشحن واللوجستيات', desc: 'تسجيل ورديات العمال في المستودعات واحتساب مكافآت الإنتاجية والعمل الإضافي.', tag: '05. لوجستيات' }
    ],
    problemEn: 'Paper time cards, proxy punch buddy punching, and Excel payroll calculations create massive administrative bottlenecks and bleed thousands in unearned wages.',
    problemAr: 'التسجيل اليدوي أو التلاعب في أجهزة البصمة التقليدية يتسبب في هدر مالي ضخم وأخطاء متكررة في كشوفات الرواتب شهرياً.',
    solutionEn: 'We engineer an airtight, automated attendance and payroll system verified by GPS coordinates and cloud biometric sync, ensuring total wage accuracy.',
    solutionAr: 'نوفر نظاماً ذكياً محكماً يضبط الحضور بالموقع الجغرافي ويحسب الرواتب والبدلات بضغطة زر وبدون أدنى نسبة خطأ.',
    deliverablesEn: ['HR Web Management Console', 'Employee Self-Service Mobile App', 'Biometric Gate Sync Service', 'Payroll Calculation Engine', 'Labor Compliance Reports'],
    deliverablesAr: ['لوحة تحكم إدارة الموارد البشرية HR', 'تطبيق الخدمة الذاتية للموظف على الجوال', 'برمجية ربط أجهزة البصمة بالسحابة', 'محرك مسيرات الرواتب والخصومات', 'تقارير الامتثال لقوانين العمل'],
    technologies: ['Next.js', 'PostgreSQL', 'React Native', 'Node.js', 'GPS Geofencing', 'Tailwind CSS']
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 10. CUSTOM SYSTEMS: Online Reservation System
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'online-reservations',
    titleEn: 'Online Reservation & Booking Systems',
    titleAr: 'أنظمة الحجز والمواعيد المباشرة',
    taglineEn: 'Real-time calendar availability, instant deposits, and automated SMS reminders.',
    taglineAr: 'منظومة حجز مواعيد ذكية مع استعراض الأوقات الشاغرة فورياً ودفع الوديعة وتأكيد الحجز آلياً.',
    descriptionEn: 'A high-conversion online booking platform for clinics, hospitality, rental fleets, and service studios. Features live dynamic slot availability, capacity controls, online deposit collection, and automated WhatsApp/SMS confirmations.',
    descriptionAr: 'منصة حجوزات إلكترونية متطورة للمراكز الطبية، الفنادق، قاعات الفعاليات، ومكاتب تأجير السيارات. تتيح استعراض المواعيد المتاحة لحظياً، وتحصيل مبالغ الحجز، وإرسال تنبيهات واتساب ذكية.',
    accentColor: '#84CC16',
    badge: 'BOOKING ENGINES',
    category: 'system',
    iconName: 'CalendarCheck',
    timeline: '3 - 6 Weeks',
    whatsIncludedEn: [
      { title: 'Real-Time Conflict-Free Calendar', desc: 'Dynamic slot availability engine preventing double-bookings across staff and rooms.' },
      { title: 'Online Deposit & Full Payment', desc: 'Accept credit cards, Apple Pay, and local wallets to lock in reservations and curb no-shows.' },
      { title: 'Automated WhatsApp & SMS Confirmations', desc: 'Instant confirmation messages with Google Maps location and cancellation links.' },
      { title: 'Staff & Resource Allocation Management', desc: 'Assign bookings to specific specialists, doctors, tables, or treatment rooms automatically.' },
      { title: 'Customer Rescheduling & Cancellation Rules', desc: 'Self-service rescheduling policies protecting your revenue and filling cancelled slots.' },
      { title: 'Executive Operations Dashboard', desc: 'Live view of today’s arrivals, staff occupancy rates, revenue stats, and customer history.' }
    ],
    whatsIncludedAr: [
      { title: 'تقويم مواعيد حي يمنع تعارض الحجوزات', desc: 'محرك ذكي يعرض الأوقات المتاحة فعلياً ويمنع حجز نفس الموعد لأكثر من عميل نهائياً.' },
      { title: 'تحصيل العربون أو الرسوم إلكترونياً', desc: 'دعم الدفع ببطاقات الائتمان وApple Pay لضمان جدية الحجز والقضاء على التخلف عن الحضور.' },
      { title: 'إرسال تأكيدات فورية عبر واتساب وSMS', desc: 'رسائل تأكيد آلية تتضمن تفاصيل الحجز، رابط الموقع على خرائط جوجل، ورابط التعديل.' },
      { title: 'توزيع الحجوزات على الكوادر والغرف', desc: 'تخصيص المواعيد تلقائياً للأطباء أو الخبراء أو الغرف المتاحة بناءً على نوع الخدمة.' },
      { title: 'سياسات التعديل والإلغاء الذاتي', desc: 'إمكانية تعديل الموعد ذاتياً من قبل العميل وفق الشروط المحددة مسبقاً لحماية إيراداتك.' },
      { title: 'لوحة إدارة ومتابعة الحجوزات اليومية', desc: 'شاشة حية تعرض حجوزات اليوم، نسب إشغال الكادر، والإيرادات المحققة في الوقت الفعلي.' }
    ],
    solutionsBuiltEn: [
      { title: 'Medical Clinics & Specialized Centers', desc: 'Doctor specialization calendars, patient intake questionnaires, and follow-up reminders.', tag: '01. MEDICAL' },
      { title: 'Fine Dining & Hospitality Venues', desc: 'Interactive table floor plans, VIP seating policies, and private event booking.', tag: '02. HOSPITALITY' },
      { title: 'Equipment & Luxury Vehicle Rentals', desc: 'Date-range pricing, security deposit pre-authorizations, and digital driver license uploads.', tag: '03. RENTALS' },
      { title: 'Beauty Salons & Wellness Spas', desc: 'Service menu selection, multi-practitioner assignment, and recurring treatment packages.', tag: '04. WELLNESS' },
      { title: 'Co-Working & Conference Room Hubs', desc: 'Hourly meeting room reservations, keycard access codes, and catering add-ons.', tag: '05. WORKSPACE' }
    ],
    solutionsBuiltAr: [
      { title: 'العيادات والمراكز الطبية التخصصية', desc: 'جدولة مواعيد الأطباء، استبيان الحالة الصحية المسبق، وتذكير المريض بموعد الاستشارة.', tag: '01. عيادات ومستشفيات' },
      { title: 'المطاعم الفاخرة والضيافة', desc: 'مخطط طاولات تفاعلي، حجز جلسات VIP، وتأكيد الحجوزات مع دفع عربون لضمان الطاولة.', tag: '02. مطاعم وضيافة' },
      { title: 'تأجير السيارات الفاخرة والمعدات', desc: 'حجز حسب الأيام، حجز مبلغ التأمين على البطاقة، ورفع رخصة القيادة إلكترونياً.', tag: '03. تأجير سيارات' },
      { title: 'مراكز التجميل والسبا والعناية', desc: 'اختيار الأخصائية المطلوبة، باقات العناية المتعددة، وتحديد مدة كل جلسة بدقة.', tag: '04. تجميل وسبا' },
      { title: 'مساحات العمل المشتركة وقاعات الاجتماعات', desc: 'حجز القاعات بالساعة، وإصدار أكواد الدخول الإلكترونية وإضافة طلبات الضيافة.', tag: '05. مساحات عمل' }
    ],
    problemEn: 'Handling bookings via telephone calls and unorganized WhatsApp chats leads to missed calls, scheduling mix-ups, double bookings, and costly no-shows.',
    problemAr: 'إدارة المواعيد بالهاتف أو الشات اليدوي يؤدي إلى تفويت مئات العملاء، أخطاء متكررة في تسجيل الأوقات، وتغيب الزبائن دون اعتذار.',
    solutionEn: 'We engineer an automated booking engine that operates 24/7, collects deposits upfront, and keeps your calendar filled and smoothly organized.',
    solutionAr: 'نوفر منصة حجز آلية تعمل على مدار الساعة لخدمة عملائك، وتحصل العرابين فورياً وتضمن امتلاء جدول مواعيدك بأعلى كفاءة.',
    deliverablesEn: ['Customer Booking Web Experience', 'Staff Calendar Admin Console', 'SMS & WhatsApp Gateway Integration', 'Payment Processing Setup', 'Calendar Sync with Google / Outlook'],
    deliverablesAr: ['واجهة الحجز السلسة للعملاء على الويب والجوال', 'لوحة تحكم جدول المواعيد للموظفين والإدارة', 'ربط إشعارات الواتساب والرسائل القصيرة', 'ربط بوابات الدفع الإلكتروني وتحصيل العرابين', 'مزامنة المواعيد مع Google Calendar و Outlook'],
    technologies: ['Next.js', 'PostgreSQL', 'Stripe / Mada', 'Twilio / WhatsApp API', 'Tailwind CSS']
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 11. BUSINESS: Digital Marketing & Performance CRO
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'digital-marketing',
    titleEn: 'Digital Marketing & Performance CRO',
    titleAr: 'التسويق الرقمي ومضاعفة معدلات التحويل (CRO)',
    taglineEn: 'Data-driven paid media acquisition, search dominance, and conversion optimization.',
    taglineAr: 'حملات إعلانية مدفوعة موجهة بالبيانات، وتصدر محركات البحث لرفع المبيعات ومضاعفة العائد.',
    descriptionEn: 'Full-funnel digital marketing combining hyper-targeted Google and Meta ad campaigns with conversion rate optimization (CRO) on your landing pages. We turn paid ad spend into reliable, compounding revenue growth.',
    descriptionAr: 'منظومة تسويق رقمي متكاملة تجمع بين الحملات الإعلانية الدقيقة على جوجل وميتا، مع تحسين صفحات الهبوط لرفع نسب التحويل واقتناص أكبر حصة من العملاء المؤهلين للشراء.',
    accentColor: '#0284C7',
    badge: 'GROWTH ENGINE',
    category: 'growth',
    iconName: 'Megaphone',
    timeline: 'Ongoing / Sprints',
    whatsIncludedEn: [
      { title: 'Precision Paid Ad Management', desc: 'Google Search, Performance Max, Meta (Instagram/Facebook), and TikTok ad operations.' },
      { title: 'Conversion Rate Optimization (CRO)', desc: 'Rigorous A/B split testing of headlines, CTAs, and user flows to lift purchase rates.' },
      { title: 'Enterprise Event Tracking Setup', desc: 'Server-side Conversion API (CAPI) and Google Analytics 4 tracking zero data loss.' },
      { title: 'Persuasive Direct-Response Copywriting', desc: 'Compelling Arabic and English messaging that taps directly into customer desires.' },
      { title: 'Automated Lead Nurturing Funnels', desc: 'Email sequences and automated WhatsApp campaigns converting hesitant leads into buyers.' },
      { title: 'Real-Time ROI Dashboard', desc: 'Transparent reporting showing customer acquisition cost (CAC), ROAS, and profit margins.' }
    ],
    whatsIncludedAr: [
      { title: 'إدارة احترافية للحملات الإعلانية الممولة', desc: 'إعلانات جوجل، شبكات البحث، إنستغرام، فيسبوك، وتيك توك موجهة لجمهورك المستهدف بدقة.' },
      { title: 'تحسين معدلات التحويل والمبيعات (CRO)', desc: 'اختبارات A/B دورية للعناوين والأزرار لتحديد أفضل مسار يحقق أعلى مبيعات بأقل تكلفة.' },
      { title: 'إعداد أنظمة التتبع والقياس السحابية (CAPI)', desc: 'تتبع دقيق لكافة عمليات الشراء وتجاوز تحديات حظر التتبع للحفاظ على ذكاء خوارزميات الإعلانات.' },
      { title: 'صياغة نصوص إعلانية إقناعية (Copywriting)', desc: 'كتابة محتوى تسويقي بأسلوب إقناعي يلامس احتياجات العميل ويحفزه على اتخاذ قرار الشراء فوراً.' },
      { title: 'مسارات إعادة الاستهداف عبر واتساب وإيميل', desc: 'سلاسل رسائل تلقائية تعيد جذب الزوار المترددين وتحولهم إلى عملاء دائمين.' },
      { title: 'لوحة تقارير حية للعائد الإعلاني (ROAS)', desc: 'شفافية كاملة في مراقبة تكلفة اكتساب العميل وحجم الأرباح الصافية المحققة لحظة بلحظة.' }
    ],
    solutionsBuiltEn: [
      { title: 'E-Commerce ROAS Acceleration', desc: 'Scaling online store revenues while keeping return on ad spend above 4.5x.', tag: '01. COMMERCE' },
      { title: 'B2B Qualified Lead Generation', desc: 'High-ticket corporate lead capture for software, real estate, and financial consultants.', tag: '02. B2B LEADS' },
      { title: 'Mobile App User Acquisition', desc: 'Cost-per-install (CPI) campaigns driving high-retention active daily users.', tag: '03. APP GROWTH' },
      { title: 'Local Real Estate Launch Campaigns', desc: 'Targeting high-net-worth investors across the Gulf for off-plan property launches.', tag: '04. REAL ESTATE' },
      { title: 'Healthcare & Clinic Patient Acquisition', desc: 'Google Search ads capturing high-intent patients seeking specialized treatments.', tag: '05. CLINICS' }
    ],
    solutionsBuiltAr: [
      { title: 'مضاعفة مبيعات المتاجر الإلكترونية', desc: 'توسيع مبيعات المتاجر والبراندات مع الحفاظ على عائد إنفاق إعلاني مربح يتجاوز 4.5 أضعاف.', tag: '01. متاجر وتجزئة' },
      { title: 'اقتناص عملاء الشركات الكبرى (B2B)', desc: 'جلب طلبات تواصل من كبار المسؤولين التنفيذيين للشركات الاستشارية والبرمجية.', tag: '02. صفقات B2B' },
      { title: 'حملات تحميل وتفعيل تطبيقات الهواتف', desc: 'حملات تثبيت التطبيقات بتكلفة مدروسة تضمن جلب مستخدمين نشطين وليس مجرد أرقام وهمية.', tag: '03. تطبيقات جوال' },
      { title: 'إطلاق المشاريع العقارية الكبرى', desc: 'استهداف المستثمرين وأصحاب الملاءة المالية في الخليج لحجز الوحدات السكنية والتجارية.', tag: '04. تسويق عقاري' },
      { title: 'استقطاب المرضى للمراكز الطبية المتخصصة', desc: 'حملات بحث على جوجل تلتقط العملاء الباحثين فعلياً عن استشارات وعلاجات متخصصة.', tag: '05. قطاع طبي' }
    ],
    problemEn: 'Boosting random posts and running ads to non-optimized websites burns marketing budgets, produces zero tracking visibility, and leaves you guessing where money went.',
    problemAr: 'ترويج المنشورات عشوائياً وتوجيه الإعلانات لصفحات بطيئة وبدون تتبع احترافي يهدر ميزانياتك التسويقية دون أي نتيجة حقيقية.',
    solutionEn: 'We implement disciplined, scientific performance marketing: high-converting custom landing pages combined with server-side conversion telemetry and relentless optimization.',
    solutionAr: 'نطبق تسويقاً رقمياً دقيقاً مبنياً على الأرقام: صفحات هبوط فائقة السرعة مع تتبع متقدم وإدارة يومية للحملات لضمان تحقيق أعلى عائد.',
    deliverablesEn: ['Multi-Channel Ad Campaigns', 'Server-Side CAPI Tracking', 'High-Converting Landing Pages', 'Weekly Analytical Reports', 'Creative Ad Graphics & Copy'],
    deliverablesAr: ['إدارة الحملات الإعلانية على مختلف المنصات', 'تفعيل أنظمة التتبع السحابي المتقدمة CAPI', 'تصميم وبرمجة صفحات هبوط تسويقية مخصصة', 'تقارير أسبوعية تفصيلية ومكالمات متابعة', 'تصميم الإعلانات وكتابة النصوص الإقناعية'],
    technologies: ['Google Ads', 'Meta Ads Manager', 'GA4', 'Server-side CAPI', 'Hotjar', 'TikTok Ads']
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 12. BUSINESS: Cloud Hosting & Edge Infrastructure
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'cloud-hosting',
    titleEn: 'Cloud Hosting & Edge Infrastructure',
    titleAr: 'الاستضافة السحابية والبنية التحتية الموزعة',
    taglineEn: '99.99% uptime, global CDN edge delivery, automated daily backups, and DDoS protection.',
    taglineAr: 'استضافة سحابية مدارة تضمن بقاء موقعك أسرع من البرق ومحمياً 24/7 مع ضمان استقرار 99.99%.',
    descriptionEn: 'Managed enterprise cloud hosting architectures built on Google Cloud Platform (GCP) and AWS. Enjoy global edge caching, automated SSL, zero-downtime deployments, daily backups, and automated DDoS defense.',
    descriptionAr: 'حلول استضافة سحابية مؤسسية مدارة بالكامل على خوادم Google Cloud و AWS. نوفر توزيعاً سحابياً عالمياً CDN، نسخاً احتياطياً يومياً، حماية من هجمات حجب الخدمة، وصيانة دورية دون أي انقطاع.',
    accentColor: '#64748B',
    badge: 'CLOUD OPS',
    category: 'system',
    iconName: 'Server',
    timeline: 'Continuous SLA',
    whatsIncludedEn: [
      { title: 'Global Multi-Region Edge CDN', desc: 'Cached content delivered from edge servers closest to visitors in Egypt, UAE, and KSA.' },
      { title: 'Enterprise DDoS & WAF Protection', desc: 'Layer 7 web application firewall shielding your infrastructure from malicious traffic.' },
      { title: 'Automated Daily & Hourly Backups', desc: 'Point-in-time database snapshots stored redundantly across multiple cloud regions.' },
      { title: 'Zero-Downtime Rolling Deployments', desc: 'Update code, fix bugs, and launch features with zero interruption to active users.' },
      { title: '24/7 Real-Time Telemetry & Monitoring', desc: 'Proactive server health checks and automated failover routing.' },
      { title: 'Automated SSL Certificate Lifecycle', desc: 'Enterprise encryption certificates automatically provisioned, verified, and renewed.' }
    ],
    whatsIncludedAr: [
      { title: 'شبكة توزيع سحابية عالمية (CDN Edge)', desc: 'تخزين مؤقت لمحتوى موقعك في خوادم قريبة من الزائر في مصر والخليج لسرعة تصفح لحظية.' },
      { title: 'جدار حماية WAF ومكافحة هجمات DDoS', desc: 'حماية متطورة تصد الهجمات السيبرانية ومحاولات إغراق الخادم قبل أن تصل إلى موقعك.' },
      { title: 'نسخ احتياطي يومي وساعي تلقائي', desc: 'حفظ نسخ دورية من قواعد البيانات والملفات في مراكز بيانات متعددة لضمان استرجاعها فوراً.' },
      { title: 'نشر التحديثات البرمجية دون توقف الموقع', desc: 'إمكانية إطلاق ميزات وتحديثات برمجية جديدة دون أن يشعر الزائر بأي بطء أو انقطاع.' },
      { title: 'مراقبة حية على مدار الساعة وتنبيه فوري', desc: 'فحص دوري لحالة الخادم واستجابة تلقائية لرفع السعة عند ازدياد أعداد الزوار.' },
      { title: 'شهادات أمان SSL مجانية ومجددة آلياً', desc: 'تشفير كامل لكافة البيانات المتبادلة بين الزائر والخادم وتجديد الشهادات تلقائياً.' }
    ],
    solutionsBuiltEn: [
      { title: 'High-Traffic E-Commerce Infrastructure', desc: 'Autoscaling server clusters handling massive traffic surges during promotional seasons.', tag: '01. COMMERCE' },
      { title: 'Fintech & Secure Database Hosting', desc: 'Encrypted, isolated virtual private cloud (VPC) architectures meeting banking privacy laws.', tag: '02. FINTECH' },
      { title: 'Corporate Multi-Site Networks', desc: 'Centralized cloud management managing dozens of subdomains and international properties.', tag: '03. CORPORATE' },
      { title: 'Mission-Critical SaaS Platforms', desc: 'Multi-region deployment guaranteeing 99.99% operational uptime SLA.', tag: '04. SAAS' },
      { title: 'Media Streaming & Asset Storage', desc: 'High-speed object storage delivering videos, documents, and assets without bandwidth throttling.', tag: '05. STREAMING' }
    ],
    solutionsBuiltAr: [
      { title: 'استضافة المتاجر والمنصات ذات الزيارات المليونية', desc: 'خوادم ذاتية التوسع تستوعب آلاف الزوار المتزامنين في أوقات العروض دون أي بطء.', tag: '01. متاجر كبرى' },
      { title: 'البنى السحابية المعزولة للأنظمة المالية', desc: 'شبكات سحابية خاصة ومشفرة تلبي اشتراطات الأمان وحماية البيانات المصرفية.', tag: '02. أنظمة مالية' },
      { title: 'استضافة بوابات ومواقع الشركات المتعددة', desc: 'إدارة مركزية لجميع النطاقات والمواقع التابعة للمجموعة في بيئة سحابية آمنة وموحدة.', tag: '03. شركات ومقرات' },
      { title: 'بيئات التشغيل المستمر لتطبيقات SaaS', desc: 'بنية موزعة جغرافياً تضمن استمرارية الخدمة بنسبة 99.99% دون أي مفاجآت.', tag: '04. برمجيات SaaS' },
      { title: 'تخزين وبث الوسائط والفيديوهات بسرعات عالية', desc: 'مساحات تخزين سحابية متقدمة توفر الملفات والفيديوهات بسرعة دون استهلاك موارد الموقع.', tag: '05. وسائط وبث' }
    ],
    problemEn: 'Cheap shared hosting clusters place your site next to spammy neighbors, crash the moment an ad campaign launches, and lack automated disaster recovery.',
    problemAr: 'الاستضافات المشتركة الرخيصة تشارك خوادمك مع مواقع مشبوهة، وتنهار فور إطلاق أي حملة إعلانية، وتفتقر لأي خطط استرجاع طارئة عند الكوارث.',
    solutionEn: 'We provision dedicated, containerized Google Cloud & AWS cloud instances configured with edge CDNs, automated failover, and proactive security monitoring.',
    solutionAr: 'نوفر لك استضافة سحابية خاصة مخصصة بالكامل لشركتك على أقوى مراكز بيانات جوجل وأمازون، مع حماية شاملة وضمان تشغيل مستمر.',
    deliverablesEn: ['Cloud Server Environment', 'Global Edge CDN Setup', 'Automated Daily Backup Pipeline', 'Uptime & Security Dashboard', 'Monthly Performance SLA Report'],
    deliverablesAr: ['بيئة خادم سحابية مخصصة ومحمية', 'إعداد شبكة التوزيع السحابي العالمية CDN', 'منظومة النسخ الاحتياطي التلقائي', 'لوحة مراقبة الأداء والاستقرار على مدار الساعة', 'تقرير شهري يوضح استقرار وسرعة الخوادم'],
    technologies: ['Google Cloud Platform', 'AWS', 'Docker', 'Cloudflare Enterprise', 'Nginx', 'Kubernetes']
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 13. DESIGN: Media Production & Video
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'media-production',
    titleEn: 'Media Production & Motion Graphics',
    titleAr: 'الإنتاج الإعلامي والموشن جرافيكس',
    taglineEn: 'Cinematic corporate films, 3D product renders, and high-impact motion campaigns.',
    taglineAr: 'إنتاج إعلامي احترافي، أفلام وثائقية للشركات، موشن جرافيكس ورندرات ثلاثية الأبعاد مذهلة.',
    descriptionEn: 'High-end visual content production that breathes life into your brand narrative. We deliver cinematic corporate video production, 3D product animations, explainer videos, and social media creative reels.',
    descriptionAr: 'صناعة محتوى مرئي سينمائي يعبر عن قصة نجاح علامتك التجارية. نقدم فيديوهات تعريفية بالشركات، موشن جرافيكس لشرح المنتجات والخدمات، ورندرات ثلاثية الأبعاد تنبض بالحياة.',
    accentColor: '#2563EB',
    badge: 'VISUAL PRODUCTION',
    category: 'growth',
    iconName: 'Video',
    timeline: '2 - 6 Weeks',
    whatsIncludedEn: [
      { title: 'Scriptwriting & Visual Storyboarding', desc: 'Compelling bilingual narrative development with detailed visual boards before shooting.' },
      { title: 'Cinematic 4K/6K Video Shooting', desc: 'Professional on-location or studio camera crews, lighting, audio capture, and drone filming.' },
      { title: '2D & 3D Motion Graphics', desc: 'Custom character animation, UI animations, and 3D architectural/product simulations.' },
      { title: 'Voiceover & Sound Design', desc: 'Professional native Arabic and English voiceover artists with licensed cinematic soundtracks.' },
      { title: 'Color Grading & Post-Production', desc: 'High-end DaVinci Resolve color treatment creating distinctive visual atmospheres.' },
      { title: 'Multi-Format Export Pack', desc: 'Formatted exports tailored for television, widescreen websites, Instagram Reels, and YouTube.' }
    ],
    whatsIncludedAr: [
      { title: 'كتابة السيناريو ورسم الستوري بورد', desc: 'صياغة نصوص إبداعية مشوقة بالعربية والإنجليزية مع رسم تخطيطي لكل مشهد قبل التنفيذ.' },
      { title: 'تصوير سينمائي فائق الدقة (4K/6K)', desc: 'طواقم تصوير احترافية، إضاءة سينمائية، تسجيل صوت نقي، وتصوير جوي بالدرون.' },
      { title: 'موشن جرافيكس ورسوم ثلاثية الأبعاد (3D)', desc: 'تحريك واجهات التطبيقات، مجسمات المنتجات ثلاثية الأبعاد، ورسوم توضيحية لتبسيط الخدمات.' },
      { title: 'تسجيل التعليق الصوتي والهندسة الصوتية', desc: 'أصوات إذاعية رخيمة بنبرات فخمة بالعربية الفصحى واللهجات المحلية والإنجليزية.' },
      { title: 'معالجة الألوان والمونتاج السينمائي', desc: 'تلوين سينمائي متقدم باستخدام DaVinci Resolve يمنح الفيديو طابعاً بصرياً فخماً.' },
      { title: 'تصدير الفيديو لجميع المنصات', desc: 'تسليم نسخ مخصصة لشاشات العرض الكبيرة، واجهة الموقع، إنستغرام ريلز، وتيك توك.' }
    ],
    solutionsBuiltEn: [
      { title: 'Corporate Documentaries & Overview Films', desc: 'Elevating company prestige for investor presentations, anniversaries, and website homepages.', tag: '01. CORPORATE' },
      { title: 'SaaS & App Explainer Videos', desc: 'Clarifying complex software features in punchy 60-second animated explainer reels.', tag: '02. EXPLAINER' },
      { title: '3D Photorealistic Product Showcases', desc: 'Showcasing luxury goods, industrial machinery, and architecture before manufacturing.', tag: '03. 3D VISUAL' },
      { title: 'Social Video Ad Campaigns', desc: 'Hook-driven short video creatives engineered to stop thumbs and drive clicks on Meta and TikTok.', tag: '04. AD REELS' },
      { title: 'Event Coverage & Recap Films', desc: 'Capturing enterprise summits, conferences, and product launches with high energy.', tag: '05. EVENTS' }
    ],
    solutionsBuiltAr: [
      { title: 'أفلام الشركات والوثائقيات المؤسسية', desc: 'أفلام سينمائية تبرز تاريخ الشركة، مصانعها، وفريقها لتعزيز الثقة في عروض المستثمرين والموقع.', tag: '01. أفلام شركات' },
      { title: 'فيديوهات شرح التطبيقات والبرمجيات', desc: 'فيديوهات موشن جرافيكس سريعة وممتعة تشرح فكرة التطبيق وكيفية استخدامه في دقيقة واحدة.', tag: '02. موشن توضيحي' },
      { title: 'عروض المنتجات ثلاثية الأبعاد (3D)', desc: 'رندرات سينمائية واقعية تبرز تفاصيل المنتجات والمشاريع العقارية بدقة قبل البدء في التنفيذ.', tag: '03. رندر ثلاثي الأبعاد' },
      { title: 'فيديوهات الإعلانات وحملات السوشيال ميديا', desc: 'فيديوهات قصيرة جذابة تبدأ بخطف انتباه الزائر في أول 3 ثوانٍ لتحقيق أعلى تفاعل ومبيعات.', tag: '04. إعلانات فيديو' },
      { title: 'تغطية المؤتمرات والفعاليات الكبرى', desc: 'توثيق المعارض والقمم الاقتصادية وإخراج ملخصات سينمائية تخلد نجاح الحدث.', tag: '05. تغطية فعاليات' }
    ],
    problemEn: 'Amateur videos shot on shaky phones or cookie-cutter templates make even successful businesses look untrustworthy and unpolished to high-ticket clients.',
    problemAr: 'الفيديوهات الرديئة المصورة بدون إضاءة أو صوت احترافي تضر بصورة الشركة وتجعل العملاء الكبار يترددون في التعامل معها.',
    solutionEn: 'We deliver television-grade media production: cinematic color, pristine audio design, and razor-sharp motion graphics that position you as an undisputed market leader.',
    solutionAr: 'ننتج أعمالاً مرئية بمقاييس البث التلفزيوني والسينمائي، تبرز فخامة علامتك وتخاطب كبار العملاء بلغة بصرية تستحق التقدير.',
    deliverablesEn: ['Master 4K Video Files', 'Short Social Media Cuts (9:16 & 1:1)', 'Raw Production Assets', 'Bilingual Subtitle Files (.srt)', 'Licensed Music Clearance'],
    deliverablesAr: ['الفيديو الرئيسي بجودة 4K فائقة الوضوح', 'نسخ مخصصة لمنصات السوشيال ميديا (ريلز وقصص)', 'ملفات الترجمة النصية بالعربية والإنجليزية', 'شهادات ترخيص الموسيقى والمؤثرات عالمياً', 'كافة المواد الخام والتصاميم المفتوحة'],
    technologies: ['Adobe Premiere Pro', 'After Effects', 'Cinema 4D', 'DaVinci Resolve', 'Blender']
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 14. DESIGN: Social Media Management
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'social-media',
    titleEn: 'Social Media Management & Strategy',
    titleAr: 'إدارة منصات التواصل الاجتماعي وصناعة الأثر',
    taglineEn: 'Strategic content engines that cultivate loyal communities and drive inbound pipeline.',
    taglineAr: 'إدارة استراتيجية لمنصات التواصل تبني لك مجتمعاً متفاعلاً وتجلب لك عملاء مؤهلين باستمرار.',
    descriptionEn: 'Full-service social media presence across LinkedIn, Instagram, X (Twitter), and TikTok. We engineer monthly content calendars, bespoke branded graphics, community moderation, and viral short-form video strategies.',
    descriptionAr: 'إدارة متكاملة لحسابات شركتك على لينكد إن، إنستغرام، إكس، وتيك توك. نتولى التخطيط الاستراتيجي، كتابة المحتوى الإبداعي، التصاميم الجرافيكية الحصرية، وإدارة الردود وبناء العلاقات.',
    accentColor: '#3563FF',
    badge: 'SOCIAL BRANDING',
    category: 'growth',
    iconName: 'Share2',
    timeline: 'Monthly Retainer',
    whatsIncludedEn: [
      { title: 'Strategic Monthly Content Calendar', desc: 'Planned calendar of thought leadership, case studies, educational carousels, and reels.' },
      { title: 'Bespoke Branded Graphic Design', desc: 'Custom infographics, carousel decks, and quote cards strictly adhering to brand guidelines.' },
      { title: 'Bilingual Copywriting & Hook Writing', desc: 'Engaging, culturally attuned Arabic and English captions with strong calls to action.' },
      { title: 'Community Management & Inquiries', desc: 'Prompt professional responses to comments and direct messages in your brand voice.' },
      { title: 'Viral Short-Form Video Editing', desc: 'Fast-paced Reels and TikTok cuts with motion typography and sound design.' },
      { title: 'Monthly Growth & Sentiment Analytics', desc: 'Detailed monthly performance reports tracking follower growth, reach, and lead inquiries.' }
    ],
    whatsIncludedAr: [
      { title: 'خطة وجدول محتوى شهري مدروس', desc: 'جدولة مسبقة لكافة المنشورات تشمل محتوى تعليمياً، قصص نجاح، وتصاميم كاروسيل تفاعلية.' },
      { title: 'تصاميم جرافيكية حصرية بهوية علامتك', desc: 'تصاميم احترافية خالية من القوالب الجاهزة تعكس فخامة علامتك وتبهر المتابعين.' },
      { title: 'كتابة محتوى إبداعي ثنائي اللغة (عربي/إنجليزي)', desc: 'نصوص مشوقة وعناوين جاذبة تحث المتابعين على التعليق ومشاركة المحتوى.' },
      { title: 'إدارة الردود وخدمة العملاء في التعليقات والخاص', desc: 'ردود سريعة ولبقة بالهوية المعتمدة لشركتك تحول المتابعين والمهتمين إلى عملاء فعليين.' },
      { title: 'إنتاج ومونتاج فيديوهات الريلز القصيرة', desc: 'تجهيز فيديوهات سريعة مع نصوص متحركة وموسيقى رائجة تزيد من وصول الحساب الطبيعي.' },
      { title: 'تقارير أداء وتحليلات نمو شهرية', desc: 'تقرير شهري يوضح نمو المتابعين، نسب التفاعل، وأكثر المنشورات التي حققت مبيعات وتواصل.' }
    ],
    solutionsBuiltEn: [
      { title: 'B2B Executive & Corporate LinkedIn', desc: 'Positioning CEOs and enterprise executives as authoritative industry thought leaders.', tag: '01. LINKEDIN' },
      { title: 'Lifestyle & Retail Instagram Presence', desc: 'Curated aesthetic feeds, daily interactive stories, and customer community engagement.', tag: '02. INSTAGRAM' },
      { title: 'High-Impact Short-Form Video', desc: 'Viral Reels and TikTok concepts engineered to amass brand reach and educate audiences.', tag: '03. VIRAL REELS' },
      { title: 'Public Relations & Announcement Hubs', desc: 'Timely press releases, partnership announcements, and corporate milestone campaigns.', tag: '04. PR & NEWS' },
      { title: 'Crisis Management & Reputation Monitoring', desc: 'Proactive listening protecting brand integrity and managing community sentiment.', tag: '05. REPUTATION' }
    ],
    solutionsBuiltAr: [
      { title: 'إدارة الحسابات المؤسسية على لينكد إن (LinkedIn B2B)', desc: 'بناء الحضور القيادي للرؤساء التنفيذيين واستعراض إنجازات الشركة لجذب كبار الشركاء.', tag: '01. لينكد إن' },
      { title: 'حسابات الإنستغرام للبراندات والمتاجر', desc: 'تغذية بصرية متناسقة، قصص تفاعلية يومية، ومسابقات تعزز ولاء العملاء للعلامة.', tag: '02. إنستغرام' },
      { title: 'صناعة الفيديوهات القصيرة واسعة الانتشار (Reels & TikTok)', desc: 'أفكار إبداعية تنتشر طبيعياً وتجلب آلاف المتابعين الجدد المهتمين بما تقدمه الشركة.', tag: '03. ريلز وتيك توك' },
      { title: 'الحملات الإخبارية والشراكات الرسمية', desc: 'تغطية الاتفاقيات وتكريمات الشركة وإطلاق الخدمات الجديدة بأسلوب صحفي راقٍ.', tag: '04. أخبار وعلاقات' },
      { title: 'إدارة السمعة الرقمية والأزمات', desc: 'رصد مستمر لانطباعات الجمهور والتعامل الاحترافي السريع مع أي ملاحظات للحفاظ على الصورة الذهنية.', tag: '05. سمعة ومراقبة' }
    ],
    problemEn: 'Posting sporadic Canva stock templates with generic hashtags generates zero engagement, damages brand perception, and produces zero qualified business leads.',
    problemAr: 'النشر غير المنتظم لتصاميم مكررة بدون خطة أو محتوى ذي قيمة يجعل حساباتك تبدو مهجورة ويفقدك فرصة التواصل مع آلاف الزبائن يومياً.',
    solutionEn: 'We engineer a cohesive, content-driven social presence: sharp visual aesthetics, thought leadership copywriting, and proactive audience interaction.',
    solutionAr: 'نبني لحساباتك حضوراً مؤثراً ومستمراً: تصاميم راقية، نصوص مدروسة، وتفاعل حقيقي يعزز مكانة شركتك ويجلب لك استفسارات مستمرة.',
    deliverablesEn: ['Monthly Content Calendar', 'Designed Carousel & Post Assets', 'Reels & TikTok Videos', 'Daily Community Management', 'Monthly Analytics & Growth Strategy Review'],
    deliverablesAr: ['جدول محتوى شهري معتمد مسبقاً', 'تصاميم جرافيكية وكاروسيل كاملة', 'فيديوهات ريلز وتيك توك ممنتجة وجاهزة', 'إدارة يومية للرسائل والاستفسارات', 'تقرير تحليلي شهري لمراجعة النتائج والنمو'],
    technologies: ['Figma', 'Adobe Creative Cloud', 'Meta Business Suite', 'LinkedIn Analytics', 'Sprout Social']
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 15. INFRASTRUCTURE: Domain Registration
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'domain-registration',
    titleEn: 'Domain Registration & DNS Configuration',
    titleAr: 'حجز النطاقات وإعداد سجلات DNS',
    taglineEn: 'Domain registration, clean DNS setup, and reliable connection to your website and business email.',
    taglineAr: 'تسجيل النطاقات وضبط إعدادات DNS وربطها بموقعك وبريدك الإلكتروني الرسمي بدقة.',
    descriptionEn: 'Domain registration and domain configuration services to help businesses establish a clean, dependable online identity with structured DNS records and SSL readiness.',
    descriptionAr: 'خدمات تسجيل النطاقات وضبط إعداداتها التقنية لمساعدة الشركات على تأسيس هويتها الرقمية عبر سجلات DNS منظمة وربط سليم بالاستضافة وشهادات الأمان.',
    accentColor: '#0EA5E9',
    badge: 'DOMAIN & DNS',
    category: 'web',
    iconName: 'Globe',
    timeline: '1 - 3 Days',
    whatsIncludedEn: [
      { title: 'Domain Availability & Registration', desc: 'Guidance on selecting clean brandable domain names and registering them properly under your ownership.' },
      { title: 'DNS Record Structuring', desc: 'Clean setup of A, AAAA, CNAME, TXT, and routing records without conflicting entries.' },
      { title: 'Website & Hosting Connection', desc: 'Connecting your domain cleanly to your web application or cloud hosting environment with SSL verification.' },
      { title: 'Email Authentication Records', desc: 'Configuring MX, SPF, and DKIM DNS entries so business email providers work reliably.' },
    ],
    whatsIncludedAr: [
      { title: 'اختيار وتسجيل اسم النطاق', desc: 'مساعدة في اختيار اسم نطاق مناسب لعلامتك التجارية وتسجيله باسم شركتك بالكامل.' },
      { title: 'تنظيم وضبط سجلات DNS', desc: 'إعداد سجلات A و CNAME و TXT بدقة دون أي تعارض في التوجيه.' },
      { title: 'ربط النطاق بالموقع والاستضافة', desc: 'توصيل النطاق مباشرة بالخادم أو المنصة السحابية مع تفعيل شهادة الأمان SSL.' },
      { title: 'تهيئة سجلات البريد الإلكتروني', desc: 'إعداد سجلات MX و SPF و DKIM لضمان عمل البريد الرسمي للشركة باستقرار.' },
    ],
    solutionsBuiltEn: [
      { title: 'Primary Brand Domain Setup', desc: 'Registering and linking your core .com or regional domain to production hosting.', tag: '01. REGISTRATION' },
      { title: 'Domain Migration & Redirects', desc: 'Safe domain transfers and clean redirects that avoid breaking existing links.', tag: '02. MIGRATION' },
      { title: 'DNS & Subdomain Management', desc: 'Structured subdomains for web apps, dashboards, and staging environments.', tag: '03. DNS SETUP' },
    ],
    solutionsBuiltAr: [
      { title: 'تأسيس النطاق الرئيسي للعلامة', desc: 'تسجيل وربط النطاق الأساسي ببيئة الإنتاج الخاصة بموقعك أو تطبيقك.', tag: '01. تسجيل نطاق' },
      { title: 'نقل النطاقات وإعادة التوجيه', desc: 'نقل آمن للنطاقات مع ضبط التوجيه الصحيح للحفاظ على الروابط الحالية.', tag: '02. نقل وتوجيه' },
      { title: 'إدارة النطاقات الفرعية و DNS', desc: 'تنظيم النطاقات الفرعية للتطبيقات ولوحات التحكم وبيئات الاختبار.', tag: '03. إدارة DNS' },
    ],
    problemEn: 'Misconfigured DNS records, unclear registrar ownership, and broken SSL handshakes frequently cause website downtime and undelivered business emails.',
    problemAr: 'أخطاء إعداد سجلات DNS أو فقدان ملكية النطاق تتسبب في توقف الموقع وتعطل البريد الإلكتروني الرسمي للشركة.',
    solutionEn: 'We organize registration ownership under your business and configure clean, verified DNS routing before launch.',
    solutionAr: 'نضمن ملكيتك الكاملة للنطاق ونضبط كافة سجلات التوجيه والأمان بطريقة موثقة ومنظمة قبل الإطلاق.',
    deliverablesEn: ['Registered Domain Configuration', 'Structured DNS Zone Records', 'Hosting & SSL Connection', 'Ownership & Transfer Checklist'],
    deliverablesAr: ['إعداد كامل للنطاق المسجل', 'سجلات DNS منظمة ومختبرة', 'ربط كامل بالاستضافة وشهادة SSL', 'توثيق بيانات الملكية والإدارة'],
    technologies: ['DNS', 'Cloudflare DNS', 'SSL / TLS', 'SPF / DKIM / DMARC']
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 16. CUSTOM SYSTEMS: Dashboards & Admin Panels
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'dashboards-admin-panels',
    titleEn: 'Dashboards & Admin Panels',
    titleAr: 'لوحات التحكم والأنظمة الإدارية',
    taglineEn: 'Custom administrative dashboards that help businesses manage operations, data, and workflows efficiently.',
    taglineAr: 'لوحات تحكم إدارية مخصصة تساعد الشركات على إدارة العمليات والبيانات وسير العمل بكفاءة.',
    descriptionEn: 'Purpose-built admin consoles, operational views, and reporting interfaces tailored around how your team actually reviews records, approves actions, and tracks metrics.',
    descriptionAr: 'لوحات تحكم مخصصة وواجهات تقارير وإدارة مصممة حول آلية عمل فريقك اليومية لمتابعة السجلات والموافقات والمؤشرات بوضوح وسرعة.',
    accentColor: '#0066FF',
    badge: 'ADMIN & OPS',
    category: 'system',
    iconName: 'Layout',
    timeline: '4 - 8 Weeks',
    whatsIncludedEn: [
      { title: 'Role-Based Access Control', desc: 'Clear permissions so team members only view and modify the records relevant to their role.' },
      { title: 'Operational Data Tables & Filters', desc: 'Fast search, sorting, status filtering, and clean record detail views.' },
      { title: 'Analytics & Reporting Views', desc: 'Readable charts, period summaries, and exportable CSV/PDF operational reports.' },
      { title: 'Responsive Clean UI Architecture', desc: 'Consistent TypeScript component interfaces built for daily desktop and tablet workflows.' },
    ],
    whatsIncludedAr: [
      { title: 'صلاحيات وصول حسب الدور الوظيفي', desc: 'تحكم دقيق في الصلاحيات بحيث يرى كل عضو في الفريق البيانات والمهام الخاصة به فقط.' },
      { title: 'جداول بيانات وفلاتر بحث سريعة', desc: 'بحث فوري، فرز، تصفية حسب الحالة، وعرض تفصيلي مريح لكل سجل.' },
      { title: 'شاشات التحليلات والتقارير', desc: 'رسوم بيانية واضحة وملخصات دورية مع إمكانية تصدير التقارير بصيغة CSV و PDF.' },
      { title: 'واجهات استخدام سريعة ومنظمة', desc: 'تصميم نظيف ومتجاوب بـ TypeScript مريح للاستخدام اليومي المستمر.' },
    ],
    solutionsBuiltEn: [
      { title: 'Internal Operations Admin Panels', desc: 'Centralized interfaces for managing users, requests, content, and service statuses.', tag: '01. ADMIN PANELS' },
      { title: 'Business Analytics Dashboards', desc: 'Clear metric views summarizing orders, inquiries, and operational trends.', tag: '02. ANALYTICS' },
      { title: 'Workflow & Approval Consoles', desc: 'Structured review queues with status transitions and activity logs.', tag: '03. WORKFLOWS' },
    ],
    solutionsBuiltAr: [
      { title: 'لوحات إدارة العمليات الداخلية', desc: 'واجهات مركزية لإدارة المستخدمين والطلبات والمحتوى وحالات الخدمة.', tag: '01. لوحات إدارية' },
      { title: 'لوحات تحليلات الأداء والبيانات', desc: 'عرض واضح للمؤشرات والطلبات والاتجاهات التشغيلية اليومية.', tag: '02. تحليلات' },
      { title: 'أنظمة المراجعة والاعتمادات', desc: 'قوائم مراجعة منظمة مع تتبع الحالات وسجل الإجراءات.', tag: '03. سير العمل' },
    ],
    problemEn: 'Managing business data across scattered spreadsheets makes tracking updates slow, error-prone, and difficult to delegate safely.',
    problemAr: 'إدارة بيانات العمل عبر ملفات متفرقة يجعل متابعة التحديثات بطيئاً وعرضة للأخطاء وصعب التفويض بأمان.',
    solutionEn: 'We build focused admin panels tailored to your exact workflows with clear permissions, clean tables, and fast search.',
    solutionAr: 'نصمم لوحة تحكم مخصصة تناسب خطوات عملك الفعلية بصلاحيات واضحة وجداول منظمة وبحث فوري.',
    deliverablesEn: ['Custom Admin Web App', 'Authentication & Permissions', 'Reporting & Export Views', 'Source Code & Documentation'],
    deliverablesAr: ['لوحة تحكم ويب مخصصة', 'نظام تسجيل الدخول والصلاحيات', 'واجهات التقارير والتصدير', 'الكود المصدري والتوثيق'],
    technologies: ['Next.js', 'TypeScript', 'React', 'PostgreSQL', 'Tailwind CSS']
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 17. CUSTOM SYSTEMS: CRM Systems
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'crm-systems',
    titleEn: 'Custom CRM Systems',
    titleAr: 'أنظمة إدارة علاقات العملاء (CRM)',
    taglineEn: 'Custom customer relationship management systems designed to organize leads, customers, sales, and business processes.',
    taglineAr: 'أنظمة إدارة علاقات عملاء مخصصة لتنظيم العملاء المحتملين والمبيعات وإجراءات العمل.',
    descriptionEn: 'Tailored CRM web applications built around your sales stages, follow-up reminders, customer records, and internal team workflows without bloated unused modules.',
    descriptionAr: 'أنظمة CRM مخصصة مبنية حول مراحل المبيعات الخاصة بشركتك، ومتابعة العملاء المحتملين، وسجل التواصل دون تعقيدات غير مستخدمة.',
    accentColor: '#2563EB',
    badge: 'CRM & SALES',
    category: 'system',
    iconName: 'Target',
    timeline: '5 - 10 Weeks',
    whatsIncludedEn: [
      { title: 'Lead & Inquiry Capture', desc: 'Structured intake pipelines connecting website forms directly into trackable lead records.' },
      { title: 'Visual Sales Pipeline Stages', desc: 'Clear deal stages customized to how your team qualifies, quotes, and closes clients.' },
      { title: 'Customer Profiles & Activity History', desc: 'Centralized notes, call logs, documents, and follow-up tasks per customer.' },
      { title: 'Team Assignments & Notifications', desc: 'Assign owners to leads, set follow-up deadlines, and avoid missed inquiries.' },
    ],
    whatsIncludedAr: [
      { title: 'تجميع العملاء المحتملين والطلبات', desc: 'ربط نماذج الموقع مباشرة لتسجيل كل طلب جديد كفرصة متابعة منظمة.' },
      { title: 'مسارات مبيعات مخصصة (Pipelines)', desc: 'مراحل بيع واضحة مصممة وفق خطوات الإقناع والتسعير والإغلاق لدى فريقك.' },
      { title: 'ملفات العملاء وسجل التواصل', desc: 'حفظ الملاحظات والمكالمات والمستندات ومهام المتابعة لكل عميل في مكان واحد.' },
      { title: 'توزيع المهام وتنبيهات المتابعة', desc: 'تعيين مسؤول لكل عميل مع تذكيرات بمواعيد المتابعة لضمان عدم ضياع أي فرصة.' },
    ],
    solutionsBuiltEn: [
      { title: 'Lead & Inquiry Management', desc: 'Track incoming inquiries from first contact through qualification and proposal.', tag: '01. LEADS' },
      { title: 'Customer & Account Directory', desc: 'Organized client profiles with service history and active contract details.', tag: '02. CUSTOMERS' },
      { title: 'Workflow & Follow-Up Automation', desc: 'Structured status updates and automated task assignments across stages.', tag: '03. AUTOMATION' },
    ],
    solutionsBuiltAr: [
      { title: 'إدارة العملاء المحتملين', desc: 'تتبع الاستفسارات منذ لحظة التواصل الأولى وحتى مرحلة العرض والإغلاق.', tag: '01. عملاء محتملون' },
      { title: 'دليل العملاء والحسابات', desc: 'ملفات منظمة للعملاء تشمل تاريخ الخدمات وتفاصيل التعاقد.', tag: '02. إدارة العملاء' },
      { title: 'أتمتة المتابعات وسير العمل', desc: 'تحديثات تلقائية للحالات وتوزيع مهام المتابعة بين مراحل البيع.', tag: '03. أتمتة المبيعات' },
    ],
    problemEn: 'Generic CRM tools often require forcing your sales process into rigid templates while paying recurring per-seat fees for features your team never uses.',
    problemAr: 'الأنظمة الجاهزة تفرض خطوات معقدة لا تطابق أسلوب بيعك وتكلفك رسوماً متكررة مقابل ميزات لا يستخدمها فريقك.',
    solutionEn: 'We build a streamlined CRM tailored directly to your pipeline stages, lead forms, and follow-up process.',
    solutionAr: 'نطور لك نظام CRM مبسط ومخصص يطابق مراحل عملك ويرتبط مباشرة بنماذج طلبات العملاء.',
    deliverablesEn: ['Custom CRM Web Application', 'Pipeline & Lead Views', 'Role-Based Team Access', 'API & Form Integration'],
    deliverablesAr: ['تطبيق ويب مخصص لإدارة العملاء', 'لوحات مسارات المبيعات والفرص', 'صلاحيات المستخدمين والفرق', 'ربط نماذج الموقع والواجهات البرمجية'],
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'REST APIs', 'Tailwind CSS']
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 18. CUSTOM SYSTEMS: SaaS Development
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: 'saas-development',
    titleEn: 'SaaS Product Development',
    titleAr: 'تطوير منصات SaaS السحابية',
    taglineEn: 'Custom Software-as-a-Service platforms designed around specific business needs and scalable product architectures.',
    taglineAr: 'بناء منصات برمجية كخدمة (SaaS) مصممة حول احتياجات العمل ببنية قابلة للتوسع.',
    descriptionEn: 'Full-stack architecture and product engineering for subscription web platforms, multi-tenant workspaces, user onboarding, and billing-ready SaaS foundations.',
    descriptionAr: 'تطوير كامل لمنصات الويب السحابية بنظام الاشتراكات مع فصل مساحات العمل وتجربة تسجيل مستخدمين واضحة وبنية تقنية جاهزة للنمو.',
    accentColor: '#0066FF',
    badge: 'SAAS ARCHITECTURE',
    category: 'system',
    iconName: 'Cpu',
    timeline: '6 - 14 Weeks',
    whatsIncludedEn: [
      { title: 'Multi-Tenant Data Separation', desc: 'Clean workspace isolation ensuring each organization accesses only its own records.' },
      { title: 'Authentication & Workspace Onboarding', desc: 'Structured user sign-up, team invitations, and workspace role permissions.' },
      { title: 'Subscription & Plan Readiness', desc: 'Clean plan tiers, usage limits, and payment webhook architecture.' },
      { title: 'Maintainable Full-Stack Codebase', desc: 'Modular TypeScript frontend and validated API routes designed for iterative product releases.' },
    ],
    whatsIncludedAr: [
      { title: 'فصل بيانات المشتركين (Multi-Tenant)', desc: 'بنية منظمة تضمن عزل بيانات كل شركة أو حساب مستخدم بأمان تام.' },
      { title: 'تسجيل المستخدمين وإدارة مساحات العمل', desc: 'تجربة دخول واضحة مع دعوة أعضاء الفريق وتحديد صلاحيات كل مستخدم.' },
      { title: 'جاهزية خطط الاشتراكات والدفع', desc: 'هيكلة الباقات وحدود الاستخدام والربط البرمجي مع بوابات الدفع.' },
      { title: 'كود برمجي قابل للتوسع والصيانة', desc: 'بنية منظمة بـ TypeScript وواجهات API محققة لتسهيل إضافة الميزات مستقبلاً.' },
    ],
    solutionsBuiltEn: [
      { title: 'B2B SaaS Web Platforms', desc: 'Workspace-oriented software products built for business teams and recurring users.', tag: '01. SAAS PLATFORMS' },
      { title: 'Subscription Web Applications', desc: 'Tiered feature access with customer account portals and plan controls.', tag: '02. SUBSCRIPTIONS' },
      { title: 'Custom Web Applications', desc: 'Tailored browser software delivering core product value cleanly from MVP onward.', tag: '03. CUSTOM WEB APPS' },
    ],
    solutionsBuiltAr: [
      { title: 'منصات SaaS للأعمال والشركات', desc: 'تطبيقات سحابية بمساحات عمل منظمة لخدمة الفرق والشركات.', tag: '01. منصات SaaS' },
      { title: 'تطبيقات نظام الاشتراكات', desc: 'إدارة الباقات والميزات وبوابة حساب المشترك بوضوح.', tag: '02. اشتراكات' },
      { title: 'تطبيقات ويب مخصصة', desc: 'بناء المنتج الرقمي الأساسي بدءاً من النسخة الأولية MVP وحتى التوسع.', tag: '03. تطبيقات ويب' },
    ],
    problemEn: 'Launching a SaaS product on brittle prototypes leads to security gaps, mixed tenant data, and costly rewrites when real users arrive.',
    problemAr: 'إطلاق منتج SaaS على نماذج هشة يؤدي إلى مشاكل في عزل البيانات وصعوبة التطوير لاحقاً عند انضمام مستخدمين فعليين.',
    solutionEn: 'We structure clean workspace boundaries, validated API contracts, and responsive product UI from day one.',
    solutionAr: 'نبني بنية نظيفة تفصل بيانات المستخدمين بواجهات برمجية محمية وتجربة استخدام سريعة منذ اليوم الأول.',
    deliverablesEn: ['Multi-Tenant Web Application', 'Auth & Role Permissions', 'Validated REST APIs', 'Clean Source Repository'],
    deliverablesAr: ['منصة ويب متعددة المستخدمين', 'نظام الحسابات والصلاحيات', 'واجهات API موثقة ومحمية', 'مستودع الكود المصدري المنظم'],
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Node.js', 'Tailwind CSS']
  }
];

export const projectsData: ProjectItem[] = [
  {
    slug: 'quantum-capital-fintech',
    titleEn: 'Quantum Capital — Financial Intelligence Platform',
    titleAr: 'كوانتوم كابيتال — منصة التحليل المالي الذكي',
    clientEn: 'Quantum Holdings Ltd',
    clientAr: 'كوانتوم القابضة للخدمات المالية',
    category: 'web-app',
    categoryLabelEn: 'Fintech & Web Platform',
    categoryLabelAr: 'تطبيق مالي وحوسبة سحابية',
    year: '2025',
    image: '/assets/images/project_fintech_portal_1793388646235.jpg',
    challengeEn: 'Managing high-frequency institutional asset portfolios through disconnected spreadsheets caused manual calculation latency and presentation friction during client board meetings.',
    challengeAr: 'إدارة محافظ استثمارية ضخمة عبر جداول بيانات متفرقة كان يسبب بطئاً في الحسابات وضعفاً في عرض البيانات أمام مجالس الإدارة.',
    strategyEn: 'We designed a unified, dark-theme institutional platform delivering real-time portfolio telemetry, automated risk modeling, and instant exportable PDF reports.',
    strategyAr: 'صممنا منصة استثمارية موحدة بنمط داكن عصري تعرض مؤشرات الأداء الحية، ونماذج إدارة المخاطر، مع تقارير فورية عالية الاحترافية.',
    architectureEn: 'Built with Next.js 15 App Router, React Server Components for rapid cold starts, and WebSocket pipelines delivering sub-50ms market rate sync.',
    architectureAr: 'تم البناء باستخدام معمارية Next.js المتقدمة ومكونات الخادم لسرعة التشغيل، مع خطوط WebSocket لتحديث الأسعار في أقل من 50 جزء من الثانية.',
    impactMetrics: [
      { labelEn: 'Average Load Speed', labelAr: 'سرعة التحميل', value: '0.38s' },
      { labelEn: 'Client AUM Tracked', labelAr: 'حجم الأصول المدارة', value: '$1.4B+' },
      { labelEn: 'Core Web Vitals', labelAr: 'مؤشر جودة الويب', value: '99/100' }
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'WebSockets', 'Motion'],
    featured: true
  },
  {
    slug: 'archipelago-luxury-commerce',
    titleEn: 'Archipelago — Luxury Living & Architecture Store',
    titleAr: 'أرخبيل — متجر الأثاث المعماري والفاخر',
    clientEn: 'Archipelago Design Group',
    clientAr: 'مجموعة أرخبيل للتصميم الداخلي',
    category: 'ecommerce',
    categoryLabelEn: 'Headless E-commerce',
    categoryLabelAr: 'متجر إلكتروني فاخر',
    year: '2025',
    image: '/assets/images/project_ecommerce_luxury_1793388646017.jpg',
    challengeEn: 'The client needed an editorial luxury shopping experience reflecting high-ticket bespoke furniture, requiring zero visual clutter and instant worldwide checkout.',
    challengeAr: 'احتاج العميل إلى تجربة تسوق تحاكي مجلات الفن المعماري لبيع قطع أثاث راقية دون أي فوضى بصرية وبشراء عالمي فوري.',
    strategyEn: 'Constructed an architectural grid layout with generous negative space, high-resolution progressive image delivery, and a seamless sliding drawer checkout.',
    strategyAr: 'بنينا تخطيطاً هندسياً مريحاً مع مساحات بيضاء متوازنة، وتحميل تدريجي فائق الذكاء للصور، وعملية دفع سريعة بدون مغادرة الصفحة.',
    architectureEn: 'Headless storefront powered by Next.js and Shopify Storefront GraphQL API, cached edge routing, and automated WebP/AVIF generation.',
    architectureAr: 'واجهة متجر حديثة مبنية على Next.js مربوطة بـ GraphQL API، مع توزيع سحابي ذكي وتوليد تلقائي لصيغ الصور الحديثة.',
    impactMetrics: [
      { labelEn: 'Cart Completion Rate', labelAr: 'إتمام الشراء', value: '+42%' },
      { labelEn: 'Mobile Bounce Rate', labelAr: 'انخفاض الارتداد', value: '-35%' },
      { labelEn: 'Average Order Value', labelAr: 'متوسط قيمة الطلب', value: '$3,850' }
    ],
    techStack: ['Next.js', 'GraphQL', 'Shopify Storefront', 'Tailwind CSS', 'Framer Motion'],
    featured: true
  },
  {
    slug: 'aether-ai-systems-platform',
    titleEn: 'Aether Systems — Enterprise AI Distributed Console',
    titleAr: 'أنظمة إيثر — منصة الذكاء الاصطناعي المؤسسية',
    clientEn: 'Aether Technologies Inc',
    clientAr: 'شركة إيثر للتكنولوجيا المتقدمة',
    category: 'web-app',
    categoryLabelEn: 'Cloud Infrastructure & AI',
    categoryLabelAr: 'بنية سحابية وذكاء اصطناعي',
    year: '2026',
    image: '/assets/images/project_ai_platform_1793388647406.jpg',
    challengeEn: 'Visualizing thousands of concurrent AI inference cluster nodes and memory quotas without browser tab sluggishness or UI freeze.',
    challengeAr: 'تصور آلاف العقد الحوسبية للذكاء الاصطناعي ومعدلات استهلاك الذاكرة في واجهة تفاعلية واحدة دون أي بطء أو تجميد في المتصفح.',
    strategyEn: 'Engineered an interactive GPU-accelerated canvas topology map with virtualized data lists, allowing operators to trace latency bottlenecks in real time.',
    strategyAr: 'طورنا خريطة شبكية تفاعلية معتمدة على تسريع كرت الشاشة مع قوائم افتراضية ذكية تتيح لمهندسي النظام فحص الاختناقات فورياً.',
    architectureEn: 'React 19, WebGL Canvas rendering, Server-Sent Events (SSE) telemetry stream, and strict TypeScript domain models.',
    architectureAr: 'تطبيق معتمد على تقنيات WebGL و Server-Sent Events لبث البيانات المباشرة وبنية برمجية صارمة بلغة TypeScript.',
    impactMetrics: [
      { labelEn: 'Telemetry Latency', labelAr: 'زمن استجابة البث', value: '14ms' },
      { labelEn: 'Active Model Nodes', labelAr: 'العقد المراقبة', value: '12,000+' },
      { labelEn: 'Crash Frequency', labelAr: 'معدل استقرار النظام', value: '99.99%' }
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'WebGL', 'SSE Streaming'],
    featured: true
  },
  {
    slug: 'apex-automotive-hypercar',
    titleEn: 'Apex Dynamics — Next-Gen Vehicle Studio',
    titleAr: 'أبيكس ديناميكس — استوديو المركبات والمحاكاة المستقبلية',
    clientEn: 'Apex Mobility Corp',
    clientAr: 'شركة أبيكس لصناعة المركبات الكهربائية',
    category: 'brand',
    categoryLabelEn: 'Automotive & 3D Web',
    categoryLabelAr: 'سيارات رقمية وعروض ثلاثية الأبعاد',
    year: '2026',
    image: '/assets/aistudio/WhatsApp_Image_2026-03-04_at_1.17.02_PM_9b64477c.jpeg',
    challengeEn: 'Allowing prospective buyers to configure aerodynamics, rims, and interior finishes in high-fidelity 60 FPS real-time rendering inside mobile browsers.',
    challengeAr: 'تمكين المشترين من تخصيص الديناميكا الهوائية والجنوط والفرش الداخلي بمحاكاة بصرية فائقة الدقة 60 إطار في الثانية على الهواتف.',
    strategyEn: 'Constructed an optimized 3D WebGL pipeline with progressive texture LOD streaming and tactile touch gestures.',
    strategyAr: 'بنينا خط معالجة ثلاثي الأبعاد مع تحميل تدريجي ذكي للمواد وخامات الإضاءة وانسيابية كاملة مع اللمس.',
    architectureEn: 'Next.js 15, Three.js WebGL canvas, progressive texture compression, and physics-based touch gesture handling.',
    architectureAr: 'معمارية متقدمة مبنية على Next.js وThree.js مع ضغط تدريجي للصور ثلاثية الأبعاد ومعالجة سلسة لحركات اللمس.',
    impactMetrics: [
      { labelEn: 'Interactive Config Time', labelAr: 'متوسط وقت التفاعل', value: '4m 32s' },
      { labelEn: 'Pre-order Conversions', labelAr: 'نسبة الحجوزات المسبقة', value: '+68%' },
      { labelEn: 'Frame Rate on Mobile', labelAr: 'معدل الإطارات بالهاتف', value: '60 FPS' }
    ],
    techStack: ['Next.js', 'WebGL', 'Three.js', 'Tailwind CSS', 'Motion'],
    featured: true
  },
  {
    slug: 'helios-health-telemetry',
    titleEn: 'Helios Health — Real-time Clinical Telemetry',
    titleAr: 'هيليوس هيلث — منصة الرعاية الطبية والمراقبة السريرية',
    clientEn: 'Helios Medical Networks',
    clientAr: 'شبكة هيليوس للرعاية الطبية والسريرية',
    category: 'web-app',
    categoryLabelEn: 'HealthTech & Bio-Analytics',
    categoryLabelAr: 'تكنولوجيا طبية وتحليلات حيوية',
    year: '2025',
    image: '/assets/aistudio/WhatsApp_Image_2026-04-29_at_11.12.04_PM__3___1__94df1c69.jpeg',
    challengeEn: 'ICU doctors and specialists struggled with fragmented monitoring software unable to synthesize multi-parameter patient vital signs into clear predictive alerts.',
    challengeAr: 'معاناة الفرق الطبية في العناية المركزة من تشتت البرمجيات القديمة وصعوبة قراءة المؤشرات الحيوية المتعددة بسرعة وأمان.',
    strategyEn: 'Engineered a mission-critical web dashboard featuring instant color-coded priority alerts, zero visual noise, and encrypted HL7/FHIR health data integration.',
    strategyAr: 'طورنا لوحة تحكم طبية موحدة ذات تنبيهات لونية واضحة ومستويات أمان فائقة وتوافق تام مع بروتوكولات البيانات الصحية العالمية.',
    architectureEn: 'React 19, strict TypeScript domain models, WebSockets for sub-50ms vital updates, and HIPAA/FHIR-compliant data pipelines.',
    architectureAr: 'تطبيق فائق الأمان مبني بلغة TypeScript وخطوط WebSocket لبث المؤشرات الحيوية فورياً وفق أعلى المعايير الطبية الدولية.',
    impactMetrics: [
      { labelEn: 'Emergency Response Time', labelAr: 'سرعة الاستجابة للطوارئ', value: '-48%' },
      { labelEn: 'Clinician Satisfaction', labelAr: 'رضا الكوادر الطبية', value: '98%' },
      { labelEn: 'Uptime SLA', labelAr: 'استقرار المنصة', value: '99.999%' }
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'WebSockets'],
    featured: true
  },
  {
    slug: 'sentinel-cyber-defense',
    titleEn: 'Sentinel Zero — AI Autonomous Security Suite',
    titleAr: 'سنتينل زيرو — منظومة الأمان السيبراني المستقلة',
    clientEn: 'Sentinel Cyber Systems',
    clientAr: 'مؤسسة سنتينل للحلول السيبرانية',
    category: 'web-app',
    categoryLabelEn: 'Cybersecurity SaaS',
    categoryLabelAr: 'منصة أمن سيبراني مؤسسية',
    year: '2026',
    image: '/assets/aistudio/WhatsApp_Image_2026-03-04_at_1.17.02_PM__1__40339435.jpeg',
    challengeEn: 'SOC analysts experienced alert fatigue from millions of raw log entries with slow cross-correlation query engines.',
    challengeAr: 'إرهاق محللي الأمن السيبراني بسبب ملايين التنبيهات غير المفلترة وبطء محركات البحث في سجلات البيانات الضخمة.',
    strategyEn: 'Architected a dark terminal-inspired cybersecurity cockpit that classifies threat vectors with animated graph diagrams and instant zero-trust rules enforcement.',
    strategyAr: 'صممنا غرفة عمليات سيبرانية بتصميم مظلم فائق الوضوح يعرض مسارات الهجمات عبر رسوم بيانية حية مع استجابة دفاعية تلقائية.',
    architectureEn: 'Next.js App Router, D3.js animated force-directed graph renderer, and automated zero-trust rule compilation.',
    architectureAr: 'منظومة تفاعلية معتمدة على محركات D3.js لتمثيل شبكات الهجمات مع إمكانية تفعيل بروتوكولات العزل التلقائي.',
    impactMetrics: [
      { labelEn: 'Mean Time to Detect (MTTD)', labelAr: 'وقت كشف التهديدات', value: '1.2s' },
      { labelEn: 'Log Ingestion Rate', labelAr: 'معدل معالجة السجلات', value: '250k/sec' },
      { labelEn: 'False Positive Drop', labelAr: 'خفض الإنذارات الخاطئة', value: '-82%' }
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'D3.js', 'FastAPI'],
    featured: false
  },
  {
    slug: 'solaris-clean-energy',
    titleEn: 'Solaris Grid — Smart Renewable Energy Infrastructure',
    titleAr: 'سولاريس جريد — شبكة إدارة الطاقة المتجددة الذكية',
    clientEn: 'Solaris Energy Group',
    clientAr: 'مجموعة سولاريس للطاقة الشمسية والرياح',
    category: 'brand',
    categoryLabelEn: 'CleanTech & IoT Architecture',
    categoryLabelAr: 'بنية تحتية للطاقة وإنترنت الأشياء',
    year: '2025',
    image: '/assets/aistudio/WhatsApp_Image_2026-10-28_at_12.21.23_PM_b1fe8c49.jpeg',
    challengeEn: 'Aggregating decentralized solar farm telemetry across 14 geographic zones into actionable load-balancing algorithms.',
    challengeAr: 'تجميع بيانات محطات الطاقة الشمسية الموزعة عبر 14 منطقة جغرافية في خوارزميات توزيع أحمال فورية ودقيقة.',
    strategyEn: 'Built a geospatial live map displaying kilowatt generation, battery reserves, and predictive weather forecasting overlays.',
    strategyAr: 'بنينا خريطة جغرافية حية تعرض الطاقة المنتجة واحتياطيات البطاريات مع توقعات الطقس وتوقعات الاستهلاك السحابية.',
    architectureEn: 'Mapbox GL Vector Tiles, real-time IoT MQTT ingestion pipeline, and predictive solar yield calculations.',
    architectureAr: 'خرائط متجهة ذكية مربوطة بقنوات إنترنت الأشياء المباشرة لجدولة الطاقة النظيفة والتنبؤ بالإنتاجية بدقة.',
    impactMetrics: [
      { labelEn: 'Grid Efficiency Gain', labelAr: 'زيادة كفاءة الشبكة', value: '+19.4%' },
      { labelEn: 'CO2 Offset Tracked', labelAr: 'انبعاثات تم توفيرها', value: '420k Tons' },
      { labelEn: 'Asset Reliability', labelAr: 'موثوقية المحطات', value: '99.8%' }
    ],
    techStack: ['Next.js', 'Mapbox GL', 'Tailwind CSS', 'WebSockets', 'PostgreSQL'],
    featured: false
  },
  {
    slug: 'lumina-spatial-media',
    titleEn: 'Lumina Spatial — Ultra-HD Immersive Media Hub',
    titleAr: 'لومينا سبيشال — منصة البث الإعلامي التفاعلي فائق الدقة',
    clientEn: 'Lumina Global Studios',
    clientAr: 'استوديوهات لومينا العالمية للإنتاج',
    category: 'web-app',
    categoryLabelEn: 'Media & Spatial Streaming',
    categoryLabelAr: 'بث محتوى مرئي وتقنيات مكانية',
    year: '2026',
    image: '/assets/aistudio/WhatsApp_Image_2026-03-04_at_1.17.02_PM__2__21b5e997.jpeg',
    challengeEn: 'Delivering 4K HDR interactive video with variable audio stems without stuttering across fluctuating mobile bandwidths.',
    challengeAr: 'بث مقاطع فيديو تفاعلية فائقة الدقة 4K مع مسارات صوتية متعددة بدون أي تقطيع عبر شبكات الهواتف المتغيرة.',
    strategyEn: 'Engineered an adaptive HLS video player with hardware-accelerated shaders and dynamic chapter scrubbing.',
    strategyAr: 'طورنا مشغل وسائط تفاعلي ذكي يغير الجودة لحظياً مع تسريع عتادي ودعم كامل للتنقل بين الفصول.',
    architectureEn: 'Custom HLS.js adaptive player, WebAudio multi-track mix engine, and global edge CDN token authentication.',
    architectureAr: 'مشغل وسائط فائق السرعة يدعم تبديل دقة البث تلقائياً مع معالجة صوتية متقدمة وتأمين عالمي على حافة الشبكة.',
    impactMetrics: [
      { labelEn: 'Buffer Rate', labelAr: 'معدل التوقف والانتظار', value: '0.04%' },
      { labelEn: 'Watch Time per Session', labelAr: 'متوسط وقت المشاهدة', value: '28 Min' },
      { labelEn: 'Global Edge PoPs', labelAr: 'نقاط التوزيع العالمية', value: '310+' }
    ],
    techStack: ['Next.js', 'HLS.js', 'WebAudio API', 'Tailwind CSS', 'Motion'],
    featured: false
  },
  {
    slug: 'orion-proptech-estates',
    titleEn: 'Orion Living — Spatial Real Estate & Virtual Tours',
    titleAr: 'أوريون ليفينج — المنصة العقارية الذكية والجولات المكانية',
    clientEn: 'Orion Prime Properties',
    clientAr: 'أوريون العقارية للمشاريع الفاخرة',
    category: 'ecommerce',
    categoryLabelEn: 'PropTech & Virtual Tours',
    categoryLabelAr: 'عقارات ذكية وجولات افتراضية',
    year: '2025',
    image: '/assets/aistudio/WhatsApp_Image_2026-04-29_at_11.12.08_PM__2__e6d9a2fc.jpeg',
    challengeEn: 'High-net-worth international clients needed to tour $10M+ properties with realistic light simulation without physical travel.',
    challengeAr: 'احتاج المستثمرون الدوليون إلى معاينة عقارات فاخرة بملايين الدولارات بجولات افتراضية تحاكي الإضاءة الطبيعية دون الحاجة للسفر.',
    strategyEn: 'Delivered an interactive 360 photosphere viewer synced with architectural blueprints and direct private agent WhatsApp booking.',
    strategyAr: 'بنينا مستعرض جولات 360 بانورامي متزامن مع المخططات المعمارية وحجز فوري لمكالمات المعاينة الخاصة.',
    architectureEn: 'Equirectangular WebGL panorama engine, architectural blueprint overlay sync, and WhatsApp CRM webhook integration.',
    architectureAr: 'محرك جولات بانورامية 360 درجة متزامن مع المخططات المعمارية ومربوط فورياً بنظام إدارة حجوزات العملاء.',
    impactMetrics: [
      { labelEn: 'International Sales Close', labelAr: 'صفقات المشترين الدوليين', value: '+74%' },
      { labelEn: 'Tour Engagement', labelAr: 'تفاعل الجولة الافتراضية', value: '6m 15s' },
      { labelEn: 'Listing Inquiries', labelAr: 'استفسارات المشترين', value: '3.4x' }
    ],
    techStack: ['Next.js', 'Panorama WebGL', 'Tailwind CSS', 'PostgreSQL'],
    featured: false
  },
  {
    slug: 'axon-edtech-academy',
    titleEn: 'Axon Academy — Cognitive Adaptive Learning Ecosystem',
    titleAr: 'أكسون أكاديمي — منظومة التعليم التكيفي الموجه بالذكاء الاصطناعي',
    clientEn: 'Axon Global Education',
    clientAr: 'مؤسسة أكسون للتعليم الذكي',
    category: 'web-app',
    categoryLabelEn: 'EdTech & Gamified LMS',
    categoryLabelAr: 'منصة تعليمية ذكية وتدريب تفاعلي',
    year: '2026',
    image: '/assets/images/hero_kinetic_interface_1793388644528.jpg',
    challengeEn: 'Online students suffered from low course completion rates (under 12%) caused by linear, static textbook video playlists.',
    challengeAr: 'انخفاض معدلات إتمام الدورات التدريبية عبر الإنترنت إلى أقل من 12% بسبب الفيديوهات الطويلة والجمود التفاعلي.',
    strategyEn: 'Implemented a personalized skill tree roadmap with gamified micro-challenges, automated code reviews, and instant interactive quizzes.',
    strategyAr: 'صممنا خريطة مهارات تفاعلية تتكيف مع مستوى كل متعلم مع اختبارات برمجية حية وتحديات تفاعلية مشوقة.',
    architectureEn: 'Next.js 15 Server Actions, interactive WebAssembly sandbox for live code execution, and adaptive spaced-repetition algorithms.',
    architectureAr: 'بيئة برمجية تفاعلية تعتمد على WebAssembly لتشغيل الكود لحظياً مع خوارزميات تكرار متباعد ذكية لتثبيت المعرفة.',
    impactMetrics: [
      { labelEn: 'Course Completion Rate', labelAr: 'نسبة إتمام المسارات', value: '78.5%' },
      { labelEn: 'Active Daily Learners', labelAr: 'المتعلمون النشطون يومياً', value: '85,000+' },
      { labelEn: 'Knowledge Retention', labelAr: 'ثبات المعلومات', value: '+62%' }
    ],
    techStack: ['Next.js', 'React 19', 'Tailwind CSS', 'PostgreSQL', 'Motion'],
    featured: false
  }
];

export const processStages: ProcessStage[] = [
  {
    step: '01',
    titleEn: 'Discover & Align',
    titleAr: 'الاكتشاف وتحديد الأهداف',
    summaryEn: 'Deep-dive into business goals, audience psychology, competitive landscape, and technical constraints.',
    summaryAr: 'دراسة متعمقة لأهداف عملك التجاري، نفسية الجمهور المستهدف، تحليل المنافسين، والقيود التقنية.',
    detailsEn: [
      'Stakeholder interviews and business model analysis',
      'Target persona identification and user journey mapping',
      'Competitor audit and positioning differentiation',
      'Technical feasibility and stack selection'
    ],
    detailsAr: [
      'جلسات عمل مكثفة مع أصحاب القرار لفهم الرؤية بدقة',
      'تحديد شخصيات العملاء المستهدفين ورسم رحلتهم',
      'تحليل المنافسين في السوق وتحديد نقاط التميز التنافسي',
      'دراسة الجدوى التقنية واختيار أفضل التقنيات المناسبة'
    ],
    deliverableEn: 'Product Strategy & Requirements Specification',
    deliverableAr: 'وثيقة استراتيجية المنتج والمواصفات الفنية المعتمدة'
  },
  {
    step: '02',
    titleEn: 'Strategize & Architect',
    titleAr: 'التخطيط والمعمارية البرمجية',
    summaryEn: 'Formulating the sitemap, information flow, database schema, and component taxonomy.',
    summaryAr: 'بناء خريطة الموقع، تسلسل تدفق البيانات، مخطط قواعد البيانات، وهيكلية المكونات البرمجية.',
    detailsEn: [
      'Sitemap and content hierarchy modeling',
      'Data models and API contract specifications',
      'Security policies and access control planning',
      'Core Web Vitals performance benchmarks plan'
    ],
    detailsAr: [
      'بناء خريطة الموقع الكاملة وهيكلية المحتوى',
      'تصميم نماذج قواعد البيانات وعقود واجهات API',
      'تخطيط معايير الأمان وإدارة الصلاحيات بدقة',
      'تحديد مستهدفات سرعة التصفح وتجربة المستخدم'
    ],
    deliverableEn: 'Information Architecture Blueprint & Tech Spec',
    deliverableAr: 'مخطط هندسة المعلومات والمواصفات المعمارية'
  },
  {
    step: '03',
    titleEn: 'UI/UX Design & Prototyping',
    titleAr: 'تصميم الواجهات والنماذج التفاعلية',
    summaryEn: 'Crafting editorial typography, high-contrast layouts, custom micro-interactions, and responsive design systems.',
    summaryAr: 'ابتكار هوية بصرية متميزة مع طباعة سويسرية راقية وتفاعلات ناعمة وأنظمة تصميم متكاملة.',
    detailsEn: [
      'Wireframing key interaction flows',
      'High-fidelity visual design across all device breakpoints',
      'Interactive Figma prototypes with realistic content',
      'Design tokens and asset preparation'
    ],
    detailsAr: [
      'رسم المخططات الهيكلية لمسارات الاستخدام الرئيسية',
      'تصميم الواجهات بجميع الشاشات وأحجام الهواتف والحواسيب',
      'بناء نموذج أولي تفاعلي يحاكي المنتج الحقيقي',
      'تجهيز مكتبة الرموز التصميمية ومخرجات الأيقونات والصور'
    ],
    deliverableEn: 'Comprehensive Design System & Clickable Prototype',
    deliverableAr: 'نظام تصميم شامل ونموذج أولي قابل للتجربة الكاملة'
  },
  {
    step: '04',
    titleEn: 'Engineering & Development',
    titleAr: 'الهندسة البرمجية والتطوير',
    summaryEn: 'Writing pristine, strictly typed TypeScript code with modular Server Components and zero bloat.',
    summaryAr: 'كتابة كود برمجي نقي وقوي بلغة TypeScript مع معمارية Next.js المعاصرة وبدون أي إضافات تثقل الموقع.',
    detailsEn: [
      'Component-driven frontend architecture with Next.js',
      'Tailwind CSS styling and responsive grid discipline',
      'Fluid motion and micro-interaction implementation',
      'API endpoints and database integration'
    ],
    detailsAr: [
      'بناء واجهات برمجية قائمة على المكونات المعيارية',
      'تنسيقات Tailwind CSS الدقيقة والتجاوب مع جميع المقاسات',
      'تنفيذ الأنيميشن السلس والحركات التفاعلية الراقية',
      'برمجة نقاط الاتصال الخلفية وربط قواعد البيانات'
    ],
    deliverableEn: 'Full-Stack Production Repository & Staging Deployment',
    deliverableAr: 'مستودع الكود الإنتاجي وبيئة المعاينة الحية'
  },
  {
    step: '05',
    titleEn: 'Validation & QA Testing',
    titleAr: 'الاختبار الدقيق وضمان الجودة',
    summaryEn: 'Rigorous cross-browser verification, mobile responsiveness tests, accessibility checks, and performance audits.',
    summaryAr: 'فحص شامل عبر كافة المتصفحات، اختبارات شاشات الجوال، معايير إمكانية الوصول، واختبارات الضغط والسرعة.',
    detailsEn: [
      'Multi-device responsive testing across iOS, Android, and Desktop',
      'WCAG 2.2 AA accessibility verification',
      'Core Web Vitals optimization (LCP, CLS, INP)',
      'Security headers, forms validation, and edge case testing'
    ],
    detailsAr: [
      'فحص التوافق عبر كافة الأجهزة (iOS، Android، Windows، Mac)',
      'التحقق من معايير سهولة الاستخدام وإمكانية الوصول WCAG',
      'اختبارات السرعة ومؤشرات الويب الأساسية Core Web Vitals',
      'حماية النماذج ضد الإسبام والتحقق من حالات الخطأ المتوقعة'
    ],
    deliverableEn: 'QA Sign-off Report & Lighthouse 95+ Audit',
    deliverableAr: 'تقرير اعتماد الجودة واختبارات Lighthouse بدرجة 95+'
  },
  {
    step: '06',
    titleEn: 'Launch & Continuous Evolution',
    titleAr: 'الإطلاق الرسمي والتطوير المستمر',
    summaryEn: 'Zero-downtime deployment, DNS configuration, search engine indexing, and long-term partnership.',
    summaryAr: 'إطلاق سلس بدون أي انقطاع، ضبط خوادم النطاق والبريد، أرشفة Google الفورية، ودعم فني استراتيجي.',
    detailsEn: [
      'Global CDN edge deployment and custom domain setup',
      'Google Search Console and XML sitemap submission',
      'Real-time uptime monitoring and crash alerting',
      'Ongoing feature roadmap and maintenance sprints'
    ],
    detailsAr: [
      'النشر على شبكات التوزيع السحابي العالمية وربط الدومين',
      'إرسال خريطة الموقع لمحرك بحث Google وتفعيل الأرشفة',
      'مراقبة استقرار الخادم وتنبيهات الأمان على مدار الساعة',
      'خطة تطوير الميزات اللاحقة والتحديثات المستمرة'
    ],
    deliverableEn: 'Live Production Website & Comprehensive Handover Guide',
    deliverableAr: 'الموقع الحي على الإنترنت ودليل التسليم والتشغيل الكامل'
  }
];

export const articlesData: ArticleItem[] = [
  {
    slug: 'nextjs-15-performance-architecture',
    titleEn: 'Architecting for Sub-Second Web Performance in 2026',
    titleAr: 'هندسة مواقع الويب لسرعة تحميل في أجزاء من الثانية في عام 2026',
    excerptEn: 'How we achieve consistent sub-500ms Largest Contentful Paint (LCP) times using modern React Server Components, fine-grained caching, and edge asset distribution.',
    excerptAr: 'كيف نحقق زمناً قياسياً في تحميل صفحات الويب بأقل من نصف ثانية بالاعتماد على مكونات الخادم والتخزين السحابي الذكي.',
    contentEn: `Achieving exceptional web performance is no longer an optional optimization; it is a foundational product requirement. Modern consumers abandon experiences that hitch, lag, or shift layout during rendering.

### The Problem With Client-Side Bloat
Traditional single-page architectures front-load megabytes of JavaScript before the user sees interactive content. In contrast, leveraging React Server Components allows us to compute data representations on high-performance edge runners, transmitting only minimal HTML and surgical interactivity to the client device.

### The Three Pillars of Modern Speed
1. **Server-First Composition**: Keep data-heavy operations close to the database.
2. **Asset Streaming & Zero Layout Shift**: Explicit aspect ratios and prioritized image loading prevent jarring reflows.
3. **Edge-Level Caching**: Serving static assets directly from regions geographically closest to your visitor.

By strictly adhering to these engineering disciplines, your digital platform communicates effortless authority and commands superior conversion rates.`,
    contentAr: `تحقيق الأداء الاستثنائي لم يعد ميزة كمالية، بل هو الركيزة الأولى لنجاح أي مشروع رقمي على الإنترنت. العملاء المعاصرون يغادرون المنصات البطيئة في ثوانٍ معدودة.

### مشكلة تضخم الأكواد في المتصفح
المواقع التقليدية كانت تحمل مكتبات برمجية ضخمة داخل متصفح المستخدم قبل أن يرى أي محتوى تفاعلي. أما اليوم، فمعمارية مكونات الخادم الحديثة تتيح لنا معالجة البيانات بسرعة فائقة على السيرفرات السحابية وإرسال كود نقي وخفيف جداً للجهاز.

### الأركان الثلاثة للسرعة الفائقة
1. **المعالجة على الخادم أولاً**: إبقاء العمليات المعقدة قريبة من قاعدة البيانات.
2. **تحميل الوسائط بدون اهتزاز الشاشة**: تحديد أبعاد الصور مسبقاً لمنع أي قفزات مفاجئة أثناء التصفح.
3. **التوزيع السحابي القريب (Edge CDN)**: تقديم المحتوى من أقرب خادم جغرافي لموقع الزائر.

الالتزام بهذه المعايير الهندسية يمنح علامتك التجارية مصداقية وفخامة تنعكس مباشرة على ثقة العملاء وزيادة المبيعات.`,
    category: 'Engineering',
    date: 'October 2026',
    readTime: '5 min read',
    author: 'KINETIC Engineering Team'
  },
  {
    slug: 'swiss-typography-digital-products',
    titleEn: 'The Geometry of Trust: Swiss Typography in Digital Systems',
    titleAr: 'هندسة الثقة: تأثير الطباعة السويسرية في المنتجات الرقمية',
    excerptEn: 'Why disciplined grid systems, intentional line lengths, and deliberate type hierarchy generate more enterprise credibility than gratuitous decoration.',
    excerptAr: 'لماذا تحقق الأنظمة الشبكية المنضبطة والخطوط المدروسة ثقة ومصداقية أعلى بكثير من الزخارف البصرية الزائدة.',
    contentEn: `In digital product design, every pixel either builds clarity or creates cognitive noise. Swiss International Typographic Style taught us that design is not decoration; it is visual communication stripped to its most potent, legible essence.

### Structure Creates Confidence
When a prospective enterprise client lands on your website, they subconsciously assess your rigor. Inconsistent margins, orphaned headline words, and chaotic font sizes signal sloppy execution. Conversely, mathematical line-heights and tight tracking convey precision engineering.

### The Role of Contrast and Restraint
Rather than shouting with dozen vibrant hues, high-end design employs a restrained palette:
- Obsidian dark surfaces for gravitas and depth.
- Crisp hairline boundaries for architectural definition.
- High-intent accent highlights (electric blue and luminous sky cyan) to guide the eye precisely where decisions occur.`,
    contentAr: `في عالم تصميم المنتجات الرقمية، كل بكسل إما أن يضيف وضوحاً أو يسبب تشويشاً لعين المستخدم. علمتنا مدرسة التصميم السويسرية أن التصميم ليس مجرد زينة، بل هو لغة تواصل بصري تصل إلى الهدف بأعلى درجات الوضوح.

### التنظيم يبني الثقة المؤسسية
عندما يزور عميل كبير موقعك الإلكتروني، فإن عقله اللاواعي يقيّم مدى احترافيتك في ثوانٍ. الهوامش غير المتناسقة وأحجام الخطوط العشوائية تعطي انطباعاً بعدم الدقة. بينما التنسيق الرياضي المتزن يعكس براعة هندسية واهتماماً بالتفاصيل.

### قوة التباين والانضباط البصري
بدلاً من استخدام عشرات الألوان المتضاربة، يعتمد التصميم النخبوي على لوحة ألوان منضبطة:
- مساحات داكنة عميقة توحي بالثبات والقوة.
- فواصل دقيقة رقيقة ترسم حدود المحتوى كالمخطط المعماري.
- لمسات لونية ذكية (الأزرق الكهربائي والأزرق السماوي الصافي) لتوجيه انتباه العميل نحو القرارات الأهم.`,
    category: 'Design',
    date: 'September 2026',
    readTime: '4 min read',
    author: 'KINETIC Design Studio'
  },
  {
    slug: 'headless-commerce-high-conversion',
    titleEn: 'Headless E-commerce: Decoupling for Unrivaled Conversion',
    titleAr: 'التجارة الإلكترونية الحديثة (Headless): الفصل المعماري لمضاعفة المبيعات',
    excerptEn: 'Deconstructing monolithic online store platforms to unlock bespoke customer journeys, localized currencies, and instant one-click buying flows.',
    excerptAr: 'تفكيك منصات المتاجر التقليدية لبناء تجارب تسوق استثنائية، وعمليات دفع فورية بنقرة واحدة وتعدد العملات.',
    contentEn: `Traditional all-in-one e-commerce platforms bundle the database, templating engine, checkout, and admin dashboard into a single rigid monolith. As transaction volume scales, this coupling creates severe performance bottlenecks and limits creative freedom.

### What Headless Delivers
By decoupling the presentation storefront (built in Next.js) from the backend order system (Shopify, custom ERP, or PostgreSQL), businesses achieve:
- **Instantaneous Page Loads**: Sub-second transitions between catalog collections and product pages.
- **Limitless Customization**: Interactive 3D product previews, personalized bundle builders, and tailored checkout flows.
- **Global Resilience**: Zero downtime during major promotional sales and flash drops.`,
    contentAr: `منصات التجارة الإلكترونية التقليدية تدمج قاعدة البيانات، ومحرك القوالب، وصفحة الدفع في نظام واحد مغلق. ومع نمو حجم المبيعات، تصبح هذه المنصات بطيئة وصعبة التعديل وتقيد الإبداع.

### مزايا معمارية Headless Commerce
من خلال فصل واجهة العرض الأمامية (المبنية بأحدث تقنيات Next.js) عن النظام الإداري الخلفي للطلبات، يحصل مشروعك على:
- **سرعة تصفح لحظية**: انتقال فوري بين تصنيفات المنتجات بدون أي انتظار.
- **مرونة تصميم غير محدودة**: عروض تفاعلية للمنتجات، وحسابات باقات مخصصة.
- **استقرار عالمي**: صمود المتجر التام أمام آلاف الطلبات المتزامنة في مواسم التخفيضات الكبرى.`,
    category: 'E-commerce',
    date: 'August 2026',
    readTime: '6 min read',
    author: 'KINETIC Commerce Practice'
  }
];

export const faqsData: FaqItem[] = [
  {
    questionEn: 'How does a typical project begin?',
    questionAr: 'كيف تبدأ مرحلة العمل في مشروع جديد؟',
    answerEn: 'Every engagement starts with a discovery session where we align on your business objectives, target audience, core deliverables, and technical requirements. Following this, we provide a formal project scope, architectural roadmap, and milestone schedule.',
    answerAr: 'يبدأ كل مشروع بجلسة استكشافية لفهم أهداف مشروعك بدقة، والجمهور المستهدف، والمتطلبات الفنية. بناءً على ذلك، نقدم وثيقة نطاق عمل تفصيلية، وخطة معمارية وجدولاً زمنياً معتمداً للمراحل.'
  },
  {
    questionEn: 'What information do you need before providing a quote?',
    questionAr: 'ما هي المعلومات المطلوبة لتقديم عرض سعر مفصل؟',
    answerEn: 'To prepare a tailored proposal, we need to know the primary business goal of the project, desired features (e.g., e-commerce, custom portal, animations), timeline expectations, and whether brand assets or copy are already prepared.',
    answerAr: 'لإعداد عرض دقيق، نحتاج لمعرفة الهدف التجاري للموقع، الميزات المطلوبة (مثل المتجر الإلكتروني، بوابات المستخدمين، الأنيميشن المخصص)، والمدة الزمنية المتوقعة، ومدى جاهزية الهوية البصرية والمحتوى.'
  },
  {
    questionEn: 'How long does a typical website take to build?',
    questionAr: 'كم يستغرق بناء الموقع الإلكتروني في المعتاد؟',
    answerEn: 'High-impact landing pages take 1 to 2 weeks. Custom corporate websites take 3 to 6 weeks. Complex web applications and headless e-commerce platforms typically require 6 to 12 weeks depending on integration complexity.',
    answerAr: 'صفحات الهبوط المباشرة تستغرق عادة من أسبوع إلى أسبوعين. المواقع المؤسسية المخصصة من 3 إلى 6 أسابيع. أما التطبيقات البرمجية والمتاجر الإلكترونية المتطورة فتستغرق من 6 إلى 12 أسبوعاً حسب حجم الربط والتكامل.'
  },
  {
    questionEn: 'Can you redesign and modernize our existing website?',
    questionAr: 'هل يمكنكم إعادة تصميم وتطوير موقعنا الحالي؟',
    answerEn: 'Yes. We frequently re-architect outdated, slow websites into fast Next.js applications. We ensure all existing SEO rankings, backlinks, and user accounts are fully preserved using systematic 301 redirection maps and data migrations.',
    answerAr: 'نعم بالتأكيد. نقوم بترقية المواقع القديمة والبطيئة وتحويلها إلى منصات حديثة فائقة السرعة مع الحفاظ التام على أرشفة Google وتصنيف الروابط وحسابات المستخدمين عبر خطط انتقال مدروسة.'
  },
  {
    questionEn: 'Will the website be fully optimized for mobile devices?',
    questionAr: 'هل سيكون الموقع مهيأً بالكامل للعمل على الهواتف الذكية؟',
    answerEn: 'Every interface is engineered mobile-first. We rigorously test across physical iPhone, iPad, Android, and desktop viewports to guarantee fluid touch interactions, zero horizontal scroll, and instantaneous performance.',
    answerAr: 'جميع الواجهات يتم تصميمها وبرمجتها بنهج الجوال أولاً (Mobile-First). نقوم باختبارات دقيقة على مختلف أجهزة iPhone و Android والحواسيب لضمان سلاسة التفاعل واستجابة مثالية.'
  },
  {
    questionEn: 'Do you provide post-launch maintenance and continuous support?',
    questionAr: 'هل تقدمون خدمات الصيانة والدعم الفني بعد الإطلاق؟',
    answerEn: 'Yes, we provide structured monthly support agreements covering continuous security updates, 24/7 uptime monitoring, Core Web Vitals checks, and dedicated development hours for ongoing feature enhancements.',
    answerAr: 'نعم، نقدم اتفاقيات صيانة ودعم دورية تشمل التحديثات الأمنية، مراقبة استقرار الخادم على مدار الساعة، فحص سرعة التصفح، وساعات تطوير مخصصة لإضافة أي تحسينات مستقبلية.'
  }
];

export const pricingModels = [
  {
    id: 'starter',
    titleEn: 'High-Impact Web Presence',
    titleAr: 'واجهة رقمية احترافية سريعة',
    taglineEn: 'For emerging businesses seeking an elite, custom-engineered website.',
    taglineAr: 'للشركات الناشئة والمشاريع التي تبحث عن موقع فريد ومصمم خصيصاً.',
    timelineEn: '2 - 3 Weeks',
    timelineAr: '2 - 3 أسابيع',
    featuresEn: [
      'Custom bespoke design (zero templates)',
      'Up to 5 custom-designed page layouts',
      'Mobile-first responsive architecture',
      'Core Web Vitals 95+ score target',
      'Contact & lead capture integration',
      'Complete SEO & OpenGraph setup',
      '14-day post-launch warranty'
    ],
    featuresAr: [
      'تصميم مخصص بالكامل بدون أي قوالب',
      'حتى 5 صفحات مخصصة بتنسيقات فريدة',
      'معمارية متجاوبة تماماً مع الجوال والحواسيب',
      'مستهدف سرعة فائق 95+ في مؤشرات الويب',
      'ربط نماذج استقبال واستفسارات العملاء',
      'إعداد كامل للسيو التقني وبطاقات المشاركة',
      'ضمان دعم فني لمدة 14 يوماً بعد الإطلاق'
    ],
    idealForEn: 'Boutique firms, professional services, premium consulting practices.',
    idealForAr: 'الشركات المهنية، مكاتب الاستشارات، والخدمات المميزة.'
  },
  {
    id: 'custom-business',
    titleEn: 'Enterprise Digital Platform',
    titleAr: 'منصة مؤسسية متكاملة',
    taglineEn: 'Our most popular engagement: complete digital presence with custom micro-interactions and CMS.',
    taglineAr: 'الخيار الأكثر طلباً: منصة متكاملة بتفاعلات متطورة ولوحة إدارة محتوى مرنة.',
    timelineEn: '4 - 6 Weeks',
    timelineAr: '4 - 6 أسابيع',
    popular: true,
    featuresEn: [
      'Everything in High-Impact Web Presence',
      'Comprehensive multi-page architecture (10+ pages)',
      'Custom Framer Motion micro-interactions',
      'Full bilingual Arabic / English with RTL switcher',
      'Headless CMS integration for dynamic blogs & case studies',
      'Interactive product/service showcases & calculators',
      'Enterprise contact & questionnaire intake pipelines',
      '30-day dedicated post-launch support'
    ],
    featuresAr: [
      'جميع ميزات الباقة الاحترافية السابقة',
      'هندسة متكاملة متعددة الصفحات (10+ صفحات)',
      'أنيميشن وتفاعلات ناعمة فائقة الدقة',
      'دعم كامل للغتين العربية والإنجليزية مع اتجاه RTL',
      'ربط لوحة إدارة محتوى للمقالات والأعمال والمشاريع',
      'نماذج استعراض تفاعلية للخدمات والمشاريع',
      'نظام استقبال وتصنيف طلبات المشاريع الذكي',
      'دعم فني وتطوير مخصص لمدة 30 يوماً بعد الإطلاق'
    ],
    idealForEn: 'Established businesses, scale-ups, and modern technology companies.',
    idealForAr: 'الشركات القائمة، الشركات التقنية، والمنشآت سريعة النمو.'
  },
  {
    id: 'custom-app',
    titleEn: 'Headless Commerce & Web Apps',
    titleAr: 'تطبيقات الويب والتجارة المتقدمة',
    taglineEn: 'Custom full-stack web applications, portals, and high-frequency commerce.',
    taglineAr: 'منصات تجارة إلكترونية وبوابات برمجية سحابية متقدمة بمواصفات خاصة.',
    timelineEn: '6 - 10 Weeks',
    timelineAr: '6 - 10 أسابيع',
    featuresEn: [
      'Everything in Enterprise Digital Platform',
      'Custom database schema & secure user authentication',
      'Payment gateway, multi-currency & localized checkout',
      'Real-time data streaming / WebSocket capabilities',
      'Complex custom admin portals & workflow automation',
      'Automated automated test suites & staging environment',
      '60-day enterprise SLA & priority maintenance'
    ],
    featuresAr: [
      'جميع ميزات المنصة المؤسسية المتكاملة',
      'قواعد بيانات مخصصة ونظام تسجيل ومصادقة مستخدمين آمن',
      'بوابات دفع إلكترونية متعددة العملات واللغات',
      'تحديثات بيانات حية واتصالات WebSockets فورية',
      'لوحات تحكم إدارية مخصصة لأتمتة إجراءات العمل',
      'اختبارات برمجية آلية وبيئة فحص مسبقة للنشر',
      'اتفاقية مستوى خدمة متميزة ودعم أولوية لمدة 60 يوماً'
    ],
    idealForEn: 'High-growth brands, fintech portals, and bespoke SaaS platforms.',
    idealForAr: 'العلامات التجارية الكبرى، المنصات المالية وتطبيقات SaaS.'
  }
];
