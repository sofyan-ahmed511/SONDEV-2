export type Language = 'en' | 'ar';
export type Theme = 'dark' | 'light';

export interface NavItem {
  id: string;
  href: string;
  labelEn: string;
  labelAr: string;
}

export interface ServiceItem {
  slug: string;
  titleEn: string;
  titleAr: string;
  taglineEn: string;
  taglineAr: string;
  descriptionEn: string;
  descriptionAr: string;
  problemEn: string;
  problemAr: string;
  solutionEn: string;
  solutionAr: string;
  deliverablesEn: string[];
  deliverablesAr: string[];
  technologies: string[];
  timeline: string;
  iconName: string;
  category: 'web' | 'mobile' | 'system' | 'growth';
  accentColor?: string;
  badge?: string;
  whatsIncludedEn?: { title: string; desc: string }[];
  whatsIncludedAr?: { title: string; desc: string }[];
  solutionsBuiltEn?: { title: string; desc: string; tag: string }[];
  solutionsBuiltAr?: { title: string; desc: string; tag: string }[];
}

export interface ProjectItem {
  slug: string;
  titleEn: string;
  titleAr: string;
  clientEn: string;
  clientAr: string;
  category: 'web-app' | 'ecommerce' | 'corporate' | 'landing' | 'brand';
  categoryLabelEn: string;
  categoryLabelAr: string;
  year: string;
  image: string;
  challengeEn: string;
  challengeAr: string;
  strategyEn: string;
  strategyAr: string;
  architectureEn?: string;
  architectureAr?: string;
  impactMetrics: {
    labelEn: string;
    labelAr: string;
    value: string;
  }[];
  techStack: string[];
  featured?: boolean;
}

export interface ArticleItem {
  slug: string;
  titleEn: string;
  titleAr: string;
  excerptEn: string;
  excerptAr: string;
  contentEn: string;
  contentAr: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
}

export interface FaqItem {
  questionEn: string;
  questionAr: string;
  answerEn: string;
  answerAr: string;
}

export interface ProcessStage {
  step: string;
  titleEn: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  detailsEn: string[];
  detailsAr: string[];
  deliverableEn: string;
  deliverableAr: string;
}
