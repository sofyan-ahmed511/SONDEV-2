'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useApp } from '@/lib/app-context';
import { OffshorePageData } from '@/lib/offshore-data';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  Sparkles,
  Check,
  Layers,
  Code2,
  Bot,
  ChevronRight,
  ChevronLeft,
  Smartphone,
  Server,
  Palette,
  Globe,
  Award,
  Upload
} from 'lucide-react';

// Official WhatsApp SVG Icon
function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

// Office collaboration photos for the mosaic
const mosaicImages = [
  '/assets/aistudio/WhatsApp_Image_2026-03-04_at_1.17.02_PM_9b64477c.jpeg',
  '/assets/aistudio/WhatsApp_Image_2026-03-04_at_1.17.02_PM__1__40339435.jpeg',
  '/assets/aistudio/WhatsApp_Image_2026-03-04_at_1.17.02_PM__2__21b5e997.jpeg',
  '/assets/aistudio/WhatsApp_Image_2026-04-29_at_11.12.04_PM__3___1__94df1c69.jpeg',
  '/assets/aistudio/WhatsApp_Image_2026-04-29_at_11.12.08_PM__2__e6d9a2fc.jpeg',
  '/assets/aistudio/WhatsApp_Image_2026-10-28_at_12.21.23_PM_b1fe8c49.jpeg',
  '/assets/aistudio/IMG_20260423_094152.jpg_e0a46a40.jpeg',
  '/assets/aistudio/IMG_20260423_094815.jpg_5711b1b8.jpeg'
];

interface TalentProfileItem {
  id: string;
  category: 'ai' | 'fullstack' | 'mobile' | 'cloud' | 'design' | 'qa';
  categoryLabelEn: string;
  categoryLabelAr: string;
  badgeEn: string;
  badgeAr: string;
  badgeColor: string;
  titleEn: string;
  titleAr: string;
  experienceEn: string;
  experienceAr: string;
  rateEn: string;
  rateAr: string;
  skills: string[];
  builtEn: string;
  builtAr: string;
  englishLevel: string;
  timezoneOverlap: string;
  vettingScore: string;
}

const TALENT_PROFILES_CATALOG: TalentProfileItem[] = [
  // AI & Data
  {
    id: 'staff-ai-engineer',
    category: 'ai',
    categoryLabelEn: 'AI & LLM',
    categoryLabelAr: 'ذكاء اصطناعي وLLM',
    badgeEn: 'TOP 1% TALENT',
    badgeAr: 'نخبة 1%',
    badgeColor: '#0066FF',
    titleEn: 'Staff AI & LLM Systems Engineer',
    titleAr: 'مهندس أول لأنظمة الذكاء الاصطناعي ونماذج LLM',
    experienceEn: '8+ Yrs Experience · Staff Engineer',
    experienceAr: 'خبرة 8+ سنوات · خبير استشاري',
    rateEn: '$5,200 - $7,000 / mo',
    rateAr: '5,200$ - 7,000$ شهرياً',
    skills: ['PyTorch', 'LangChain', 'vLLM', 'FastAPI', 'Vector DBs', 'Python'],
    builtEn: 'Autonomous multi-agent enterprise pipeline with sub-100ms streaming inference.',
    builtAr: 'منظومة وكلاء ذكاء اصطناعي متعددة المهام مع استجابة فورية فائقة السرعة.',
    englishLevel: 'Fluent C2 (Technical & Business)',
    timezoneOverlap: '6h US / 8h EU Overlap',
    vettingScore: '99.4%'
  },
  {
    id: 'senior-cv-edge-ai',
    category: 'ai',
    categoryLabelEn: 'AI & Vision',
    categoryLabelAr: 'الرؤية الحاسوبية',
    badgeEn: 'VERIFIED EXPERT',
    badgeAr: 'خبير موثق',
    badgeColor: '#0EA5E9',
    titleEn: 'Senior Computer Vision & Edge AI Specialist',
    titleAr: 'مهندس أول للرؤية الحاسوبية ومعالجة الحافة Edge AI',
    experienceEn: '7+ Yrs Experience · Senior Specialist',
    experienceAr: 'خبرة 7+ سنوات · مهندس متخصص',
    rateEn: '$5,000 - $6,600 / mo',
    rateAr: '5,000$ - 6,600$ شهرياً',
    skills: ['YOLOv10', 'TensorRT', 'OpenCV', 'CUDA', 'Python', 'C++'],
    builtEn: 'Industrial defect detection processing 60 FPS 4K video feeds with 99.8% precision.',
    builtAr: 'نظام فحص صناعي يعالج 60 إطاراً في الثانية بجودة 4K بدقة 99.8%.',
    englishLevel: 'Fluent C1 (Professional)',
    timezoneOverlap: '5h US / Full EU Overlap',
    vettingScore: '98.9%'
  },
  {
    id: 'lead-nlp-rag',
    category: 'ai',
    categoryLabelEn: 'Generative AI',
    categoryLabelAr: 'توليدي وRAG',
    badgeEn: 'HIGH DEMAND',
    badgeAr: 'طلب مرتفع',
    badgeColor: '#2563EB',
    titleEn: 'Lead NLP & Enterprise RAG Architect',
    titleAr: 'معمار أول لأنظمة RAG وتطبيقات اللغة الطبيعية',
    experienceEn: '6+ Yrs Experience · Tech Lead',
    experienceAr: 'خبرة 6+ سنوات · قائد تقني',
    rateEn: '$4,800 - $6,400 / mo',
    rateAr: '4,800$ - 6,400$ شهرياً',
    skills: ['LlamaIndex', 'Milvus', 'Hugging Face', 'Ollama', 'FastAPI', 'Docker'],
    builtEn: 'Enterprise knowledge retrieval engine over 10M compliance documents with zero hallucination guardrails.',
    builtAr: 'محرك بحث دلالي مؤسسي على 10 ملايين مستند مع حواجز أمان لمنع التوليد الخاطئ.',
    englishLevel: 'Fluent C2 (Native-level)',
    timezoneOverlap: 'Full EU / 6h US Overlap',
    vettingScore: '99.1%'
  },

  // Full-Stack & Backend
  {
    id: 'senior-fullstack-nextjs',
    category: 'fullstack',
    categoryLabelEn: 'Full-Stack Web',
    categoryLabelAr: 'تطوير ويب متكامل',
    badgeEn: 'IMMEDIATE START',
    badgeAr: 'بدء فوري',
    badgeColor: '#0066FF',
    titleEn: 'Senior Full-Stack Next.js 15 & Node Architect',
    titleAr: 'مهندس أول ويب متكامل (Next.js 15 & Node)',
    experienceEn: '6+ Yrs Experience · Senior Lead',
    experienceAr: 'خبرة 6+ سنوات · مطور أول',
    rateEn: '$4,500 - $5,800 / mo',
    rateAr: '4,500$ - 5,800$ شهرياً',
    skills: ['Next.js 15', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Redis'],
    builtEn: 'High-throughput marketplace handling 50k concurrent users at 99.99% uptime.',
    builtAr: 'منصة تجارة إلكترونية تتحمل 50 ألف مستخدم لحظي مع توافرية 99.99%.',
    englishLevel: 'Fluent C2',
    timezoneOverlap: 'Full US East & EU Overlap',
    vettingScore: '99.1%'
  },
  {
    id: 'senior-backend-python-go',
    category: 'fullstack',
    categoryLabelEn: 'High-Concurrency',
    categoryLabelAr: 'أنظمة عالية التحمل',
    badgeEn: 'VERIFIED SENIOR',
    badgeAr: 'كفاءة موثقة',
    badgeColor: '#0284C7',
    titleEn: 'Senior Backend Python & Go High-Concurrency Lead',
    titleAr: 'مهندس أول خلفي عالي التحمل (Python & Go)',
    experienceEn: '7+ Yrs Experience · Senior Architect',
    experienceAr: 'خبرة 7+ سنوات · معمار برمجيات أول',
    rateEn: '$4,600 - $6,000 / mo',
    rateAr: '4,600$ - 6,000$ شهرياً',
    skills: ['Go', 'Python', 'gRPC', 'Kafka', 'PostgreSQL', 'Microservices'],
    builtEn: 'Event-driven fintech payment ledger processing $12M daily transactions.',
    builtAr: 'محرك مدفوعات مالي موزع يعالج أكثر من 12 مليون دولار معاملات يومية.',
    englishLevel: 'Fluent C1',
    timezoneOverlap: '6h US / 8h EU Overlap',
    vettingScore: '99.0%'
  },
  {
    id: 'principal-rust-systems',
    category: 'fullstack',
    categoryLabelEn: 'Core Systems',
    categoryLabelAr: 'أنظمة النواة وRust',
    badgeEn: 'ELITE CALIBER',
    badgeAr: 'كفاءة استثنائية',
    badgeColor: '#1D4ED8',
    titleEn: 'Principal Distributed Systems & Rust Architect',
    titleAr: 'مهندس رئيسي للأنظمة الموزعة ولغة Rust',
    experienceEn: '9+ Yrs Experience · Principal Architect',
    experienceAr: 'خبرة 9+ سنوات · معمار رئيسي',
    rateEn: '$5,500 - $7,200 / mo',
    rateAr: '5,500$ - 7,200$ شهرياً',
    skills: ['Rust', 'Tokio', 'WebAssembly', 'Raft Consensus', 'Docker', 'K8s'],
    builtEn: 'Custom edge caching and streaming engine serving 250M monthly HTTP requests.',
    builtAr: 'محرك تخزين وبث شبكي فائق الخفة يعالج 250 مليون طلب شهرياً.',
    englishLevel: 'Fluent C2',
    timezoneOverlap: '5h US / Full EU Overlap',
    vettingScore: '99.7%'
  },

  // Mobile Engineering
  {
    id: 'lead-mobile-flutter',
    category: 'mobile',
    categoryLabelEn: 'Cross-Platform',
    categoryLabelAr: 'متعدد المنصات',
    badgeEn: 'VERIFIED SENIOR',
    badgeAr: 'كفاءة موثقة',
    badgeColor: '#0EA5E9',
    titleEn: 'Lead Mobile Architect (Flutter & Native Swift/Kotlin)',
    titleAr: 'قائد معماريات تطبيقات الهواتف (Flutter & Native)',
    experienceEn: '7+ Yrs Experience · Lead Engineer',
    experienceAr: 'خبرة 7+ سنوات · قائد فريق',
    rateEn: '$4,800 - $6,200 / mo',
    rateAr: '4,800$ - 6,200$ شهرياً',
    skills: ['Flutter', 'Swift', 'Kotlin', 'Offline SQLite', 'CI/CD Pipelines'],
    builtEn: 'Fintech mobile banking app with biometric auth and live telemetry streaming.',
    builtAr: 'تطبيق بنكي عالي الأمان مع توثيق بايومتري ومزامنة لحظية للبيانات.',
    englishLevel: 'Fluent C1',
    timezoneOverlap: 'Full EU / 6h US Overlap',
    vettingScore: '98.8%'
  },
  {
    id: 'senior-ios-swift',
    category: 'mobile',
    categoryLabelEn: 'Native iOS',
    categoryLabelAr: 'تطبيقات iOS الأصلية',
    badgeEn: 'TOP 1%',
    badgeAr: 'أفضل 1%',
    badgeColor: '#0066FF',
    titleEn: 'Senior iOS Native Engineer (SwiftUI & Metal)',
    titleAr: 'مهندس أول تطبيقات آبل الأصلية (SwiftUI & Metal)',
    experienceEn: '6+ Yrs Experience · Senior iOS',
    experienceAr: 'خبرة 6+ سنوات · مطور iOS أول',
    rateEn: '$4,600 - $5,900 / mo',
    rateAr: '4,600$ - 5,900$ شهرياً',
    skills: ['Swift 6', 'SwiftUI', 'Combine', 'CoreData', 'Metal', 'TestFlight'],
    builtEn: 'Award-winning photo & video editor with real-time GPU shaders and 1.2M downloads.',
    builtAr: 'تطبيق تعديل وسائط فائز بجوائز مع معالجة رسومية لحظية على الـ GPU وأكثر من 1.2 مليون تنزيل.',
    englishLevel: 'Fluent C2',
    timezoneOverlap: 'Full EU / 5h US Overlap',
    vettingScore: '98.7%'
  },
  {
    id: 'senior-android-compose',
    category: 'mobile',
    categoryLabelEn: 'Native Android',
    categoryLabelAr: 'تطبيقات أندرويد الأصلية',
    badgeEn: 'FAST HIRING',
    badgeAr: 'توظيف سريع',
    badgeColor: '#2563EB',
    titleEn: 'Senior Android Engineer (Kotlin & Jetpack Compose)',
    titleAr: 'مهندس أول أندرويد (Kotlin & Jetpack Compose)',
    experienceEn: '6+ Yrs Experience · Senior Android',
    experienceAr: 'خبرة 6+ سنوات · مطور أندرويد أول',
    rateEn: '$4,500 - $5,800 / mo',
    rateAr: '4,500$ - 5,800$ شهرياً',
    skills: ['Kotlin', 'Jetpack Compose', 'Coroutines', 'Room', 'Dagger Hilt', 'Ktor'],
    builtEn: 'Enterprise logistics tracking app with offline sync and background Bluetooth scanning.',
    builtAr: 'تطبيق لوجستيات وإمداد مع مزامنة كاملة بدون إنترنت واتصال بالبلوتوث الميداني.',
    englishLevel: 'Fluent C1',
    timezoneOverlap: 'Full EU / 6h US Overlap',
    vettingScore: '98.5%'
  },

  // Cloud & DevOps SRE
  {
    id: 'devops-kubernetes-sre',
    category: 'cloud',
    categoryLabelEn: 'DevOps & SRE',
    categoryLabelAr: 'بنية سحابية وSRE',
    badgeEn: 'TOP 1% TALENT',
    badgeAr: 'نخبة 1%',
    badgeColor: '#1D4ED8',
    titleEn: 'DevOps, SRE & Multi-Cloud Kubernetes Architect',
    titleAr: 'مهندس موثوقية وبنية سحابية (DevOps & Kubernetes SRE)',
    experienceEn: '8+ Yrs Experience · Principal SRE',
    experienceAr: 'خبرة 8+ سنوات · مهندس بنية سحابية',
    rateEn: '$5,000 - $6,800 / mo',
    rateAr: '5,000$ - 6,800$ شهرياً',
    skills: ['Kubernetes', 'Terraform', 'AWS / GCP', 'ArgoCD', 'Prometheus', 'Docker'],
    builtEn: 'Zero-downtime multi-region Kubernetes mesh across AWS and Bare-Metal.',
    builtAr: 'بنية عنقودية سحابية موزعة متعددة المناطق دون أي انقطاع في الخدمة.',
    englishLevel: 'Fluent C2',
    timezoneOverlap: 'Full US / EU Overlap',
    vettingScore: '99.5%'
  },
  {
    id: 'cloud-iac-lead',
    category: 'cloud',
    categoryLabelEn: 'Cloud Infra',
    categoryLabelAr: 'البنية ككود',
    badgeEn: 'SECURITY CLEARED',
    badgeAr: 'فحص أمان كامل',
    badgeColor: '#0284C7',
    titleEn: 'Cloud Platform & Infrastructure as Code Lead',
    titleAr: 'قائد البنية التحتية البرمجية السحابية (IaC)',
    experienceEn: '7+ Yrs Experience · Cloud Lead',
    experienceAr: 'خبرة 7+ سنوات · قائد سحابي',
    rateEn: '$4,800 - $6,400 / mo',
    rateAr: '4,800$ - 6,400$ شهرياً',
    skills: ['Terraform', 'Pulumi', 'AWS CDK', 'GitHub Actions', 'Datadog', 'Vault'],
    builtEn: 'SOC2 Type II compliant automated cloud foundation supporting 40 engineering microservices.',
    builtAr: 'بيئة سحابية مطابقة لمعايير أمان SOC2 تدعم 40 خدمة برمجية مؤتمتة.',
    englishLevel: 'Fluent C1',
    timezoneOverlap: 'Full EU / 5h US Overlap',
    vettingScore: '99.0%'
  },

  // UI/UX & Design Systems
  {
    id: 'lead-product-designer',
    category: 'design',
    categoryLabelEn: 'UI/UX Systems',
    categoryLabelAr: 'واجهات ونظم تصميم',
    badgeEn: 'HOT ROLE',
    badgeAr: 'دور رئيسي',
    badgeColor: '#0066FF',
    titleEn: 'Lead UI/UX & Design Systems Architect',
    titleAr: 'قائد تصميم المنتجات الرقمية وهندسة الواجهات UI/UX',
    experienceEn: '6+ Yrs Experience · Senior Lead',
    experienceAr: 'خبرة 6+ سنوات · مصمم أول',
    rateEn: '$4,000 - $5,400 / mo',
    rateAr: '4,000$ - 5,400$ شهرياً',
    skills: ['Figma Tokens', 'Design Systems', 'Micro-Interactions', 'User Testing', 'Prototyping'],
    builtEn: 'Design system deployed across 8 enterprise products reducing build time by 60%.',
    builtAr: 'منظومة تصميم موحدة مستخدمة في 8 منتجات مؤسسية قلصت وقت التطوير بنسبة 60%.',
    englishLevel: 'Fluent C2',
    timezoneOverlap: 'Full US & EU Overlap',
    vettingScore: '98.6%'
  },
  {
    id: 'senior-motion-designer',
    category: 'design',
    categoryLabelEn: 'Motion & 3D',
    categoryLabelAr: 'موشن و3D',
    badgeEn: 'CREATIVE LEAD',
    badgeAr: 'قائد إبداعي',
    badgeColor: '#0EA5E9',
    titleEn: 'Senior Product & Interactive Motion Designer',
    titleAr: 'مصمم تفاعلي وموشن أول (Figma & 3D WebGL)',
    experienceEn: '5+ Yrs Experience · Senior Designer',
    experienceAr: 'خبرة 5+ سنوات · مصمم واجهات أول',
    rateEn: '$3,800 - $5,200 / mo',
    rateAr: '3,800$ - 5,200$ شهرياً',
    skills: ['Figma', 'Spline 3D', 'After Effects', 'Design Systems', 'Framer'],
    builtEn: 'Interactive 3D web experience and design overhaul increasing conversion by 48%.',
    builtAr: 'تجربة ويب ثلاثية الأبعاد تفاعلية رفعت نسبة التحويل للمستخدمين بنسبة 48%.',
    englishLevel: 'Fluent C1',
    timezoneOverlap: 'Full EU / 5h US Overlap',
    vettingScore: '98.2%'
  },

  // QA & Security Testing
  {
    id: 'senior-qa-automation',
    category: 'qa',
    categoryLabelEn: 'QA Automation',
    categoryLabelAr: 'أتمتة الفحص QA',
    badgeEn: 'OPEN NOW',
    badgeAr: 'متاح للتقديم',
    badgeColor: '#0284C7',
    titleEn: 'Senior QA Automation & Security Testing Lead',
    titleAr: 'مهندس أول لأتمتة فحص الجودة واختبارات الأمان QA',
    experienceEn: '5+ Yrs Experience · Senior QA',
    experienceAr: 'خبرة 5+ سنوات · مهندس جودة أول',
    rateEn: '$3,800 - $5,000 / mo',
    rateAr: '3,800$ - 5,000$ شهرياً',
    skills: ['Playwright', 'Cypress', 'k6 Load Testing', 'OWASP ZAP', 'GitHub Actions'],
    builtEn: 'End-to-end regression test suite with 98% coverage in sub-5 minute CI runs.',
    builtAr: 'منظومة اختبارات تكاملية شاملة بتغطية 98% خلال أقل من 5 دقائق في الـ CI.',
    englishLevel: 'Fluent C1',
    timezoneOverlap: 'Full EU / 6h US Overlap',
    vettingScore: '98.4%'
  },
  {
    id: 'performance-security-qa',
    category: 'qa',
    categoryLabelEn: 'Pen-Testing',
    categoryLabelAr: 'اختبار الاختراق',
    badgeEn: 'SECURITY AUDITED',
    badgeAr: 'أمان مدقق',
    badgeColor: '#1D4ED8',
    titleEn: 'Security & Penetration Testing Specialist',
    titleAr: 'أخصائي اختبارات الاختراق والأمان البرمجي والأداء',
    experienceEn: '6+ Yrs Experience · Security Engineer',
    experienceAr: 'خبرة 6+ سنوات · مهندس أمان',
    rateEn: '$4,200 - $5,600 / mo',
    rateAr: '4,200$ - 5,600$ شهرياً',
    skills: ['Burp Suite', 'k6', 'OWASP Top 10', 'API Fuzzing', 'SonarQube', 'Linux'],
    builtEn: 'Penetration testing & performance benchmark securing banking API handling 10k req/sec.',
    builtAr: 'فحص أمان واختراق لمنظومة دفع مصرفية تتحمل 10 آلاف طلب في الثانية دون ثغرات.',
    englishLevel: 'Fluent C2',
    timezoneOverlap: 'Full EU / 5h US Overlap',
    vettingScore: '99.2%'
  }
];

interface OffshorePageViewProps {
  data: OffshorePageData;
}

export function OffshorePageView({ data }: OffshorePageViewProps) {
  const { t, isRtl } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedRoleCategory, setSelectedRoleCategory] = useState<string>('all');
  const talentCarouselRef = useRef<HTMLDivElement>(null);

  const scrollTalentCarousel = (direction: 'left' | 'right') => {
    if (!talentCarouselRef.current) return;
    const scrollAmount = direction === 'left' ? -400 : 400;
    talentCarouselRef.current.scrollBy({
      left: isRtl ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  const filteredTalentProfiles = selectedRoleCategory === 'all'
    ? TALENT_PROFILES_CATALOG
    : TALENT_PROFILES_CATALOG.filter(p => p.category === selectedRoleCategory);

  const roleCategories = [
    { id: 'all', icon: Layers, labelEn: 'All Profiles', labelAr: 'جميع التخصصات', count: TALENT_PROFILES_CATALOG.length },
    { id: 'ai', icon: Bot, labelEn: 'AI & Machine Learning', labelAr: 'الذكاء الاصطناعي وLLM', count: TALENT_PROFILES_CATALOG.filter(p => p.category === 'ai').length },
    { id: 'fullstack', icon: Code2, labelEn: 'Full-Stack & Web', labelAr: 'الويب المتكامل والباك إند', count: TALENT_PROFILES_CATALOG.filter(p => p.category === 'fullstack').length },
    { id: 'mobile', icon: Smartphone, labelEn: 'Mobile (iOS & Android)', labelAr: 'تطبيقات الهواتف الذكية', count: TALENT_PROFILES_CATALOG.filter(p => p.category === 'mobile').length },
    { id: 'cloud', icon: Server, labelEn: 'Cloud & DevOps SRE', labelAr: 'السحابة وDevOps', count: TALENT_PROFILES_CATALOG.filter(p => p.category === 'cloud').length },
    { id: 'design', icon: Palette, labelEn: 'UI/UX & Design', labelAr: 'تصميم الواجهات UI/UX', count: TALENT_PROFILES_CATALOG.filter(p => p.category === 'design').length },
    { id: 'qa', icon: ShieldCheck, labelEn: 'QA & Security', labelAr: 'أتمتة الفحص والأمان', count: TALENT_PROFILES_CATALOG.filter(p => p.category === 'qa').length },
  ];

  return (
    <div className="w-full pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 bg-transparent min-h-screen text-start selection:bg-[#0066FF] selection:text-white overflow-x-hidden">

      {/* 100% Full-Width Wrapper */}
      <div className="w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 mx-auto max-w-[1920px]">

        {/* Breadcrumb Navigation & Track Selector */}
        <div className="mb-6 pt-2 flex items-center justify-between flex-wrap gap-4">
          <Link
            href="/offshore-teams"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#475569] hover:text-[#0066FF] transition-colors group"
          >
            {isRtl ? (
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            ) : (
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            )}
            <span>{t('Offshore Engineering Hub', 'مركز فرق العمل الخارجية')}</span>
          </Link>

          {/* Quick Track Switcher Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px] font-mono">
            {[
              { slug: 'overview', labelEn: 'Overview', labelAr: 'الرئيسية' },
              { slug: 'hire-developers', labelEn: 'Hire Devs', labelAr: 'المطورون' },
              { slug: 'ai-teams', labelEn: 'AI Teams', labelAr: 'فرق الذكاء الاصطناعي' },
              { slug: 'hire-by-role', labelEn: 'By Role', labelAr: 'حسب الدور' },
              { slug: 'pricing-model', labelEn: 'Pricing', labelAr: 'التسعير' },
              { slug: 'why-egypt', labelEn: 'Why Egypt', labelAr: 'لماذا مصر؟' }
            ].map((tab) => {
              const active = (data.slug === 'overview' && tab.slug === 'overview') || data.slug === tab.slug;
              const targetHref = tab.slug === 'overview' ? '/offshore-teams' : `/offshore-teams/${tab.slug}`;
              return (
                <Link
                  key={tab.slug}
                  href={targetHref}
                  className={`px-3 py-1.5 rounded-full transition-all whitespace-nowrap ${
                    active
                      ? 'bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] text-white font-bold shadow-sm'
                      : 'text-[#475569] hover:text-[#0066FF] hover:bg-[#EFF6FF]'
                  }`}
                >
                  {t(tab.labelEn, tab.labelAr)}
                </Link>
              );
            })}
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════
            01. HERO SECTION
           ═══════════════════════════════════════════════════════════════════════ */}
        <div className="relative mb-8 sm:mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center">

            {/* Left Column: Headlines & Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#EFF6FF] border border-[#CFE0FA] text-[#0066FF] shadow-xs">
                <span className="w-2 h-2 rounded-full animate-ping bg-[#0066FF]" />
                <span>{t(data.badgeEn, data.badgeAr)}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#0B1324] leading-[1.08] text-balance">
                {t(data.titleEn, data.titleAr)}
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-3xl">
                {t(data.heroDescEn, data.heroDescAr)}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact?topic=offshore"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm sm:text-base text-white bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] hover:from-[#0284C7] hover:to-[#0052CC] shadow-[0_8px_28px_rgba(0,102,255,0.28)] hover:scale-102 active:scale-98 transition-all"
                >
                  <span>{t('Request a Team', 'اطلب فريقك الآن')}</span>
                  <ArrowUpRight className="w-5 h-5" />
                </Link>

                <Link
                  href="/offshore-teams/why-egypt"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm sm:text-base text-[#0B1324] bg-white hover:bg-[#F5F9FF] border border-[#CFE0FA] shadow-sm hover:border-[#0066FF] transition-all"
                >
                  <span>{t('Why Egypt?', 'لماذا مصر؟')}</span>
                </Link>
              </div>
            </motion.div>

            {/* Right Column: Office Photo with Frosted Glass Badges */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl overflow-hidden border border-[#CFE0FA] shadow-[0_20px_50px_rgba(0,102,255,0.14)] group bg-white">
                <div className="relative h-72 sm:h-96 w-full">
                  <Image
                    src="/assets/aistudio/WhatsApp_Image_2026-03-04_at_1.17.02_PM_9b64477c.jpeg"
                    alt="Cairo Engineering Team"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1324]/70 via-[#0B1324]/15 to-transparent" />
                </div>

                {/* Floating "YOU LEAD, WE MANAGE" Badge */}
                <div className="absolute top-4 end-4 px-4 py-2 rounded-2xl bg-white/95 backdrop-blur-md border border-[#CFE0FA] text-xs font-mono font-bold text-[#0066FF] tracking-wider shadow-lg flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#0066FF] animate-pulse" />
                  <span>{t(data.taglineEn, data.taglineAr)}</span>
                </div>

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-4 inset-x-4 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-[#CFE0FA] flex items-center justify-between text-xs font-mono text-[#0B1324] shadow-lg">
                  <div>
                    <div className="font-bold text-[#0B1324]">{t('Cairo Engineering Center', 'مركز القاهرة الهندسي')}</div>
                    <div className="text-[11px] text-[#475569]">{t('Direct client sprint reviews', 'تنسيق مباشر مع العميل')}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] text-[#0066FF] font-bold border border-[#CFE0FA]">
                    ACTIVE SQUADS
                  </span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════
            02. TOP METRICS HIGHLIGHT BAR (Sky-to-Cobalt Electric Blue Gradient)
           ═══════════════════════════════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full mb-8 rounded-3xl bg-gradient-to-r from-[#0EA5E9] via-[#0066FF] to-[#1D4ED8] text-white p-6 sm:p-10 shadow-[0_18px_44px_rgba(0,102,255,0.22)]"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {data.metrics.map((m, idx) => (
              <div key={idx} className="space-y-1 border-e border-white/20 pe-4 last:border-none">
                <div className="text-2xl sm:text-4xl font-black tracking-tight text-white">
                  {t(m.labelEn, m.labelAr)}
                </div>
                <div className="text-xs sm:text-sm text-[#E0F2FE] font-medium">
                  {t(m.subEn, m.subAr)}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ═══════════════════════════════════════════════════════════════════════
            03. SECTION JUMP NAVIGATION BAR
           ═══════════════════════════════════════════════════════════════════════ */}
        <div className="w-full mb-16 overflow-x-auto pb-2 scrollbar-none border-b border-[#D8E6FA]">
          <div className="flex items-center gap-6 whitespace-nowrap text-xs font-semibold text-[#475569] py-2">
            <a href="#how-it-works" className="hover:text-[#0066FF] transition-colors">{t('How remote staffing', 'آلية العمل')}</a>
            <span>·</span>
            <a href="#what-to-hire" className="hover:text-[#0066FF] transition-colors">{t('What you can hire', 'ما يمكنك توظيفه')}</a>
            <span>·</span>
            <a href="#workplace-models" className="hover:text-[#0066FF] transition-colors">{t('Remote, on-site or hybrid', 'أنماط العمل')}</a>
            <span>·</span>
            <a href="#remove-risk" className="hover:text-[#0066FF] transition-colors">{t('“Offshore is risky”', 'إزالة المخاطر')}</a>
            <span>·</span>
            <a href="#vetting-funnel" className="hover:text-[#0066FF] transition-colors">{t('How we vet', 'مراحل التصفية')}</a>
            <span>·</span>
            <a href="#talent-profiles" className="hover:text-[#0066FF] transition-colors">{t('Example talent profiles', 'نماذج الكفاءات')}</a>
            <span>·</span>
            <a href="#squad-example" className="hover:text-[#0066FF] transition-colors">{t('Example: ten developers', 'نموذج الفريق')}</a>
            <span>·</span>
            <a href="#why-us" className="hover:text-[#0066FF] transition-colors">{t('Why us', 'لماذا نحن')}</a>
            <span>·</span>
            <a href="#gcc-focus" className="hover:text-[#0066FF] transition-colors">{t('KSA & UAE', 'الخليج')}</a>
            <span>·</span>
            <a href="#faq" className="hover:text-[#0066FF] transition-colors">{t('FAQ', 'الأسئلة الشائعة')}</a>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════
            04. SECTION 1: HOW REMOTE STAFFING WORKS
           ═══════════════════════════════════════════════════════════════════════ */}
        <section id="how-it-works" className="w-full mb-24 scroll-mt-24">
          <div className="max-w-4xl mb-12">
            <h2 className="text-3xl sm:text-5xl font-black text-[#0B1324] tracking-tight mb-4">
              {t('How remote staffing works', 'كيف تعمل فرق العمل البرمجية عن بُعد')}
            </h2>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
              {t(
                'You get dedicated people who work as part of your company. Your team members work only on your product, join your stand-ups and use your tools. We take care of everything around them.',
                'تحصل على كفاءات مخصصة تعمل كجزء لا يتجزأ من شركتك. يعمل أعضاء فريقك حصرياً على منتجك، يشاركون في اجتماعاتك اليومية ويستخدمون أدواتك، بينما نتكفل نحن بكافة التجهيزات والإجراءات المحيطة بهم.'
              )}
            </p>
          </div>

          <div className="space-y-4 mb-8">
            {data.steps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="p-6 sm:p-7 rounded-2xl bg-white/95 border border-[#D8E6FA] shadow-xs hover:border-[#0066FF] transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group"
              >
                <div className="flex items-start md:items-center gap-5">
                  <div className="w-12 h-12 rounded-full bg-[#EFF6FF] border border-[#CFE0FA] text-[#0066FF] flex items-center justify-center font-mono font-bold text-base shrink-0 group-hover:bg-gradient-to-r group-hover:from-[#0EA5E9] group-hover:to-[#0066FF] group-hover:text-white transition-all">
                    {step.num}
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0B1324] mb-1 group-hover:text-[#0066FF] transition-colors">
                      {t(step.titleEn, step.titleAr)}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed max-w-3xl">
                      {t(step.descEn, step.descAr)}
                    </p>
                  </div>
                </div>

                <div className="hidden md:flex items-center text-xs font-mono text-[#64748B]">
                  <span>Step {idx + 1} of 6</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-start">
            <Link
              href="/process"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold font-mono text-[#0066FF] hover:text-white border border-[#CFE0FA] bg-white px-6 py-3 rounded-full hover:bg-gradient-to-r hover:from-[#0EA5E9] hover:to-[#0066FF] hover:border-transparent transition-all shadow-xs"
            >
              <span>{t('See the full process →', 'استكشف المنهجية بالتفصيل ←')}</span>
            </Link>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            05. SECTION 2: WHAT YOU CAN HIRE
           ═══════════════════════════════════════════════════════════════════════ */}
        <section id="what-to-hire" className="w-full mb-24 scroll-mt-24">
          <div className="max-w-3xl mb-10">
            <h2 className="text-3xl sm:text-4xl font-black text-[#0B1324] tracking-tight mb-2">
              {t('What you can hire', 'المجالات والتخصصات المتاحة للتوظيف')}
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              {t(
                'Access dedicated talent across specialized software, artificial intelligence, technical roles, and operational teams.',
                'احصل على كفاءات متفرغة في مختلف مجالات البرمجة، والذكاء الاصطناعي، والأدوار التقنية والتنفيذية.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.hireCategories.map((cat, idx) => (
              <Link
                key={idx}
                href={cat.href}
                className="p-7 rounded-3xl bg-white/95 border border-[#D8E6FA] hover:border-[#0066FF] transition-all flex flex-col justify-between group shadow-[0_8px_24px_rgba(0,102,255,0.06)] hover:-translate-y-1"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0284C7] block mb-3">
                    {t(cat.tagEn, cat.tagAr)}
                  </span>
                  <h3 className="text-xl font-bold text-[#0B1324] mb-3 group-hover:text-[#0066FF] transition-colors">
                    {t(cat.titleEn, cat.titleAr)}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-6">
                    {t(cat.descEn, cat.descAr)}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#0066FF]">
                  <span>{t('Learn more →', 'تفاصيل أكثر ←')}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            06. SECTION 3: REMOTE, ON-SITE OR HYBRID
           ═══════════════════════════════════════════════════════════════════════ */}
        <section id="workplace-models" className="w-full mb-24 scroll-mt-24">
          <div className="max-w-3xl mb-10">
            <h2 className="text-3xl sm:text-4xl font-black text-[#0B1324] tracking-tight mb-3">
              {t('Remote, on-site or hybrid: you choose how they work', 'عن بُعد، من مقراتنا، أو في شركتك: أنت تختار نمط العمل')}
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              {t(
                'Every team member is employed by SONDEV in Egypt. Where they sit is up to you, and you can change it as the project grows.',
                'كل عضو في الفريق يتم تعيينه رسمياً لدى SONDEV في مصر. مكان تواجده يعود لاختيارك، ويمكنك تغييره مع نمو وتوسع المشروع.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.workplaceModels.map((wm, idx) => (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-white/95 border border-[#D8E6FA] shadow-[0_8px_24px_rgba(0,102,255,0.06)] hover:border-[#0066FF] transition-all space-y-4"
              >
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0066FF] block">
                  {t(wm.tagEn, wm.tagAr)}
                </span>
                <h3 className="text-xl font-bold text-[#0B1324]">
                  {t(wm.titleEn, wm.titleAr)}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {t(wm.descEn, wm.descAr)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            07. SECTION 4: REMOVE THE RISK
           ═══════════════════════════════════════════════════════════════════════ */}
        <section id="remove-risk" className="w-full mb-24 scroll-mt-24">
          <div className="max-w-3xl mb-10">
            <h2 className="text-3xl sm:text-4xl font-black text-[#0B1324] tracking-tight mb-3">
              {t('“Offshore is risky.” Here’s how we remove the risk', '«التوظيف الخارجي فيه مخاطرة» — إليك كيف نزيل هذه المخاطر تماماً')}
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              {t(
                'Most offshore problems come from a vendor sitting between you and the people doing the work. Our model keeps you in direct contact with your team and puts clear commitments on us.',
                'أغلب مشاكل التوظيف الخارجي تنشأ من وجود وسيط يفصلك عن المطورين الفعليين. نموذجنا يضعك في تواصل مباشر ويحملنا التزامات تعاقدية واضحة وموثقة.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.riskCommitments.map((rc, idx) => (
              <div
                key={idx}
                className="p-7 sm:p-8 rounded-3xl bg-white/95 border border-[#D8E6FA] shadow-[0_8px_24px_rgba(0,102,255,0.06)] hover:border-[#0066FF] transition-all space-y-3"
              >
                <h3 className="text-lg font-bold text-[#0B1324]">
                  {t(rc.titleEn, rc.titleAr)}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {t(rc.descEn, rc.descAr)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            08. SECTION 5: HOW WE VET EVERY CANDIDATE (Frosted Sky & Electric Blue Funnel)
           ═══════════════════════════════════════════════════════════════════════ */}
        <section id="vetting-funnel" className="w-full mb-24 scroll-mt-24">
          <div className="p-8 sm:p-12 lg:p-14 rounded-3xl bg-gradient-to-br from-[#F0F7FF] via-white to-[#E3EFFE] border border-[#CFE0FA] shadow-[0_20px_50px_rgba(0,102,255,0.1)]">
            <div className="max-w-3xl mb-10">
              <h2 className="text-3xl sm:text-4xl font-black text-[#0B1324] tracking-tight mb-3">
                {t('How we vet every candidate', 'كيف نقوم بفحص وتصفية كل مرشح')}
              </h2>
              <p className="text-sm sm:text-base text-[#475569]">
                {t(
                  'Many firms say they hire the "top 3%" and leave it there. These are our actual screening steps.',
                  'تدعي الكثير من الشركات أنها تختار "أفضل 3%" دون توضيح حقيقي. هذه هي خطواتنا العملية والتطبيقية الصارمة.'
                )}
              </p>
            </div>

            <div className="space-y-3 w-full">
              {data.vettingStages.map((st) => (
                <div
                  key={st.step}
                  className={`p-4 sm:p-5 rounded-2xl flex items-center justify-between gap-4 transition-all ${
                    st.highlight
                      ? 'bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] text-white font-bold shadow-lg shadow-[#0066FF]/20'
                      : 'bg-white border border-[#D8E6FA] text-[#0B1324]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono font-bold text-xs shrink-0 ${
                      st.highlight ? 'bg-white text-[#0066FF]' : 'bg-[#EFF6FF] text-[#0066FF] border border-[#CFE0FA]'
                    }`}>
                      {st.step}
                    </span>
                    <div>
                      <div className={`text-sm sm:text-base font-bold ${st.highlight ? 'text-white' : 'text-[#0B1324]'}`}>
                        {t(st.titleEn, st.titleAr)}
                      </div>
                      <div className={`text-xs ${st.highlight ? 'text-[#E0F2FE]' : 'text-[#475569]'}`}>
                        {t(st.descEn, st.descAr)}
                      </div>
                    </div>
                  </div>

                  {st.highlight && (
                    <span className="text-xs font-mono font-bold uppercase px-3 py-1 rounded-full bg-white/20 text-white shrink-0">
                      FINAL GATE
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-8">
              <Link
                href="/process"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-bold text-[#0066FF] hover:text-white bg-white border border-[#CFE0FA] px-6 py-3 rounded-full hover:bg-gradient-to-r hover:from-[#0EA5E9] hover:to-[#0066FF] hover:border-transparent transition-all shadow-xs"
              >
                <span>{t('Read the full vetting process →', 'اقرأ تفاصيل مسار التقييم بالكامل ←')}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            09. SECTION 6: TALENT PROFILES CAROUSEL
           ═══════════════════════════════════════════════════════════════════════ */}
        <section id="talent-profiles" className="w-full mb-24 scroll-mt-24">

          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFF6FF] border border-[#CFE0FA] text-[#0066FF] text-xs font-mono font-bold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t('VERIFIED SENIOR TALENT · ACTIVE PROFILES', 'كفاءات هندسية موثقة · نماذج السير الذاتية')}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B1324] tracking-tight mb-3">
                {t('Vetted Senior Talent & Active Profiles', 'نماذج الكفاءات وسير الخبرات الجاهزة')}
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {t(
                  'Explore our vetted senior engineering calibers across key disciplines. Click any role icon below to explore candidate cards in an interactive carousel, request an immediate interview, or apply directly as a candidate.',
                  'استكشف نماذج الكفاءات الهندسية المعتمدة لدينا. اضغط على أي تخصص لتصفح بطاقات المرشحين عبر الكاروسيل التفاعلي، ويمكنك طلب مقابلة للمرشح أو التقدم مباشرة للانضمام إلى الفريق.'
                )}
              </p>
            </div>

            {/* Carousel Navigation Arrows */}
            <div className="flex items-center gap-3 shrink-0 self-start md:self-end">
              <span className="text-xs font-mono font-bold text-[#475569] hidden sm:inline-block">
                {t(
                  `Showing ${filteredTalentProfiles.length} Profiles`,
                  `عرض ${filteredTalentProfiles.length} كفاءة`
                )}
              </span>
              <button
                type="button"
                onClick={() => scrollTalentCarousel('left')}
                aria-label={t('Scroll left', 'التمرير لليسار')}
                className="w-11 h-11 rounded-full border border-[#CFE0FA] bg-white hover:bg-gradient-to-r hover:from-[#0EA5E9] hover:to-[#0066FF] hover:border-transparent hover:text-white text-[#0B1324] flex items-center justify-center transition-all shadow-sm active:scale-95 cursor-pointer"
              >
                {isRtl ? <ChevronRight className="w-5 h-5 stroke-[2.5]" /> : <ChevronLeft className="w-5 h-5 stroke-[2.5]" />}
              </button>
              <button
                type="button"
                onClick={() => scrollTalentCarousel('right')}
                aria-label={t('Scroll right', 'التمرير لليمين')}
                className="w-11 h-11 rounded-full border border-[#CFE0FA] bg-white hover:bg-gradient-to-r hover:from-[#0EA5E9] hover:to-[#0066FF] hover:border-transparent hover:text-white text-[#0B1324] flex items-center justify-center transition-all shadow-sm active:scale-95 cursor-pointer"
              >
                {isRtl ? <ChevronLeft className="w-5 h-5 stroke-[2.5]" /> : <ChevronRight className="w-5 h-5 stroke-[2.5]" />}
              </button>
            </div>
          </div>

          {/* Interactive Category Icons & Filter Pills */}
          <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-6 scrollbar-none -mx-2 px-2">
            {roleCategories.map(cat => {
              const IconComponent = cat.icon;
              const isActive = selectedRoleCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedRoleCategory(cat.id);
                    if (talentCarouselRef.current) {
                      talentCarouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                    }
                  }}
                  className={`group shrink-0 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all border cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] text-white border-transparent shadow-md shadow-[#0066FF]/20'
                      : 'bg-white text-[#334155] border-[#D8E6FA] hover:border-[#0066FF] hover:bg-[#F5F9FF]'
                  }`}
                >
                  <IconComponent className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${
                    isActive
                      ? 'text-white'
                      : 'text-[#0066FF]'
                  }`} />
                  <span>{t(cat.labelEn, cat.labelAr)}</span>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-[#EFF6FF] text-[#0066FF]'
                  }`}>
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Horizontal Snap Carousel */}
          <div
            ref={talentCarouselRef}
            className="flex gap-6 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory scrollbar-none scroll-smooth -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-12 lg:px-12"
          >
            {filteredTalentProfiles.map(tp => (
              <div
                key={tp.id}
                className="w-[310px] sm:w-[370px] lg:w-[410px] shrink-0 snap-start p-6 sm:p-7 rounded-3xl bg-white/95 border border-[#D8E6FA] shadow-[0_10px_30px_rgba(0,102,255,0.07)] hover:shadow-[0_18px_44px_rgba(0,102,255,0.14)] hover:border-[#0066FF] flex flex-col justify-between transition-all group"
              >
                <div className="space-y-4">

                  {/* Card Header */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#475569] flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#0066FF] inline-block animate-pulse" />
                      {t(tp.categoryLabelEn, tp.categoryLabelAr)}
                    </span>
                    <span
                      className="text-[10px] font-mono font-black uppercase px-2.5 py-1 rounded-full text-white shadow-xs shrink-0"
                      style={{ backgroundColor: tp.badgeColor }}
                    >
                      {t(tp.badgeEn, tp.badgeAr)}
                    </span>
                  </div>

                  {/* Title & Seniority */}
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0B1324] leading-snug group-hover:text-[#0066FF] transition-colors">
                      {t(tp.titleEn, tp.titleAr)}
                    </h3>
                    <div className="text-xs font-mono font-semibold text-[#64748B] mt-1">
                      {t(tp.experienceEn, tp.experienceAr)}
                    </div>
                  </div>

                  {/* Monthly Rate */}
                  <div className="p-3 rounded-2xl bg-[#F5F9FF] border border-[#CFE0FA] flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-[#475569] uppercase">
                      {t('Estimated Rate', 'الراتب التقديري')}
                    </span>
                    <span className="text-xs sm:text-sm font-mono font-black text-[#0066FF]">
                      {t(tp.rateEn, tp.rateAr)}
                    </span>
                  </div>

                  {/* Key Production Highlight */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase text-[#64748B] block tracking-wider">
                      {t('PROVEN PRODUCTION IMPACT', 'أبرز الإنجازات البرمجية')}
                    </span>
                    <p className="text-xs text-[#334155] leading-relaxed font-sans line-clamp-2">
                      {t(tp.builtEn, tp.builtAr)}
                    </p>
                  </div>

                  {/* Skills Pills */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-mono font-bold uppercase text-[#64748B] block tracking-wider">
                      {t('TECH STACK', 'التقنيات الأساسية')}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {tp.skills.map(skill => (
                        <span
                          key={skill}
                          className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-lg bg-[#EFF6FF] border border-[#D8E6FA] text-[#0B1324]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Vetting Scorecard Grid */}
                  <div className="pt-3 border-t border-[#E6F0FD] grid grid-cols-2 gap-2 text-[11px] font-mono">
                    <div className="p-2.5 rounded-xl bg-[#F5F9FF] border border-[#D8E6FA]">
                      <div className="text-[9px] text-[#64748B] uppercase">{t('VETTING SCORE', 'التقييم الفني')}</div>
                      <div className="font-bold text-[#0B1324] flex items-center gap-1 mt-0.5">
                        <Award className="w-3.5 h-3.5 text-[#0066FF]" />
                        <span>{tp.vettingScore} Top 1%</span>
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#F5F9FF] border border-[#D8E6FA]">
                      <div className="text-[9px] text-[#64748B] uppercase">{t('ENGLISH', 'إتقان الإنجليزية')}</div>
                      <div className="font-bold text-[#0B1324] flex items-center gap-1 mt-0.5">
                        <Globe className="w-3.5 h-3.5 text-[#0EA5E9]" />
                        <span className="truncate">{tp.englishLevel}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card CTA Actions */}
                <div className="pt-5 mt-5 border-t border-[#E6F0FD] space-y-2.5">
                  <Link
                    href={`/careers?role=${encodeURIComponent(tp.id)}#apply`}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] hover:from-[#0284C7] hover:to-[#0052CC] text-white shadow-md shadow-[#0066FF]/20 transition-all active:scale-[0.98]"
                  >
                    <Upload className="w-4 h-4 stroke-[2.5]" />
                    <span>{t('Apply for this Role', 'التقدم لهذه الوظيفة وإرسال الـ CV')}</span>
                  </Link>

                  <Link
                    href={`/contact?topic=offshore&role=${encodeURIComponent(tp.titleEn)}`}
                    className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-mono font-bold text-[#475569] hover:text-[#0066FF] hover:bg-[#EFF6FF] transition-all"
                  >
                    <span>{t('Hire / Request Candidate Interview →', 'طلب مقابلة هذا المرشح لمشروعك ←')}</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Candidate Talent Network Banner */}
          <div className="mt-8 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#0EA5E9] via-[#0066FF] to-[#1D4ED8] text-white border border-white/20 shadow-[0_18px_44px_rgba(0,102,255,0.22)] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-start">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#E0F2FE]">
                <Sparkles className="w-4 h-4" />
                <span>{t('LOOKING TO JOIN OUR TALENT NETWORK?', 'هل تبحث عن فرصة عمل عن بُعد بأجور عالمية؟')}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                {t(
                  'Are you a Senior Engineer, Architect, or Designer?',
                  'هل أنت مهندس أول، معمار برمجيات، أو مصمم محترف؟'
                )}
              </h3>
              <p className="text-xs sm:text-sm text-[#E0F2FE] max-w-2xl leading-relaxed">
                {t(
                  'Submit your CV, complete our technical screening questions, and get matched with high-paying remote roles with leading US, European, and GCC tech companies.',
                  'سجل بياناتك الآن، ارفع سيرتك الذاتية (CV)، وأجب عن أسئلة التقييم الفني ليتم ترشيحك لأفضل عقود العمل عن بُعد مع شركات عالمية وخليجية برواتب مجزية بالدولار.'
                )}
              </p>
            </div>

            <div className="shrink-0 w-full md:w-auto">
              <Link
                href="/careers"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-white text-[#0066FF] font-mono font-bold text-sm hover:bg-[#F5F9FF] transition-all shadow-lg"
              >
                <Upload className="w-4 h-4 stroke-[2.5]" />
                <span>{t('Open Careers Portal & Upload CV →', 'بوابة التوظيف ورفع السيرة الذاتية ←')}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            10. SECTION 7: EXAMPLE SQUAD / TEAM SHAPE
           ═══════════════════════════════════════════════════════════════════════ */}
        <section id="squad-example" className="w-full mb-24 scroll-mt-24">
          <div className="p-8 sm:p-12 rounded-3xl bg-white/95 border border-[#CFE0FA] shadow-[0_12px_36px_rgba(0,102,255,0.08)]">
            <div className="max-w-4xl space-y-4">
              <h2 className="text-2xl sm:text-4xl font-black text-[#0B1324] tracking-tight">
                {t(data.exampleTeam.titleEn, data.exampleTeam.titleAr)}
              </h2>
              <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
                {t(data.exampleTeam.descEn, data.exampleTeam.descAr)}
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold font-mono text-[#0066FF] hover:text-white bg-[#EFF6FF] border border-[#CFE0FA] px-6 py-3 rounded-full hover:bg-gradient-to-r hover:from-[#0EA5E9] hover:to-[#0066FF] hover:border-transparent transition-all"
                >
                  <span>{t(data.exampleTeam.ctaEn, data.exampleTeam.ctaAr)}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            11. SECTION 8: WHY COMPANIES CHOOSE SONDEV
           ═══════════════════════════════════════════════════════════════════════ */}
        <section id="why-us" className="w-full mb-24 scroll-mt-24">
          <div className="max-w-3xl mb-10">
            <h2 className="text-3xl sm:text-4xl font-black text-[#0B1324] tracking-tight mb-2">
              {t('Why companies choose SONDEV', 'لماذا تفضل الشركات التعاقد مع SONDEV؟')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {data.whyChooseUs.map((w, idx) => (
              <div key={idx} className="flex items-start gap-4 p-6 rounded-2xl bg-white/95 border border-[#D8E6FA] shadow-xs hover:border-[#0066FF] transition-all">
                <Check className="w-5 h-5 text-[#0066FF] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-base font-bold text-[#0B1324] mb-1">
                    {t(w.titleEn, w.titleAr)}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {t(w.descEn, w.descAr)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            12. SECTION 9: FOR COMPANIES IN SAUDI ARABIA AND THE UAE (GCC Focus)
           ═══════════════════════════════════════════════════════════════════════ */}
        <section id="gcc-focus" className="w-full mb-24 scroll-mt-24">
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#F0F7FF] to-[#E3EFFE] border border-[#CFE0FA]">
            <div className="max-w-4xl space-y-4">
              <h2 className="text-2xl sm:text-4xl font-black text-[#0B1324] tracking-tight">
                {t(data.gulfSection.titleEn, data.gulfSection.titleAr)}
              </h2>
              <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
                {t(data.gulfSection.descEn, data.gulfSection.descAr)}
              </p>
              <div className="flex items-center gap-4 pt-2 text-xs font-mono font-bold text-[#0066FF]">
                <span>✓ Cairo (UTC+2)</span>
                <span>·</span>
                <span>✓ Riyadh (UTC+3)</span>
                <span>·</span>
                <span>✓ Dubai (UTC+4)</span>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            13. SECTION 10: FREQUENTLY ASKED QUESTIONS
           ═══════════════════════════════════════════════════════════════════════ */}
        <section id="faq" className="w-full mb-24 scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12">

            <div className="lg:col-span-4 space-y-3">
              <h2 className="text-3xl sm:text-4xl font-black text-[#0B1324] tracking-tight">
                {t('Frequently asked questions', 'الأسئلة الشائعة والمكررة')}
              </h2>
              <p className="text-sm text-[#475569]">
                {t(
                  'Have questions about contracts, onboarding, or team retention? Everything you need to know about our offshore engineering model.',
                  'لديك استفسار حول العقود، فترات البدء، أو استقرار المهندسين؟ كل ما تحتاج معرفته حول نموذجنا.'
                )}
              </p>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {data.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border overflow-hidden transition-all ${
                      isOpen ? 'border-[#0066FF] bg-white shadow-md shadow-[#0066FF]/10' : 'border-[#D8E6FA] bg-white/90'
                    }`}
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full p-5 sm:p-6 text-start flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#0B1324] hover:text-[#0066FF] transition-colors cursor-pointer"
                    >
                      <span>{t(faq.qEn, faq.qAr)}</span>
                      <ChevronDown className={`w-5 h-5 text-[#64748B] shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#0066FF]' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-[#E6F0FD] pt-4">
                            {t(faq.aEn, faq.aAr)}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            14. SECTION 11: FULL-SCREEN DUAL-ROW COUNTER-SCROLLING CAROUSEL & CTA
           ═══════════════════════════════════════════════════════════════════════ */}
        <section className="w-full mb-16 relative">

          {/* Header */}
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066FF] block mb-2">
              {t('LIVE FROM OUR CAIRO HUBS', 'لقطات حية من مقراتنا الهندسية في القاهرة')}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0B1324] tracking-tight">
              {t('Real Engineers. Real Collaboration. Everyday Velocity.', 'مهندسون حقيقيون. تعاون يومي مباشر. إنتاجية مستمرة.')}
            </h2>
          </div>

          {/* Edge-to-Edge 100% Full-Width Visual Carousel */}
          <div className="w-screen relative left-1/2 -translate-x-1/2 overflow-hidden py-4 sm:py-6 space-y-4 sm:space-y-6 bg-[#EFF6FF]/70 border-y border-[#CFE0FA]">

            {/* ROW 1: Auto-moving from Right to Left continuously */}
            <div className="flex overflow-hidden select-none">
              <motion.div
                className="flex items-center gap-4 sm:gap-6 shrink-0"
                animate={{
                  x: ['0%', '-50%']
                }}
                transition={{
                  duration: 35,
                  ease: 'linear',
                  repeat: Infinity
                }}
              >
                {mosaicImages.concat(mosaicImages).concat(mosaicImages).map((src, i) => (
                  <div
                    key={`row1-${i}`}
                    className="relative w-80 sm:w-96 md:w-[440px] lg:w-[480px] h-52 sm:h-64 md:h-72 rounded-2xl sm:rounded-3xl overflow-hidden shrink-0 border border-[#CFE0FA] shadow-lg group bg-white"
                  >
                    <Image
                      src={src}
                      alt="Office workspace showcase"
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </motion.div>
            </div>

            {/* ROW 2: Auto-moving in opposite direction (Left to Right) continuously */}
            <div className="flex overflow-hidden select-none">
              <motion.div
                className="flex items-center gap-4 sm:gap-6 shrink-0"
                animate={{
                  x: ['-50%', '0%']
                }}
                transition={{
                  duration: 38,
                  ease: 'linear',
                  repeat: Infinity
                }}
              >
                {mosaicImages.concat(mosaicImages).concat(mosaicImages).reverse().map((src, i) => (
                  <div
                    key={`row2-${i}`}
                    className="relative w-80 sm:w-96 md:w-[440px] lg:w-[480px] h-52 sm:h-64 md:h-72 rounded-2xl sm:rounded-3xl overflow-hidden shrink-0 border border-[#CFE0FA] shadow-lg group bg-white"
                  >
                    <Image
                      src={src}
                      alt="Engineering team collaboration"
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </motion.div>
            </div>

          </div>

          {/* Central Consultation Box */}
          <div className="mt-12 p-8 sm:p-14 text-center rounded-3xl bg-gradient-to-br from-[#0EA5E9] via-[#0066FF] to-[#1D4ED8] text-white border border-white/20 shadow-[0_24px_60px_rgba(0,102,255,0.28)] relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full blur-3xl opacity-25 bg-white pointer-events-none" />
            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#E0F2FE] block">
                {t('OUR PASSION IS YOUR SUCCESS', 'شغفنا هو نجاحك المستدام')}
              </span>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight">
                {t('Let’s talk', 'دعنا نتحدث ونبدأ')}
              </h2>
              <p className="text-sm sm:text-base text-[#E0F2FE] leading-relaxed">
                {t(
                  'Tell us the roles and seniority you need. We will prepare candidate profiles and a tailored proposal within 48 hours.',
                  'حدد لنا الأدوار ومستوى الخبرة المطلوبة. سنجهز لك نماذج كفاءات وعرض عمل مفصل خلال 48 ساعة فقط.'
                )}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <Link
                  href="/contact?topic=offshore"
                  className="px-8 py-4 rounded-full font-bold text-sm sm:text-base text-[#0066FF] bg-white hover:bg-[#F5F9FF] shadow-lg transition-all hover:scale-102"
                >
                  {t('Get a Free Consultation', 'احصل على استشارة مجانية')}
                </Link>
                <a
                  href="https://wa.me/201080182554"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm sm:text-base text-white bg-white/15 hover:bg-white/25 border border-white/25 transition-all"
                >
                  <WhatsAppIcon className="w-5 h-5 text-white" />
                  <span>{t('WhatsApp Us', 'تواصل عبر واتساب')}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
