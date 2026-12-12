'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import type { ServiceItem } from '@/lib/types';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  ChevronLeft,
  Check,
  Activity,
  Lock,
} from 'lucide-react';

function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

export function ServiceDetailClient({
  service,
  otherServices,
}: {
  service: ServiceItem;
  otherServices: ServiceItem[];
}) {
  const { t, lang, isRtl } = useApp();
  const [activeSolutionIdx, setActiveSolutionIdx] = useState(0);
  const [activeConsoleTab, setActiveConsoleTab] = useState<'preview' | 'architecture' | 'sla'>('preview');

  const accent = '#0066FF';
  const whatsIncluded = lang === 'ar' ? service.whatsIncludedAr : service.whatsIncludedEn;
  const solutionsBuilt = lang === 'ar' ? service.solutionsBuiltAr : service.solutionsBuiltEn;

  const processSteps = [
    {
      num: '01',
      titleEn: 'Strategy & Technical Discovery',
      titleAr: 'الدراسة والاستكشاف المعماري',
      descEn: 'We analyze your commercial goals, user personas, data schemas, and technical prerequisites.',
      descAr: 'تحليل دقيق لأهدافك التجارية، دراسة مسار المستخدمين، وتحديد متطلبات قواعد البيانات والواجهات البرمجية.',
    },
    {
      num: '02',
      titleEn: 'UI/UX & Interactive Wireframing',
      titleAr: 'هيكلة تجربة المستخدم والنماذج',
      descEn: 'Rapid wireframes and high-fidelity prototypes tested for conversion efficiency and accessibility.',
      descAr: 'تصميم مخططات هيكلية متقدمة ونماذج تفاعلية تختبر سهولة الاستخدام وترفع معدل التحويل.',
    },
    {
      num: '03',
      titleEn: 'Hand-Crafted Clean Engineering',
      titleAr: 'التطوير البرمجي بالأكواد النقية',
      descEn: 'Bespoke implementation using modern reactive frameworks with zero template bloat.',
      descAr: 'برمجة نقية مخصصة 100% باستخدام أحدث معايير الأمان والسرعة دون الاعتماد على أي قوالب.',
    },
    {
      num: '04',
      titleEn: 'Rigorous QA & Core Web Vitals',
      titleAr: 'فحص الجودة والسرعة والأمان',
      descEn: 'End-to-end unit testing, cross-browser stress testing, and 95+ Google speed optimization.',
      descAr: 'اختبارات ضغط متقدمة، مراجعة الأمان والحماية، وضمان تحقيق 95+ في مؤشرات سرعة Google.',
    },
    {
      num: '05',
      titleEn: 'Zero-Downtime Launch & Support',
      titleAr: 'الإطلاق السلس والدعم المستمر',
      descEn: 'Seamless production deployment to cloud edge CDN with active monitoring and SLA support.',
      descAr: 'إطلاق النظام على خوادم سحابية موزعة مع مراقبة مدار الساعة وصيانة فنية استباقية.',
    },
  ];

  const tickerItems = [
    { en: '100% Custom Source Code Handover', ar: 'تسليم كامل للكود المصدري بدون قيود' },
    { en: '99.98% High Availability Cloud SLA', ar: 'ضمان توافر وتشغيل بنسبة 99.98%' },
    { en: 'Sub-50ms API Latency & Edge Caching', ar: 'زمن استجابة أقل من 50ms عبر خوادم الحافة' },
    { en: 'Direct Senior Engineering Leads', ar: 'تواصل مباشر مع كبار المهندسين المعماريين' },
    { en: 'Zero Third-Party Vendor Lock-in', ar: 'حرية كاملة دون أي ارتباط إجباري مع طرف ثالث' },
    { en: 'ISO-Grade Security & Penetration Testing', ar: 'اختبارات اختراق وحماية مطابقة لمعايير ISO' },
  ];

  const totalSolutions = solutionsBuilt?.length || 0;
  const handleNextSolution = () => {
    if (totalSolutions > 0) {
      setActiveSolutionIdx((prev) => (prev + 1) % totalSolutions);
    }
  };
  const handlePrevSolution = () => {
    if (totalSolutions > 0) {
      setActiveSolutionIdx((prev) => (prev - 1 + totalSolutions) % totalSolutions);
    }
  };

  return (
    <div className="w-full pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 bg-transparent min-h-screen text-start selection:bg-[#0066FF] selection:text-white overflow-x-hidden">
      <div className="w-full px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 mx-auto max-w-[1920px]">

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8 pt-2 flex items-center justify-between flex-wrap gap-4"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#475569] hover:text-[#0066FF] transition-colors group"
          >
            {isRtl ? (
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            ) : (
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            )}
            <span>{t('Back to All Capabilities', 'العودة لجميع الخدمات والقدرات')}</span>
          </Link>

          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#0066FF] bg-[#EFF6FF] px-3.5 py-1.5 rounded-full border border-[#CFE0FA]">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#0066FF]" />
            <span>{t('Active Deployment Pods Ready', 'فرق هندسية متخصصة ومتاحة للبدء')}</span>
          </div>
        </motion.div>

        <div className="relative mb-14 sm:mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-white/95 border border-[#CFE0FA] shadow-sm">
                <span className="w-2.5 h-2.5 rounded-full animate-pulse bg-[#0066FF]" />
                <span className="text-[#0066FF]">{service.badge || 'ENTERPRISE SOLUTION'}</span>
                <span className="text-slate-400">·</span>
                <span className="text-[#475569] font-semibold">{service.timeline}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight text-[#0B1324] leading-[1.05] text-balance">
                {t(service.titleEn, service.titleAr)}
              </h1>

              <p className="text-xl sm:text-2xl font-bold tracking-tight text-[#0284C7]">
                {t(service.taglineEn, service.taglineAr)}
              </p>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed text-balance">
                {t(service.descriptionEn, service.descriptionAr)}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  { en: 'Zero Template Bloat', ar: 'كود نقي 100%' },
                  { en: 'Full IP Ownership', ar: 'ملكية فكرية كاملة' },
                  { en: 'Direct Senior Lead', ar: 'تواصل مباشر مع الفريق' },
                  { en: '99.98% SLA Uptime', ar: 'ضمان توافر وتشغيل' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl bg-white/95 border border-[#D8E6FA] text-xs font-semibold text-[#0B1324] flex items-center gap-2 shadow-xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0066FF] shrink-0" />
                    <span className="truncate">{t(item.en, item.ar)}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm sm:text-base text-white bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] hover:from-[#0284C7] hover:to-[#0052CC] shadow-[0_8px_28px_rgba(0,102,255,0.28)] hover:scale-102 active:scale-98 transition-all group"
                >
                  <span>{t('Get a Free Consultation', 'احصل على استشارة مجانية')}</span>
                  <span className="text-lg leading-none transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5">↗</span>
                </Link>

                <a
                  href="https://wa.me/201080182554"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm sm:text-base text-[#0B1324] bg-white hover:bg-[#F5F9FF] border border-[#CFE0FA] shadow-sm hover:border-[#0066FF] transition-all group"
                >
                  <WhatsAppIcon className="w-5 h-5 text-[#0066FF] transition-transform group-hover:scale-110" />
                  <span>{t('WhatsApp Us', 'تواصل عبر واتساب')}</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl bg-white/95 border border-[#CFE0FA] shadow-[0_20px_50px_rgba(0,102,255,0.12)] overflow-hidden backdrop-blur-xl">
                <div className="px-5 py-4 bg-[#F5F9FF] border-b border-[#D8E6FA] flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#38BDF8] inline-block" />
                    <span className="w-3 h-3 rounded-full bg-[#60A5FA] inline-block" />
                    <span className="w-3 h-3 rounded-full bg-[#0066FF] inline-block" />
                    <span className="font-mono text-xs text-[#475569] ms-2 font-semibold">
                      sondev://{service.slug}.spec
                    </span>
                  </div>

                  <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#D8E6FA] text-xs font-mono">
                    <button
                      type="button"
                      onClick={() => setActiveConsoleTab('preview')}
                      className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                        activeConsoleTab === 'preview'
                          ? 'bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] text-white font-bold shadow-xs'
                          : 'text-[#475569] hover:text-[#0066FF]'
                      }`}
                    >
                      {t('Preview', 'المعاينة')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveConsoleTab('architecture')}
                      className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                        activeConsoleTab === 'architecture'
                          ? 'bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] text-white font-bold shadow-xs'
                          : 'text-[#475569] hover:text-[#0066FF]'
                      }`}
                    >
                      {t('Stack', 'التقنيات')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveConsoleTab('sla')}
                      className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                        activeConsoleTab === 'sla'
                          ? 'bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] text-white font-bold shadow-xs'
                          : 'text-[#475569] hover:text-[#0066FF]'
                      }`}
                    >
                      {t('SLA', 'الضمانات')}
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  {activeConsoleTab === 'preview' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                      <div className="rounded-2xl bg-gradient-to-br from-[#F0F7FF] to-[#E3EFFE] p-5 border border-[#CFE0FA] relative overflow-hidden group">
                        <div
                          className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full blur-3xl opacity-25 pointer-events-none"
                          style={{ backgroundColor: accent }}
                        />
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-[11px] font-mono text-[#0066FF] uppercase font-bold tracking-wider">
                            ● LIVE SYSTEM MOCKUP
                          </span>
                          <span className="text-xs font-mono text-[#475569]">v4.8.2-prod</span>
                        </div>

                        <div className="space-y-3 font-mono text-xs">
                          <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/90 border border-[#D8E6FA]">
                            <span className="text-[#475569]">{t('Architecture Mode', 'النمط المعماري')}</span>
                            <span className="text-[#0B1324] font-bold">{service.technologies[0] || 'Next.js 15 App Router'}</span>
                          </div>
                          <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/90 border border-[#D8E6FA]">
                            <span className="text-[#475569]">{t('Global Latency', 'زمن الاستجابة العالمي')}</span>
                            <span className="text-[#0284C7] font-bold">14ms TTFB</span>
                          </div>
                          <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/90 border border-[#D8E6FA]">
                            <span className="text-[#475569]">{t('Google Lighthouse', 'مؤشرات الأداء Google')}</span>
                            <span className="text-[#0066FF] font-bold">99/100 Core Vitals</span>
                          </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-[#CFE0FA] flex items-center justify-between">
                          <span className="text-xs text-[#475569] font-mono">
                            {t('Production Ready', 'جاهز للنشر الفوري')}
                          </span>
                          <Link
                            href="/contact"
                            className="text-xs font-mono font-bold text-[#0066FF] hover:underline inline-flex items-center gap-1"
                          >
                            <span>{t('Initiate Scope', 'بدء تحديد المتطلبات')}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                        <div className="p-3 rounded-xl bg-[#F5F9FF] border border-[#D8E6FA] flex items-center gap-2.5">
                          <Activity className="w-4 h-4 text-[#0066FF] shrink-0" />
                          <div>
                            <div className="text-[#0B1324] font-bold">99.98% Uptime</div>
                            <div className="text-[10px] text-[#64748B]">{t('Health Monitored', 'مراقبة مستمرة')}</div>
                          </div>
                        </div>
                        <div className="p-3 rounded-xl bg-[#F5F9FF] border border-[#D8E6FA] flex items-center gap-2.5">
                          <Lock className="w-4 h-4 text-[#0EA5E9] shrink-0" />
                          <div>
                            <div className="text-[#0B1324] font-bold">Encrypted</div>
                            <div className="text-[10px] text-[#64748B]">TLS 1.3 / AES-256</div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeConsoleTab === 'architecture' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                      <div className="text-xs font-mono text-[#475569] mb-2">
                        {t('Verified Frameworks & Infrastructure:', 'الأدوات والبنية التحتية المعتمدة:')}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1.5 rounded-xl bg-[#EFF6FF] border border-[#CFE0FA] text-xs font-mono text-[#0B1324] font-semibold flex items-center gap-1.5"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0066FF]" />
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="p-4 rounded-xl bg-[#F5F9FF] border border-[#CFE0FA] font-mono text-xs text-[#334155] mt-4 space-y-1">
                        <p className="text-[#0066FF] font-bold">$ sondev deploy --target production</p>
                        <p className="text-[#475569]">✓ Security scan: 0 vulnerabilities</p>
                        <p className="text-[#475569]">✓ Bundled asset size: optimal</p>
                        <p className="text-[#0B1324] font-semibold">✓ Edge propagation: 12 regions deployed</p>
                      </div>
                    </motion.div>
                  )}

                  {activeConsoleTab === 'sla' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3 font-mono text-xs">
                      <div className="p-3 rounded-xl bg-[#F5F9FF] border border-[#D8E6FA] flex justify-between items-center">
                        <span className="text-[#475569]">{t('Standard Timeline', 'الجدول الزمني')}</span>
                        <span className="text-[#0066FF] font-bold">{service.timeline}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-[#F5F9FF] border border-[#D8E6FA] flex justify-between items-center">
                        <span className="text-[#475569]">{t('Code Handover', 'تسليم الكود')}</span>
                        <span className="text-[#0B1324] font-bold">{t('Full IP & Git Repo', 'ملكية كاملة ومستودع Git')}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-[#F5F9FF] border border-[#D8E6FA] flex justify-between items-center">
                        <span className="text-[#475569]">{t('Warranty & Support', 'الضمان والدعم')}</span>
                        <span className="text-[#0B1324] font-bold">{t('90 Days Free Post-launch', '90 يوماً دعم مجاني')}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-[#F5F9FF] border border-[#D8E6FA] flex justify-between items-center">
                        <span className="text-[#475569]">{t('Revisions Policy', 'سياسة التعديلات')}</span>
                        <span className="text-[#0284C7] font-bold">{t('Unlimited in Scope', 'مفتوحة ضمن النطاق')}</span>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 02. STATS BAR */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full mb-20 rounded-3xl bg-gradient-to-r from-[#0EA5E9] via-[#0066FF] to-[#1D4ED8] text-white p-6 sm:p-10 shadow-[0_18px_44px_rgba(0,102,255,0.22)] relative overflow-hidden"
        >
          <div className="absolute -left-20 -top-20 w-72 h-72 rounded-full blur-3xl opacity-25 bg-white pointer-events-none" />
          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10">
            <div className="space-y-1.5 border-e border-white/20 pe-4 last:border-none">
              <div className="text-3xl sm:text-4xl xl:text-5xl font-black text-white tracking-tight">Since 2004</div>
              <div className="text-xs sm:text-sm text-[#E0F2FE] font-medium">{t('22 years in the market', '22 عاماً من الريادة في السوق')}</div>
            </div>
            <div className="space-y-1.5 border-e border-white/20 pe-4 last:border-none">
              <div className="text-3xl sm:text-4xl xl:text-5xl font-black text-white tracking-tight">3 offices</div>
              <div className="text-xs sm:text-sm text-[#E0F2FE] font-medium">{t('Cairo, Dubai & Riyadh', 'القاهرة، دبي، الرياض')}</div>
            </div>
            <div className="space-y-1.5 border-e border-white/20 pe-4 last:border-none">
              <div className="text-3xl sm:text-4xl xl:text-5xl font-black text-white tracking-tight">3,000+</div>
              <div className="text-xs sm:text-sm text-[#E0F2FE] font-medium">{t('projects in 12+ countries', 'مشروع في أكثر من 12 دولة')}</div>
            </div>
            <div className="space-y-1.5">
              <div className="text-3xl sm:text-4xl xl:text-5xl font-black text-white tracking-tight">500+</div>
              <div className="text-xs sm:text-sm text-[#E0F2FE] font-medium">{t('loyal clients who came back', 'عميل مستمر يثق بخدماتنا')}</div>
            </div>
          </div>
        </motion.div>

        {/* 03. TICKER */}
        <div className="w-full mb-20 overflow-hidden rounded-2xl bg-white/90 border border-[#CFE0FA] py-4 shadow-xs">
          <div className="flex items-center gap-8 whitespace-nowrap animate-marquee">
            {tickerItems.concat(tickerItems).map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm font-mono text-[#475569]">
                <span className="w-2 h-2 rounded-full bg-[#0066FF]" />
                <span className="font-bold text-[#0B1324]">{t(item.en, item.ar)}</span>
                <span className="text-[#0EA5E9]">✦</span>
              </div>
            ))}
          </div>
        </div>

        {/* 04. SOLUTIONS CAROUSEL */}
        {solutionsBuilt && solutionsBuilt.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full mb-24"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
              <div className="max-w-3xl">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066FF] block mb-2">
                  {t('TAILORED ARCHITECTURES & MODELS', 'النماذج والتطبيقات التي نبنيها')}
                </span>
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#0B1324] tracking-tight">
                  {t('Specialized Architectural Solutions', 'حلول مخصصة تلبي شتى الاحتياجات والأعمال')}
                </h2>
                <p className="text-sm sm:text-base text-[#475569] mt-2">
                  {t(
                    'Explore the specific system blueprints we construct for this capability, engineered for scalability and commercial impact.',
                    'استعرض النماذج والأنظمة التي نصممها ضمن هذه الخدمة، والمصممة خصيصاً للتوسع والنمو التجاري.'
                  )}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="font-mono text-xs text-[#64748B] me-2 font-bold">
                  {String(activeSolutionIdx + 1).padStart(2, '0')} / {String(totalSolutions).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={handlePrevSolution}
                  aria-label="Previous solution"
                  className="w-12 h-12 rounded-2xl bg-white border border-[#CFE0FA] hover:border-[#0066FF] hover:text-[#0066FF] text-[#0B1324] flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-sm cursor-pointer"
                >
                  {isRtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                </button>
                <button
                  type="button"
                  onClick={handleNextSolution}
                  aria-label="Next solution"
                  className="w-12 h-12 rounded-2xl bg-white border border-[#CFE0FA] hover:border-[#0066FF] hover:text-[#0066FF] text-[#0B1324] flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-sm cursor-pointer"
                >
                  {isRtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="relative mb-8 rounded-3xl bg-gradient-to-br from-[#F0F7FF] via-white to-[#E3EFFE] border border-[#CFE0FA] p-6 sm:p-10 lg:p-12 shadow-[0_18px_48px_rgba(0,102,255,0.1)] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSolutionIdx}
                  initial={{ opacity: 0, x: isRtl ? -30 : 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isRtl ? 30 : -30 }}
                  transition={{ duration: 0.35 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-8 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl sm:text-5xl font-mono font-black text-[#0066FF]">
                        0{activeSolutionIdx + 1}
                      </span>
                      <span className="text-xs font-mono font-bold uppercase px-3 py-1 rounded-full bg-[#EFF6FF] text-[#0066FF] border border-[#CFE0FA]">
                        {solutionsBuilt[activeSolutionIdx].tag}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0B1324]">
                      {solutionsBuilt[activeSolutionIdx].title}
                    </h3>

                    <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-3xl">
                      {solutionsBuilt[activeSolutionIdx].desc}
                    </p>

                    <div className="pt-4 flex flex-wrap items-center gap-4">
                      <Link
                        href="/contact"
                        className="px-6 py-3 rounded-full font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] hover:from-[#0284C7] hover:to-[#0052CC] shadow-md shadow-[#0066FF]/20 transition-all hover:scale-102 inline-flex items-center gap-2"
                      >
                        <span>{t('Request Architecture Blueprint', 'اطلب تفاصيل هذا النموذج')}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                      <span className="text-xs font-mono text-[#64748B]">
                        {t('Guaranteed Delivery SLA Included', 'مشمول بضمان التنفيذ والتسليم')}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-4 p-6 rounded-2xl bg-white/90 border border-[#D8E6FA] space-y-3 font-mono text-xs shadow-xs">
                    <div className="text-[#0066FF] uppercase font-bold text-[11px] mb-2">
                      {t('SPECIFICATION HIGHLIGHTS', 'أهم المواصفات الفنية')}
                    </div>
                    <div className="p-3 rounded-xl bg-[#F5F9FF] border border-[#E2EEFD] flex items-center justify-between">
                      <span className="text-[#475569]">{t('Concurrency', 'قدرة التحمل')}</span>
                      <span className="text-[#0066FF] font-bold">100k+ MAU</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F5F9FF] border border-[#E2EEFD] flex items-center justify-between">
                      <span className="text-[#475569]">{t('Security Audit', 'الفحص الأمني')}</span>
                      <span className="text-[#0B1324] font-bold">OWASP Top 10 Passed</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F5F9FF] border border-[#E2EEFD] flex items-center justify-between">
                      <span className="text-[#475569]">{t('Deployment Model', 'نمط الاستضافة')}</span>
                      <span className="text-[#0284C7] font-bold">Multi-Region Cloud Edge</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              {solutionsBuilt.map((sol, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSolutionIdx(idx)}
                  className={`p-4 rounded-2xl text-start transition-all border cursor-pointer ${
                    activeSolutionIdx === idx
                      ? 'bg-white border-[#0066FF] shadow-md shadow-[#0066FF]/10 scale-102'
                      : 'bg-white/80 border-[#D8E6FA] hover:border-[#93C5FD]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs font-bold text-[#0066FF]">0{idx + 1}</span>
                    <span className="text-[10px] font-mono uppercase text-[#64748B] truncate max-w-[90px]">
                      {sol.tag}
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#0B1324] line-clamp-1">
                    {sol.title}
                  </h4>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* 05. WHAT'S INCLUDED */}
        {whatsIncluded && whatsIncluded.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full mb-24"
          >
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066FF] block mb-2">
                {t('WHAT IS INCLUDED IN EVERY ENGAGEMENT', 'المشمول في كل مشروع')}
              </span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#0B1324] tracking-tight">
                {t('Engineered Deliverables in Every Engagement', 'معايير ثابتة ومشمولة في كل مشروع نقوم به')}
              </h2>
              <p className="text-sm sm:text-base text-[#475569] mt-2">
                {t(
                  'Every solution we engineer includes strict architectural deliverables, automated testing, and comprehensive handover.',
                  'كل مشروع نقوم بتطويره يتضمن مخرجات هندسية صارمة، واختبارات جودة شاملة، وتسليماً كاملاً.'
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {whatsIncluded.map((item, idx) => (
                <div
                  key={idx}
                  className="p-8 sm:p-10 rounded-3xl bg-white/95 border border-[#D8E6FA] shadow-[0_10px_28px_rgba(0,102,255,0.06)] hover:border-[#0066FF] transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] border border-[#CFE0FA] flex items-center justify-center font-mono font-bold text-base mb-6 text-[#0066FF] group-hover:bg-gradient-to-r group-hover:from-[#0EA5E9] group-hover:to-[#0066FF] group-hover:text-white transition-all">
                      0{idx + 1}
                    </div>
                    <h3 className="text-xl font-bold text-[#0B1324] mb-3 group-hover:text-[#0066FF] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#E6F0FD] flex items-center justify-between text-xs font-mono text-[#64748B]">
                    <span>{t('Guaranteed Deliverable', 'تسليم معتمد ومضمون')}</span>
                    <CheckCircle2 className="w-4 h-4 text-[#0066FF]" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* 06. PROBLEM VS SOLUTION */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24"
        >
          <div className="p-8 sm:p-12 rounded-3xl border border-rose-200 bg-rose-50/70 relative overflow-hidden">
            <div className="flex items-center gap-2 text-rose-600 font-mono text-xs font-bold uppercase mb-4">
              <AlertCircle className="w-4 h-4" />
              <span>{t('The Underlying Market Pitfall', 'المشكلة الشائعة في السوق')}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0B1324] mb-4">
              {t(
                'Why conventional approaches & templates fail to deliver business outcomes',
                'لماذا تفشل الطرق التقليدية والحلول الرخيصة في تحقيق نتائج حقيقية'
              )}
            </h3>
            <p className="text-base text-[#475569] leading-relaxed">
              {t(service.problemEn, service.problemAr)}
            </p>

            <div className="mt-8 pt-6 border-t border-rose-200 space-y-2 text-xs font-mono text-rose-600">
              <div className="flex items-center gap-2">
                <span>✕</span>
                <span>{t('High vulnerability to security leaks & slow page speed', 'بطء تحميل وعرضة للثغرات الأمنية')}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>✕</span>
                <span>{t('Inability to scale when user volume spikes', 'عجز عن التوسع عند زيادة أعداد الزوار')}</span>
              </div>
            </div>
          </div>

          <div className="p-8 sm:p-12 rounded-3xl border border-[#93C5FD] bg-gradient-to-br from-[#EFF6FF] to-white relative overflow-hidden shadow-[0_12px_36px_rgba(0,102,255,0.08)]">
            <div className="flex items-center gap-2 text-[#0066FF] font-mono text-xs font-bold uppercase mb-4">
              <CheckCircle2 className="w-4 h-4" />
              <span>{t('The SONDEV Engineering Standard', 'الحل الهندسي المعتمد لدى SONDEV')}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0B1324] mb-4">
              {t(
                'Engineered with precision for durability, speed, and real revenue',
                'معمارية برمجية متقنة تضمن الاستقرار وسرعة الأداء وتحقيق المبيعات'
              )}
            </h3>
            <p className="text-base text-[#475569] leading-relaxed">
              {t(service.solutionEn, service.solutionAr)}
            </p>

            <div className="mt-8 pt-6 border-t border-[#CFE0FA] space-y-2 text-xs font-mono text-[#0066FF] font-semibold">
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5" />
                <span>{t('Sub-50ms TTFB edge caching & zero render blocking', 'أكواد نظيفة بسرعة استجابة فائقة')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5" />
                <span>{t('Enterprise schema design ready for millions of queries', 'قواعد بيانات مهيأة لملايين العمليات')}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 07. DELIVERABLES & STACK */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full p-8 sm:p-12 lg:p-14 rounded-3xl border border-[#CFE0FA] bg-white/95 mb-24 shadow-[0_16px_48px_rgba(0,102,255,0.08)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-mono font-bold uppercase text-[#0066FF]">
                {t('SCOPE & DELIVERABLES', 'المخرجات الفنية والتسليمات')}
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-[#0B1324] tracking-tight">
                {t('Concrete Tangible Deliverables in Scope', 'ما تستلمه بالتحديد عند التعاقد')}
              </h2>
              <p className="text-sm text-[#475569]">
                {t(
                  'Every item is verified against contract milestones with comprehensive documentation and code handover.',
                  'كل بند يتم تسليمه والتحقق منه وفق معايير الجودة مع توثيق تقني كامل.'
                )}
              </p>

              <div className="space-y-3.5 pt-2">
                {service.deliverablesEn.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#F5F9FF] border border-[#D8E6FA] hover:border-[#0066FF] transition-all"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#0066FF] shrink-0" />
                    <span className="text-sm sm:text-base font-semibold text-[#0B1324]">
                      {t(item, service.deliverablesAr[idx] || item)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono font-bold uppercase text-[#0284C7]">
                {t('VERIFIED TECH ECOSYSTEM', 'البيئة البرمجية المعتمدة')}
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-[#0B1324] tracking-tight">
                {t('Tools & Frameworks', 'أحدث الأدوات والتقنيات')}
              </h2>
              <div className="space-y-3">
                {service.technologies.map((tech) => (
                  <div
                    key={tech}
                    className="p-4 rounded-2xl border border-[#D8E6FA] bg-[#F5F9FF] flex items-center justify-between hover:border-[#0066FF] transition-all"
                  >
                    <span className="font-mono text-sm font-bold text-[#0B1324]">{tech}</span>
                    <span className="text-[10px] font-mono text-[#0066FF] font-bold px-2.5 py-1 rounded-md bg-[#EFF6FF] border border-[#CFE0FA]">
                      VERIFIED PRODUCTION
                    </span>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-2xl bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] text-white text-xs font-mono space-y-1 shadow-md shadow-[#0066FF]/20">
                <div className="text-[#E0F2FE]">{t('Estimated Engagement Timeline: ', 'المدة التقديرية للإنجاز: ')}</div>
                <div className="text-lg text-white font-bold">{service.timeline}</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 08. PROCESS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full mb-24"
        >
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066FF] block mb-2">
              {t('WORK METHODOLOGY', 'منهجية ومراحل العمل الهندسية')}
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#0B1324] tracking-tight">
              {t('From Requirements to Flawless Production', 'من دراسة الفكرة وحتى الإطلاق والنجاح')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 lg:gap-6">
            {processSteps.map((step, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-7 rounded-3xl bg-white/95 border border-[#D8E6FA] space-y-4 hover:border-[#0066FF] transition-all hover:-translate-y-1 shadow-[0_8px_24px_rgba(0,102,255,0.05)]"
              >
                <div className="text-3xl font-black font-mono text-[#0066FF]">{step.num}</div>
                <h3 className="text-base font-bold text-[#0B1324]">{t(step.titleEn, step.titleAr)}</h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{t(step.descEn, step.descAr)}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 09. COMPLEMENTARY SERVICES */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full mb-24"
        >
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <h3 className="text-2xl sm:text-3xl font-black text-[#0B1324] tracking-tight">
              {t('Explore Complementary Services', 'خدمات وحلول رقمية مكملة')}
            </h3>
            <Link
              href="/services"
              className="text-xs font-mono font-bold text-[#0066FF] hover:underline flex items-center gap-1"
            >
              <span>{t('View All 14 Capabilities', 'عرض جميع الخدمات الـ 14')}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="p-6 sm:p-8 rounded-3xl border border-[#D8E6FA] bg-white/95 hover:border-[#0066FF] transition-all group hover:-translate-y-1 shadow-[0_8px_24px_rgba(0,102,255,0.06)] flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#0284C7] font-bold mb-2">{rel.timeline}</div>
                  <h4 className="text-lg font-bold text-[#0B1324] group-hover:text-[#0066FF] transition-colors mb-2">
                    {t(rel.titleEn, rel.titleAr)}
                  </h4>
                  <p className="text-xs text-[#475569] line-clamp-3 leading-relaxed">
                    {t(rel.descriptionEn, rel.descriptionAr)}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#E6F0FD] flex items-center justify-between text-xs font-mono font-bold text-[#0066FF]">
                  <span>{t('Learn More', 'تفاصيل الخدمة')}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* 10. FINAL CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-full p-8 sm:p-14 lg:p-16 rounded-3xl bg-gradient-to-br from-[#0EA5E9] via-[#0066FF] to-[#1D4ED8] text-white border border-white/20 text-center relative overflow-hidden shadow-[0_24px_60px_rgba(0,102,255,0.28)]"
        >
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full blur-3xl opacity-25 bg-white pointer-events-none" />
          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#E0F2FE] block">
              {t('LET’S BUILD SOMETHING EXTRAORDINARY', 'دعنا نبني مشروعك القادم معاً')}
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              {t('Ready to discuss your project specifications?', 'هل أنت جاهز لبدء تنفيذ مشروعك؟')}
            </h2>
            <p className="text-base sm:text-lg text-[#E0F2FE] leading-relaxed">
              {t(
                'Submit your specifications or talk directly to our engineering leadership in Cairo, Dubai, or Riyadh.',
                'تواصل معنا مباشرة لنزودك بدراسة فنية وعرض سعر تفصيلي وجدول زمني محدد.'
              )}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link
                href="/contact"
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
        </motion.div>
      </div>
    </div>
  );
}
