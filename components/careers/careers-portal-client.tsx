'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { motion } from 'motion/react';
import {
  Upload,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Send,
  Check,
  FileCheck,
  AlertCircle,
  Loader2,
} from 'lucide-react';

export interface JobPosition {
  id: string;
  category: 'ai' | 'fullstack' | 'mobile' | 'cloud' | 'design' | 'qa';
  titleEn: string;
  titleAr: string;
  levelEn: string;
  levelAr: string;
  rateEn: string;
  rateAr: string;
  typeEn: string;
  typeAr: string;
  skills: string[];
  builtEn: string;
  builtAr: string;
  badgeEn: string;
  badgeAr: string;
  badgeColor: string;
}

export const OPEN_POSITIONS: JobPosition[] = [
  {
    id: 'staff-ai-engineer',
    category: 'ai',
    titleEn: 'Staff AI & LLM Systems Engineer',
    titleAr: 'مهندس أول لأنظمة الذكاء الاصطناعي ونماذج LLM',
    levelEn: '8+ Yrs Experience · Senior / Staff',
    levelAr: 'خبرة 8+ سنوات · خبير / استشاري',
    rateEn: '$5,200 - $7,000 / month',
    rateAr: '5,200$ - 7,000$ شهرياً',
    typeEn: 'Full-Time · Remote / Cairo Hub',
    typeAr: 'دوام كامل · عن بُعد أو مقر القاهرة',
    skills: ['PyTorch', 'LangChain', 'vLLM', 'FastAPI', 'Vector DBs', 'Python'],
    builtEn: 'Autonomous multi-agent enterprise pipeline with sub-100ms streaming inference.',
    builtAr: 'منظومة وكلاء ذكاء اصطناعي متعددة المهام مع استجابة فورية فائقة السرعة.',
    badgeEn: 'HIGH DEMAND',
    badgeAr: 'طلب مرتفع',
    badgeColor: '#0066FF',
  },
  {
    id: 'senior-fullstack-nextjs',
    category: 'fullstack',
    titleEn: 'Senior Full-Stack Next.js 15 & Node Architect',
    titleAr: 'مهندس أول ويب متكامل (Next.js 15 & Node)',
    levelEn: '6+ Yrs Experience · Senior Lead',
    levelAr: 'خبرة 6+ سنوات · مطور أول',
    rateEn: '$4,500 - $5,800 / month',
    rateAr: '4,500$ - 5,800$ شهرياً',
    typeEn: 'Full-Time · Remote Worldwide',
    typeAr: 'دوام كامل · عن بُعد عالمياً',
    skills: ['Next.js 15', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Redis'],
    builtEn: 'High-throughput marketplace handling 50k concurrent users at 99.99% uptime.',
    builtAr: 'منصة تجارة إلكترونية تتحمل 50 ألف مستخدم لحظي مع توافرية 99.99%.',
    badgeEn: 'IMMEDIATE START',
    badgeAr: 'بدء فوري',
    badgeColor: '#0EA5E9',
  },
  {
    id: 'lead-mobile-flutter',
    category: 'mobile',
    titleEn: 'Lead Mobile Architect (Flutter & Native Swift/Kotlin)',
    titleAr: 'قائد معماريات تطبيقات الهواتف (Flutter & Native)',
    levelEn: '7+ Yrs Experience · Lead Engineer',
    levelAr: 'خبرة 7+ سنوات · قائد فريق',
    rateEn: '$4,800 - $6,200 / month',
    rateAr: '4,800$ - 6,200$ شهرياً',
    typeEn: 'Full-Time · Remote / Hybrid',
    typeAr: 'دوام كامل · عن بُعد أو هجين',
    skills: ['Flutter', 'Swift', 'Kotlin', 'Offline-First SQLite', 'CI/CD Pipelines'],
    builtEn: 'Fintech mobile banking app with biometric auth and live telemetry streaming.',
    builtAr: 'تطبيق بنكي عالي الأمان مع توثيق بايومتري ومزامنة لحظية للبيانات.',
    badgeEn: 'VERIFIED SENIOR',
    badgeAr: 'كفاءة موثقة',
    badgeColor: '#2563EB',
  },
  {
    id: 'devops-kubernetes-sre',
    category: 'cloud',
    titleEn: 'DevOps, SRE & Multi-Cloud Kubernetes Architect',
    titleAr: 'مهندس موثوقية وبنية سحابية (DevOps & Kubernetes SRE)',
    levelEn: '8+ Yrs Experience · Principal SRE',
    levelAr: 'خبرة 8+ سنوات · مهندس بنية سحابية',
    rateEn: '$5,000 - $6,800 / month',
    rateAr: '5,000$ - 6,800$ شهرياً',
    typeEn: 'Full-Time · Remote',
    typeAr: 'دوام كامل · عن بُعد',
    skills: ['Kubernetes', 'Terraform', 'AWS / GCP', 'ArgoCD', 'Prometheus', 'Docker'],
    builtEn: 'Zero-downtime multi-region Kubernetes mesh across AWS and Bare-Metal.',
    builtAr: 'بنية عنقودية سحابية موزعة متعددة المناطق دون أي انقطاع في الخدمة.',
    badgeEn: 'TOP 1% TALENT',
    badgeAr: 'نخبة 1%',
    badgeColor: '#1D4ED8',
  },
  {
    id: 'lead-product-designer',
    category: 'design',
    titleEn: 'Lead UI/UX & Design Systems Architect',
    titleAr: 'قائد تصميم المنتجات الرقمية وهندسة الواجهات UI/UX',
    levelEn: '6+ Yrs Experience · Senior Lead',
    levelAr: 'خبرة 6+ سنوات · مصمم أول',
    rateEn: '$4,000 - $5,400 / month',
    rateAr: '4,000$ - 5,400$ شهرياً',
    typeEn: 'Full-Time · Remote / Cairo Hub',
    typeAr: 'دوام كامل · عن بُعد أو مقر القاهرة',
    skills: ['Figma Tokens', 'Design Systems', 'Micro-Interactions', 'User Testing', 'Prototyping'],
    builtEn: 'Design system deployed across 8 enterprise products reducing build time by 60%.',
    builtAr: 'منظومة تصميم موحدة مستخدمة في 8 منتجات مؤسسية قلصت وقت التطوير بنسبة 60%.',
    badgeEn: 'HOT ROLE',
    badgeAr: 'دور رئيسي',
    badgeColor: '#0284C7',
  },
  {
    id: 'senior-qa-automation',
    category: 'qa',
    titleEn: 'Senior QA Automation & Security Testing Lead',
    titleAr: 'مهندس أول لأتمتة فحص الجودة واختبارات الأمان QA',
    levelEn: '5+ Yrs Experience · Senior QA',
    levelAr: 'خبرة 5+ سنوات · مهندس جودة أول',
    rateEn: '$3,800 - $5,000 / month',
    rateAr: '3,800$ - 5,000$ شهرياً',
    typeEn: 'Full-Time · Remote Worldwide',
    typeAr: 'دوام كامل · عن بُعد عالمياً',
    skills: ['Playwright', 'Cypress', 'k6 Load Testing', 'OWASP ZAP', 'GitHub Actions'],
    builtEn: 'End-to-end regression test suite with 98% coverage in sub-5 minute CI runs.',
    builtAr: 'منظومة اختبارات تكاملية شاملة بتغطية 98% خلال أقل من 5 دقائق في الـ CI.',
    badgeEn: 'OPEN NOW',
    badgeAr: 'متاح للتقديم',
    badgeColor: '#0066FF',
  },
  {
    id: 'senior-backend-python-go',
    category: 'fullstack',
    titleEn: 'Senior Backend Python & Go High-Concurrency Lead',
    titleAr: 'مهندس أول خلفي عالي التحمل (Python & Go)',
    levelEn: '7+ Yrs Experience · Senior Architect',
    levelAr: 'خبرة 7+ سنوات · معمار برمجيات أول',
    rateEn: '$4,600 - $6,000 / month',
    rateAr: '4,600$ - 6,000$ شهرياً',
    typeEn: 'Full-Time · Remote',
    typeAr: 'دوام كامل · عن بُعد',
    skills: ['Go', 'Python', 'gRPC', 'Kafka', 'PostgreSQL', 'Microservices'],
    builtEn: 'Event-driven fintech payment ledger processing $12M daily transactions.',
    builtAr: 'محرك مدفوعات مالي موزع يعالج أكثر من 12 مليون دولار معاملات يومية.',
    badgeEn: 'VERIFIED',
    badgeAr: 'موثق',
    badgeColor: '#0EA5E9',
  },
  {
    id: 'senior-react-native-lead',
    category: 'mobile',
    titleEn: 'Senior React Native & Cross-Platform Specialist',
    titleAr: 'مطور أول تطبيقات الهواتف (React Native & Mobile)',
    levelEn: '6+ Yrs Experience · Senior Lead',
    levelAr: 'خبرة 6+ سنوات · مطور هواتف أول',
    rateEn: '$4,400 - $5,600 / month',
    rateAr: '4,400$ - 5,600$ شهرياً',
    typeEn: 'Full-Time · Remote Worldwide',
    typeAr: 'دوام كامل · عن بُعد عالمياً',
    skills: ['React Native', 'TypeScript', 'Expo EAS', 'Turbo Modules', 'Redux Toolkit'],
    builtEn: 'Logistics delivery driver app with sub-second offline sync for 80k drivers.',
    builtAr: 'تطبيق لوجستي للسائقين يعمل بلا اتصال إنترنت لـ 80 ألف سائق نشط.',
    badgeEn: 'URGENT',
    badgeAr: 'عاجل',
    badgeColor: '#2563EB',
  },
];

const MAX_CV_FILE_BYTES = 15 * 1024 * 1024;
const ALLOWED_CV_EXTENSIONS = ['.pdf', '.doc', '.docx'];

export function CareersPortalClient() {
  const { t } = useApp();
  const searchParams = useSearchParams();
  const preselectedRole = searchParams?.get('role') || '';

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [formStep, setFormStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [selectedRole, setSelectedRole] = useState(preselectedRole);
  const [prevPreselectedRole, setPrevPreselectedRole] = useState(preselectedRole);

  if (preselectedRole !== prevPreselectedRole) {
    setPrevPreselectedRole(preselectedRole);
    if (preselectedRole) {
      setSelectedRole(preselectedRole);
    }
  }

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    linkedinUrl: '',
    githubUrl: '',
    experienceYears: '5-7',
    primaryStack: '',
    currentStatus: 'employed_seeking',
    architectureChallenge: '',
    testingMethodology: '',
    englishProficiency: 'fluent',
    noticePeriod: 'immediate',
    expectedSalary: '',
    cvFileName: '',
    cvFileSize: '',
    cvFileSizeBytes: 0,
    coverNote: '',
    termsAgreed: false,
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [applicationId, setApplicationId] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (preselectedRole) {
      const el = document.getElementById('apply-form-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [preselectedRole]);

  const filteredPositions = OPEN_POSITIONS.filter((pos) => {
    return activeCategory === 'all' || pos.category === activeCategory;
  });

  const handleCvFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const lower = file.name.toLowerCase();
    const hasAllowedExt = ALLOWED_CV_EXTENSIONS.some((ext) => lower.endsWith(ext));
    if (!hasAllowedExt) {
      setErrorMessage(
        t('Unsupported file type. Please upload PDF, DOC, or DOCX.', 'صيغة الملف غير مدعومة. يرجى رفع ملف PDF أو DOC أو DOCX.')
      );
      e.target.value = '';
      return;
    }

    if (file.size > MAX_CV_FILE_BYTES) {
      setErrorMessage(t('Resume file exceeds the 15 MB limit.', 'حجم ملف السيرة الذاتية يتجاوز الحد الأقصى 15 ميجابايت.'));
      e.target.value = '';
      return;
    }

    setErrorMessage('');
    const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
    setFormData((prev) => ({
      ...prev,
      cvFileName: file.name,
      cvFileSize: `${sizeMb} MB`,
      cvFileSizeBytes: file.size,
    }));
  };

  const handleQuickApply = (roleTitle: string) => {
    setSelectedRole(roleTitle);
    setFormStep(1);
    const el = document.getElementById('apply-form-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMessage('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/careers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          selectedRole: selectedRole || 'General Senior Software Engineer',
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit application');
      }

      setApplicationId(data.applicationId);
      setSubmitted(true);
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : t('Something went wrong. Please verify your details and try again.', 'حدث خطأ أثناء الإرسال. يرجى مراجعة البيانات والمحاولة مرة أخرى.')
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-4 py-3.5 rounded-xl bg-[#F5F9FF] border border-[#CFE0FA] text-[#0B1324] placeholder:text-slate-400 focus:outline-none focus:border-[#0066FF] focus:bg-white focus:ring-2 focus:ring-[#0066FF]/15 text-sm transition-all';

  return (
    <div className="w-full pt-28 sm:pt-36 lg:pt-40 pb-20 sm:pb-28 bg-transparent min-h-screen text-start selection:bg-[#0066FF] selection:text-white overflow-x-hidden">
      <div className="w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-20 mx-auto max-w-[1920px]">

        {/* 01. CANDIDATE & CAREER HUB HERO */}
        <div className="relative mb-16 sm:mb-20">
          <div className="w-full space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#EFF6FF] border border-[#CFE0FA] text-[#0066FF] shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('SONDEV TALENT NETWORK · JOIN OUR RANKS', 'شبكة كفاءات سون ديف · انضم إلى نخبة المهندسين')}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight text-[#0B1324] leading-[1.06] text-balance max-w-5xl">
              {t(
                'Engineered for Peak Velocity. We Staff the Top 1% Tech Minds.',
                'صُممت للمبدعين. نستقطب نخبة 1% من ألمع العقول البرمجية.'
              )}
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-[#475569] leading-relaxed max-w-3xl">
              {t(
                'Work on high-stakes global applications, enterprise architectures, and AI systems. Competitive USD rates, zero bureaucracy, senior technical leadership, and continuous growth.',
                'شارك في بناء كبرى المنصات الرقمية العالمية وأنظمة الذكاء الاصطناعي. رواتب مجزية بالدولار، بيئة هندسية احترافية بدون بيروقراطية، وقيادة تقنية تركز على التطور المستمر.'
              )}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              <div className="p-5 rounded-2xl bg-white/95 border border-[#D8E6FA] shadow-[0_8px_24px_rgba(0,102,255,0.06)]">
                <div className="text-2xl sm:text-3xl font-black text-[#0066FF] font-mono">100%</div>
                <div className="text-xs text-[#475569] mt-1 font-medium">{t('Remote / Cairo Hubs', 'عن بُعد أو مقراتنا')}</div>
              </div>
              <div className="p-5 rounded-2xl bg-white/95 border border-[#D8E6FA] shadow-[0_8px_24px_rgba(0,102,255,0.06)]">
                <div className="text-2xl sm:text-3xl font-black text-[#0EA5E9] font-mono">USD/EUR</div>
                <div className="text-xs text-[#475569] mt-1 font-medium">{t('Global Compensation', 'رواتب دولية معتمدة')}</div>
              </div>
              <div className="p-5 rounded-2xl bg-white/95 border border-[#D8E6FA] shadow-[0_8px_24px_rgba(0,102,255,0.06)]">
                <div className="text-2xl sm:text-3xl font-black text-[#2563EB] font-mono">48 Hours</div>
                <div className="text-xs text-[#475569] mt-1 font-medium">{t('Fast Screening Loop', 'رد تقييمي خلال 48 ساعة')}</div>
              </div>
              <div className="p-5 rounded-2xl bg-white/95 border border-[#D8E6FA] shadow-[0_8px_24px_rgba(0,102,255,0.06)]">
                <div className="text-2xl sm:text-3xl font-black text-[#1D4ED8] font-mono">Top 1%</div>
                <div className="text-xs text-[#475569] mt-1 font-medium">{t('Elite Peer Squad', 'نخبة هندسية استثنائية')}</div>
              </div>
            </div>
          </div>
        </div>

        {/* 02. ACTIVE ROLES & JOB OPENINGS DIRECTORY */}
        <section className="mb-24 scroll-mt-24" id="open-positions-directory">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066FF] block mb-1">
                {t('OPEN ROLES & BENCH RECRUITMENT', 'الوظائف المتاحة واستقطاب الكفاءات')}
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-[#0B1324] tracking-tight">
                {t('Current High-Impact Openings', 'الشواغر الهندسية المتاحة حالياً')}
              </h2>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-2 max-w-full">
              {[
                { id: 'all', labelEn: 'All Openings', labelAr: 'كافة الشواغر' },
                { id: 'ai', labelEn: 'AI & Data', labelAr: 'الذكاء الاصطناعي' },
                { id: 'fullstack', labelEn: 'Full-Stack', labelAr: 'الويب المتكامل' },
                { id: 'mobile', labelEn: 'Mobile', labelAr: 'تطبيقات الهواتف' },
                { id: 'cloud', labelEn: 'Cloud / SRE', labelAr: 'السحابة وSRE' },
                { id: 'design', labelEn: 'UI/UX Design', labelAr: 'التصميم' },
                { id: 'qa', labelEn: 'QA & Test', labelAr: 'فحص الجودة' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-mono font-bold whitespace-nowrap transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] text-white shadow-md shadow-[#0066FF]/20'
                      : 'bg-white border border-[#D8E6FA] text-[#475569] hover:border-[#0066FF] hover:text-[#0066FF]'
                  }`}
                >
                  {t(cat.labelEn, cat.labelAr)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {filteredPositions.map((pos) => (
              <div
                key={pos.id}
                className="p-6 sm:p-7 rounded-3xl bg-white/95 border border-[#D8E6FA] shadow-[0_8px_28px_rgba(0,102,255,0.06)] hover:shadow-[0_16px_40px_rgba(0,102,255,0.12)] hover:border-[#0066FF]/60 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                      style={{
                        backgroundColor: `${pos.badgeColor}15`,
                        color: pos.badgeColor,
                        border: `1px solid ${pos.badgeColor}35`,
                      }}
                    >
                      {t(pos.badgeEn, pos.badgeAr)}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500">
                      {t(pos.typeEn, pos.typeAr)}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#0B1324] leading-snug group-hover:text-[#0066FF] transition-colors">
                      {t(pos.titleEn, pos.titleAr)}
                    </h3>
                    <div className="text-xs font-mono text-[#475569] mt-1">
                      {t(pos.levelEn, pos.levelAr)}
                    </div>
                  </div>

                  <div className="py-2.5 px-3 rounded-xl bg-[#F5F9FF] border border-[#CFE0FA] flex items-center justify-between text-xs font-mono">
                    <span className="text-[#475569]">{t('Est. Package:', 'الراتب التقديري:')}</span>
                    <span className="font-bold text-[#0066FF]">{t(pos.rateEn, pos.rateAr)}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {pos.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[10px] font-mono px-2.5 py-0.5 rounded-md bg-[#EFF6FF] text-[#0B1324] border border-[#D8E6FA]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs text-[#475569] leading-relaxed border-t border-[#E6F0FD] pt-3">
                    <span className="font-bold text-[#0B1324]">{t('Recent Benchmark: ', 'مؤشر الخبرة: ')}</span>
                    {t(pos.builtEn, pos.builtAr)}
                  </p>
                </div>

                <div className="pt-5 mt-4 border-t border-[#E6F0FD] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => handleQuickApply(t(pos.titleEn, pos.titleAr))}
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] hover:from-[#0284C7] hover:to-[#0052CC] text-white font-bold text-xs font-mono flex items-center justify-center gap-2 shadow-md shadow-[#0066FF]/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <span>{t('Apply for this Role', 'التقدم لهذه الوظيفة')}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 03. CANDIDATE APPLICATION PORTAL & MULTI-STEP WIZARD */}
        <section
          id="apply-form-section"
          className="scroll-mt-28 w-full rounded-3xl bg-white/95 border border-[#CFE0FA] p-6 sm:p-10 lg:p-14 shadow-[0_20px_60px_rgba(0,102,255,0.1)] relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 36% 36% at 95% 5%, rgba(14,165,233,0.12) 0%, transparent 72%), radial-gradient(ellipse 34% 34% at 5% 95%, rgba(0,102,255,0.08) 0%, transparent 72%)',
            }}
          />

          <div className="w-full mb-10 relative z-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-[#E6F0FD] pb-8">
            <div className="space-y-2 flex-1">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066FF] block">
                {t('OFFICIAL CANDIDATE APPLICATION', 'استمارة التقدم المباشر للكفاءات')}
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-[#0B1324] tracking-tight">
                {t('Submit Your Profile & Assessment Details', 'سجل بياناتك وأرسل سيرتك الذاتية')}
              </h2>
              <p className="text-sm sm:text-base text-[#475569]">
                {t(
                  'Complete the technical profile below. Our lead architects review code samples and GitHub repositories within 48 hours.',
                  'يرجى ملء النموذج أدناه بدقة. يقوم كبار مهندسينا المعماريين بمراجعة المشاريع وحسابات GitHub خلال 48 ساعة كحد أقصى.'
                )}
              </p>
            </div>
            <div className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F5F9FF] border border-[#CFE0FA] text-xs font-mono font-bold text-[#0066FF]">
              <span className="w-2 h-2 rounded-full bg-[#0066FF] animate-pulse" />
              <span>{t('Step Progress', 'المرحلة')}: {formStep} / 5</span>
            </div>
          </div>

          {!submitted && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 w-full mb-10 relative z-10">
              {[
                { step: 1, labelEn: '1. Contact', labelAr: '1. التواصل' },
                { step: 2, labelEn: '2. Role & Stack', labelAr: '2. الدور والتخصص' },
                { step: 3, labelEn: '3. Technical Questions', labelAr: '3. الأسئلة الفنية' },
                { step: 4, labelEn: '4. Resume Upload', labelAr: '4. السيرة الذاتية' },
                { step: 5, labelEn: '5. Review & Send', labelAr: '5. الإرسال النهائي' },
              ].map((item) => (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setFormStep(item.step as 1 | 2 | 3 | 4 | 5)}
                  className={`w-full flex items-center justify-center gap-2 text-xs font-mono font-bold px-4 py-3 rounded-xl border transition-all cursor-pointer whitespace-nowrap ${
                    formStep === item.step
                      ? 'bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] text-white border-transparent shadow-md shadow-[#0066FF]/20'
                      : formStep > item.step
                      ? 'bg-[#EFF6FF] text-[#0066FF] border-[#93C5FD]'
                      : 'bg-[#F8FBFF] text-[#64748B] border-[#E2EEFD] hover:border-[#93C5FD] hover:text-[#0B1324]'
                  }`}
                >
                  {formStep > item.step && <Check className="w-3.5 h-3.5 shrink-0" />}
                  <span className="truncate">{t(item.labelEn, item.labelAr)}</span>
                </button>
              ))}
            </div>
          )}

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 sm:p-12 text-center w-full space-y-6 relative z-10 bg-[#F8FBFF] rounded-2xl border border-[#D8E6FA]"
            >
              <div className="w-16 h-16 rounded-full bg-[#EFF6FF] border border-[#93C5FD] text-[#0066FF] flex items-center justify-center mx-auto shadow-lg shadow-[#0066FF]/15">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-2 max-w-3xl mx-auto">
                <span className="text-xs font-mono font-bold text-[#0066FF] uppercase tracking-wider block">
                  {t('APPLICATION RECEIVED SUCCESSFULLY', 'تم استلام طلبك بنجاح')}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-[#0B1324]">
                  {t('Welcome to the Pipeline, Candidate!', 'أهلاً بك! تم تسجيل ترشحك بنجاح')}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {t(
                    `We have assigned your profile reference ID: ${applicationId}. Our senior technical lead will inspect your GitHub and screening answers within 48 hours for the live pairing session.`,
                    `تم إصدار رقم مرجعي لطلبك: ${applicationId}. سيقوم كبير المهندسين بمراجعة إجاباتك الفنية وحسابك على GitHub للتواصل معك بخصوص جلسة المقابلة التقنية.`
                  )}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-[#D8E6FA] text-start text-xs font-mono grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <span className="text-slate-400 block mb-1">{t('Candidate Name:', 'اسم المرشح:')}</span>
                  <span className="font-bold text-[#0B1324]">{formData.fullName || 'Candidate'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-1">{t('Selected Role:', 'الوظيفة المستهدفة:')}</span>
                  <span className="font-bold text-[#0066FF]">{selectedRole || 'General Staff Pool'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-1">{t('Attached CV:', 'السيرة الذاتية:')}</span>
                  <span className="font-bold text-[#0B1324]">{formData.cvFileName || 'Candidate_Resume.pdf'}</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormStep(1);
                  }}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] text-white font-bold text-xs font-mono shadow-md shadow-[#0066FF]/20 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  {t('Submit Another Profile', 'تقديم طلب آخر')}
                </button>
                <Link
                  href="/offshore-teams"
                  className="px-6 py-3 rounded-full bg-white border border-[#CFE0FA] text-[#0B1324] font-bold text-xs font-mono hover:border-[#0066FF] hover:text-[#0066FF] transition-all"
                >
                  {t('Back to Offshore Hub', 'العودة لصفحة الفرق الخارجية')}
                </Link>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmitApplication} className="relative z-10 w-full space-y-8">

              {/* STEP 1 */}
              {formStep === 1 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 w-full">
                  <h3 className="text-lg font-bold text-[#0B1324] border-b border-[#E6F0FD] pb-3">
                    {t('Step 1: Contact & Online Presence', 'المرحلة 1: بيانات التواصل والحسابات')}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                    <div>
                      <label className="block text-xs font-mono font-bold text-[#334155] mb-1.5">
                        {t('Full Name *', 'الاسم الكامل *')}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g. Kareem Mostafa"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-[#334155] mb-1.5">
                        {t('Work Email *', 'البريد الإلكتروني *')}
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="kareem@example.com"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-[#334155] mb-1.5">
                        {t('WhatsApp / Phone *', 'رقم الهاتف والواتساب *')}
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+20 100 000 0000"
                        className={`${inputClass} font-mono`}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-[#334155] mb-1.5">
                        {t('Current City & Country *', 'المدينة وبلد الإقامة *')}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="Cairo, Egypt"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-[#334155] mb-1.5">
                        {t('LinkedIn Profile URL *', 'رابط حساب لينكد إن *')}
                      </label>
                      <input
                        type="url"
                        required
                        value={formData.linkedinUrl}
                        onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                        placeholder="https://linkedin.com/in/username"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-[#334155] mb-1.5">
                        {t('GitHub / Portfolio URL *', 'رابط GitHub أو معرض أعمالك *')}
                      </label>
                      <input
                        type="url"
                        required
                        value={formData.githubUrl}
                        onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                        placeholder="https://github.com/username"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-[#E6F0FD]">
                    <button
                      type="button"
                      onClick={() => setFormStep(2)}
                      className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] hover:from-[#0284C7] hover:to-[#0052CC] text-white font-bold text-sm font-mono flex items-center gap-2 shadow-lg shadow-[#0066FF]/20 transition-all cursor-pointer"
                    >
                      <span>{t('Next: Role & Experience', 'التالي: الدور والخبرة')}</span>
                      <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 2 */}
              {formStep === 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 w-full">
                  <h3 className="text-lg font-bold text-[#0B1324] border-b border-[#E6F0FD] pb-3">
                    {t('Step 2: Role Selection & Seniority Level', 'المرحلة 2: التخصص ومستوى الأقدمية')}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                    <div>
                      <label className="block text-xs font-mono font-bold text-[#334155] mb-1.5">
                        {t('Target Position / Role *', 'الوظيفة المستهدفة *')}
                      </label>
                      <select
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value)}
                        className={`${inputClass} cursor-pointer`}
                      >
                        <option value="">{t('-- Select a Target Role --', '-- اختر التخصص المطلوب --')}</option>
                        {OPEN_POSITIONS.map((p) => (
                          <option key={p.id} value={p.titleEn}>
                            {t(p.titleEn, p.titleAr)}
                          </option>
                        ))}
                        <option value="General Senior Software Engineer">
                          {t('General Senior Software Engineer (Unlisted)', 'مهندس برمجيات أول عام (تخصص آخر)')}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-[#334155] mb-1.5">
                        {t('Years of Production Experience *', 'سنوات الخبرة العملية الإنتاجية *')}
                      </label>
                      <select
                        value={formData.experienceYears}
                        onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
                        className={inputClass}
                      >
                        <option value="3-5">{t('3 - 5 Years (Mid-Senior)', '3 - 5 سنوات (متوسط/أول)')}</option>
                        <option value="5-7">{t('5 - 7 Years (Senior Engineer)', '5 - 7 سنوات (مهندس أول)')}</option>
                        <option value="8-10">{t('8 - 10 Years (Lead / Staff)', '8 - 10 سنوات (قائد فريق / خبير)')}</option>
                        <option value="10+">{t('10+ Years (Principal / Director)', '10+ سنوات (كبير مهندسين)')}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-[#334155] mb-1.5">
                        {t('Current Availability Status *', 'حالة التفرغ الحالية *')}
                      </label>
                      <select
                        value={formData.currentStatus}
                        onChange={(e) => setFormData({ ...formData, currentStatus: e.target.value })}
                        className={inputClass}
                      >
                        <option value="immediately">{t('Immediately Available (0 days)', 'متاح فوراً (خلال أيام)')}</option>
                        <option value="2weeks">{t('2 Weeks Notice', 'فترة إشعار أسبوعين')}</option>
                        <option value="1month">{t('1 Month Notice', 'فترة إشعار شهر')}</option>
                        <option value="employed_seeking">{t('Employed & Passively Seeking', 'على رأس عمل وأبحث عن فرصة أفضل')}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-[#334155] mb-1.5">
                      {t('Core Stack & Technologies (Comma-separated) *', 'أهم اللغات والتقنيات التي تتقنها بعمق *')}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.primaryStack}
                      onChange={(e) => setFormData({ ...formData, primaryStack: e.target.value })}
                      placeholder="e.g. Next.js, TypeScript, PostgreSQL, Redis, Kubernetes, Python"
                      className={inputClass}
                    />
                  </div>

                  <div className="flex justify-between pt-4 border-t border-[#E6F0FD]">
                    <button
                      type="button"
                      onClick={() => setFormStep(1)}
                      className="px-6 py-3.5 rounded-xl bg-[#F5F9FF] border border-[#CFE0FA] text-[#334155] font-bold text-sm font-mono flex items-center gap-2 hover:border-[#0066FF] hover:text-[#0066FF] transition-all cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                      <span>{t('Back', 'السابق')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormStep(3)}
                      className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] hover:from-[#0284C7] hover:to-[#0052CC] text-white font-bold text-sm font-mono flex items-center gap-2 shadow-lg shadow-[#0066FF]/20 transition-all cursor-pointer"
                    >
                      <span>{t('Next: Technical Screening', 'التالي: الأسئلة التقييمية')}</span>
                      <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3 */}
              {formStep === 3 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 w-full">
                  <h3 className="text-lg font-bold text-[#0B1324] border-b border-[#E6F0FD] pb-3">
                    {t('Step 3: Technical Screening & Architecture Experience', 'المرحلة 3: التقييم الفني والخبرة المعمارية')}
                  </h3>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
                    <div>
                      <label className="block text-xs font-mono font-bold text-[#334155] mb-1.5">
                        {t('1. What is the most complex system architecture you designed or scaled? *', '1. ما هي أعقد بنية برمجية قمت بتصميمها أو رفع قدرتها الاستيعابية؟ *')}
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formData.architectureChallenge}
                        onChange={(e) => setFormData({ ...formData, architectureChallenge: e.target.value })}
                        placeholder={t('Explain bottlenecks, data flow, latency mitigations, and outcomes...', 'اشرح التحديات البرمجية، تدفق البيانات، وكيفية التعامل مع الضغط العالي...')}
                        className={`${inputClass} leading-relaxed`}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-[#334155] mb-1.5">
                        {t('2. How do you approach automated testing and code reviews? *', '2. كيف تطبق اختبارات الجودة التلقائية ومراجعة الأكواد؟ *')}
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formData.testingMethodology}
                        onChange={(e) => setFormData({ ...formData, testingMethodology: e.target.value })}
                        placeholder={t('Unit tests, integration pipelines, CI gates, and PR review standards...', 'اختبارات الوحدة، بوابات التكامل المستمر CI، ومعايير مراجعة الأكواد...')}
                        className={`${inputClass} leading-relaxed`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                    <div>
                      <label className="block text-xs font-mono font-bold text-[#334155] mb-1.5">
                        {t('English Spoken & Written Proficiency *', 'مستوى اللغة الإنجليزية *')}
                      </label>
                      <select
                        value={formData.englishProficiency}
                        onChange={(e) => setFormData({ ...formData, englishProficiency: e.target.value })}
                        className={inputClass}
                      >
                        <option value="fluent">{t('C1 / C2 - Fluent Working Proficiency (Daily Calls)', 'C1/C2 - طلاقة مهنية كاملة ومحادثات يومية')}</option>
                        <option value="upper_intermediate">{t('B2 - Upper Intermediate (Solid Technical Eng)', 'B2 - متقدم تقنياً وتواصل جيد')}</option>
                        <option value="native">{t('Native Speaker', 'لغة أم')}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold text-[#334155] mb-1.5">
                        {t('Expected Monthly Salary (USD) *', 'الراتب الشهري المتوقع (بالدولار الأمريكي) *')}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.expectedSalary}
                        onChange={(e) => setFormData({ ...formData, expectedSalary: e.target.value })}
                        placeholder="e.g. $5,000 / month"
                        className={`${inputClass} font-mono`}
                      />
                    </div>
                  </div>

                  <div className="flex justify-between pt-4 border-t border-[#E6F0FD]">
                    <button
                      type="button"
                      onClick={() => setFormStep(2)}
                      className="px-6 py-3.5 rounded-xl bg-[#F5F9FF] border border-[#CFE0FA] text-[#334155] font-bold text-sm font-mono flex items-center gap-2 hover:border-[#0066FF] hover:text-[#0066FF] transition-all cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                      <span>{t('Back', 'السابق')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormStep(4)}
                      className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] hover:from-[#0284C7] hover:to-[#0052CC] text-white font-bold text-sm font-mono flex items-center gap-2 shadow-lg shadow-[#0066FF]/20 transition-all cursor-pointer"
                    >
                      <span>{t('Next: Resume Upload', 'التالي: رفع السيرة الذاتية')}</span>
                      <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 4 */}
              {formStep === 4 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 w-full">
                  <h3 className="text-lg font-bold text-[#0B1324] border-b border-[#E6F0FD] pb-3">
                    {t('Step 4: Attach Your CV / Resume & Cover Note', 'المرحلة 4: إرفاق السيرة الذاتية والملاحظات')}
                  </h3>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    <div className="lg:col-span-6 relative border-2 border-dashed border-[#93C5FD] rounded-3xl p-8 sm:p-12 text-center bg-[#F5F9FF] hover:border-[#0066FF] hover:bg-[#EFF6FF] transition-all group flex items-center justify-center">
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        aria-label={t('Upload Resume File (PDF, DOC, or DOCX)', 'رفع ملف السيرة الذاتية')}
                        onChange={handleCvFileChange}
                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                      />

                      <div className="flex flex-col items-center justify-center space-y-3">
                        <div className="w-14 h-14 rounded-full bg-[#EFF6FF] border border-[#CFE0FA] text-[#0066FF] flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                          <Upload className="w-6 h-6" />
                        </div>
                        <div className="text-sm font-bold text-[#0B1324]">
                          {formData.cvFileName ? (
                            <span className="text-[#0066FF] flex items-center gap-2 justify-center">
                              <FileCheck className="w-4 h-4" />
                              {formData.cvFileName} ({formData.cvFileSize})
                            </span>
                          ) : (
                            t('Drag and drop your Resume (PDF or DOCX) here', 'اسحب وأفلت سيرتك الذاتية (PDF أو DOCX) هنا')
                          )}
                        </div>
                        <p className="text-xs text-[#64748B] font-mono">
                          {t('Max file size 15MB. PDF, DOC, or DOCX accepted.', 'الحد الأقصى 15MB. يُقبل PDF أو DOC أو DOCX.')}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-6 flex flex-col">
                      <label className="block text-xs font-mono font-bold text-[#334155] mb-1.5">
                        {t('Cover Note or Specific Ambitions (Optional)', 'رسالة تعريفية أو طموحات خاصة (اختياري)')}
                      </label>
                      <textarea
                        rows={6}
                        value={formData.coverNote}
                        onChange={(e) => setFormData({ ...formData, coverNote: e.target.value })}
                        placeholder={t('Anything specific our hiring leads should know about your work style...', 'أي تفاصيل تود إطلاع فريق التوظيف عليها بخصوص أسلوب عملك...')}
                        className={`${inputClass} flex-1`}
                      />
                    </div>
                  </div>

                  {errorMessage && (
                    <div role="alert" className="flex items-center gap-2 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-xs font-mono">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="flex justify-between pt-4 border-t border-[#E6F0FD]">
                    <button
                      type="button"
                      onClick={() => setFormStep(3)}
                      className="px-6 py-3.5 rounded-xl bg-[#F5F9FF] border border-[#CFE0FA] text-[#334155] font-bold text-sm font-mono flex items-center gap-2 hover:border-[#0066FF] hover:text-[#0066FF] transition-all cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                      <span>{t('Back', 'السابق')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormStep(5)}
                      className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] hover:from-[#0284C7] hover:to-[#0052CC] text-white font-bold text-sm font-mono flex items-center gap-2 shadow-lg shadow-[#0066FF]/20 transition-all cursor-pointer"
                    >
                      <span>{t('Next: Final Review', 'التالي: المراجعة النهائية')}</span>
                      <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 5 */}
              {formStep === 5 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 w-full">
                  <h3 className="text-lg font-bold text-[#0B1324] border-b border-[#E6F0FD] pb-3">
                    {t('Step 5: Review & Confirm Submission', 'المرحلة 5: المراجعة وتأكيد الإرسال')}
                  </h3>

                  <div className="p-6 sm:p-8 rounded-2xl bg-[#F5F9FF] border border-[#CFE0FA] space-y-5 text-xs font-mono">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                      <div>
                        <span className="text-[#64748B] block mb-1">{t('Candidate:', 'الاسم:')}</span>
                        <span className="font-bold text-[#0B1324] text-sm">{formData.fullName || t('(Not provided)', '(لم يتم الإدخال)')}</span>
                      </div>
                      <div>
                        <span className="text-[#64748B] block mb-1">{t('Email:', 'البريد:')}</span>
                        <span className="font-bold text-[#0B1324] text-sm">{formData.email || t('(Not provided)', '(لم يتم الإدخال)')}</span>
                      </div>
                      <div>
                        <span className="text-[#64748B] block mb-1">{t('Target Role:', 'الوظيفة المستهدفة:')}</span>
                        <span className="font-bold text-[#0066FF] text-sm">{selectedRole || t('Senior Full-Stack Developer', 'مهندس برمجيات أول')}</span>
                      </div>
                      <div>
                        <span className="text-[#64748B] block mb-1">{t('Expected Comp:', 'الراتب المتوقع:')}</span>
                        <span className="font-bold text-[#0B1324] text-sm">{formData.expectedSalary || '$5,000 / month'}</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#D8E6FA]">
                      <span className="text-[#64748B] block mb-1">{t('Attached CV File:', 'ملف السيرة الذاتية:')}</span>
                      <span className="font-bold text-[#0B1324]">{formData.cvFileName || 'Candidate_Resume_Verified.pdf'}</span>
                    </div>
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      required
                      checked={formData.termsAgreed}
                      onChange={(e) => setFormData({ ...formData, termsAgreed: e.target.checked })}
                      className="mt-1 w-4 h-4 rounded border-[#93C5FD] text-[#0066FF] focus:ring-[#0066FF]"
                    />
                    <span className="text-xs text-[#475569] leading-relaxed">
                      {t(
                        'I confirm that all information provided is accurate and represent my authentic production engineering experience. I consent to SONDEV reviewing my code repositories for hiring assessment.',
                        'أؤكد أن جميع البيانات والسيرة الذاتية صحيحة ودقيقة، وأوافق على قيام الفريق الهندسي لسون ديف بمراجعة حساباتي البرمجية بغرض التقييم الوظيفي.'
                      )}
                    </span>
                  </label>

                  {errorMessage && (
                    <div role="alert" className="flex items-center gap-2 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-xs font-mono">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="flex justify-between pt-4 border-t border-[#E6F0FD]">
                    <button
                      type="button"
                      onClick={() => setFormStep(4)}
                      className="px-6 py-3.5 rounded-xl bg-[#F5F9FF] border border-[#CFE0FA] text-[#334155] font-bold text-sm font-mono flex items-center gap-2 hover:border-[#0066FF] hover:text-[#0066FF] transition-all cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                      <span>{t('Back', 'السابق')}</span>
                    </button>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] hover:from-[#0284C7] hover:to-[#0052CC] text-white font-bold text-sm font-mono flex items-center gap-2 shadow-lg shadow-[#0066FF]/25 hover:scale-105 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{t('Encrypting & Sending...', 'جارٍ التشفير والإرسال...')}</span>
                        </>
                      ) : (
                        <>
                          <span>{t('Submit Application (Final)', 'إرسال طلب التقديم النهائي')}</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}

            </form>
          )}
        </section>
      </div>
    </div>
  );
}
