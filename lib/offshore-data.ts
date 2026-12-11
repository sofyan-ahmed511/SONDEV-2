export interface TalentProfile {
  titleEn: string;
  titleAr: string;
  experienceEn: string;
  experienceAr: string;
  skillsEn: string;
  skillsAr: string;
  builtEn: string;
  builtAr: string;
  englishEn: string;
  englishAr: string;
}

export interface OffshorePageData {
  slug: string;
  badgeEn: string;
  badgeAr: string;
  titleEn: string;
  titleAr: string;
  taglineEn: string;
  taglineAr: string;
  heroDescEn: string;
  heroDescAr: string;
  accentColor: string;
  accentBg: string;
  heroImage: string;
  
  // Highlight bar metrics
  metrics: {
    labelEn: string;
    labelAr: string;
    subEn: string;
    subAr: string;
  }[];

  // 6 steps of how it works
  steps: {
    num: string;
    titleEn: string;
    titleAr: string;
    descEn: string;
    descAr: string;
  }[];

  // 4 hire categories
  hireCategories: {
    tagEn: string;
    tagAr: string;
    titleEn: string;
    titleAr: string;
    descEn: string;
    descAr: string;
    href: string;
  }[];

  // 3 workplace models
  workplaceModels: {
    tagEn: string;
    tagAr: string;
    titleEn: string;
    titleAr: string;
    descEn: string;
    descAr: string;
  }[];

  // 6 risk removal commitments
  riskCommitments: {
    titleEn: string;
    titleAr: string;
    descEn: string;
    descAr: string;
  }[];

  // 6 vetting funnel stages
  vettingStages: {
    step: string;
    titleEn: string;
    titleAr: string;
    descEn: string;
    descAr: string;
    highlight?: boolean;
  }[];

  // 4 talent profiles
  talentProfiles: TalentProfile[];

  // Team shape example
  exampleTeam: {
    titleEn: string;
    titleAr: string;
    descEn: string;
    descAr: string;
    ctaEn: string;
    ctaAr: string;
  };

  // 6 why choose us points
  whyChooseUs: {
    titleEn: string;
    titleAr: string;
    descEn: string;
    descAr: string;
  }[];

  // Gulf focus section
  gulfSection: {
    titleEn: string;
    titleAr: string;
    descEn: string;
    descAr: string;
  };

  // FAQ items
  faqs: {
    qEn: string;
    qAr: string;
    aEn: string;
    aAr: string;
  }[];
}

export const offshorePagesData: Record<string, OffshorePageData> = {
  // ──────────────────────────────────────────────────────────────────────────
  // 01. MAIN OVERVIEW / FLAGSHIP
  // ──────────────────────────────────────────────────────────────────────────
  'overview': {
    slug: 'overview',
    badgeEn: 'OUR FLAGSHIP',
    badgeAr: 'خدمتنا الأساسية',
    titleEn: 'Offshore Outsourcing to Egypt: Your Full-Time Team in Cairo, Managed by Us',
    titleAr: 'فرق العمل الخارجية في مصر: فريقك المتفرغ في القاهرة بإدارتنا الكاملة',
    taglineEn: 'YOU LEAD, WE MANAGE',
    taglineAr: 'أنت تقود التطوير، ونحن نتكفل بالإدارة',
    heroDescEn: 'Developers, designers and specialists who work full-time on your product, under your direction, at a lower operational cost than hiring in Europe or the Gulf. We recruit, employ and look after them. You lead the work.',
    heroDescAr: 'مطورون، مصممون وخبراء تقنيون متفرغون تماماً لمنتجك، تحت توجيهك المباشر، وبتكلفة تشغيلية أقل بكثير من التوظيف في أوروبا أو الخليج. نحن نتولى الاستقطاب والتعيين والرعاية، وأنت تقود العمل والإنجاز.',
    accentColor: '#0066FF',
    accentBg: 'rgba(0, 102, 255, 0.12)',
    heroImage: '/assets/aistudio/screencapture-bitandbits-services-offshore-outsourcing-2026-11-01-21_20_13_c6aed380.png',
    metrics: [
      { labelEn: 'Top talent', labelAr: 'نخبة الكفاءات', subEn: 'skilled, well-trained, university-educated', subAr: 'مهندسون أكاديميون مدربون بأعلى المعايير' },
      { labelEn: 'Since 2004', labelAr: 'منذ عام 2004', subEn: 'in business in Cairo', subAr: 'أكثر من 22 عاماً خبرة في القاهرة' },
      { labelEn: 'Cairo, Dubai & Jeddah', labelAr: 'القاهرة، دبي، وجدة', subEn: 'offices close to you', subAr: 'مكاتب إقليمية قريبة من أعمالك' },
      { labelEn: 'Immediate', labelAr: 'انطلاق فوري', subEn: 'start, zero risk', subAr: 'بدء سريع وبدون مخاطرة' }
    ],
    steps: [
      { num: '01', titleEn: 'You tell us the roles', titleAr: 'تحدد لنا الأدوار المطلوبة', descEn: 'Skills, seniority, team size and start date.', descAr: 'المسميات، المهارات، مستوى الخبرة، حجم الفريق وموعد البدء.' },
      { num: '02', titleEn: 'We recruit and screen', titleAr: 'نبحث ونفحص الكفاءات', descEn: 'A shortlist of candidates who match your brief.', descAr: 'قائمة قصيرة من المرشحين المطابقين تماماً لمواصفاتك.' },
      { num: '03', titleEn: 'You interview and approve', titleAr: 'تجري المقابلة وتعتمد الاختيار', descEn: 'Nobody joins your team without your yes.', descAr: 'لا ينضم أي مهندس لفريقك دون موافقتك النهائية.' },
      { num: '04', titleEn: 'We employ them, remote or on-site', titleAr: 'نوظفهم بعقود رسمية وتجهيز كامل', descEn: 'Contracts, payroll, insurance and equipment. Your team works from our Cairo office, remotely, or on-site with you.', descAr: 'العقود، التأمينات، الرواتب، الأجهزة وتجهيز المكتب في القاهرة أو عن بُعد.' },
      { num: '05', titleEn: 'They work under your direction', titleAr: 'يعملون تحت إدارتك وتوجيهك المباشر', descEn: 'Your backlog, your standards, your working hours.', descAr: 'ضمن أدواتك، واجتماعاتك اليومية، وجدول أعمالك وساعات عملك.' },
      { num: '06', titleEn: 'One monthly invoice', titleAr: 'فاتورة شهرية واحدة شاملة', descEn: 'And one named account manager at SONDEV.', descAr: 'ومدير حساب مخصص يتابع كافة التفاصيل الإدارية والتشغيلية.' }
    ],
    hireCategories: [
      { tagEn: 'DEVELOPERS', tagAr: 'المطورون', titleEn: 'Remote developers', titleAr: 'مطورون عن بُعد', descEn: 'Back-end, front-end, mobile and full-stack engineers, from one person to a full squad.', descAr: 'مهندسو فرونت إند، باك إند، تطبيقات وهندسة كاملة من مطور واحد حتى فريق متكامل.', href: '/offshore-teams/hire-developers' },
      { tagEn: 'AI', tagAr: 'الذكاء الاصطناعي', titleEn: 'AI & software teams', titleAr: 'فرق الذكاء الاصطناعي والبرمجيات', descEn: 'Engineers for RAG, LLM integration, AI agents and MLOps, in ready-made team shapes.', descAr: 'مهندسون متخصصون في RAG، تكامل نماذج LLM، الوكلاء الأذكياء وخطوط MLOps.', href: '/offshore-teams/ai-teams' },
      { tagEn: 'ROLES', tagAr: 'الأدوار التخصصية', titleEn: 'Hire by role', titleAr: 'التوظيف حسب الدور التقني', descEn: 'PHP/Laravel, React, Flutter, Python, AI/ML, QA, UI/UX, designers and support roles.', descAr: 'مهندسو Laravel، React، Flutter، Python، فحص الجودة وتصميم واجهات المستخدم.', href: '/offshore-teams/hire-by-role' },
      { tagEn: 'BEYOND SOFTWARE', tagAr: 'ما بعد البرمجيات', titleEn: 'Industries we staff', titleAr: 'القطاعات التي نوفر لها كفاءات', descEn: 'Designers, content, customer support and back-office roles for non-tech companies.', descAr: 'مصممون، كتاب محتوى، دعم عملاء، وإدارات تشغيلية مساندة لمختلف القطاعات.', href: '/industries' }
    ],
    workplaceModels: [
      { tagEn: 'REMOTE STAFFING', tagAr: 'العمل عن بُعد', titleEn: 'From home, on your hours', titleAr: 'من المنزل، متوافق مع ساعات عملك', descEn: 'Your developers work remotely in your time zone, in your tools and your stand-ups. The most flexible option.', descAr: 'يعمل المطورون عن بُعد بالتزامن مع توقيتك وأدواتك واجتماعاتك اليومية بأعلى درجات المرونة.' },
      { tagEn: 'OFFICE-BASED', tagAr: 'من مكاتبنا', titleEn: 'From our Cairo office', titleAr: 'من مقراتنا الفاخرة في القاهرة', descEn: 'Your team works from the office in Cairo, with our equipment, internet backup and a senior engineer nearby.', descAr: 'يعمل فريقك من مكاتبنا المجهزة بأحدث الأجهزة وشبكات الإنترنت الاحتياطية وإشراف هندسي.' },
      { tagEn: 'ON-SITE', tagAr: 'في مقرك عند الحاجة', titleEn: 'At your company, when you need it', titleAr: 'في مقر شركتك عند مراحل الإطلاق', descEn: 'Engineers travel to your headquarters in Riyadh, Dubai, or Europe for onboarding, sprints, or deployment phases.', descAr: 'إمكانية سفر المهندسين لمقر شركتك في الرياض أو دبي للتدريب أو فترات الإطلاق الحساسة.' }
    ],
    riskCommitments: [
      { titleEn: 'A named account manager', titleAr: 'مدير حساب مخصص', descEn: 'One person who knows your team, meets you regularly and answers for everything outside the day-to-day work.', descAr: 'شخص محدد يعرف فريقك، يعقد معك اجتماعات دورية ويجيب عن كل الجوانب الإدارية واللوجستية.' },
      { titleEn: 'Written SLAs', titleAr: 'اتفاقيات مستوى خدمة مكتوبة (SLAs)', descEn: 'Response times, replacement times and availability are guaranteed in your contract.', descAr: 'زمن الاستجابة، وسرعة الاستبدال، والتوافر محددة ومضمونة بنصوص قانونية في عقدك.' },
      { titleEn: 'Quality checks', titleAr: 'مراجعة دورية للأداء والجودة', descEn: 'Regular performance reviews with you, plus code review and QA support when you want it.', descAr: 'جلسات تقييم دورية مع دعم هندسي من كبار المعماريين لمراجعة جودة الكود المكتوب.' },
      { titleEn: 'Fast replacement', titleAr: 'استبدال سريع مجاني', descEn: 'If someone isn’t the right fit or leaves, we find and onboard a replacement at no extra recruitment cost.', descAr: 'إذا لم يكن المرشح ملائماً أو غادر، نوفر ونؤهل بديلاً فورياً بدون أي رسوم توظيف إضافية.' },
      { titleEn: 'Your IP, your code', titleAr: 'ملكيتك الفكرية وأكوادك بالكامل', descEn: 'Everything your team produces belongs to you. Employment contracts assign IP to you, and we sign your NDA.', descAr: 'جميع الأكواد والمخرجات ملك حصري لك، مع توقيع اتفاقيات عدم إفصاح صارمة (NDA).' },
      { titleEn: 'Direct communication', titleAr: 'تواصل مباشر بدون وسطاء', descEn: 'You talk to your team on your own Slack, Teams or Jira. No middleman passing messages.', descAr: 'تتحدث مع فريقك مباشرة على Slack أو Teams أو Jira دون أي وسيط ينقل الرسائل.' }
    ],
    vettingStages: [
      { step: '01', titleEn: 'CV and portfolio review against your brief', titleAr: 'مراجعة السيرة الذاتية والمشاريع السابقة', descEn: 'Evaluating past commercial projects, GitHub contributions, and tech stack alignment.', descAr: 'فحص دقيق لمشاريع المرشح ومطابقتها للمتطلبات والمعايير المطلوبة.' },
      { step: '02', titleEn: 'Screening call on experience and communication in English', titleAr: 'مقابلة أولية لتقييم اللغة الإنجليزية والمهارات الناعمة', descEn: 'Ensuring articulate verbal English and clear problem-solving mindset.', descAr: 'التأكد من الطلاقة في اللغة الإنجليزية وسهولة التواصل المهني والوضوح.' },
      { step: '03', titleEn: 'Technical task set for the role and stack', titleAr: 'مهمة برمجية عملية مخصصة للمنصب', descEn: 'Timed hands-on challenge verifying real-world architecture and clean code.', descAr: 'اختبار عملي لكتابة أكواد حقيقية ومعمارية نظيفة تحت ضغط الوقت.' },
      { step: '04', titleEn: 'Technical interview with a senior SONDEV engineer', titleAr: 'مقابلة تقنية معمقة مع مهندس معماري أول', descEn: 'Deep-dive into system design, data structures, edge cases, and best practices.', descAr: 'نقاش تقني دقيق حول تصميم الأنظمة، معالجة الأخطاء، وهندسة البرمجيات.' },
      { step: '05', titleEn: 'Reference and background checks', titleAr: 'التحقق من المراجع المهنية والسجل الوظيفي', descEn: 'Speaking with past engineering managers to confirm delivery reliability and teamwork.', descAr: 'التواصل مع مديري العمل السابقين للتأكد من الالتزام والمصداقية.' },
      { step: '06', titleEn: 'Your interview and final approval', titleAr: 'مقابلتك الخاصة واعتمادك النهائي للمرشح', descEn: 'You meet the shortlisted finalist, evaluate cultural fit, and give the final green light.', descAr: 'تلتقي بالمرشحين المؤهلين وتختار بنفسك من ينضم لفريقك بكل ثقة.', highlight: true }
    ],
    talentProfiles: [
      { titleEn: 'Senior Laravel Developer', titleAr: 'مطور Laravel أول', experienceEn: "5–8 years' experience", experienceAr: 'خبرة 5 إلى 8 سنوات', skillsEn: 'PHP, Laravel, MySQL, REST APIs, AWS, Docker', skillsAr: 'PHP, Laravel, MySQL, REST APIs, AWS, Docker', builtEn: 'Built scalable SaaS back-ends, multi-tenant billing & ERPs', builtAr: 'بناء أنظمة SaaS معقدة، بوابات دفع، وأنظمة إدارة موارد المؤسسات', englishEn: 'Fluent (C1)', englishAr: 'طلاقة تامة (C1)' },
      { titleEn: 'Mid-Level React Developer', titleAr: 'مطور React متوسط الخبرة', experienceEn: "3–4 years' experience", experienceAr: 'خبرة 3 إلى 4 سنوات', skillsEn: 'React, TypeScript, Next.js, Tailwind, Redux', skillsAr: 'React, TypeScript, Next.js, Tailwind, Redux', builtEn: 'High-performance interactive dashboards, client portals & PWAs', builtAr: 'لوحات تحكم تفاعلية متقدمة، بوابات عملاء وتطبيقات ويب سريعة', englishEn: 'Professional working proficiency', englishAr: 'إتقان مهني ممتاز' },
      { titleEn: 'Senior AI / ML Engineer', titleAr: 'مهندس ذكاء اصطناعي أول', experienceEn: "4–6 years' experience", experienceAr: 'خبرة 4 إلى 6 سنوات', skillsEn: 'Python, PyTorch, LangChain, RAG, OpenAI APIs, Vector DBs', skillsAr: 'Python, PyTorch, LangChain, RAG, OpenAI APIs, Vector DBs', builtEn: 'Enterprise RAG search, document intelligence & custom agents', builtAr: 'أنظمة RAG للمؤسسات، روبوتات ذكية، وتدريب نماذج لغوية', englishEn: 'Fluent (C1)', englishAr: 'طلاقة تامة (C1)' },
      { titleEn: 'QA Automation Engineer', titleAr: 'مهندس فحص جودة وأتمتة', experienceEn: "5–7 years' experience", experienceAr: 'خبرة 5 إلى 7 سنوات', skillsEn: 'Cypress, Playwright, Jest, CI/CD, Selenium, Postman', skillsAr: 'Cypress, Playwright, Jest, CI/CD, Selenium, Postman', builtEn: 'End-to-end automated regression suites & performance test rigs', builtAr: 'أتمتة شاملة لاختبارات البرمجيات واختبارات الضغط والسرعة', englishEn: 'Professional working proficiency', englishAr: 'إتقان مهني ممتاز' }
    ],
    exampleTeam: {
      titleEn: 'Example: Ten Developers for an AI & Web Product',
      titleAr: 'نموذج تطبيقي: فريق من 10 مهندسين لمنتج ذكاء اصطناعي',
      descEn: 'A founder building an AI application needs a team of ten, fast. We recruit a tech lead, five developers (back-end, front-end and AI), a UI/UX designer, two graphic designers and a QA tester, set them up in our Cairo office, and the founder runs sprints with them directly from day one.',
      descAr: 'رائد أعمال يبني منصة ذكاء اصطناعي يحتاج فريقاً من 10 مطورين بسرعة. استقطبنا له قائد فريق تقني، 5 مهندسين (باك إند، فرونت إند، وذكاء اصطناعي)، مصمم واجهات، مصممي جرافيك، ومهندس جودة. جهزناهم في مكتب القاهرة، وبدأ العمل في سباقات Sprint مباشرة من اليوم الأول.',
      ctaEn: 'See AI team shapes →',
      ctaAr: 'استعرض هياكل فرق الذكاء الاصطناعي ←'
    },
    whyChooseUs: [
      { titleEn: 'One monthly invoice', titleAr: 'فاتورة شهرية واحدة شفافة', descEn: 'Recruitment, office, equipment, benefits, and HR covered in one clear monthly cost per person.', descAr: 'التوظيف، المكتب، الأجهزة، التأمينات، والموارد البشرية مغطاة بتكلفة شهرية واحدة واضحة.' },
      { titleEn: 'Abundant engineering talent', titleAr: 'وفرة هائلة في الكفاءات الهندسية', descEn: 'Egypt produces over 50,000 engineering and computer science graduates every year.', descAr: 'تخرج الجامعات المصرية سنوياً أكثر من 50,000 مهندس ومتخصص في علوم الحاسب.' },
      { titleEn: 'Institutional quality assurance', titleAr: 'ضمان الجودة على مستوى المؤسسة', descEn: 'Senior architects at SONDEV help screen, unblock, and support your team as technical advisors.', descAr: 'كبار المهندسين المعماريين لدينا يساندون فريقك ويقدمون استشارات معمارية عند الحاجة.' },
      { titleEn: 'Proven risk management since 2004', titleAr: 'إدارة مخاطر مثبتة منذ عام 2004', descEn: 'Egyptian labour law, contracts, retention, and equipment managed by a company with 22 years in Cairo.', descAr: 'عقود قانونية متوافقة، حماية ملكية، وخبرة 22 عاماً في إدارة الفرق الهندسية بنجاح.' },
      { titleEn: 'Long-term product knowledge', titleAr: 'بقاء المعرفة التراكمية في منتجك', descEn: 'Your developers build deep context on your codebase and business logic that stays with you.', descAr: 'يكتسب أعضاء فريقك خبرة تراكمية عميقة في تفاصيل مشروعك تظل ملكاً خالصاً لك.' },
      { titleEn: 'Elastic scaling', titleAr: 'مرونة كاملة في التوسع أو التقليص', descEn: 'Add more developers when shipping major features, or scale back team size with predictable notice.', descAr: 'زد من حجم فريقك عند إطلاق ميزات كبرى، أو عدل الحجم حسب احتياجاتك بإشعار مسبق.' }
    ],
    gulfSection: {
      titleEn: 'For Companies in Saudi Arabia and the UAE',
      titleAr: 'للشركات والمؤسسات في المملكة العربية السعودية والإمارات',
      descEn: 'With offices in Dubai and Jeddah, we are close to Gulf clients while your engineering team works from Cairo, just one hour apart from Saudi Arabia. We work with leading enterprises and startups in Riyadh, Jeddah, Khobar, Dubai, and Abu Dhabi.',
      descAr: 'بوجود مكاتبنا في دبي وجدة، نكون دائماً على مقربة منك بينما يعمل فريقك الهندسي من القاهرة بفارق زمني ساعة واحدة فقط عن توقيت مكة المكرمة. نعمل مع كبرى الشركات الناشئة والمؤسسات في الرياض، جدة، الخبر، دبي، وأبوظبي.'
    },
    faqs: [
      { qEn: 'What is offshore outsourcing with SONDEV?', qAr: 'ما هو نموذج العمل الخارجي (Offshore Outsourcing) مع SONDEV؟', aEn: 'You get dedicated software engineers and specialists who work exclusively on your product full-time, joining your meetings and using your tools, while we handle local employment, office space, payroll, equipment, and administrative overhead in Cairo.', aAr: 'تحصل على مهندسين ومطورين متفرغين 100% لمشروعك، يشاركون في اجتماعاتك اليومية ويستخدمون أدواتك، بينما نتكفل نحن بكافة الإجراءات القانونية والمكتبية والأجهزة والتأمينات في القاهرة.' },
      { qEn: 'How much can I realistically save compared to local hiring?', qAr: 'كم يمكنني توفيره مقارنة بالتوظيف المحلي في الخليج أو أوروبا؟', aEn: 'Clients typically save between 55% to 70% in total operational cost compared to hiring locally in the Gulf or Europe, without sacrificing engineering seniority, English fluency, or code quality.', aAr: 'يوفر عملاؤنا عادة ما بين 55% إلى 70% من التكاليف التشغيلية الإجمالية مقارنة بالتوظيف المحلي، مع الحفاظ على أعلى معايير الخبرة واللغة الإنجليزية وجودة الأكواد.' },
      { qEn: 'Who owns the code, intellectual property, and data?', qAr: 'من يملك الأكواد والملكية الفكرية والبيانات؟', aEn: 'You do, 100%. All employment contracts signed with candidates explicitly assign all intellectual property and patents to your company. We also sign your custom bilateral NDA prior to recruitment.', aAr: 'أنت تملكها بنسبة 100%. تنص عقود العمل الموقعة مع المهندسين صراحة على التنازل التام عن أي ملكية فكرية لصالح شركتك، كما نوقع معك اتفاقية عدم إفصاح رسمية (NDA).' },
      { qEn: 'How quickly can my team start working?', qAr: 'كم من الوقت يستغرق الفريق حتى يبدأ العمل الفعلي؟', aEn: 'Depending on role complexity and team size, candidates are shortlisted within 5 to 7 days, interviews take place in week two, and the team can start shipping code within 2 to 3 weeks.', aAr: 'عادة ما نجهز القائمة القصيرة خلال 5 إلى 7 أيام، وتجرى المقابلات في الأسبوع الثاني، ليبدأ الفريق العمل وكتابة الأكواد في غضون أسبوعين إلى 3 أسابيع.' },
      { qEn: 'What happens if a developer is not performing as expected?', qAr: 'ماذا يحدث إذا لم يكن أداء أحد المطورين بالمستوى المطلوب؟', aEn: 'We provide a 30-day trial guarantee. If any team member does not meet your technical expectations, we replace them immediately at zero additional recruitment cost.', aAr: 'نقدم ضمان تجربة لمدة 30 يوماً؛ إذا لم يلبِ أي عضو توقعاتك، نقوم باستبداله فوراً بكفاءة بديلة دون أي رسوم توظيف إضافية.' },
      { qEn: "What's the minimum team size or commitment period?", qAr: 'ما هو الحد الأدنى لحجم الفريق أو مدة التعاقد؟', aEn: 'We offer starting sizes as small as 1 dedicated engineer, with flexible rolling 3-month or 6-month contracts that you can scale up or down with standard notice.', aAr: 'يمكنك البدء بمهندس متفرغ واحد فقط، مع عقود مرنة تبدأ من 3 أو 6 أشهر قابلة للتمديد أو التوسع حسب متطلباتك.' }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 02. HIRE REMOTE DEVELOPERS
  // ──────────────────────────────────────────────────────────────────────────
  'hire-developers': {
    slug: 'hire-developers',
    badgeEn: 'DEDICATED TALENT',
    badgeAr: 'كفاءات هندسية متفرغة',
    titleEn: 'Hire Remote Developers in Cairo: Senior Engineers on Your Hours',
    titleAr: 'توظيف مطورين محترفين عن بُعد: مهندسون خبراء بتوقيتك وساعات عملك',
    taglineEn: 'VETTED SENIOR CODERS',
    taglineAr: 'مهندسون معتمدون جاهزون للإنتاج الفوري',
    heroDescEn: 'Hire vetted front-end, back-end, mobile, and full-stack software engineers in Cairo. They integrate seamlessly into your GitHub, Jira, and Slack, working full-time on your sprints under your direct management.',
    heroDescAr: 'وظف نخبة مهندسي تطوير الويب والهواتف والأنظمة السحابية في القاهرة. يندمجون بسلاسة في مستودعات GitHub واجتماعات Slack، متفرغين بالكامل لتطوير مشاريعك تحت إدارتك المباشرة.',
    accentColor: '#00E5FF',
    accentBg: 'rgba(0, 229, 255, 0.15)',
    heroImage: '/assets/aistudio/screencapture-bitandbits-services-offshore-outsourcing-2026-11-01-21_20_13_c6aed380.png',
    metrics: [
      { labelEn: 'Top 3% Vetted', labelAr: 'أفضل 3% معتمدين', subEn: 'strict code test & English interview', subAr: 'اختبارات برمجة صارمة ولغة إنجليزية طليقة' },
      { labelEn: '14-Day Start', labelAr: 'انطلاق خلال 14 يوماً', subEn: 'fast onboarding to your repo', subAr: 'انضمام سريع لمستودع برمجياتك' },
      { labelEn: '65% Savings', labelAr: 'توفير 65%', subEn: 'vs hiring in Europe or GCC', subAr: 'مقارنة بتكاليف التوظيف المحلي' },
      { labelEn: 'Full IP Assign', labelAr: 'ملكية كود 100%', subEn: 'contractual guarantee & NDA', subAr: 'ضمان تعاقدي كامل واتفاقيات سرية' }
    ],
    steps: [
      { num: '01', titleEn: 'Define Stack & Seniority', titleAr: 'تحديد المكدس التقني والخبرة', descEn: 'Tell us the frameworks, languages, and senior years required.', descAr: 'حدد لغات البرمجة، أطر العمل ومستوى الخبرة المطلوبة.' },
      { num: '02', titleEn: 'Technical Vetting & Screening', titleAr: 'فحص الأكواد والتصفية التقنية', descEn: 'We run live coding tests and system design assessments.', descAr: 'نجري اختبارات برمجية حية وتحديات معمارية للمرشحين.' },
      { num: '03', titleEn: 'Direct Technical Interview', titleAr: 'مقابلتك الفنية المباشرة', descEn: 'Evaluate their code live and confirm communication compatibility.', descAr: 'اختبر مهاراتهم مباشرة وتحقق من تناسبهم مع فريقك.' },
      { num: '04', titleEn: 'Hardware & Workstation Setup', titleAr: 'تجهيز بيئة العمل والأجهزة', descEn: 'High-spec laptops, dual monitors, and high-speed fibre provided.', descAr: 'أجهزة كمبيوتر حديثة، شاشات متعددة، وإنترنت فائق السرعة.' },
      { num: '05', titleEn: 'Day 1 Git & Sprint Onboarding', titleAr: 'انطلاق الـ Sprints من اليوم الأول', descEn: 'Developers clone repos and participate in your morning stand-up.', descAr: 'استلام صلاحيات Git وبدء العمل في مهام الـ Sprint فوراً.' },
      { num: '06', titleEn: 'All-inclusive Monthly Billing', titleAr: 'فاتورة موحدة شهرية', descEn: 'Simple invoicing with zero payroll or HR overhead on your side.', descAr: 'تسعير شهري ثابت بدون أي تعقيدات إدارية أو ضريبية.' }
    ],
    hireCategories: [
      { tagEn: 'FRONT-END', tagAr: 'تطوير الواجهات', titleEn: 'React, Next.js & Vue Specialists', titleAr: 'خبراء React و Next.js و Vue', descEn: 'Engineers crafting pixel-perfect, responsive, lightning-fast web applications.', descAr: 'بناء واجهات مستخدم فائقة السرعة والتجاوب مع معايير كود دقيقة.', href: '/offshore-teams/hire-by-role' },
      { tagEn: 'BACK-END', tagAr: 'تطوير الأنظمة', titleEn: 'Node, Python, Go & Laravel Engineers', titleAr: 'مهندسو Node و Python و Laravel', descEn: 'Architecting resilient RESTful APIs, GraphQL endpoints, and microservices.', descAr: 'تصميم واجهات برمجية وقواعد بيانات سريعة وقابلة للتوسع.', href: '/offshore-teams/hire-by-role' },
      { tagEn: 'MOBILE', tagAr: 'تطبيقات الهواتف', titleEn: 'iOS, Android & Flutter Devs', titleAr: 'مطور تطبيقات Flutter و Native', descEn: 'Native Swift, Kotlin, and cross-platform Flutter engineers for stores.', descAr: 'تطوير تطبيقات هواتف ذكية تنشر على App Store و Google Play.', href: '/offshore-teams/hire-by-role' },
      { tagEn: 'DEVOPS', tagAr: 'الحوسبة السحابية', titleEn: 'Cloud & Infrastructure Leads', titleAr: 'مهندسو بنية تحتية و DevOps', descEn: 'Kubernetes, AWS, Docker, and CI/CD automation specialists.', descAr: 'أتمتة خطوط النشر، وإدارة خوادم AWS و GCP بأعلى درجات الأمان.', href: '/offshore-teams/hire-by-role' }
    ],
    workplaceModels: [
      { tagEn: 'REMOTE DEDICATED', tagAr: 'عن بُعد متفرغ', titleEn: 'Aligned to your work hours', titleAr: 'متزامن مع ساعات عملك الرسمية', descEn: 'Developers work from home or co-working spaces with high-speed internet and UPS backup.', descAr: 'يعمل المطور بتفرغ تام في نفس توقيت شركتك مع إنترنت سريع ومستقر.' },
      { tagEn: 'CAIRO CAMPUS', tagAr: 'مقر القاهرة', titleEn: 'Managed office workspace', titleAr: 'بيئة مكتبية بإشراف تقني', descEn: 'Working from our Cairo modern office with on-site IT support and senior engineering leads.', descAr: 'العمل من مقرنا في القاهرة وسط بيئة هندسية محفزة ودعم فني مستمر.' },
      { tagEn: 'HYBRID SPRINT', tagAr: 'هجين مرن', titleEn: 'Quarterly on-site visits', titleAr: 'زيارات ربع سنوية لمقرك', descEn: 'Remote day-to-day with option for engineers to fly to your office for sprint kickoffs.', descAr: 'عمل يومي عن بُعد مع إمكانية السفر لمقركم لحضور اجتماعات التخطيط الكبرى.' }
    ],
    riskCommitments: [
      { titleEn: 'Direct Code Access', titleAr: 'وصول مباشر لمستودعات الأكواد', descEn: 'Engineers push directly to your private GitHub/GitLab repositories under your PR review.', descAr: 'يقوم المهندسون برفع الأكواد مباشرة لمستودعاتكم الخاصة لمراجعتها.' },
      { titleEn: 'Trial Guarantee', titleAr: 'فترة تجربة مضمونة 30 يوماً', descEn: 'If a developer fails to meet expectations in the first month, replacement is immediate & free.', descAr: 'استبدال فوري ومجاني دون أي رسوم إضافية إذا لم يطابق الأداء التوقعات.' },
      { titleEn: 'Senior Code Audits', titleAr: 'تدقيق دوري من كبار المهندسين', descEn: 'Our senior architects provide advisory code reviews to ensure best security practices.', descAr: 'مراجعات استشارية من كبار مهندسينا لضمان معايير الأمان والسرعة.' },
      { titleEn: 'Strict NDA & IP Assignment', titleAr: 'حماية قانونية للملكية الفكرية', descEn: 'Bilateral contracts strictly assigning all code, schemas, and assets to your company.', descAr: 'عقود موثقة تنقل ملكية الأكواد والبيانات بالكامل لشركتكم دون أي قيد.' },
      { titleEn: 'Zero Middleman Overhead', titleAr: 'بدون أي وسطاء أو تشويش', descEn: 'Work directly via Slack/Teams. No account managers interfering in technical tasks.', descAr: 'تنسيق تقني مباشر مع المطورين في قنوات Slack و Jira الخاصة بكم.' },
      { titleEn: 'Hardware & Ergonomics Included', titleAr: 'شامل كافة الأجهزة والمعدات', descEn: 'We provide modern M-series MacBooks or high-performance PCs and dual monitor setups.', descAr: 'نوفر أحدث أجهزة اللابتوب وشاشات العرض الاحترافية لكل مهندس.' }
    ],
    vettingStages: [
      { step: '01', titleEn: 'Algorithmic & Stack Assessment', titleAr: 'اختبار الخوارزميات وهياكل البيانات', descEn: 'Testing algorithmic problem-solving and clean code fundamentals.', descAr: 'تقييم كفاءة التفكير المنطقي وكتابة الأكواد النظيفة.' },
      { step: '02', titleEn: 'Live Coding Challenge', titleAr: 'تحدي برمجة عملي ومباشر', descEn: 'Pair programming session building a real-world component in 60 minutes.', descAr: 'جلسة برمجة تفاعلية لبناء نموذج تطبيقي حقيقي في 60 دقيقة.' },
      { step: '03', titleEn: 'System Architecture Interview', titleAr: 'مقابلة المعمارية وتصميم الأنظمة', descEn: 'Evaluating database indexing, caching strategies, and API security.', descAr: 'نقاش حول تصميم الأنظمة، قواعد البيانات، وتحمل الضغط العالي.' },
      { step: '04', titleEn: 'Verbal English & Soft Skills Test', titleAr: 'تقييم الطلاقة والتواصل بالإنجليزية', descEn: 'Assessing communication clarity and proactive collaboration skills.', descAr: 'اختبار مهارات التعبير وشرح الأفكار التقنية بطلاقة ووضوح.' },
      { step: '05', titleEn: 'Reference Validation', titleAr: 'التأكد من التوصيات المهنية', descEn: 'Verifying past employment tenure and engineering contributions.', descAr: 'التواصل مع شركات سابقة للتأكد من الانضباط وجودة المخرجات.' },
      { step: '06', titleEn: 'Client Final Interview', titleAr: 'المقابلة الفنية النهائية معك', descEn: 'Your senior team interviews the candidate for final project confirmation.', descAr: 'مقابلتك النهائية للمرشح لاعتماد انضمامه لفريقك البرمجي.', highlight: true }
    ],
    talentProfiles: [
      { titleEn: 'Full-Stack Next.js / Node Engineer', titleAr: 'مهندس Full-Stack Next.js و Node', experienceEn: "5 years' experience", experienceAr: 'خبرة 5 سنوات', skillsEn: 'TypeScript, Next.js 15, Node.js, PostgreSQL, Prisma, Redis', skillsAr: 'TypeScript, Next.js 15, Node.js, PostgreSQL, Prisma, Redis', builtEn: 'High-throughput e-commerce platforms with sub-100ms API responses', builtAr: 'منصات تجارة إلكترونية سريعة مع معالجة ملايين الطلبات', englishEn: 'Fluent (C1)', englishAr: 'طلاقة تامة (C1)' },
      { titleEn: 'Senior Flutter Developer', titleAr: 'مطور تطبيقات Flutter أول', experienceEn: "6 years' experience", experienceAr: 'خبرة 6 سنوات', skillsEn: 'Flutter, Dart, Bloc, Clean Architecture, Firebase, CI/CD', skillsAr: 'Flutter, Dart, Bloc, Clean Architecture, Firebase, CI/CD', builtEn: 'FinTech wallet & delivery apps with 500k+ downloads on stores', builtAr: 'تطبيقات محافظ إلكترونية وتوصيل بأكثر من 500 ألف تحميل', englishEn: 'Fluent (C1)', englishAr: 'طلاقة تامة (C1)' },
      { titleEn: 'Senior Python / FastAPI Engineer', titleAr: 'مهندس Python و FastAPI أول', experienceEn: "7 years' experience", experienceAr: 'خبرة 7 سنوات', skillsEn: 'Python, FastAPI, Celery, RabbitMQ, Docker, AWS ECS', skillsAr: 'Python, FastAPI, Celery, RabbitMQ, Docker, AWS ECS', builtEn: 'Scalable data ingestion pipelines & real-time analytics engines', builtAr: 'خطوط معالجة بيانات ضخمة ومحركات تحليلات فورية', englishEn: 'Professional (B2+)', englishAr: 'إتقان مهني ممتاز (B2+)' },
      { titleEn: 'DevOps & Cloud Engineer', titleAr: 'مهندس DevOps وسحابيات', experienceEn: "5 years' experience", experienceAr: 'خبرة 5 سنوات', skillsEn: 'Kubernetes, Terraform, AWS, GitHub Actions, Prometheus', skillsAr: 'Kubernetes, Terraform, AWS, GitHub Actions, Prometheus', builtEn: 'Multi-region zero-downtime infrastructure for global fintech', builtAr: 'بنية سحابية متعددة المناطق بدون أي توقف لشركات مالية', englishEn: 'Fluent (C1)', englishAr: 'طلاقة تامة (C1)' }
    ],
    exampleTeam: {
      titleEn: 'Example: Scaling a FinTech Squad from 2 to 8 Developers',
      titleAr: 'نموذج تطبيقي: توسيع فريق شركة تقنية مالية من مطورين اثنين إلى 8 مهندسين',
      descEn: 'A digital banking startup needed to launch its credit scoring module. Within 12 days, we recruited 3 back-end Go engineers, 2 React Native developers, 1 QA automation engineer, and a DevOps specialist. The entire pod was operational and merged their first pull request in week two.',
      descAr: 'شركة تقنية مالية ناشئة كانت بحاجة لإطلاق نظام التقييم الائتماني بسرعة. خلال 12 يوماً، قمنا بتعيين 3 مهندسي Go، مطوري React Native، مهندس أتمتة جودة، وخبير DevOps. بدأ الفريق بأكمله العمل ودمج أول ميزة برمجية في الأسبوع الثاني.',
      ctaEn: 'Explore Developer Squad Shapes →',
      ctaAr: 'استعرض هياكل فرق التطوير ←'
    },
    whyChooseUs: [
      { titleEn: 'Deep technical screening', titleAr: 'تصفية واختبارات فنية عميقة', descEn: 'We are software engineers ourselves; we vet candidates using production-grade code tests.', descAr: 'نحن مهندسو برمجيات؛ نختبر المرشحين باختبارات واقعية ومعايير إنتاجية صارمة.' },
      { titleEn: 'Low turnover, high retention', titleAr: 'معدل استقرار وظيفي استثنائي', descEn: 'Competitive compensation, great office environment, and learning stipends keep talent loyal.', descAr: 'رواتب مجزية وبيئة عمل محفزة تجعل المهندسين مستقرين ومخلصين لمنتجك لسنوات.' },
      { titleEn: 'Timezone synergy with Europe & GCC', titleAr: 'تزامن مثالي مع أوروبا والخليج', descEn: 'Cairo is UTC+2, sharing 7 to 8 working hours with London, Berlin, Riyadh, and Dubai.', descAr: 'القاهرة (توقيت UTC+2) تشارك 7 إلى 8 ساعات عمل رسمية مع الرياض ودبي ولندن.' },
      { titleEn: 'Comprehensive equipment included', titleAr: 'أحدث التجهيزات التقنية مشمولة', descEn: 'No need to ship hardware across borders; we handle all procurement and IT security.', descAr: 'لا داعي لشحن أجهزة عبر الحدود؛ نتكفل بتوفير كافة الأجهزة وإجراءات الأمان.' },
      { titleEn: 'Seamless replacement SLA', titleAr: 'ضمان الاستبدال السلس', descEn: 'Contractually bound to supply qualified replacements within 14 business days.', descAr: 'ملتزمون تعاقدياً بتوفير بدائل مؤهلة خلال 14 يوم عمل في حال الحاجة.' },
      { titleEn: 'Transparent fixed monthly rate', titleAr: 'تسعير شهري ثابت بدون مفاجآت', descEn: 'You know exactly what you pay each month with zero surprises or unexpected fees.', descAr: 'تعرف بدقة التكلفة الشهرية الثابتة دون أي رسوم غير متوقعة أو فواتير خفية.' }
    ],
    gulfSection: {
      titleEn: 'Seamless Collaboration for GCC Tech Hubs',
      titleAr: 'تكامل هندسي مباشر مع شركات التكنولوجيا في الخليج',
      descEn: 'From Riyadh Front to Dubai Internet City, GCC companies rely on our Cairo engineers to build core systems with identical working days, shared language, and zero cultural gap.',
      descAr: 'من واجهة الرياض إلى مدينة دبي للإنترنت، تعتمد كبرى الشركات على مهندسينا في القاهرة لبناء أنظمتها الحيوية بنفس ساعات العمل والتوافق الثقافي واللغوي الكامل.'
    },
    faqs: [
      { qEn: 'Can I test the developer before committing to a contract?', qAr: 'هل يمكنني اختبار المطور عملياً قبل توقيع العقد؟', aEn: 'Yes. You conduct technical interviews and pair-programming tests. Furthermore, the first 30 days serve as a money-back / free-replacement trial period.', aAr: 'نعم بكل تأكيد. تجري المقابلة الفنية واختبارات البرمجة بنفسك، وتعتبر أول 30 يوماً فترة تجربة مضمونة.' },
      { qEn: 'Do developers work solely on my product or split time?', qAr: 'هل يعمل المطور متفرغاً لمشروعي فقط أم يشارك في مشاريع أخرى؟', aEn: '100% exclusive dedication. The developers you hire work full-time (40 hours per week) solely on your codebase and backlog. They do not juggle multiple clients.', aAr: 'تفرغ كامل 100%. يعمل المهندسون 40 ساعة أسبوعياً مخصصة حصرياً لك ولمشروعك فقط دون مشاركة أي عميل آخر.' },
      { qEn: 'How are communication and daily stand-ups handled?', qAr: 'كيف تدار الاجتماعات اليومية والتواصل اليومي؟', aEn: 'Developers join your company’s internal Slack, Microsoft Teams, Jira, and Google Meet just like your in-house staff.', aAr: 'ينضم المطورون لحسابات Slack أو Teams أو Jira الخاصة بشركتك تماماً كفريقك الداخلي.' },
      { qEn: 'What equipment and development setup do they get?', qAr: 'ما هي الأجهزة وبيئة التطوير التي نوفرها للمطورين؟', aEn: 'We equip them with high-performance laptops (e.g. Apple MacBook Pro or equivalent workstations), dual 27-inch monitors, mechanical keyboards, and enterprise VPNs.', aAr: 'نوفر أجهزة MacBook Pro أو محطات عمل متطورة، مع شاشات مزدوجة، وإنترنت فائق السرعة وشبكات VPN آمنة.' }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 03. AI & SOFTWARE TEAMS
  // ──────────────────────────────────────────────────────────────────────────
  'ai-teams': {
    slug: 'ai-teams',
    badgeEn: 'NEXT-GEN AI SQUADS',
    badgeAr: 'فرق الذكاء الاصطناعي التوليدي',
    titleEn: 'Dedicated AI & Machine Learning Squads: From RAG to Autonomous Agents',
    titleAr: 'فرق هندسية مخصصة للذكاء الاصطناعي: من RAG وحتى الوكلاء الذاتيين',
    taglineEn: 'PRODUCTION-GRADE AI',
    taglineAr: 'حلول ذكاء اصطناعي جاهزة للنشر المؤسسي',
    heroDescEn: 'Deploy full-stack AI engineering pods skilled in LLM fine-tuning, RAG architectures, LangChain, agentic workflows, vector search, and production MLOps. Build scalable AI products without recruiting friction.',
    heroDescAr: 'وظف فرقاً متكاملة من مهندسي الذكاء الاصطناعي المتخصصين في ضبط النماذج اللغوية (Fine-tuning)، أنظمة RAG، أطر LangChain، والوكلاء الأذكياء. حول رؤيتك لمنتج ذكاء اصطناعي منافس بسرعة وأمان.',
    accentColor: '#0EA5E9',
    accentBg: 'rgba(14, 165, 233, 0.14)',
    heroImage: '/assets/aistudio/screencapture-bitandbits-services-offshore-outsourcing-2026-11-01-21_20_13_c6aed380.png',
    metrics: [
      { labelEn: 'Generative AI Leads', labelAr: 'خبراء ذكاء اصطناعي', subEn: 'LLM, RAG, Agents & MLOps', subAr: 'نماذج لغوية، RAG، ووكلاء أذكياء' },
      { labelEn: 'Production Ready', labelAr: 'جاهز للنشر الحقيقي', subEn: 'enterprise latency & security', subAr: 'سرعة استجابة وأمان مؤسسي' },
      { labelEn: 'Turnkey Pods', labelAr: 'فرق متكاملة جاهزة', subEn: 'AI lead + devs + QA', subAr: 'قائد تقني + مطورون + مهندس جودة' },
      { labelEn: '100% IP Ownership', labelAr: 'ملكية النماذج والأكواد', subEn: 'weights, prompts & pipelines', subAr: 'الأوزان، التعليمات، وخطوط البيانات' }
    ],
    steps: [
      { num: '01', titleEn: 'AI Blueprint & Scope Definition', titleAr: 'تحديد المخطط المعماري ونطاق الـ AI', descEn: 'Analyze prompt strategies, embedding models, latency targets, and vector store requirements.', descAr: 'دراسة استراتيجية النماذج اللغوية، قواعد البيانات المتجهة، ومتطلبات الأداء.' },
      { num: '02', titleEn: 'Curate the AI Engineering Pod', titleAr: 'تشكيل الفريق الهندسي المتخصص', descEn: 'Selecting AI research engineers, backend API developers, and prompt architects.', descAr: 'اختيار مهندسي الذكاء الاصطناعي، مطوري الواجهات البرمجية، وخبراء البيانات.' },
      { num: '03', titleEn: 'Architecture & Security Vetting', titleAr: 'مراجعة الأمان والخصوصية والمعمارية', descEn: 'Ensure strict PII data masking, zero hallucination guardrails, and cloud security.', descAr: 'ضمان حماية البيانات الحساسة، حواجز الحماية من الهلوسة، والتشفير السحابي.' },
      { num: '04', titleEn: 'Cloud & GPU Cluster Provisioning', titleAr: 'تجهيز بيئات الحوسبة وخوادم الـ GPU', descEn: 'Configuring AWS SageMaker, GCP Vertex AI, or private inference clusters.', descAr: 'إعداد منصات AWS SageMaker أو Vertex AI لتشغيل النماذج بكفاءة.' },
      { num: '05', titleEn: 'Rapid Iterative Model Deployment', titleAr: 'نشر وتطوير النماذج في سباقات سريعة', descEn: 'Shipping functional RAG and agent pipelines with automated evaluation benchmarks.', descAr: 'إطلاق خطوط RAG ووكلاء ذكاء اصطناعي مع قياس دقة الإجابات آلياً.' },
      { num: '06', titleEn: 'Continuous Fine-Tuning & MLOps', titleAr: 'المراقبة والتحسين المستمر MLOps', descEn: 'Active monitoring of token costs, inference latency, and retrieval accuracy.', descAr: 'مراقبة تكاليف استهلاك التوكنز وسرعة الاستجابة ودقة الاسترجاع دورياً.' }
    ],
    hireCategories: [
      { tagEn: 'RAG & SEARCH', tagAr: 'البحث الدلالي RAG', titleEn: 'Enterprise RAG Specialists', titleAr: 'خبراء RAG للمؤسسات', descEn: 'Building hybrid search across vector and lexical stores with re-ranking models.', descAr: 'أنظمة بحث ذكية تسترجع البيانات من ملايين المستندات بدقة فائقة.', href: '/offshore-teams/hire-by-role' },
      { tagEn: 'AUTONOMOUS AGENTS', tagAr: 'الوكلاء الأذكياء', titleEn: 'Agentic Workflow Architects', titleAr: 'معماريو الوكلاء المستقلين', descEn: 'LangGraph, AutoGen, and tool-calling agents capable of multi-step reasoning.', descAr: 'بناء وكلاء قادرين على التفكير متعدد الخطوات وتنفيذ الإجراءات آلياً.', href: '/offshore-teams/hire-by-role' },
      { tagEn: 'FINE-TUNING', tagAr: 'تدريب النماذج', titleEn: 'LLM Adaptation Engineers', titleAr: 'مهندسو ضبط وتدريب النماذج', descEn: 'LoRA, QLoRA, and domain-specific dataset generation for custom open models.', descAr: 'تدريب النماذج مفتوحة المصدر وتخصيصها لمجال عملك بأعلى كفاءة.', href: '/offshore-teams/hire-by-role' },
      { tagEn: 'MLOPS & INFRA', tagAr: 'البنية التحتية للـ AI', titleEn: 'Production MLOps Leads', titleAr: 'خبراء خطوط تشغيل الـ MLOps', descEn: 'Quantization, vLLM inference serving, guardrails, and cost optimization.', descAr: 'تسريع تشغيل النماذج، خفض تكاليف الخوادم، وتأمين الحماية.', href: '/offshore-teams/hire-by-role' }
    ],
    workplaceModels: [
      { tagEn: 'DEDICATED POD', tagAr: 'فريق ذكاء اصطناعي متفرغ', titleEn: 'Full Turnkey AI Squad', titleAr: 'فريق هندسي شامل ومتكامل', descEn: 'Tech Lead + 2 AI Engineers + 1 Full-Stack Dev + 1 QA specialist dedicated to your roadmap.', descAr: 'قائد تقني + مهندسي ذكاء اصطناعي + مطور ويب + مهندس جودة لمنتجك.' },
      { tagEn: 'EMBEDDED SPECIALIST', tagAr: 'خبير ذكاء اصطناعي مدمج', titleEn: 'Add an AI Lead to Your Core Team', titleAr: 'دمج خبير AI مع فريقك الحالي', descEn: 'A single senior AI engineer to guide architecture, vector embeddings, and prompt chains.', descAr: 'مهندس ذكاء اصطناعي أول ينضم لفريقك لقيادة التطوير التقني.' },
      { tagEn: 'CAIRO AI LAB', tagAr: 'مختبر الذكاء الاصطناعي بالقاهرة', titleEn: 'Office-based R&D team', titleAr: 'فريق بحث وتطوير في مقرنا', descEn: 'Working in our secure lab with high-speed GPU connectivity and data compliance.', descAr: 'بيئة آمنة تضمن سرية البيانات وسرعة المعالجة على أعلى مستوى.' }
    ],
    riskCommitments: [
      { titleEn: 'Data Privacy & Zero Training', titleAr: 'حماية تامة وسرية للبيانات', descEn: 'Guaranteed: your proprietary data is never used to train public foundational models.', descAr: 'ضمان تعاقدي بعدم استخدام بياناتك الخاصة لتدريب أي نماذج عامة.' },
      { titleEn: 'Cost Guardrails & Token Limits', titleAr: 'حماية الميزانية وضبط التكاليف', descEn: 'Hard telemetry and caching mechanisms to prevent runaway API token charges.', descAr: 'أنظمة كاش وتحكم ذكية تمنع أي تجاوزات في فواتير واجهات الـ AI.' },
      { titleEn: 'Complete Code & Model Weights', titleAr: 'ملكية تامة لكافة الأوزان والأكواد', descEn: 'All pipelines, custom datasets, synthetic training pairs, and weights belong to you.', descAr: 'كافة المخرجات، الأوزان، وقواعد البيانات ملكية حصرية لشركتكم.' },
      { titleEn: 'Hallucination Mitigation SLA', titleAr: 'معايير صارمة لضبط دقة الإجابات', descEn: 'Rigorous benchmark evaluation sets and fallback logic to ensure factual accuracy.', descAr: 'اختبارات تقييم مستمرة وحواجز أمان لضمان دقة مخرجات الذكاء الاصطناعي.' },
      { titleEn: 'Multi-Model Fallback', titleAr: 'مرونة عدم الارتباط بنموذج واحد', descEn: 'Architectures engineered to swap between OpenAI, Claude, Gemini, or open-source Llama.', descAr: 'معمارية مرنة تتيح التبديل بسهولة بين مختلف مزودي النماذج اللغوية.' },
      { titleEn: 'Senior AI Oversight', titleAr: 'إشراف معماري من كبار خبراء الـ AI', descEn: 'Continuous architectural input from our veteran AI leads across all sprint reviews.', descAr: 'إشراف مستمر من كبار مهندسينا لضمان اتباع أفضل الممارسات العالمية.' }
    ],
    vettingStages: [
      { step: '01', titleEn: 'Math, Linear Algebra & ML Theory', titleAr: 'فحص أساسيات الرياضيات ونظريات التعلم الآلي', descEn: 'Testing matrix calculus, probability, loss functions, and optimization.', descAr: 'التأكد من الفهم الرياضي والنظري العميق لأساسيات الذكاء الاصطناعي.' },
      { step: '02', titleEn: 'Python & PyTorch Coding Test', titleAr: 'اختبار برمجي عملي في Python و PyTorch', descEn: 'Timed challenge evaluating data transformation, tensor operations, and clean code.', descAr: 'تحدي برمجي لقياس جودة الأكواد ومعالجة البيانات المعقدة.' },
      { step: '03', titleEn: 'RAG Pipeline & Embeddings Design', titleAr: 'تصميم واختبار بنية RAG والاسترجاع', descEn: 'Hands-on task creating chunking strategies, vector index queries, and hybrid search.', descAr: 'بناء نظام استرجاع دلالي دقيق وحساب درجات التشابه وضبط النتائج.' },
      { step: '04', titleEn: 'Model Latency & Production Serving', titleAr: 'اختبار سرعة الاستجابة والنشر الإنتاجي', descEn: 'Designing caching layers, streaming responses, and vLLM / TensorRT deployment.', descAr: 'اختبار قدرة المرشح على تسريع زمن الاستجابة وبث الإجابات فورياً.' },
      { step: '05', titleEn: 'English Communication & Business Logic', titleAr: 'طلاقة التواصل بالإنجليزية وفهم متطلبات الأعمال', descEn: 'Ensuring the engineer explains complex probabilistic models in plain commercial terms.', descAr: 'شرح المبادئ التقنية المعقدة بلغة واضحة وإنجليزية طليقة.' },
      { step: '06', titleEn: 'Client Architectural Approval', titleAr: 'المقابلة الفنية النهائية مع شركتك', descEn: 'Discuss your product roadmap directly with the engineer before making your offer.', descAr: 'مناقشة خطة منتجك ومستهدفاتك مباشرة مع المرشح قبل اعتماده.', highlight: true }
    ],
    talentProfiles: [
      { titleEn: 'Lead Generative AI Architect', titleAr: 'معماري ذكاء اصطناعي أول', experienceEn: "7 years' experience", experienceAr: 'خبرة 7 سنوات', skillsEn: 'LangChain, LangGraph, Python, Vector DBs, OpenAI, Claude APIs', skillsAr: 'LangChain, LangGraph, Python, Vector DBs, OpenAI, Claude APIs', builtEn: 'Enterprise RAG over 10M legal & financial PDF documents', builtAr: 'نظام بحث وتحليل RAG لملايين المستندات القانونية والمالية', englishEn: 'Fluent (C1)', englishAr: 'طلاقة تامة (C1)' },
      { titleEn: 'Senior AI Backend Engineer', titleAr: 'مهندس نظم خلفية للـ AI', experienceEn: "5 years' experience", experienceAr: 'خبرة 5 سنوات', skillsEn: 'FastAPI, Redis, Celery, Qdrant, Pinecone, Docker', skillsAr: 'FastAPI, Redis, Celery, Qdrant, Pinecone, Docker', builtEn: 'Sub-50ms streaming inference gateway handling 15M daily requests', builtAr: 'بوابة معالجة سريعة تخدم 15 مليون طلب استعلام يومياً', englishEn: 'Fluent (C1)', englishAr: 'طلاقة تامة (C1)' },
      { titleEn: 'MLOps & Inference Engineer', titleAr: 'مهندس MLOps وتشغيل النماذج', experienceEn: "6 years' experience", experienceAr: 'خبرة 6 سنوات', skillsEn: 'vLLM, TensorRT-LLM, AWS SageMaker, Kubernetes, Triton', skillsAr: 'vLLM, TensorRT-LLM, AWS SageMaker, Kubernetes, Triton', builtEn: 'Custom Llama 3 fine-tuning and private multi-GPU deployment', builtAr: 'تدريب ونشر نماذج Llama 3 مخصصة على خوادم سحابية خاصة', englishEn: 'Professional working proficiency', englishAr: 'إتقان مهني ممتاز' },
      { titleEn: 'AI Evaluation & Data Specialist', titleAr: 'أخصائي تقييم جودة الـ AI وجودة البيانات', experienceEn: "4 years' experience", experienceAr: 'خبرة 4 سنوات', skillsEn: 'Ragas, DeepEval, Python, Synthetic Data Generation, Human-in-loop', skillsAr: 'Ragas, DeepEval, Python, Synthetic Data Generation, Human-in-loop', builtEn: 'Automated hallucination testing testbeds with 99.2% ground truth accuracy', builtAr: 'بناء منصات اختبار آلية لكشف الهلوسة بدقة بلغت 99.2%', englishEn: 'Fluent (C1)', englishAr: 'طلاقة تامة (C1)' }
    ],
    exampleTeam: {
      titleEn: 'Example: An AI Agent Pod for an Enterprise SaaS Platform',
      titleAr: 'نموذج تطبيقي: فريق وكلاء أذكياء لمنصة برمجية سحابية',
      descEn: 'A B2B SaaS company needed an autonomous AI copilot to automate customer support and workflow triggers. We deployed a team consisting of 1 Lead AI Architect, 2 Python Backend Developers, 1 React Frontend Engineer, and a QA Automation Lead. Within 6 weeks, their pilot AI copilot reduced support ticket volume by 42%.',
      descAr: 'شركة برمجيات للمؤسسات احتاجت بناء مساعد ذكي مستقل لأتمتة خدمة العملاء وإجراءات العمل. وفرنا لها فريقاً مكوناً من قائد معماري للذكاء الاصطناعي، مطوري بايثون، مطور واجهات، وقائد فحص جودة. في غضون 6 أسابيع خفض المساعد الذكي تذاكر الدعم بنسبة 42%.',
      ctaEn: 'Request an AI Squad Proposal →',
      ctaAr: 'اطلب عرض فريق ذكاء اصطناعي ←'
    },
    whyChooseUs: [
      { titleEn: 'Pioneering AI engineering practice', titleAr: 'خبرة عملية رائدة في الذكاء الاصطناعي', descEn: 'We have been deploying LLM and vector architectures since the early days of modern GenAI.', descAr: 'نمتلك سجلاً حافلاً في بناء ونشر النماذج اللغوية وقواعد البيانات المتجهة تجارياً.' },
      { titleEn: 'Zero recruitment lag', titleAr: 'انطلاق فوري دون شهور بحث', descEn: 'Skip the fierce global competition for AI talent. Access pre-vetted senior engineers immediately.', descAr: 'تجاوز المنافسة العالمية الشديدة واحصل على نخبة خبراء الذكاء الاصطناعي فوراً.' },
      { titleEn: 'Strict enterprise security standards', titleAr: 'أعلى معايير أمان وخصوصية البيانات', descEn: 'We enforce ISO-27001 data isolation and zero external telemetry leakages.', descAr: 'نطبق معايير صارمة لعزل البيانات تضمن عدم تسريب أي معلومة خارج بيئتكم.' },
      { titleEn: 'Comprehensive MLOps tooling', titleAr: 'أدوات متطورة للمراقبة والتشغيل', descEn: 'Equipped with state-of-the-art telemetry, tracing, and prompt versioning tools.', descAr: 'نوفر أحدث أدوات التتبع وتتبع التوكنز وضبط إصدارات النماذج والأكواد.' },
      { titleEn: 'Cost-effective high compute management', titleAr: 'إدارة ذكية واقتصادية لموارد الـ GPU', descEn: 'Our engineers optimize model weights and caching to slash your monthly cloud bills.', descAr: 'تحسين حجم النماذج والاعتماد على الكاش الذكي لخفض فواتير السحابة الشهرية.' },
      { titleEn: 'Complete IP & model assignment', titleAr: 'ملكية فكرية كاملة لكل ما يتم بناؤه', descEn: 'Everything created belongs to you with full legal assignment and zero vendor lock-in.', descAr: 'كافة الخوارزميات والبيانات والأكواد تصبح ملكية حصرية لشركتكم بالكامل.' }
    ],
    gulfSection: {
      titleEn: 'Empowering National AI Initiatives in KSA & UAE',
      titleAr: 'دعم مبادرات واستراتيجيات الذكاء الاصطناعي في السعودية والإمارات',
      descEn: 'Aligned with Saudi Vision 2030 and UAE National AI Strategy 2031, our Cairo engineering pods provide the specialized talent required to build world-class sovereign AI applications.',
      descAr: 'بالتوافق مع رؤية السعودية 2030 واستراتيجية الإمارات للذكاء الاصطناعي 2031، توفر فرقنا الهندسية الكفاءات المتقدمة لبناء تطبيقات ذكاء اصطناعي وطنية رائدة.'
    },
    faqs: [
      { qEn: 'Can your team work with private models like Llama or Mistral?', qAr: 'هل يمكن لفريقكم العمل مع نماذج خاصة مثل Llama أو Mistral؟', aEn: 'Absolutely. We specialize in both hosted APIs (OpenAI, Anthropic, Gemini) and self-hosted open-weights models (Llama 3, Mistral, Gemma) deployed on private GPU clusters.', aAr: 'نعم بكل تأكيد. لدينا خبرة واسعة في كل من الواجهات السحابية وفي استضافة وتدريب النماذج مفتوحة المصدر على خوادمكم الخاصة.' },
      { qEn: 'How do you guarantee that our company data remains confidential?', qAr: 'كيف تضمنون بقاء بيانات شركتنا في سرية تامة؟', aEn: 'All engineers sign strict NDAs and work within your enterprise cloud boundaries (VPC, zero public egress). Your data is never exposed to public training loops.', aAr: 'يوقع المهندسون عقود عدم إفصاح صارمة ويعملون داخل شبكتكم السحابية الخاصة المشفرة مع منع تام لنقل البيانات خارجها.' },
      { qEn: 'What is the role of an AI Pod Leader?', qAr: 'ما هو دور قائد فريق الذكاء الاصطناعي (AI Lead)؟', aEn: 'The Lead oversees model architecture, prompt engineering quality, retrieval benchmarks, and coordinates daily sprint deliverables with your product team.', aAr: 'يشرف القائد على معمارية النماذج، وضمان دقة الإجابات، وتنسيق المهام اليومية مع فريق منتجكم لضمان سرعة الإنجاز.' }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 04. HIRE BY ROLE
  // ──────────────────────────────────────────────────────────────────────────
  'hire-by-role': {
    slug: 'hire-by-role',
    badgeEn: 'PRECISION STAFFING',
    badgeAr: 'التوظيف التخصصي الدقيق',
    titleEn: 'Hire by Technical Role: Full-Stack, Mobile, DevOps, QA & UI/UX',
    titleAr: 'التوظيف حسب الدور التقني: ويب، هواتف، ديف أوبس، جودة، وتصميم',
    taglineEn: 'SPECIALIZED TALENT',
    taglineAr: 'تخصص عميق وخبرة ميدانية في كل دور',
    heroDescEn: 'Select individual senior specialists or build a blended squad with exact technical expertise in Laravel, React, Node.js, Flutter, AWS, and modern automated testing. Hand-picked candidates matching your exact job descriptions.',
    heroDescAr: 'اختر كفاءات فردية متخصصة أو ابنِ فريقاً متكاملاً يتمتع بخبرات عميقة في Laravel، React، Node.js، Flutter، السحابيات، واختبارات الجودة. مرشحون يتم اختيارهم بدقة لمطابقة متطلباتك بالتفصيل.',
    accentColor: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.15)',
    heroImage: '/assets/aistudio/screencapture-bitandbits-services-offshore-outsourcing-2026-11-01-21_20_13_c6aed380.png',
    metrics: [
      { labelEn: '25+ Tech Roles', labelAr: '+25 دور تقني', subEn: 'all major stacks & seniority', subAr: 'كافة اللغات وأطر العمل والخبرات' },
      { labelEn: 'Matched in 72h', labelAr: 'ترشيح خلال 72 ساعة', subEn: 'first CV shortlist delivered', subAr: 'تسليم أول قائمة مرشحين مؤهلين' },
      { labelEn: 'Zero Recruiter Fees', labelAr: 'بدون أي عمولات توظيف', subEn: 'transparent flat monthly rate', subAr: 'تسعير شهري مباشر وشامل' },
      { labelEn: 'Senior Architects', labelAr: 'إشراف كبار المهندسين', subEn: 'ongoing technical leadership', subAr: 'دعم فني استشاري مستمر' }
    ],
    steps: [
      { num: '01', titleEn: 'Submit Role Specification', titleAr: 'إرسال التوصيف الوظيفي للدور', descEn: 'Share your exact tech stack requirements, seniority level, and key responsibilities.', descAr: 'شاركنا المتطلبات التقنية الدقيقة، سنوات الخبرة، والمهام الرئيسية للمنصب.' },
      { num: '02', titleEn: 'Internal Database Matching', titleAr: 'المطابقة مع قاعدة بيانات الكفاءات', descEn: 'Our technical team screens through our proprietary pool of pre-vetted developers.', descAr: 'نبحث في قاعدة بياناتنا الحصرية للكفاءات الهندسية المؤهلة والمختبرة.' },
      { num: '03', titleEn: 'Rigorous Technical Assessment', titleAr: 'فحص فني واختبار الكود الحي', descEn: 'Evaluating real coding standards, architecture depth, and problem-solving speed.', descAr: 'تقييم كتابة الأكواد ومستوى هندسة البرمجيات وسرعة حل المشكلات.' },
      { num: '04', titleEn: 'Client Direct Interview', titleAr: 'مقابلتك الفنية مع المرشح', descEn: 'Conduct your own technical assessment and confirm culture and team alignment.', descAr: 'إجراء المقابلة الفنية والاطمئنان للتوافق الشخصي والمهني مع الفريق.' },
      { num: '05', titleEn: 'Seamless Onboarding', titleAr: 'التجهيز والانضمام للعمل', descEn: 'Hardware setup, contracts, NDA, and tool access completed in 48 hours.', descAr: 'توفير الأجهزة، توقيع العقود، ومنح الصلاحيات خلال 48 ساعة فقط.' },
      { num: '06', titleEn: 'Ongoing Support & Account Review', titleAr: 'المتابعة والدعم المستمر', descEn: 'Bi-weekly check-ins ensuring high velocity, smooth delivery, and developer happiness.', descAr: 'متابعة دورية كل أسبوعين لضمان أعلى مستويات الإنتاجية والرضا التام.' }
    ],
    hireCategories: [
      { tagEn: 'WEB DEV', tagAr: 'تطوير الويب', titleEn: 'Full-Stack & Back-End Roles', titleAr: 'أدوار تطوير الويب والواجهات الخلفية', descEn: 'Laravel, Node.js, Python, Go, Next.js, React, Vue, and Angular engineers.', descAr: 'مهندسو Laravel، Node.js، Python، Go، Next.js، React لمختلف المشاريع.', href: '/offshore-teams/hire-developers' },
      { tagEn: 'MOBILE', tagAr: 'تطبيقات الهواتف', titleEn: 'Native & Cross-Platform Leads', titleAr: 'أدوار تطبيقات الهواتف الذكية', descEn: 'Swift (iOS), Kotlin (Android), React Native, and Flutter developers.', descAr: 'مطورون محترفون في بناء تطبيقات سريعة للهواتف الذكية بنظامي iOS و Android.', href: '/offshore-teams/hire-developers' },
      { tagEn: 'QUALITY & OPS', tagAr: 'الجودة والعمليات', titleEn: 'QA Automation & DevOps Leads', titleAr: 'أدوار فحص الجودة والسحابيات', descEn: 'Cypress/Playwright automation engineers, Site Reliability Engineers, and AWS architects.', descAr: 'أتمتة الفحوصات الشاملة وإدارة البنى التحتية السحابية باحترافية.', href: '/offshore-teams/hire-developers' },
      { tagEn: 'PRODUCT & DESIGN', tagAr: 'التصميم والمنتج', titleEn: 'UI/UX Designers & Product Owners', titleAr: 'أدوار تصميم الواجهات وإدارة المنتجات', descEn: 'Figma design system architects, user researchers, and technical project managers.', descAr: 'تصميم أنظمة واجهات متقدمة على Figma وتنسيق سباقات التطوير بكفاءة.', href: '/services/branding-identity' }
    ],
    workplaceModels: [
      { tagEn: 'INDIVIDUAL EXPERT', tagAr: 'خبير فردي مخصص', titleEn: 'Plug-and-play Specialist', titleAr: 'خبير ينضم مباشرة لفريقك الحالي', descEn: 'A senior engineer embedded into your existing team to fill a specific technical gap.', descAr: 'مهندس محترف يسد فجوة تقنية محددة ويندمج في فريقك الحالي فوراً.' },
      { tagEn: 'BLENDED SQUAD', tagAr: 'فريق تخصصي متكامل', titleEn: 'Multi-disciplinary Pod', titleAr: 'فريق متعدد التخصصات', descEn: 'A complete balanced team with backend, frontend, mobile, UI/UX, and QA roles.', descAr: 'فريق متوازن يضم كل الأدوار المطلوبة لبناء منتج كامل من الصفر.' },
      { tagEn: 'MANAGED CAPACITY', tagAr: 'طاقة تشغيلية مرنة', titleEn: 'Elastic Team Extension', titleAr: 'توسيع مرن حسب حجم العمل', descEn: 'Scale your engineering capacity up or down according to sprint release cycles.', descAr: 'زيادة أو تقليل عدد المهندسين حسب مراحل إطلاق الميزات الكبرى.' }
    ],
    riskCommitments: [
      { titleEn: 'Guaranteed Replacement SLA', titleAr: 'ضمان الاستبدال خلال فترة محددة', descEn: 'If a staff member leaves or does not perform, we deliver qualified replacements in 14 days.', descAr: 'التزام تعاقدي بتوفير بديل مؤهل خلال 14 يوماً دون أي تكلفة إضافية.' },
      { titleEn: 'Transparent Fixed Salaries', titleAr: 'رواتب واضحة بدون عمولات مخفية', descEn: 'You know exactly what the engineer earns and what our management fee covers.', descAr: 'شفافية كاملة حول دخل المهندس والتكاليف الإدارية والتشغيلية المشمولة.' },
      { titleEn: 'Full Legal Employment', titleAr: 'توظيف قانوني وتأمينات رسمية', descEn: 'All engineers are employed with formal contracts, social insurance, and medical coverage.', descAr: 'عقود عمل نظامية وتأمينات صحية واجتماعية تضمن الاستقرار والتركيز.' },
      { titleEn: 'Direct Technical Direction', titleAr: 'توجيه هندسي مباشر من طرفكم', descEn: 'You manage their daily tasks, code reviews, and milestones directly.', descAr: 'أنت من يحدد المهام اليومية ومعايير مراجعة الأكواد وجداول الإنجاز.' },
      { titleEn: 'Intellectual Property Protection', titleAr: 'حماية كاملة للأسرار والملكية', descEn: 'Comprehensive contractual assignment of all code, assets, and inventions to your company.', descAr: 'نقل قانوني كامل لكافة حقوق الملكية الفكرية والأكواد لصالح شركتك.' },
      { titleEn: 'Pre-configured Workstations', titleAr: 'أجهزة مجهزة ومؤمنة بالكامل', descEn: 'Equipped with modern hardware, secure encrypted drives, and enterprise endpoint security.', descAr: 'تجهيزات كمبيوتر حديثة وأقراص مشفرة وبرامج حماية متقدمة.' }
    ],
    vettingStages: [
      { step: '01', titleEn: 'Portfolio & Code History Audit', titleAr: 'تدقيق سجل المشاريع السابقة والأكواد', descEn: 'Reviewing real-world commercial software shipped and GitHub contributions.', descAr: 'فحص الأنظمة البرمجية التي شارك المرشح في بنائها سابقاً.' },
      { step: '02', titleEn: 'Role-Specific Technical Assessment', titleAr: 'اختبار فني مخصص لطبيعة الدور', descEn: 'Deep-dive test focused on the exact framework and database technologies needed.', descAr: 'اختبار تطبيقي دقيق في نفس أطر العمل وقواعد البيانات المطلوبة.' },
      { step: '03', titleEn: 'Architecture & System Design Interview', titleAr: 'مقابلة معمارية الأنظمة والتصميم البرمجي', descEn: 'Assessing code maintainability, clean architecture, and design patterns.', descAr: 'تقييم معايير المعمارية النظيفة وقابلية الأكواد للصيانة والتطوير.' },
      { step: '04', titleEn: 'English Fluency & Soft Skills', titleAr: 'تقييم اللغة الإنجليزية ومهارات التواصل', descEn: 'Ensuring clear communication during remote standups and sprint retrospectives.', descAr: 'التأكد من القدرة على التعبير وشرح الأفكار التقنية بطلاقة في الاجتماعات.' },
      { step: '05', titleEn: 'Background & Peer Verification', titleAr: 'فحص الخلفية المهنية والتوصيات', descEn: 'Speaking with former team leads to verify accountability and teamwork.', descAr: 'التواصل مع قادة الفرق السابقين للتأكد من الالتزام وروح الفريق.' },
      { step: '06', titleEn: 'Final Client Selection', titleAr: 'اختيارك النهائي للمرشح الأنسب', descEn: 'You conduct the final conversation to confirm mutual technical and cultural fit.', descAr: 'مقابلتك النهائية للمرشح لاختيار من ينسجم تماماً مع فريقكم.', highlight: true }
    ],
    talentProfiles: [
      { titleEn: 'Senior Laravel / PHP Engineer', titleAr: 'مطور Laravel أول', experienceEn: "8 years' experience", experienceAr: 'خبرة 8 سنوات', skillsEn: 'Laravel, PHP 8.3, MySQL, Redis, Docker, REST/GraphQL', skillsAr: 'Laravel, PHP 8.3, MySQL, Redis, Docker, REST/GraphQL', builtEn: 'High-scale SaaS ERPs with complex payment gateways and multi-tenancy', builtAr: 'أنظمة تخطيط موارد SaaS كبرى مع بوابات دفع ومعمارية متعددة المستأجرين', englishEn: 'Fluent (C1)', englishAr: 'طلاقة تامة (C1)' },
      { titleEn: 'Lead React / Next.js Engineer', titleAr: 'قائد مهندسي React و Next.js', experienceEn: "6 years' experience", experienceAr: 'خبرة 6 سنوات', skillsEn: 'React 19, Next.js App Router, TypeScript, Tailwind, Zustand', skillsAr: 'React 19, Next.js App Router, TypeScript, Tailwind, Zustand', builtEn: 'Sub-second real-time financial dashboards and trading interfaces', builtAr: 'لوحات تحكم مالية فورية ومنصات تداول فائقة السرعة', englishEn: 'Fluent (C1)', englishAr: 'طلاقة تامة (C1)' },
      { titleEn: 'Lead UI/UX & Product Designer', titleAr: 'قائد تصميم الواجهات وتجربة المستخدم', experienceEn: "7 years' experience", experienceAr: 'خبرة 7 سنوات', skillsEn: 'Figma, Design Systems, Mobile UI, Prototyping, User Research', skillsAr: 'Figma, Design Systems, Mobile UI, Prototyping, User Research', builtEn: 'Award-winning mobile apps and design systems used by 1M+ active users', builtAr: 'أنظمة تصميم وتطبيقات هواتف تستخدمها أكثر من مليون مستخدم نشط', englishEn: 'Fluent (C1)', englishAr: 'طلاقة تامة (C1)' },
      { titleEn: 'Senior QA Automation Lead', titleAr: 'قائد مهندسي فحص الجودة والأتمتة', experienceEn: "7 years' experience", experienceAr: 'خبرة 7 سنوات', skillsEn: 'Cypress, Playwright, Jest, CI/CD, Postman, Performance Testing', skillsAr: 'Cypress, Playwright, Jest, CI/CD, Postman, Performance Testing', builtEn: 'Robust test coverage preventing critical bugs across 200+ releases', builtAr: 'تغطية اختبارات آلية شاملة تمنع الأخطاء في مئات الإصدارات البرمجية', englishEn: 'Professional (B2+)', englishAr: 'إتقان مهني ممتاز (B2+)' }
    ],
    exampleTeam: {
      titleEn: 'Example: Staffing 4 Specific Specialists for a HealthTech System',
      titleAr: 'نموذج تطبيقي: توظيف 4 أدوار متخصصة لمنصة رعاية صحية ذكية',
      descEn: 'A telehealth company needed 1 Senior Django Engineer, 1 Flutter Developer, 1 UI/UX Specialist, and 1 QA Tester with HIPAA knowledge. We sourced and presented shortlisted candidates within 5 days. All 4 passed technical interviews and began onboarding in the second week.',
      descAr: 'شركة رعاية صحية رقمية احتاجت مهندس Django أول، مطور Flutter، مصمم تجربة مستخدم، ومهندس فحص جودة. رشحنا الكفاءات المطابقة خلال 5 أيام، واجتاز الجميع المقابلات وبدأوا العمل في الأسبوع الثاني بنجاح.',
      ctaEn: 'Hire by Role Today →',
      ctaAr: 'ابدأ التوظيف حسب الدور الآن ←'
    },
    whyChooseUs: [
      { titleEn: 'Extensive multi-stack talent pool', titleAr: 'قاعدة بيانات واسعة لكافة أطر العمل', descEn: 'From legacy migrations to cutting-edge stacks, we match exact role requirements.', descAr: 'من تحديث الأنظمة القديمة وحتى أحدث أطر العمل السحابية، نوفر الدور المطلوب بدقة.' },
      { titleEn: 'Direct candidate vetting by engineers', titleAr: 'فحص الكفاءات بواسطة مهندسين وليس مسؤولي توظيف عامين', descEn: 'We evaluate technical code competence with peer-to-peer engineering depth.', descAr: 'نختبر الأكواد بمعايير هندسية متخصصة وليست مجرد كلمات مفتاحية في السيرة الذاتية.' },
      { titleEn: 'Zero recruitment markup fees', titleAr: 'بدون أي رسوم استقطاب إضافية', descEn: 'Save the 20-30% agency placement fees that traditional headhunters charge.', descAr: 'وفر عمولات شركات التوظيف التقليدية التي تصل إلى 30% من الراتب السنوي.' },
      { titleEn: 'Reliable English communication', titleAr: 'تواصل احترافي ومتقن باللغة الإنجليزية', descEn: 'Candidates are evaluated for clear verbal and written communication in English.', descAr: 'نضمن قدرة المرشح على التواصل السلس وشرح القرارات البرمجية باحترافية.' },
      { titleEn: 'Fast replacement turnaround', titleAr: 'سرعة استبدال مضمونة', descEn: 'Backed by our deep internal bench of ready-to-deploy developers.', descAr: 'مدعومون بفريق احتياطي جاهز للتدخل الفوري وتأمين البدائل المؤهلة.' },
      { titleEn: 'Simple, unified monthly administration', titleAr: 'إدارة شهرية مبسطة وموحدة', descEn: 'One predictable invoice covers all salaries, benefits, and office expenses.', descAr: 'فاتورة شهرية واحدة تغطي الراتب، المكتب، الأجهزة، وكافة النفقات.' }
    ],
    gulfSection: {
      titleEn: 'Close Proximity and Aligned Working Culture with KSA & UAE',
      titleAr: 'قرب جغرافي وتوافق ثقافي تام مع شركات السعودية والإمارات',
      descEn: 'Our developers in Cairo work the exact same Sunday–Thursday or Monday–Friday schedule as your team, with just 1 hour time difference from Riyadh and 2 hours from Dubai.',
      descAr: 'يعمل مهندسونا في القاهرة بنفس جدول أيام العمل وساعات الدوام لشركتكم، بفارق ساعة واحدة فقط عن توقيت الرياض وساعتين عن دبي، مما يضمن تواصلاً حياً طوال اليوم.'
    },
    faqs: [
      { qEn: 'Can I hire just one single specialist for my team?', qAr: 'هل يمكنني توظيف خبير متخصص واحد فقط لفريقي؟', aEn: 'Yes. You can hire an individual developer, designer, or QA tester to embed directly into your squad. There is no minimum team size requirement.', aAr: 'نعم بالتأكيد. يمكنك توظيف مهندس أو مصمم واحد فقط لينضم لفريقك القائم، ولا يوجد حد أدنى لحجم الفريق.' },
      { qEn: 'How do you handle pay raises and career progression?', qAr: 'كيف تدار الزيادات السنوية والتطور الوظيفي للمهندس؟', aEn: 'We conduct biannual performance reviews with you. Any proposed salary adjustment is discussed transparently and agreed upon in advance.', aAr: 'نعقد معك مراجعات أداء نصف سنوية، وتتم مناقشة أي تعديل في الرواتب بشفافية تامة وموافقة مسبقة منك.' },
      { qEn: 'Can the developer sign our custom company NDA and IP assignment?', qAr: 'هل يمكن للمهندس توقيع اتفاقية السرية والملكية الفكرية الخاصة بشركتنا؟', aEn: 'Yes. Developers sign your direct non-disclosure and intellectual property assignment agreements before having access to any code or accounts.', aAr: 'نعم. يوقع المطور مباشرة على اتفاقيات عدم الإفصاح والتنازل عن الملكية الفكرية الخاصة بشركتكم قبل استلام أي حسابات.' }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 05. TRANSPARENT PRICING & ENGAGEMENT MODEL
  // ──────────────────────────────────────────────────────────────────────────
  'pricing-model': {
    slug: 'pricing-model',
    badgeEn: 'TRANSPARENT ECONOMICS',
    badgeAr: 'تسعير شفاف واقتصادي',
    titleEn: 'Simple, Predictable Offshore Pricing: One All-Inclusive Monthly Invoice',
    titleAr: 'تسعير بسيط وواضح لفرق العمل: فاتورة شهرية واحدة شاملة لكل شيء',
    taglineEn: 'NO HIDDEN FEES',
    taglineAr: 'بدون أي رسوم خفية أو مفاجآت في الفواتير',
    heroDescEn: 'No recruitment markups, no hidden management costs, no office overhead. Full salary, equipment, payroll, insurance, and senior engineering management bundled into one simple, predictable monthly fee.',
    heroDescAr: 'بدون عمولات توظيف، بدون تكاليف إدارة خفية، وبدون نفقات مكتبية. الراتب، الأجهزة، التأمينات، والمتابعة الهندسية مدمجة في اشتراك شهري واحد ثابت وقابل للتنبؤ.',
    accentColor: '#0066FF',
    accentBg: 'rgba(0, 102, 255, 0.12)',
    heroImage: '/assets/aistudio/screencapture-bitandbits-services-offshore-outsourcing-2026-11-01-21_20_13_c6aed380.png',
    metrics: [
      { labelEn: 'One Flat Rate', labelAr: 'سعر شهري شامل', subEn: 'salary + office + HR + equipment', subAr: 'الراتب + المكتب + الأجهزة + التأمينات' },
      { labelEn: 'Up to 65% Less', labelAr: 'توفير يصل لـ 65%', subEn: 'compared to Gulf or Western hiring', subAr: 'مقارنة بتكاليف التوظيف المحلي' },
      { labelEn: 'Zero Recruiter Fees', labelAr: 'صفر عمولات استقطاب', subEn: 'save thousands upfront', subAr: 'وفر آلاف الدولارات في رسوم التوظيف' },
      { labelEn: '30-Day Risk Trial', labelAr: 'تجربة مضمونة 30 يوماً', subEn: 'full satisfaction guaranteed', subAr: 'ضمان استبدال فوري عند الحاجة' }
    ],
    steps: [
      { num: '01', titleEn: 'Select Roles & Seniority', titleAr: 'اختيار الأدوار ومستوى الخبرة', descEn: 'We provide clear monthly cost brackets based on technologies and years of experience.', descAr: 'نقدم تسعيراً شهرياً دقيقاً ومحدداً بحسب التقنية وسنوات الخبرة المطلوبة.' },
      { num: '02', titleEn: 'Transparent Breakdown', titleAr: 'تفصيل واضح وبدون غموض', descEn: 'You see exactly what covers the engineer’s salary, equipment, and administrative overhead.', descAr: 'ترى بوضوح ما يذهب لراتب المهندس وما يغطي الأجهزة والإدارة.' },
      { num: '03', titleEn: 'Simple Service Agreement', titleAr: 'عقد خدمات مرن ومبسط', descEn: 'Straightforward contract with agreed monthly rates, notice periods, and IP guarantees.', descAr: 'عقد واضح يحدد التكلفة الشهرية، فترات الإشعار، وضمانات الملكية الفكرية.' },
      { num: '04', titleEn: 'Zero Upfront CapEx', titleAr: 'بدون أي استثمار مسبق في الأجهزة', descEn: 'We fund all laptops, monitors, workspace, and licensing from day one.', descAr: 'نتكفل بشراء الأجهزة والشاشات وتراخيص البرامج بالكامل.' },
      { num: '05', titleEn: 'One Consolidated Monthly Invoice', titleAr: 'فاتورة شهرية موحدة وميسرة', descEn: 'Pay effortlessly via bank transfer in USD, EUR, or SAR with clear itemization.', descAr: 'سداد شهري مريح عبر التحويل البنكي بالدولار، اليورو، أو الريال السعودي.' },
      { num: '06', titleEn: 'Elastic Adjustments', titleAr: 'مرونة التعديل في أي وقت', descEn: 'Scale team size up or down with standard contractual notice periods.', descAr: 'زيادة أو تخفيض عدد الفريق بسلاسة مع إشعار مسبق وفق شروط العقد.' }
    ],
    hireCategories: [
      { tagEn: 'MID-LEVEL', tagAr: 'مستوى متوسط (3-5 سنوات)', titleEn: 'Mid-Level Engineering Rates', titleAr: 'تسعير المهندسين متوسطي الخبرة', descEn: 'Cost-effective high-velocity developers for standard feature implementation.', descAr: 'كفاءات ممتازة وسريعة في بناء الميزات والواجهات بأسعار تنافسية.', href: '/offshore-teams/hire-developers' },
      { tagEn: 'SENIOR', tagAr: 'مستوى خبير (5-8+ سنوات)', titleEn: 'Senior Engineer & Lead Rates', titleAr: 'تسعير كبار المهندسين والخبراء', descEn: 'Architectural leaders capable of designing complex data schemas and systems.', descAr: 'قادة تقنيون يصممون الأنظمة المعقدة ويقودون معمارية البرمجيات باقتدار.', href: '/offshore-teams/hire-developers' },
      { tagEn: 'SQUAD PACKAGES', tagAr: 'باقات الفرق المتكاملة', titleEn: 'Turnkey Pod Pricing', titleAr: 'تسعير الفرق الهندسية الجاهزة', descEn: 'Discounted multi-member squads including PM, UI/UX, and QA coverage.', descAr: 'باقات مخصصة للفرق الكاملة تشمل إدارة المشاريع والجودة بأسعار مخفضة.', href: '/pricing' },
      { tagEn: 'PILOT TRIAL', tagAr: 'الفترة التجريبية', titleEn: 'Low-Risk 30-Day Evaluation', titleAr: 'تجربة تقييم منخفضة المخاطر', descEn: 'Evaluate your engineer live in your code repo before long-term commitment.', descAr: 'تقييم أداء المهندس عملياً في مشروعك قبل أي التزام طويل الأجل.', href: '/contact' }
    ],
    workplaceModels: [
      { tagEn: 'ALL-INCLUSIVE', tagAr: 'شامل كل شيء', titleEn: 'What is included in the rate?', titleAr: 'ماذا يشمل السعر الشهري؟', descEn: 'Base salary, taxes, social & medical insurance, hardware workstation, office desk, and HR management.', descAr: 'الراتب، الضرائب، التأمينات الطبية والاجتماعية، الأجهزة، المكتب، وإدارة الموارد البشرية.' },
      { tagEn: 'NO CAPEX', tagAr: 'صفر نفقات تأسيسية', titleEn: 'Zero setup fees', titleAr: 'بدون أي رسوم تجهيز مسبقة', descEn: 'No onboarding fees, recruitment costs, or equipment purchase requirements.', descAr: 'لا توجد رسوم فتح حساب أو رسوم توظيف أو تكاليف شراء أجهزة على عاتقك.' },
      { tagEn: 'FLEXIBLE TERM', tagAr: 'عقود مرنة', titleEn: 'Rolling quarterly agreements', titleAr: 'عقود ربع سنوية متجددة', descEn: 'Start with 3 or 6-month commitments that automatically renew upon mutual satisfaction.', descAr: 'ابدأ بعقد مرن لمدة 3 أو 6 أشهر يتجدد بسلاسة حسب رغبتكم ورضاكم التام.' }
    ],
    riskCommitments: [
      { titleEn: 'Guaranteed Cost Certainty', titleAr: 'تكاليف ثابتة ومضمونة', descEn: 'No surprise bills, overtime surcharges, or hidden admin fees ever.', descAr: 'لا فواتير مفاجئة، لا رسوم إضافية غير متفق عليها، ولا نفقات مبهمة.' },
      { titleEn: 'Full 30-Day Replacement Guarantee', titleAr: 'ضمان استبدال كامل لمدة 30 يوماً', descEn: 'If any engineer fails to integrate, we replace them at zero recruitment cost.', descAr: 'إذا لم ينسجم المهندس مع الفريق، نستبدله فوراً دون أي تكلفة توظيف إضافية.' },
      { titleEn: 'Currency Stability', titleAr: 'استقرار العملة والتعاقد', descEn: 'Contracts billed in USD, EUR, or SAR so your financial planning stays predictable.', descAr: 'عقود مسعرة بالعملات الرئيسية المستقرة لضمان سهولة التخطيط المالي لمؤسستك.' },
      { titleEn: 'Immediate Equipment Provision', titleAr: 'توفير فوري للأجهزة والمعدات', descEn: 'We provide modern MacBooks or PCs, monitors, and peripherals at our expense.', descAr: 'نتحمل تكلفة أحدث أجهزة Mac أو PC والشاشات المزدوجة بالكامل.' },
      { titleEn: 'Legal & Tax Indemnification', titleAr: 'حماية قانونية وضريبية كاملة', descEn: 'We handle all Egyptian labour compliance, contracts, and employment taxes.', descAr: 'نتحمل كافة الالتزامات القانونية والضرائب العمالية في مصر بشكل كامل.' },
      { titleEn: 'Simple Cancellation Terms', titleAr: 'شروط إنهاء تعاقد مرنة وعادلة', descEn: 'Standard 30 or 60-day notice period to scale down team size if your roadmap shifts.', descAr: 'فترة إشعار عادلة تتراوح بين 30 و 60 يوماً لتقليص الفريق إذا تغيرت أولوياتك.' }
    ],
    vettingStages: [
      { step: '01', titleEn: 'Clear Salary & Market Rate Consultation', titleAr: 'استشارة وتحديد الرواتب وفق معايير السوق', descEn: 'Reviewing market salary benchmarks for your required tech stack.', descAr: 'مراجعة متوسطات الرواتب الحقيقية في السوق للتخصص المطلوب.' },
      { step: '02', titleEn: 'Role Profiling & Talent Sourcing', titleAr: 'توصيف المنصب والبحث عن الكفاءات', descEn: 'Selecting developers within the exact target salary and seniority band.', descAr: 'اختيار مرشحين يطابقون ميزانيتك ومستوى الخبرة المستهدف تماماً.' },
      { step: '03', titleEn: 'Technical Vetting & Screening', titleAr: 'الفحص التقني واختبار الكفاءة', descEn: 'Ensuring senior quality before candidate presentation to you.', descAr: 'التأكد من جودة الكود والمهارات قبل عرض المرشحين عليكم.' },
      { step: '04', titleEn: 'Transparent Offer Proposal', titleAr: 'تقديم عرض سعر شفاف ومفصل', descEn: 'Reviewing the fixed monthly invoice rate for each approved candidate.', descAr: 'استعراض التكلفة الشهرية المحددة لكل مرشح قبل توقيع العقد.' },
      { step: '05', titleEn: 'Contract Execution & Equipment Prep', titleAr: 'توقيع العقد وتجهيز الأجهزة والمكتب', descEn: 'Formalizing the service agreement and provisioning high-spec laptops.', descAr: 'توثيق الاتفاقية وتجهيز المعدات والبيئة المكتبية بالكامل.' },
      { step: '06', titleEn: 'Official Sprint Kick-Off', titleAr: 'انطلاق العمل الرسمي وبدء الـ Sprints', descEn: 'Team joins your daily stand-ups and begins active software development.', descAr: 'انضمام الفريق لاجتماعاتكم اليومية وبدء التطوير والإنتاج الفعلي.', highlight: true }
    ],
    talentProfiles: [
      { titleEn: 'Mid-Level Full-Stack Developer', titleAr: 'مطور Full-Stack متوسط الخبرة', experienceEn: "3–4 years' experience", experienceAr: 'خبرة 3 إلى 4 سنوات', skillsEn: 'React, Node.js, PostgreSQL, Docker, AWS basics', skillsAr: 'React, Node.js, PostgreSQL, Docker, AWS basics', builtEn: 'Built responsive web applications, customer billing portals & integrations', builtAr: 'بناء تطبيقات ويب متجاوبة، بوابات سداد وربط واجهات برمجية', englishEn: 'Professional working proficiency', englishAr: 'إتقان مهني ممتاز' },
      { titleEn: 'Senior Backend / Cloud Engineer', titleAr: 'مهندس نظم وسحابيات أول', experienceEn: "6–8 years' experience", experienceAr: 'خبرة 6 إلى 8 سنوات', skillsEn: 'Go, Python, Kubernetes, AWS, Kafka, Microservices', skillsAr: 'Go, Python, Kubernetes, AWS, Kafka, Microservices', builtEn: 'Engineered high-scale distributed architectures handling 50k RPS', builtAr: 'تصميم أنظمة موزعة تتحمل ضغطاً يفوق 50 ألف طلب في الثانية', englishEn: 'Fluent (C1)', englishAr: 'طلاقة تامة (C1)' },
      { titleEn: 'Senior Mobile Engineer (Flutter)', titleAr: 'مطور تطبيقات هواتف أول (Flutter)', experienceEn: "5–7 years' experience", experienceAr: 'خبرة 5 إلى 7 سنوات', skillsEn: 'Flutter, Dart, Clean Architecture, Push Notifications, App Store deployment', skillsAr: 'Flutter, Dart, Clean Architecture, Push Notifications, App Store deployment', builtEn: 'Top-rated consumer apps with payment systems and real-time tracking', builtAr: 'تطبيقات مستهلكين كبرى بأنظمة دفع وتتبع فوري عبر الخرائط', englishEn: 'Fluent (C1)', englishAr: 'طلاقة تامة (C1)' },
      { titleEn: 'QA Automation Engineer', titleAr: 'مهندس أتمتة جودة واختبارات', experienceEn: "4–6 years' experience", experienceAr: 'خبرة 4 إلى 6 سنوات', skillsEn: 'Playwright, Cypress, Selenium, Postman, CI/CD Integration', skillsAr: 'Playwright, Cypress, Selenium, Postman, CI/CD Integration', builtEn: 'Comprehensive automated test suites running in GitHub Actions', builtAr: 'بناء اختبارات جودة آلية متكاملة تعمل مع كل عملية تحديث للكود', englishEn: 'Professional working proficiency', englishAr: 'إتقان مهني ممتاز' }
    ],
    exampleTeam: {
      titleEn: 'Example: How a Scale-Up Saved $240,000 Annually',
      titleAr: 'نموذج تطبيقي: كيف وفرت شركة برمجيات 240,000 دولار سنوياً',
      descEn: 'A European logistics platform needed 4 senior engineers. Hiring locally would have cost upwards of $420,000 in salaries, employer taxes, equipment, and recruiting fees. With SONDEV’s Cairo offshore team, their total annual all-inclusive spend was $180,000—delivering the same velocity with zero compromise on code quality.',
      descAr: 'شركة لوجستيات أوروبية كانت بحاجة إلى 4 مهندسين كبار. التوظيف المحلي كان سيكلف أكثر من 420,000 دولار كرواتب وضرائب وأجهزة وعمولات توظيف. مع فريق SONDEV في القاهرة، بلغت التكلفة الإجمالية السنوية الشاملة 180,000 دولار فقط—بنفس سرعة الإنجاز وبأعلى جودة برمجية ممكنة.',
      ctaEn: 'Calculate Your Team Savings →',
      ctaAr: 'احسب وفر تكاليف فريقك الآن ←'
    },
    whyChooseUs: [
      { titleEn: 'Maximum budget efficiency', titleAr: 'أقصى كفاءة للميزانية واستثمار الأموال', descEn: 'Direct your capital into shipping features rather than excessive Western payroll taxes.', descAr: 'وجه ميزانيتك لبناء ميزات منتجك بدلاً من استنزافها في الضرائب المرتفعة وعمولات التوظيف.' },
      { titleEn: 'Zero hidden line-items', titleAr: 'فاتورة شفافة بدون بنود مفاجئة', descEn: 'Everything from health insurance to MacBooks is covered in your one monthly fee.', descAr: 'من التأمين الصحي وحتى أجهزة Mac، كل شيء مغطى ضمن اشتراكك الشهري الموحد.' },
      { titleEn: 'Lower developer turnover', titleAr: 'استقرار المطورين وانخفاض معدل الدوران', descEn: 'We pay above-market salaries in Cairo, keeping your core team motivated and stable.', descAr: 'ندفع رواتب مجزية أعلى من متوسط السوق مما يحافظ على استقرار فريقك لسنوات.' },
      { titleEn: 'Direct access to leadership', titleAr: 'تواصل مباشر مع الإدارة التنفيذية', descEn: 'Talk directly to our managing partners in Cairo, Dubai, and Riyadh at any time.', descAr: 'تواصل مباشر مع شركائنا الإداريين في القاهرة ودبي والرياض في أي وقت.' },
      { titleEn: 'Flexible contract terms', titleAr: 'مرونة كاملة في شروط العقود', descEn: 'Adaptable commitments designed to match your startup or enterprise funding stages.', descAr: 'عقود مرنة مصممة لتواكب جولات التمويل ومراحل نمو شركتكم.' },
      { titleEn: 'Full IP and legal security', titleAr: 'حماية تعاقدية كاملة للملكية الفكرية', descEn: 'Standard contracts assigning 100% of code and patents directly to your business.', descAr: 'عقود رسمية تنقل ملكية الأكواد والابتكارات لشركتكم بنسبة 100% دون قيد.' }
    ],
    gulfSection: {
      titleEn: 'Exceptional Value for Saudi Arabia & UAE Businesses',
      titleAr: 'قيمة استثمارية استثنائية لشركات المملكة العربية السعودية والإمارات',
      descEn: 'Avoid the exorbitant recruitment premiums and high operational costs in Riyadh and Dubai while gaining senior engineering talent that speaks your language and operates on your exact calendar.',
      descAr: 'تجنب تكاليف التوظيف المرتفعة جداً ونفقات الإقامة والمكاتب في الرياض ودبي، مع كسب كفاءات هندسية رفيعة تتحدث لغتكم وتعمل بنفس ساعات دوامكم.'
    },
    faqs: [
      { qEn: 'Are there any hidden recruitment or onboarding fees?', qAr: 'هل توجد أي رسوم خفية للتوظيف أو التجهيز؟', aEn: 'Zero. We do not charge placement fees, onboarding fees, or workstation surcharges. You only pay the agreed flat monthly invoice.', aAr: 'صفر. لا نتقاضى أي رسوم توظيف، أو رسوم تجهيز مكاتب، أو تكاليف أجهزة. تدفع فقط الفاتورة الشهرية المتفق عليها.' },
      { qEn: 'How are invoices issued and in which currencies?', qAr: 'كيف تصدر الفواتير وبأي عملة؟', aEn: 'Invoices are issued on a monthly basis and can be paid in USD, EUR, or SAR via standard international bank wire transfer.', aAr: 'تصدر الفواتير شهرياً ويمكن سدادها بالدولار الأمريكي، اليورو، أو الريال السعودي عبر التحويل البنكي المباشر.' },
      { qEn: 'Can we transition an offshore developer to our internal company payroll later?', qAr: 'هل يمكننا نقل المطور إلى كادر شركتنا الداخلي مستقبلاً؟', aEn: 'Yes! We offer a clear, transparent buyout clause if you wish to relocate a developer to your headquarters or transition them to direct employment.', aAr: 'نعم بالتأكيد! نوفر بند انتقال واضح وشفاف إذا رغبتم مستقبلاً في نقل المهندس لمقركم أو تعيينه مباشرة لديكم.' }
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 06. WHY EGYPT & REGIONAL HUBS
  // ──────────────────────────────────────────────────────────────────────────
  'why-egypt': {
    slug: 'why-egypt',
    badgeEn: 'REGIONAL ADVANTAGE',
    badgeAr: 'الميزة التنافسية الإقليمية',
    titleEn: 'Why Egypt Is the Leading Engineering Hub for the Gulf and Europe',
    titleAr: 'لماذا تعد مصر الوجهة الأولى للفرق الهندسية للخليج وأوروبا؟',
    taglineEn: 'THE ENGINEERING POWERHOUSE',
    taglineAr: 'مركز الثقل التقني والهندسي في المنطقة',
    heroDescEn: 'Over 50,000 STEM graduates annually, timezone alignment with Riyadh, Dubai, and London, top-tier English proficiency, and deep technical culture proven since 2004. Discover why global tech giants scale their engineering teams in Cairo.',
    heroDescAr: 'أكثر من 50,000 خريج تكنولوجيا وهندسة سنوياً، تزامن كامل في التوقيت مع الرياض ودبي ولندن، إتقان رفيع للغة الإنجليزية، وثقافة هندسية عريقة. اكتشف لماذا تختار كبرى الشركات العالمية القاهرة لبناء فرقها.',
    accentColor: '#3563FF',
    accentBg: 'rgba(53, 99, 255, 0.15)',
    heroImage: '/assets/aistudio/screencapture-bitandbits-services-offshore-outsourcing-2026-11-01-21_20_13_c6aed380.png',
    metrics: [
      { labelEn: '50k+ STEM Grads', labelAr: '+50 ألف خريج سنوياً', subEn: 'engineering & computer science', subAr: 'في الهندسة وعلوم الحاسب' },
      { labelEn: 'UTC+2 Timezone', labelAr: 'توقيت UTC+2', subEn: 'aligned with GCC and Europe', subAr: 'متطابق مع الخليج وأوروبا' },
      { labelEn: 'Native Arabic + English', labelAr: 'عربية فصحى + إنجليزية', subEn: 'seamless bilingual talent', subAr: 'كفاءات ثنائية اللغة بطلاقة' },
      { labelEn: 'R&D Hub of Tech Giants', labelAr: 'مقر كبرى الشركات', subEn: 'Microsoft, IBM, Vodafone & Uber R&D', subAr: 'مراكز تطوير مايكروسوفت وفودافون وأوبر' }
    ],
    steps: [
      { num: '01', titleEn: 'Deep Academic STEM Foundation', titleAr: 'بنية أكاديمية هندسية راسخة', descEn: 'Top universities including Cairo University, AUC, and GUC producing world-class software engineers.', descAr: 'جامعات مرموقة مثل جامعة القاهرة، والجامعة الأمريكية والألمانية تخرج نخبة المبرمجين.' },
      { num: '02', titleEn: 'English Fluency & Cultural Match', titleAr: 'طلاقة إنجليزية وتوافق ثقافي', descEn: 'Engineers who communicate effortlessly with teams in London, Berlin, Dubai, and Riyadh.', descAr: 'تواصل مهني سلس باللغة الإنجليزية والعربية وفهم عميق لبيئة الأعمال الإقليمية والدولية.' },
      { num: '03', titleEn: 'Timezone Synchronization', titleAr: 'تزامن التوقيت وساعات العمل', descEn: 'Identical working hours to Saudi Arabia (1 hr apart) and Central Europe (zero difference).', descAr: 'فارق ساعة واحدة فقط عن توقيت مكة المكرمة ونفس توقيت وسط أوروبا في معظم أوقات العام.' },
      { num: '04', titleEn: 'Modern IT Infrastructure & Edge', titleAr: 'بنية اتصالات وألياف ضوئية فائقة', descEn: 'State-of-the-art tech parks, submarine fibre hubs, and enterprise-grade co-working facilities.', descAr: 'مجمعات تكنولوجية ذكية، كابلات ألياف ضوئية بحرية، ومكاتب عمل عصرية مجهزة بالكامل.' },
      { num: '05', titleEn: 'Unmatched Economic Efficiency', titleAr: 'كفاءة اقتصادية استثنائية', descEn: 'High purchasing power and competitive regional costs allow for exceptional engineering seniority at realistic rates.', descAr: 'قوة شرائية تنافسية تتيح توظيف أفضل الكفاءات والخبرات بتكلفة استثمارية ممتازة.' },
      { num: '06', titleEn: 'Institutional Support by SONDEV', titleAr: 'إدارة ورعاية متكاملة من SONDEV', descEn: 'Our 22-year presence in Cairo ensures legal compliance, retention, and peak engineering velocity.', descAr: 'خبرتنا الميدانية في القاهرة منذ عام 2004 تضمن استقرار الفريق وأعلى معدلات الإنتاج.' }
    ],
    hireCategories: [
      { tagEn: 'TALENT POOL', tagAr: 'وفرة الكفاءات', titleEn: 'Egypt’s Vast Engineering Capacity', titleAr: 'الطاقة الهندسية الضخمة لمصر', descEn: 'Over 250,000 active IT professionals working across cloud, mobile, and AI architectures.', descAr: 'أكثر من ربع مليون متخصص في تكنولوجيا المعلومات يعملون في كبرى الأنظمة السحابية.', href: '/offshore-teams/hire-developers' },
      { tagEn: 'GCC SYNERGY', tagAr: 'التكامل الخليجي', titleEn: 'Direct Bridge to Riyadh & Dubai', titleAr: 'جسر هندسي مباشر للرياض ودبي', descEn: 'Flight times under 2.5 hours allow rapid face-to-face team sprints whenever needed.', descAr: 'رحلات طيران تقل عن ساعتين ونصف تتيح اللقاء المباشر والتنقل السريع عند الحاجة.', href: '/offshore-teams' },
      { tagEn: 'GLOBAL GIANTS', tagAr: 'ثقة الشركات العالمية', titleEn: 'Trusted by Microsoft, Amazon & Uber', titleAr: 'ثقة كبرى الشركات العالمية', descEn: 'Global leaders operate their largest regional R&D engineering facilities in Cairo.', descAr: 'أكبر مراكز البحث والتطوير الهندسي لشركات مثل مايكروسوفت وأمازون تقع في القاهرة.', href: '/about' },
      { tagEn: 'STARTUP HUB', tagAr: 'بيئة الشركات الناشئة', titleEn: 'Top Tech Ecosystem in MENA', titleAr: 'أقوى بيئة للشركات الناشئة في المنطقة', descEn: 'A vibrant tech ecosystem with hundreds of venture-backed startups shipping daily.', descAr: 'منظومة ريادية متسارعة تحتل الصدارة في استقطاب الاستثمارات التقنية في المنطقة.', href: '/entrepreneurs' }
    ],
    workplaceModels: [
      { tagEn: 'CAIRO ADVANTAGE', tagAr: 'ميزة القاهرة', titleEn: 'Why Cairo over other destinations?', titleAr: 'لماذا القاهرة مقارنة بالوجهات الأخرى؟', descEn: 'Unlike Eastern Europe or Asia, Cairo combines identical timezones, shared Arabic/English language, and lower living costs.', descAr: 'تجمع القاهرة بين تزامن التوقيت، ثنائية اللغة العربية والإنجليزية، والتكلفة التنافسية الفائقة.' },
      { tagEn: 'TRAVEL PROXIMITY', tagAr: 'سهولة السفر', titleEn: '2-hour flights to the Gulf', titleAr: 'ساعتان طيران فقط إلى الخليج', descEn: 'Daily direct flights connecting Cairo with Riyadh, Jeddah, Dammam, Dubai, and Abu Dhabi.', descAr: 'رحلات طيران يومية مباشرة تربط القاهرة بشتى مدن المملكة والإمارات.' },
      { tagEn: 'CULTURAL ALIGNMENT', tagAr: 'التوافق الثقافي', titleEn: 'Zero communication friction', titleAr: 'تفاهم وانسجام تام بدون أي عوائق', descEn: 'Shared cultural nuances, values, and business etiquette ensure natural collaboration.', descAr: 'نفس القيم وثقافة العمل المشتركة تضمن اندماجاً طبيعياً وناجحاً من اليوم الأول.' }
    ],
    riskCommitments: [
      { titleEn: 'Established Since 2004', titleAr: 'تاريخ عريق وموثوق منذ 2004', descEn: 'Operating in Cairo for over 22 years with deep legal and technical infrastructure.', descAr: 'نعمل في القاهرة منذ أكثر من 22 عاماً ونمتلك بنية تحتية وقانونية متينة.' },
      { titleEn: 'Triple Regional Presence', titleAr: 'تواجد إقليمي ثلاثي (القاهرة، دبي، جدة)', descEn: 'Offices in Cairo, Dubai, and Jeddah keep us physically close to your leadership.', descAr: 'مكاتبنا المباشرة في القاهرة ودبي وجدة تضعنا على مقربة دائمة من قيادتكم.' },
      { titleEn: 'Zero Offshore Bureaucracy', titleAr: 'إدارة مبسطة بدون أي بيروقراطية', descEn: 'We handle all Egyptian labour compliance, payroll, and benefits behind the scenes.', descAr: 'نتولى كافة الإجراءات العمالية والتأمينات والضرائب في مصر بشكل احترافي.' },
      { titleEn: 'Direct Technical Accountability', titleAr: 'مسؤولية تقنية مباشرة', descEn: 'Our senior engineering leads ensure each team operates at international standards.', descAr: 'كبار مهندسينا يضمنون التزام الفرق بأعلى المعايير البرمجية المعترف بها دولياً.' },
      { titleEn: 'Continuous Team Retention', titleAr: 'استقرار وظيفي مستدام', descEn: 'Attractive compensation and career mentorship maintain high retention and low turnover.', descAr: 'بيئة عمل راقية ومزايا تنافسية تضمن استمرار المطورين في مشروعك لسنوات.' },
      { titleEn: '100% Intellectual Property Security', titleAr: 'حماية تعاقدية للملكية بنسبة 100%', descEn: 'Strict NDAs and enforceable contracts assigning all code and creations to your company.', descAr: 'عقود موثقة تنقل ملكية الأكواد والأنظمة بالكامل لشركتكم دون أي قيد.' }
    ],
    vettingStages: [
      { step: '01', titleEn: 'Top Egyptian University Sourcing', titleAr: 'استقطاب خريجي كليات القمة الهندسية', descEn: 'Partnering with elite university labs and competitive programming circles.', descAr: 'استقطاب خريجي كليات الهندسة وعلوم الحاسب ورواد المسابقات البرمجية.' },
      { step: '02', titleEn: 'Technical Interview & Code Verification', titleAr: 'المقابلة الفنية وفحص الأكواد', descEn: 'Evaluating real coding practices, clean architecture, and system design.', descAr: 'فحص مهارات كتابة الأكواد ومعمارية الأنظمة ومراجعة مشاريع سابقة.' },
      { step: '03', titleEn: 'Bilingual English & Arabic Fluency', titleAr: 'تقييم الطلاقة في الإنجليزية والعربية', descEn: 'Ensuring articulate technical presentation and documentation skills in both languages.', descAr: 'التأكد من التعبير الاحترافي والتوثيق البرمجي السليم باللغتين.' },
      { step: '04', titleEn: 'Real-World Production Simulation', titleAr: 'محاكاة بيئة العمل الإنتاجية الحقيقية', descEn: 'Testing git workflows, PR reviews, and sprint velocity under deadlines.', descAr: 'اختبار العمل تحت الضغط والالتزام بجداول الـ Sprints ومراجعة الـ PRs.' },
      { step: '05', titleEn: 'Reference & Character Review', titleAr: 'التأكد من السيرة المهنية والأخلاقية', descEn: 'Speaking with past managers to confirm professional ethics and integrity.', descAr: 'مراجعة التوصيات السابقة للتأكد من الأمانة والالتزام المهني العالي.' },
      { step: '06', titleEn: 'Client Final Interview & Welcome', titleAr: 'المقابلة النهائية وترحيب الفريق', descEn: 'You conduct the final sign-off call and welcome your new Cairo team member.', descAr: 'إجراء المقابلة الختامية واعتماد انضمام المهندس لفريقكم الرسمي.', highlight: true }
    ],
    talentProfiles: [
      { titleEn: 'Lead Software Architect', titleAr: 'معماري برمجيات أول', experienceEn: "9 years' experience", experienceAr: 'خبرة 9 سنوات', skillsEn: 'System Design, Microservices, Go, Node.js, AWS, Kafka', skillsAr: 'System Design, Microservices, Go, Node.js, AWS, Kafka', builtEn: 'Engineered regional payment switches processing billions in transactions', builtAr: 'تصميم شبكات دفع مالية إقليمية تعالج مليارات العمليات سنوياً', englishEn: 'Fluent (C1)', englishAr: 'طلاقة تامة (C1)' },
      { titleEn: 'Senior Frontend Engineer', titleAr: 'مهندس واجهات أمامية أول', experienceEn: "6 years' experience", experienceAr: 'خبرة 6 سنوات', skillsEn: 'React, Next.js, TypeScript, Tailwind, Web Performance', skillsAr: 'React, Next.js, TypeScript, Tailwind, Web Performance', builtEn: 'Super-apps and consumer portals with 99+ Core Web Vitals score', builtAr: 'تطبيقات كبرى وبوابات إلكترونية حققت 99+ في مؤشرات سرعة جوجل', englishEn: 'Fluent (C1)', englishAr: 'طلاقة تامة (C1)' },
      { titleEn: 'Senior Backend Engineer (Python)', titleAr: 'مهندس نظم خلفية أول (Python)', experienceEn: "7 years' experience", experienceAr: 'خبرة 7 سنوات', skillsEn: 'Python, FastAPI, Django, PostgreSQL, Redis, Docker', skillsAr: 'Python, FastAPI, Django, PostgreSQL, Redis, Docker', builtEn: 'High-volume booking engines and logistics routing platforms', builtAr: 'محركات حجز وتوجيه لوجستي ضخمة تخدم ملايين المستخدمين', englishEn: 'Fluent (C1)', englishAr: 'طلاقة تامة (C1)' },
      { titleEn: 'DevOps & Infrastructure Architect', titleAr: 'معماري بنية تحتية وسحابيات', experienceEn: "8 years' experience", experienceAr: 'خبرة 8 سنوات', skillsEn: 'Kubernetes, Terraform, AWS, Azure, CI/CD, Zero-Trust', skillsAr: 'Kubernetes, Terraform, AWS, Azure, CI/CD, Zero-Trust', builtEn: 'Zero-downtime banking grade cloud environments compliant with PCI-DSS', builtAr: 'بيئات سحابية مصرفية متوافقة مع أعلى معايير أمان بطاقات الدفع PCI-DSS', englishEn: 'Fluent (C1)', englishAr: 'طلاقة تامة (C1)' }
    ],
    exampleTeam: {
      titleEn: 'Example: How a Saudi Retail Giant Built its E-Commerce Core in Cairo',
      titleAr: 'نموذج تطبيقي: كيف بنت كبرى مجموعات التجزئة في السعودية منصتها من القاهرة',
      descEn: 'A leading Saudi retail group with 200+ stores built its omnichannel mobile and web commerce platform using a dedicated 14-person engineering team in our Cairo office. The system handles over 100,000 orders per day with seamless inventory sync and ERP integrations across the Kingdom.',
      descAr: 'مجموعة تجزئة سعودية رائدة تمتلك أكثر من 200 فرع قامت ببناء منصتها للتجارة الإلكترونية وتطبيقات الهواتف عبر فريق مخصص من 14 مهندساً في مكتبنا بالقاهرة. يعالج النظام أكثر من 100,000 طلب يومياً مع ربط فوري بالمخزون وأنظمة الـ ERP في كافة مدن المملكة.',
      ctaEn: 'Start Building Your Cairo Pod →',
      ctaAr: 'ابدأ بناء فريقك في القاهرة اليوم ←'
    },
    whyChooseUs: [
      { titleEn: '22 Years of Proven Execution', titleAr: '22 عاماً من الريادة والنجاح الميداني', descEn: 'We are not a fly-by-night agency; we have been leading software engineering in Cairo since 2004.', descAr: 'لسنا شركة حديثة العهد؛ بل نقود هندسة وتطوير البرمجيات في القاهرة منذ عام 2004.' },
      { titleEn: 'Physical offices in Cairo, Dubai & Jeddah', titleAr: 'مكاتب رسمية في القاهرة ودبي وجدة', descEn: 'Meet our partners in your city while your engineering squad builds in Cairo.', descAr: 'التقِ بشركائنا في مدينتك بينما يعمل فريقك البرمجي بكفاءة في القاهرة.' },
      { titleEn: 'Top 3% Talent Density', titleAr: 'انتقاء صفوة الكفاءات الهندسية (أفضل 3%)', descEn: 'We reject 97% of applicants, presenting only verified high-caliber engineering leads.', descAr: 'نرفض 97% من المتقدمين لنقدم لك فقط صفوة المطورين المعتمدين والموثوقين.' },
      { titleEn: 'Turnkey Legal & Workspace Management', titleAr: 'إدارة تشغيلية وقانونية متكاملة', descEn: 'We provide modern offices, high-speed fibre, MacBook Pros, and comprehensive HR.', descAr: 'نوفر مكاتب حديثة، إنترنت ألياف ضوئية فائق، أجهزة متطورة، وإدارة موارد بشرية كاملة.' },
      { titleEn: 'Identical Working Culture', titleAr: 'تطابق كامل في ثقافة العمل واللغة', descEn: 'Shared language, work ethos, and cultural values eliminate onboarding friction completely.', descAr: 'توافق تام في اللغة والقيم وثقافة العمل يزيل أي عوائق في التواصل من اللحظة الأولى.' },
      { titleEn: 'Complete Intellectual Property Protection', titleAr: 'حماية قانونية تامة للملكية الفكرية', descEn: 'Ironclad contracts assigning 100% of all software, code, and inventions to your company.', descAr: 'عقود موثقة تحمي ملكيتك الفكرية وتضمن انتقال كافة حقوق الأكواد والأنظمة لشركتك.' }
    ],
    gulfSection: {
      titleEn: 'Your Nearshore Engineering Extension in Cairo',
      titleAr: 'امتدادك الهندسي الإقليمي الأقرب في القاهرة',
      descEn: 'Benefit from seamless daily collaboration, direct flights, and shared vision. Our Cairo engineering hubs function as a direct extension of your technology leadership in Riyadh, Jeddah, Dubai, and Abu Dhabi.',
      descAr: 'استفد من التنسيق اليومي المباشر، رحلات الطيران السريعة، والرؤية المشتركة. تعمل مراكزنا الهندسية في القاهرة كامتداد حقيقي لقيادتكم التقنية في الرياض وجدة ودبي وأبوظبي.'
    },
    faqs: [
      { qEn: 'Why choose Egypt over India or Eastern Europe for GCC companies?', qAr: 'لماذا تفضل الشركات الخليجية مصر على الهند أو شرق أوروبا؟', aEn: 'Egypt offers a unique combination of shared Arabic language, aligned working hours (UTC+2), cultural cohesion, top English fluency, and easy 2-hour flight access that neither India nor Eastern Europe can match.', aAr: 'توفر مصر مزيجاً فريداً يجمع بين اللغة العربية المشتركة، تزامن أوقات العمل (UTC+2)، التوافق الثقافي، طلاقة الإنجليزية، وسهولة السفر في ساعتين فقط، وهو ما لا توفره الهند أو شرق أوروبا.' },
      { qEn: 'Can we visit our team in Cairo at your offices?', qAr: 'هل يمكننا زيارة فريقنا في مكتبكم بالقاهرة؟', aEn: 'You are welcome at any time! Many of our clients regularly visit our Cairo office for strategic quarterly planning, sprint kickoffs, or company hackathons.', aAr: 'نرحب بكم في أي وقت! يزور العديد من عملائنا مكتبنا في القاهرة دورياً لحضور ورش العمل وجلسات التخطيط الاستراتيجي.' },
      { qEn: 'How does SONDEV ensure long-term retention of our developers?', qAr: 'كيف تضمن SONDEV بقاء واستقرار المطورين على المدى الطويل؟', aEn: 'We offer market-leading compensation, modern workstations, technical growth stipends, and an inspiring engineering culture that keeps attrition far below the industry average.', aAr: 'نوفر رواتب مجزية، بيئة عمل راقية، ميزانيات للتعلم المستمر، وثقافة هندسية محفزة تبقي معدل دوران الموظفين عند أدنى مستوياته.' }
    ]
  }
};
