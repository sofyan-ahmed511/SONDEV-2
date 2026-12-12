'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/app-context';
import { motion, useReducedMotion } from 'motion/react';

export function EffectivenessChart() {
  const { t, isRtl } = useApp();
  const [activeItem, setActiveItem] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const metrics = [
    {
      id: 'nextjs',
      number: '01/',
      labelEn: 'Next.js 15 SSR',
      labelAr: 'مكونات الخادم Next.js 15',
      percentage: 98,
      summaryEn: 'Sub-second cold start and zero client-side JavaScript hydration bloat.',
      summaryAr: 'تشغيل لحظي فوري وتخفيف كود المتصفح بنسبة تزيد عن 60%.',
    },
    {
      id: 'edge',
      number: '02/',
      labelEn: 'Global Edge CDN',
      labelAr: 'التوزيع السحابي القريب',
      percentage: 94,
      summaryEn: 'Worldwide distributed caching serving assets within 25ms of any user.',
      summaryAr: 'توزيع سحابي عالمي يخدم الزوار من أقرب خادم جغرافي في أقل من 25ms.',
    },
    {
      id: 'typescript',
      number: '03/',
      labelEn: 'Strict TypeScript',
      labelAr: 'انضباط TypeScript الصارم',
      percentage: 99,
      summaryEn: 'Zero runtime type errors with validated API contracts and automated schema tests.',
      summaryAr: 'انعدام تام للأخطاء غير المتوقعة بفضل عقود البيانات المعيارية المحمية.',
    },
    {
      id: 'postgresql',
      number: '04/',
      labelEn: 'PostgreSQL Pooling',
      labelAr: 'قواعد بيانات علائقية سريعة',
      percentage: 92,
      summaryEn: 'ACID-compliant relational database cluster handling 50,000+ pooled connections.',
      summaryAr: 'معالجة آلاف الطلبات المتزامنة بأعلى درجات الأمان واستقرار السجلات.',
    },
    {
      id: 'motion',
      number: '05/',
      labelEn: 'GPU Hardware Flow',
      labelAr: 'تسريع كرت الشاشة للأنيميشن',
      percentage: 96,
      summaryEn: 'Fluid 60 FPS motion using compositor-only transforms without layout shift.',
      summaryAr: 'حركات فائقة الانسيابية بسرعة 60 إطاراً في الثانية دون أي استهلاك للبطارية.',
    },
  ];

  const handleNext = () => {
    setActiveItem((prev) => (prev + 1) % metrics.length);
  };

  const handlePrev = () => {
    setActiveItem((prev) => (prev - 1 + metrics.length) % metrics.length);
  };

  return (
    <section className="py-20 lg:py-28 w-full bg-[#EFF5FF]/70 text-[#08090D] border-b border-[#D8E6FA] relative overflow-hidden">
      <div className="w-full max-w-none mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10 text-start">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl"
          >
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#3563FF] mb-3">
              {t('03 / AUDITED ARCHITECTURAL TELEMETRY', '03 / مؤشرات الكفاءة والفاعلية')}
            </div>
            <h2 className="font-heading text-3xl sm:text-5xl font-black text-[#08090D] tracking-tight">
              {t('Know What Actually Works', 'تعرف على ما يحقق نتائج حقيقية')}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              {t(
                'Data-backed benchmarks showing how our technology stack outperforms conventional templates in production.',
                'بيانات وأرقام موثقة توضح تفوق حزمتنا التقنية المعاصرة على القوالب والأنظمة القديمة.'
              )}
            </p>
          </motion.div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              className="w-11 h-11 rounded-xl border border-[#CFE0FA] bg-white hover:bg-[#EFF6FF] flex items-center justify-center text-[#08090D] font-mono text-base font-bold transition-colors shadow-sm cursor-pointer"
              aria-label={t('Previous Metric', 'المؤشر السابق')}
            >
              {isRtl ? '→' : '←'}
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="w-11 h-11 rounded-xl border border-[#08090D] bg-[#08090D] hover:bg-[#3563FF] hover:border-[#3563FF] flex items-center justify-center text-white font-mono text-base font-bold transition-colors shadow-md cursor-pointer"
              aria-label={t('Next Metric', 'المؤشر التالي')}
            >
              {isRtl ? '←' : '→'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 p-8 sm:p-10 rounded-2xl border border-[#D8E6FA] bg-white shadow-[0_14px_40px_rgba(53,99,255,0.07)] relative"
          >
            <div className="flex items-center justify-between pb-6 mb-8 border-b border-[#EFF6FF] text-xs font-mono">
              <span className="text-slate-500 font-bold uppercase">
                {t('Stack Effectiveness Index', 'مؤشر فاعلية التقنيات')}
              </span>
              <span className="text-[#3563FF] font-bold">100pt SCALE</span>
            </div>

            <div className="h-64 sm:h-72 flex items-end justify-between gap-3 sm:gap-6 px-2 sm:px-6 pb-2">
              {metrics.map((item, idx) => {
                const isSelected = activeItem === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`${t(item.labelEn, item.labelAr)} (${item.percentage}%)`}
                    onClick={() => setActiveItem(idx)}
                    className="flex-1 flex flex-col items-center h-full justify-end cursor-pointer group bg-transparent border-0 p-0 text-center"
                  >
                    <div className="w-full max-w-[48px] flex-1 flex items-end justify-center">
                      <div
                        className="w-full flex items-end"
                        style={{ height: `${item.percentage}%` }}
                      >
                        <motion.div
                          initial={prefersReducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
                          whileInView={{ scaleY: 1 }}
                          viewport={{ once: true, amount: 0.25 }}
                          transition={{
                            duration: 0.5,
                            delay: idx * 0.05,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          style={{
                            transformOrigin: 'bottom',
                            background: isSelected
                              ? 'linear-gradient(to top, #3563FF, #38BDF8)'
                              : 'linear-gradient(to top, rgba(148, 163, 184, 0.25), rgba(148, 163, 184, 0.5))',
                          }}
                          className={`w-full h-full rounded-full transition-[transform,opacity,box-shadow] duration-200 relative flex items-start justify-center pt-2 ${
                            isSelected
                              ? 'ring-4 ring-[#0EA5E9]/30 shadow-lg shadow-[#3563FF]/30 opacity-100'
                              : 'opacity-75 group-hover:opacity-100'
                          }`}
                        >
                          <span className="w-3.5 h-3.5 rounded-full bg-white shadow-sm block" />
                        </motion.div>
                      </div>
                    </div>

                    <span className="text-[10px] sm:text-xs font-mono text-slate-500 mt-4 truncate max-w-[60px] text-center group-hover:text-[#3563FF] transition-colors">
                      {item.labelEn.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 divide-y divide-[#D8E6FA] border-y border-[#D8E6FA]"
          >
            {metrics.map((item, idx) => {
              const isSelected = activeItem === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveItem(idx)}
                  className={`w-full text-start py-5 transition-all cursor-pointer flex items-start gap-4 ${
                    isSelected
                      ? 'bg-white/95 px-4 -mx-4 rounded-xl shadow-sm'
                      : 'hover:bg-white/50'
                  }`}
                >
                  <span className="text-sm font-mono font-bold text-[#3563FF] shrink-0 mt-0.5">
                    {item.number}
                  </span>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className={`text-lg font-bold transition-colors ${isSelected ? 'text-[#3563FF]' : 'text-[#08090D]'}`}>
                        {t(item.labelEn, item.labelAr)}
                      </h4>
                      <span className="text-xs font-mono font-bold text-slate-500">
                        {item.percentage}%
                      </span>
                    </div>

                    <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {t(item.summaryEn, item.summaryAr)}
                    </p>
                  </div>
                </button>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
