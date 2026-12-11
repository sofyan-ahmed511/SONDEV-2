export type MegaMenuId = 'services' | 'about';

export type NavIconKey =
  | 'Layout'
  | 'Smartphone'
  | 'Server'
  | 'Globe'
  | 'LayoutDashboard'
  | 'Users'
  | 'Layers'
  | 'Info'
  | 'Compass'
  | 'DollarSign'
  | 'Briefcase'
  | 'BookOpen'
  | 'PhoneCall';

export interface MainNavItem {
  id: 'services' | 'work' | 'about';
  href: string;
  labelEn: string;
  labelAr: string;
  hasDropdown: boolean;
  dropdownId?: MegaMenuId;
}

export interface ServiceSubcategory {
  id: string;
  labelEn: string;
  labelAr: string;
  href: string;
}

export interface PrimaryNavService {
  id: string;
  number: string;
  slug: string;
  href: string;
  column: 'left' | 'right';
  icon: NavIconKey;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  subcategories: ServiceSubcategory[];
}

export interface AboutNavLink {
  id: string;
  href: string;
  icon: NavIconKey;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
}

export const MAIN_NAV_ITEMS: MainNavItem[] = [
  {
    id: 'services',
    href: '/services',
    labelEn: 'Services',
    labelAr: 'الخدمات',
    hasDropdown: true,
    dropdownId: 'services',
  },
  {
    id: 'work',
    href: '/work',
    labelEn: 'Work',
    labelAr: 'الأعمال',
    hasDropdown: false,
  },
  {
    id: 'about',
    href: '/about',
    labelEn: 'About',
    labelAr: 'من نحن',
    hasDropdown: true,
    dropdownId: 'about',
  },
];

export const PRIMARY_NAV_SERVICES: PrimaryNavService[] = [
  {
    id: 'website-development',
    number: '01',
    slug: 'custom-websites',
    href: '/services/custom-websites',
    column: 'left',
    icon: 'Layout',
    titleEn: 'Website Development',
    titleAr: 'تطوير المواقع الإلكترونية',
    descriptionEn:
      'Custom, responsive, high-performance websites designed to represent brands and support business growth.',
    descriptionAr:
      'مواقع إلكترونية مخصصة وسريعة الاستجابة مصممة لتمثيل علامتك التجارية ودعم نمو أعمالك.',
    subcategories: [
      { id: 'business-websites', labelEn: 'Business Websites', labelAr: 'مواقع الأعمال والشركات', href: '/services/custom-websites' },
      { id: 'corporate-websites', labelEn: 'Corporate Websites', labelAr: 'المواقع المؤسسية', href: '/services/custom-websites' },
      { id: 'portfolio-websites', labelEn: 'Portfolio Websites', labelAr: 'مواقع البورتفوليو', href: '/services/custom-websites' },
      { id: 'landing-pages', labelEn: 'Landing Pages', labelAr: 'صفحات الهبوط', href: '/services/custom-websites' },
      { id: 'ecommerce-websites', labelEn: 'E-Commerce Websites', labelAr: 'مواقع التجارة الإلكترونية', href: '/services/ecommerce-platforms' },
    ],
  },
  {
    id: 'mobile-development',
    number: '02',
    slug: 'mobile-apps',
    href: '/services/mobile-apps',
    column: 'left',
    icon: 'Smartphone',
    titleEn: 'Mobile Application Development',
    titleAr: 'تطوير تطبيقات الهواتف الذكية',
    descriptionEn:
      'Modern mobile applications built for iOS and Android with intuitive user experiences.',
    descriptionAr:
      'تطبيقات هواتف حديثة لنظامي iOS و Android بتجربة استخدام واضحة وسلسة.',
    subcategories: [
      { id: 'ios-apps', labelEn: 'iOS Applications', labelAr: 'تطبيقات iOS', href: '/services/mobile-apps' },
      { id: 'android-apps', labelEn: 'Android Applications', labelAr: 'تطبيقات Android', href: '/services/mobile-apps' },
      { id: 'cross-platform-apps', labelEn: 'Cross-Platform Applications', labelAr: 'تطبيقات متعددة المنصات', href: '/services/mobile-apps' },
    ],
  },
  {
    id: 'hosting-solutions',
    number: '03',
    slug: 'cloud-hosting',
    href: '/services/cloud-hosting',
    column: 'left',
    icon: 'Server',
    titleEn: 'Hosting Solutions',
    titleAr: 'حلول الاستضافة السحابية',
    descriptionEn:
      'Reliable hosting solutions and deployment infrastructure for modern websites and applications.',
    descriptionAr:
      'حلول استضافة موثوقة وبنية نشر حديثة للمواقع والتطبيقات البرمجية.',
    subcategories: [
      { id: 'website-hosting', labelEn: 'Website Hosting', labelAr: 'استضافة المواقع', href: '/services/cloud-hosting' },
      { id: 'cloud-hosting', labelEn: 'Cloud Hosting', labelAr: 'الاستضافة السحابية', href: '/services/cloud-hosting' },
      { id: 'deployment-config', labelEn: 'Deployment & Configuration', labelAr: 'النشر والإعداد التقني', href: '/services/cloud-hosting' },
      { id: 'website-maintenance', labelEn: 'Website Maintenance', labelAr: 'صيانة المواقع', href: '/services/cloud-hosting' },
    ],
  },
  {
    id: 'domain-registration',
    number: '04',
    slug: 'domain-registration',
    href: '/services/domain-registration',
    column: 'left',
    icon: 'Globe',
    titleEn: 'Domain Registration',
    titleAr: 'حجز وإدارة النطاقات',
    descriptionEn:
      'Domain registration and domain configuration services to help businesses establish their online identity.',
    descriptionAr:
      'خدمات تسجيل النطاقات وضبط إعداداتها لمساعدة الشركات على تأسيس هويتها الرقمية.',
    subcategories: [
      { id: 'domain-reg', labelEn: 'Domain Registration', labelAr: 'تسجيل النطاقات', href: '/services/domain-registration' },
      { id: 'domain-config', labelEn: 'Domain Configuration', labelAr: 'إعداد وتهيئة النطاق', href: '/services/domain-registration' },
      { id: 'dns-management', labelEn: 'DNS Management', labelAr: 'إدارة سجلات DNS', href: '/services/domain-registration' },
      { id: 'domain-connection', labelEn: 'Domain Connection', labelAr: 'ربط النطاق بالموقع', href: '/services/domain-registration' },
    ],
  },
  {
    id: 'dashboards-admin-panels',
    number: '05',
    slug: 'dashboards-admin-panels',
    href: '/services/dashboards-admin-panels',
    column: 'right',
    icon: 'LayoutDashboard',
    titleEn: 'Dashboards & Admin Panels',
    titleAr: 'لوحات التحكم والأنظمة الإدارية',
    descriptionEn:
      'Custom administrative dashboards that help businesses manage operations, data, and workflows efficiently.',
    descriptionAr:
      'لوحات تحكم إدارية مخصصة تساعد الشركات على إدارة العمليات والبيانات وسير العمل بكفاءة.',
    subcategories: [
      { id: 'admin-dashboards', labelEn: 'Admin Dashboards', labelAr: 'لوحات التحكم الإدارية', href: '/services/dashboards-admin-panels' },
      { id: 'analytics-dashboards', labelEn: 'Analytics Dashboards', labelAr: 'لوحات التحليلات', href: '/services/dashboards-admin-panels' },
      { id: 'business-management', labelEn: 'Business Management Systems', labelAr: 'أنظمة إدارة الأعمال', href: '/services/dashboards-admin-panels' },
      { id: 'reporting-interfaces', labelEn: 'Reporting Interfaces', labelAr: 'واجهات التقارير', href: '/services/dashboards-admin-panels' },
    ],
  },
  {
    id: 'crm-systems',
    number: '06',
    slug: 'crm-systems',
    href: '/services/crm-systems',
    column: 'right',
    icon: 'Users',
    titleEn: 'CRM Systems',
    titleAr: 'أنظمة إدارة علاقات العملاء (CRM)',
    descriptionEn:
      'Custom customer relationship management systems designed to organize leads, customers, sales, and business processes.',
    descriptionAr:
      'أنظمة إدارة علاقات عملاء مخصصة لتنظيم العملاء المحتملين والمبيعات وإجراءات العمل.',
    subcategories: [
      { id: 'customer-management', labelEn: 'Customer Management', labelAr: 'إدارة العملاء', href: '/services/crm-systems' },
      { id: 'lead-management', labelEn: 'Lead Management', labelAr: 'إدارة العملاء المحتملين', href: '/services/crm-systems' },
      { id: 'sales-pipelines', labelEn: 'Sales Pipelines', labelAr: 'مسارات المبيعات', href: '/services/crm-systems' },
      { id: 'business-automation', labelEn: 'Business Automation', labelAr: 'أتمتة العمليات', href: '/services/crm-systems' },
    ],
  },
  {
    id: 'saas-development',
    number: '07',
    slug: 'saas-development',
    href: '/services/saas-development',
    column: 'right',
    icon: 'Layers',
    titleEn: 'SaaS Development',
    titleAr: 'تطوير منصات SaaS السحابية',
    descriptionEn:
      'Custom Software-as-a-Service platforms designed around specific business needs and scalable product architectures.',
    descriptionAr:
      'بناء منصات برمجية كخدمة (SaaS) مصممة حول احتياجات العمل ببنية قابلة للتوسع.',
    subcategories: [
      { id: 'saas-platforms', labelEn: 'SaaS Platforms', labelAr: 'منصات SaaS', href: '/services/saas-development' },
      { id: 'subscription-apps', labelEn: 'Subscription-Based Applications', labelAr: 'تطبيقات الاشتراكات', href: '/services/saas-development' },
      { id: 'multi-tenant-systems', labelEn: 'Multi-Tenant Systems', labelAr: 'الأنظمة متعددة المستأجرين', href: '/services/saas-development' },
      { id: 'custom-web-apps', labelEn: 'Custom Web Applications', labelAr: 'تطبيقات ويب مخصصة', href: '/services/saas-development' },
    ],
  },
];

export const ABOUT_NAV_LINKS: AboutNavLink[] = [
  {
    id: 'studio-overview',
    href: '/about',
    icon: 'Info',
    titleEn: 'About SONDEV',
    titleAr: 'عن SONDEV',
    subtitleEn: 'Our engineering philosophy and approach',
    subtitleAr: 'فلسفتنا الهندسية ومنهجية العمل',
  },
  {
    id: 'delivery-process',
    href: '/process',
    icon: 'Compass',
    titleEn: 'How We Work',
    titleAr: 'منهجية التنفيذ',
    subtitleEn: 'From discovery to clean launch',
    subtitleAr: 'من التخطيط وحتى الإطلاق النظيف',
  },
  {
    id: 'pricing-estimator',
    href: '/pricing',
    icon: 'DollarSign',
    titleEn: 'Pricing & Scope',
    titleAr: 'التسعير ونطاق العمل',
    subtitleEn: 'Transparent project estimates',
    subtitleAr: 'تقديرات واضحة لتكلفة المشاريع',
  },
  {
    id: 'careers',
    href: '/careers',
    icon: 'Briefcase',
    titleEn: 'Careers',
    titleAr: 'الوظائف',
    subtitleEn: 'Open roles and applications',
    subtitleAr: 'الفرص المتاحة والتقديم',
  },
  {
    id: 'insights',
    href: '/blog',
    icon: 'BookOpen',
    titleEn: 'Insights & Blog',
    titleAr: 'المقالات والرؤى',
    subtitleEn: 'Technical articles and guides',
    subtitleAr: 'مقالات وأدلة تقنية',
  },
  {
    id: 'contact',
    href: '/contact',
    icon: 'PhoneCall',
    titleEn: 'Contact Us',
    titleAr: 'تواصل معنا',
    subtitleEn: 'Discuss a project or ask a question',
    subtitleAr: 'ناقش مشروعك أو اطرح استفسارك',
  },
];

export const NAV_CTA = {
  href: '/contact',
  labelEn: 'Start a Project',
  labelAr: 'ابدأ مشروعك',
} as const;

export const SOCIAL_LINKS = [
  { code: 'IN', label: 'LinkedIn', href: 'https://www.linkedin.com' },
  { code: 'FB', label: 'Facebook', href: 'https://www.facebook.com' },
  { code: 'IG', label: 'Instagram', href: 'https://www.instagram.com' },
  { code: 'X', label: 'X (Twitter)', href: 'https://x.com' },
  { code: 'YT', label: 'YouTube', href: 'https://www.youtube.com' },
] as const;
