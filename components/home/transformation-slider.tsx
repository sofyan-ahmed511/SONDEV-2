'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/app-context';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

type TabKey = 'performance' | 'ui' | 'code';

interface ComparisonRow {
  num: string;
  metricEn: string;
  metricAr: string;
  legacyValEn: string;
  legacyValAr: string;
  legacyPct: number;
  sondevValEn: string;
  sondevValAr: string;
  sondevPct: number;
}

interface TabData {
  id: TabKey;
  num: string;
  labelEn: string;
  labelAr: string;
  legacyTitleEn: string;
  legacyTitleAr: string;
  legacyHeadlineEn: string;
  legacyHeadlineAr: string;
  legacySummaryEn: string;
  legacySummaryAr: string;
  sondevTitleEn: string;
  sondevTitleAr: string;
  sondevHeadlineEn: string;
  sondevHeadlineAr: string;
  sondevSummaryEn: string;
  sondevSummaryAr: string;
  rows: ComparisonRow[];
}

const BENCHMARKS: TabData[] = [
  {
    id: 'performance',
    num: '01',
    labelEn: 'Speed & Core Web Vitals',
    labelAr: 'السرعة والأداء',
    legacyTitleEn: 'LEGACY TEMPLATE STACK',
    legacyTitleAr: 'القوالب والأنظمة التقليدية',
    legacyHeadlineEn: '3.8s LCP Cold Start',
    legacyHeadlineAr: 'استجابة بطيئة 3.8 ثانية',
    legacySummaryEn:
      'Bloated multi-megabyte script bundles, blocking stylesheets, and 2,400+ DOM nodes stall mobile browsing and penalize organic search.',
    legacySummaryAr:
      'حزم جافاسكريبت متضخمة وأكواد غير مستغلة تعيق سرعة الهاتف وتضر بترتيب الموقع في محركات البحث.',
    sondevTitleEn: 'SONDEV BESPOKE ENGINE',
    sondevTitleAr: 'معمارية سون ديف المخصصة',
    sondevHeadlineEn: '0.32s Sub-Second Render',
    sondevHeadlineAr: 'تحميل لحظي 0.32 ثانية',
    sondevSummaryEn:
      'Streaming React Server Components, edge caching, and strict asset budgets keep Core Web Vitals consistently in the global top 1%.',
    sondevSummaryAr:
      'بث فوري من الخادم، وتخزين سحابي موزع، وحزم مضغوطة تحقق أعلى تقييم عالمي في سرعة التصفح.',
    rows: [
      {
        num: '01',
        metricEn: 'Lighthouse Performance Score',
        metricAr: 'مؤشر أداء Lighthouse',
        legacyValEn: '42 / 100',
        legacyValAr: '42 / 100',
        legacyPct: 42,
        sondevValEn: '99 / 100',
        sondevValAr: '99 / 100',
        sondevPct: 99,
      },
      {
        num: '02',
        metricEn: 'Client Payload Efficiency',
        metricAr: 'كفاءة حجم البيانات المرسلة',
        legacyValEn: '38%',
        legacyValAr: '38%',
        legacyPct: 38,
        sondevValEn: '96%',
        sondevValAr: '96%',
        sondevPct: 96,
      },
      {
        num: '03',
        metricEn: 'Mobile Session Retention',
        metricAr: 'معدل بقاء زوار الجوال',
        legacyValEn: '42%',
        legacyValAr: '42%',
        legacyPct: 42,
        sondevValEn: '94%',
        sondevValAr: '94%',
        sondevPct: 94,
      },
    ],
  },
  {
    id: 'ui',
    num: '02',
    labelEn: 'Visual Craft & UX Clarity',
    labelAr: 'دقة التصميم والتجربة',
    legacyTitleEn: 'GENERIC THEME LAYOUT',
    legacyTitleAr: 'التصاميم المعلبة المتكررة',
    legacyHeadlineEn: 'Fragmented Visual Noise',
    legacyHeadlineAr: 'تشتت بصري وازدحام العناصر',
    legacySummaryEn:
      'Inconsistent spacing, redundant badges, cramped mobile tap targets, and jerky scroll frames weaken brand authority.',
    legacySummaryAr:
      'تباعدات عشوائية وأزرار متزاحمة على الهاتف وتقطيع في التمرير يقلل من ثقة العملاء في علامتك.',
    sondevTitleEn: 'SWISS TYPOGRAPHIC PRECISION',
    sondevTitleAr: 'هندسة بصرية سويسرية متقنة',
    sondevHeadlineEn: 'Controlled Spatial Rhythm',
    sondevHeadlineAr: 'توازن بصري وانسيابية فائقة',
    sondevSummaryEn:
      'Strict 8pt grid geometry, high-contrast bilingual EN/AR hierarchy, and 60 FPS GPU-composited transitions guide action effortlessly.',
    sondevSummaryAr:
      'شبكة تصميم دقيقة وتناسق طباعي عربي وإنجليزي مدروس مع حركات ناعمة بسرعة 60 إطاراً في الثانية.',
    rows: [
      {
        num: '01',
        metricEn: 'WCAG Contrast & Legibility',
        metricAr: 'وضوح القراءة والتباين البصري',
        legacyValEn: '54%',
        legacyValAr: '54%',
        legacyPct: 54,
        sondevValEn: '98%',
        sondevValAr: '98%',
        sondevPct: 98,
      },
      {
        num: '02',
        metricEn: 'Bilingual RTL / LTR Parity',
        metricAr: 'توافق العربية والإنجليزية RTL/LTR',
        legacyValEn: '45%',
        legacyValAr: '45%',
        legacyPct: 45,
        sondevValEn: '100%',
        sondevValAr: '100%',
        sondevPct: 100,
      },
      {
        num: '03',
        metricEn: '60 FPS Interaction Smoothness',
        metricAr: 'سلاسة التفاعل والتمرير 60 FPS',
        legacyValEn: '49%',
        legacyValAr: '49%',
        legacyPct: 49,
        sondevValEn: '99%',
        sondevValAr: '99%',
        sondevPct: 99,
      },
    ],
  },
  {
    id: 'code',
    num: '03',
    labelEn: 'Architecture & Scalability',
    labelAr: 'المعمارية وقابلية التوسع',
    legacyTitleEn: 'FRAGILE PLUGIN MONOLITH',
    legacyTitleAr: 'أنظمة الإضافات الهشة',
    legacyHeadlineEn: '45+ Unvetted Dependencies',
    legacyHeadlineAr: 'اعتماد خطير على إضافات متضاربة',
    legacySummaryEn:
      'Conflicting third-party plugins, untyped API responses, and fragile database locks make scaling risky and costly.',
    legacySummaryAr:
      'تعارض الإضافات وغياب التحقق البرمجي يؤديان لأعطال متكررة وصعوبة بالغة في تطوير النظام مستقبلاً.',
    sondevTitleEn: 'STRICT FULL-STACK ENGINEERING',
    sondevTitleAr: 'هندسة برمجية صلبة وآمنة',
    sondevHeadlineEn: 'Next.js 15 + Strict TypeScript',
    sondevHeadlineAr: 'كود معماري موثق وقابل للنمو',
    sondevSummaryEn:
      'End-to-end TypeScript contracts, pooled database connections, automated test coverage, and 100% repository ownership.',
    sondevSummaryAr:
      'عقود بيانات محمية بالكامل، وقواعد بيانات سريعة، واختبارات تلقائية مع تسليم كامل لملكية الكود المصدري.',
    rows: [
      {
        num: '01',
        metricEn: 'End-to-End Type Safety',
        metricAr: 'موثوقية الأكواد وسلامة الأنواع',
        legacyValEn: '28%',
        legacyValAr: '28%',
        legacyPct: 28,
        sondevValEn: '100%',
        sondevValAr: '100%',
        sondevPct: 100,
      },
      {
        num: '02',
        metricEn: 'Traffic Spike Resilience',
        metricAr: 'تحمل الضغط العالي للزيارات',
        legacyValEn: '46%',
        legacyValAr: '46%',
        legacyPct: 46,
        sondevValEn: '99%',
        sondevValAr: '99%',
        sondevPct: 99,
      },
      {
        num: '03',
        metricEn: 'Long-Term Maintainability',
        metricAr: 'سهولة الصيانة والتطوير المستقبلي',
        legacyValEn: '34%',
        legacyValAr: '34%',
        legacyPct: 34,
        sondevValEn: '97%',
        sondevValAr: '97%',
        sondevPct: 97,
      },
    ],
  },
];

export function TransformationSlider() {
  const { t } = useApp();
  const [activeTab, setActiveTab] = useState<TabKey>('performance');
  const prefersReducedMotion = useReducedMotion();

  const current = BENCHMARKS.find((b) => b.id === activeTab) ?? BENCHMARKS[0];

  return (
    <section
      className="py-20 lg:py-28 w-full bg-white text-[#08090D] border-b border-[#D8E6FA] relative overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 45%, rgba(14,165,233,0.07) 0%, transparent 60%)',
      }}
    >
      <div className="w-full max-w-none mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10">
        {/* Header + Numbered Dimension Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 text-start">
          <div className="max-w-3xl">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#3563FF] mb-3">
              {t('02 / ENGINEERING BENCHMARK MATRIX', '02 / مقارنة التحول الهندسي')}
            </div>

            <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-[#08090D] mb-4">
              {t('See The Reality of', 'شاهد الفارق الحقيقي في')}{' '}
              <span className="text-[#3563FF] underline decoration-[#38BDF8]/50 decoration-4 underline-offset-8">
                {t('High-End Engineering', 'الهندسة البرمجية النخبوية')}
              </span>
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {t(
                'Compare conventional templates against SONDEV bespoke architecture across speed, design discipline, and system resilience.',
                'قارن بشكل مباشر بين القوالب التقليدية ومعمارية سون ديف المخصصة عبر مؤشرات السرعة والتصميم والاستقرار.'
              )}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t('Benchmark dimensions', 'محاور المقارنة')}
            className="flex flex-wrap items-center gap-2.5"
          >
            {BENCHMARKS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-mono font-bold transition-all whitespace-nowrap cursor-pointer inline-flex items-center gap-2.5 ${
                    isSelected
                      ? 'bg-[#08090D] text-white shadow-[0_10px_24px_rgba(8,9,13,0.16)]'
                      : 'bg-[#F5F9FF] text-slate-600 hover:text-[#08090D] hover:bg-[#E8F1FF] border border-[#D8E6FA]'
                  }`}
                >
                  <span className={isSelected ? 'text-[#38BDF8]' : 'text-[#3563FF]'}>{tab.num}</span>
                  <span>{t(tab.labelEn, tab.labelAr)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Interactive Benchmark Stage */}
        <div className="rounded-3xl border border-[#D8E6FA] bg-[#F5F9FF] shadow-[0_20px_54px_rgba(53,99,255,0.08)] p-5 sm:p-8 lg:p-10 text-start">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8"
            >
              {/* Side-by-Side Architectural Summary Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                {/* Legacy Baseline */}
                <div className="p-6 sm:p-8 rounded-2xl border border-[#E2E8F0] bg-white/80 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">
                        {t(current.legacyTitleEn, current.legacyTitleAr)}
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-500">
                        {t('BASELINE', 'الوضع التقليدي')}
                      </span>
                    </div>
                    <h3 className="font-heading text-2xl sm:text-3xl font-black text-slate-700 mb-2">
                      {t(current.legacyHeadlineEn, current.legacyHeadlineAr)}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {t(current.legacySummaryEn, current.legacySummaryAr)}
                    </p>
                  </div>
                </div>

                {/* SONDEV Standard */}
                <div className="p-6 sm:p-8 rounded-2xl border border-[#B8D2FA] bg-white shadow-[0_12px_32px_rgba(53,99,255,0.08)] flex flex-col justify-between gap-4 relative overflow-hidden">
                  <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0EA5E9] to-[#3563FF]" />
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#3563FF]">
                        {t(current.sondevTitleEn, current.sondevTitleAr)}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#3563FF]">
                        {t('PRODUCTION GRADE', 'معيار الإنتاج الفائق')}
                      </span>
                    </div>
                    <h3 className="font-heading text-2xl sm:text-3xl font-black text-[#08090D] mb-2">
                      {t(current.sondevHeadlineEn, current.sondevHeadlineAr)}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {t(current.sondevSummaryEn, current.sondevSummaryAr)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Comparative Delta Telemetry Rows */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                {current.rows.map((row) => (
                  <div
                    key={row.num}
                    className="p-5 sm:p-6 rounded-2xl border border-[#D8E6FA] bg-white space-y-4"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#3563FF]">{row.num}</span>
                      <span className="text-xs font-semibold text-[#08090D] text-end">
                        {t(row.metricEn, row.metricAr)}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                          <span>{t('Template', 'قالب جاهز')}</span>
                          <span>{t(row.legacyValEn, row.legacyValAr)}</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full w-full rounded-full bg-slate-400 origin-left rtl:origin-right transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                            style={{ transform: `scaleX(${row.legacyPct / 100})` }}
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#3563FF] font-bold">
                          <span>SONDEV</span>
                          <span>{t(row.sondevValEn, row.sondevValAr)}</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-[#EFF6FF] overflow-hidden">
                          <div
                            className="h-full w-full rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#3563FF] origin-left rtl:origin-right transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                            style={{ transform: `scaleX(${row.sondevPct / 100})` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
