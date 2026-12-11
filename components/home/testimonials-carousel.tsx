'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/app-context';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

export function TestimonialsCarousel() {
  const { t, isRtl } = useApp();
  const [current, setCurrent] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const testimonials = [
    {
      quoteEn: 'SONDEV re-architected our institutional financial terminal from the ground up. Cold starts dropped from 3.4 seconds to 380 milliseconds, and client board presentations now load instantaneously.',
      quoteAr: 'أعادت سون ديف هندسة منصتنا المالية الاستثمارية بالكامل. انخفض زمن التحميل من 3.4 ثانية إلى 380 جزء من الثانية، وأصبحت تقارير مجالس الإدارة تعمل لحظياً.',
      author: 'Julian Peterson',
      roleEn: 'Chief Technology Officer, Quantum Capital',
      roleAr: 'الرئيس التنفيذي للتقنية، كوانتوم كابيتال',
      metric: '0.38s Load Speed',
      index: '01',
    },
    {
      quoteEn: 'The headless e-commerce storefront delivered for Archipelago transformed our digital sales. Our mobile checkout conversion increased by 42% within the first 60 days post-launch.',
      quoteAr: 'المتجر الإلكتروني الحديث الذي طورته سون ديف لأرخبيل ضاعف مبيعاتنا الرقمية بنسبة 42% في أول شهرين بفضل سرعة الشراء الاستثنائية.',
      author: 'Elena Rossi',
      roleEn: 'Head of Digital Commerce, Archipelago Group',
      roleAr: 'مديرة التجارة الرقمية، مجموعة أرخبيل',
      metric: '+42% Conversion Lift',
      index: '02',
    },
    {
      quoteEn: 'Their Swiss typographic discipline and strict TypeScript architecture eliminated all UI regressions. A digital agency that actually understands deep systems engineering.',
      quoteAr: 'دقتهم الطباعية السويسرية ومعمارية TypeScript الصارمة قضت تماماً على الأخطاء البرمجية. استوديو يفهم بعمق هندسة الأنظمة المعقدة.',
      author: 'Marc Vance',
      roleEn: 'VP of Engineering, Aether Systems Inc',
      roleAr: 'نائب رئيس الهندسة البرمجية، أنظمة إيثر',
      metric: '99.99% Uptime',
      index: '03',
    },
    {
      quoteEn: 'Transparent sprint governance, zero hidden charges, and total code repository ownership upon launch. The standard of work is international grade.',
      quoteAr: 'إدارة واضحة للمراحل، بدون أي رسوم خفية، وتسليم كامل لملكية الكود المصدري. جودة عمل تضاهي أكبر الشركات العالمية.',
      author: 'Sarah Al-Mansoor',
      roleEn: 'Founder & CEO, Velocity Ventures Dubai',
      roleAr: 'المؤسسة والرئيسة التنفيذية، فلوستي فنتشرز دبي',
      metric: 'Delivered in 4 Weeks',
      index: '04',
    },
  ];

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const activeItem = testimonials[current];

  return (
    <section id="testimonials" className="py-20 lg:py-28 w-full bg-[#F5F9FF] text-[#08090D] border-b border-[#D8E6FA] relative overflow-hidden">
      <div className="w-full max-w-none mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10 text-start">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#3563FF]">
              {t('08 / CLIENT ENDORSEMENTS', '08 / شهادات وشركاء النجاح')}
            </div>

            <h2 className="font-heading text-3xl sm:text-5xl font-black text-[#08090D] tracking-tight leading-[1.08]">
              {t('Engineered for Teams That', 'صُممت للشركات التي')}{' '}
              <span className="text-[#3563FF] underline decoration-[#38BDF8]/60 decoration-4 underline-offset-8">
                {t('Demand Excellence', 'تبحث عن الريادة')}
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
              {t(
                'Hear directly from CTOs, product leaders, and enterprise founders who chose SONDEV to engineer their core digital presence.',
                'استمع مباشرة لآراء الرؤساء التنفيذيين ومديري التقنية الذين اختاروا سون ديف لتطوير منصاتهم الرقمية الحيوية.'
              )}
            </p>

            <div className="flex items-center gap-4 pt-4">
              <button
                type="button"
                onClick={handlePrev}
                className="w-12 h-12 rounded-xl border border-[#CFE0FA] bg-white hover:bg-[#EFF6FF] flex items-center justify-center text-[#08090D] font-mono text-lg font-bold transition-colors shadow-sm cursor-pointer"
                aria-label={t('Previous Testimonial', 'الشهادة السابقة')}
              >
                {isRtl ? '→' : '←'}
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="w-12 h-12 rounded-xl border border-[#08090D] bg-[#08090D] hover:bg-[#3563FF] hover:border-[#3563FF] flex items-center justify-center text-white font-mono text-lg font-bold transition-colors shadow-md cursor-pointer"
                aria-label={t('Next Testimonial', 'الشهادة التالية')}
              >
                {isRtl ? '←' : '→'}
              </button>

              <div className="flex items-center gap-2 ms-4 text-xs font-mono">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrent(idx)}
                    className={`transition-colors font-bold px-2 py-1 rounded cursor-pointer ${
                      current === idx
                        ? 'text-[#3563FF] bg-white border border-[#CFE0FA] shadow-sm'
                        : 'text-slate-400 hover:text-[#08090D]'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.22 }}
                className="p-8 sm:p-12 rounded-2xl border border-[#D8E6FA] bg-white shadow-[0_16px_44px_rgba(53,99,255,0.08)] space-y-6 relative"
              >
                <div className="flex items-center justify-between border-b border-[#EFF6FF] pb-4">
                  <span className="font-mono text-2xl sm:text-3xl font-black text-[#3563FF]">
                    {activeItem.index} / 0{testimonials.length}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#3563FF] uppercase tracking-wider">
                    {activeItem.metric}
                  </span>
                </div>

                <blockquote className="font-heading text-lg sm:text-2xl font-bold text-[#08090D] leading-relaxed">
                  &ldquo;{t(activeItem.quoteEn, activeItem.quoteAr)}&rdquo;
                </blockquote>

                <div className="pt-6 border-t border-[#EFF6FF] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-base font-bold text-[#08090D]">{activeItem.author}</div>
                    <div className="text-xs font-mono text-slate-500">
                      {t(activeItem.roleEn, activeItem.roleAr)}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
