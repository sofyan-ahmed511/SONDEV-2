'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { motion, useInView, useReducedMotion } from 'motion/react';

interface AnimatedCounterProps {
  target: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

function formatCounterValue(val: number, decimals: number): string {
  return decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
}

function AnimatedCounter({
  target,
  duration = 1.45,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
}: AnimatedCounterProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const prefersReducedMotion = Boolean(useReducedMotion());
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = valueRef.current;
    if (!el) return;

    if (prefersReducedMotion) {
      el.textContent = formatCounterValue(target, decimals);
      return;
    }

    if (!isInView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    let startTime: number | null = null;
    let animationFrameId = 0;

    const easeOutExpo = (x: number): number =>
      x >= 1 ? 1 : 1 - Math.pow(2, -10 * x);

    const animateCount = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = (timestamp - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const currentVal = easeOutExpo(progress) * target;

      el.textContent = formatCounterValue(currentVal, decimals);

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(animateCount);
      } else {
        el.textContent = formatCounterValue(target, decimals);
      }
    };

    el.textContent = formatCounterValue(0, decimals);
    animationFrameId = window.requestAnimationFrame(animateCount);

    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [isInView, target, duration, decimals, prefersReducedMotion]);

  return (
    <span
      ref={containerRef}
      aria-label={`${prefix}${formatCounterValue(target, decimals)}${suffix}`}
      className={`tabular-nums inline-flex items-baseline ${className}`}
    >
      {prefix}
      <span ref={valueRef}>{formatCounterValue(target, decimals)}</span>
      {suffix}
    </span>
  );
}

export function NumbersSuccess() {
  const { t, isRtl } = useApp();
  const prefersReducedMotion = useReducedMotion();
  const arrowChar = isRtl ? '←' : '→';

  const servicesPillars = [
    {
      num: '01',
      titleEn: 'UI/UX Design',
      titleAr: 'تصميم تجربة وواجهة المستخدم',
      descEn: 'Intuitive, high-contrast interfaces engineered to clarify value and multiply conversion rates.',
      descAr: 'واجهات بصرية راقية وتفاعلية صُممت لجذب انتباه العملاء ومضاعفة معدلات الشراء.',
      accentColor: '#3563FF',
      link: '/services/ui-ux-design',
      metaEn: 'Interactive Prototyping',
      metaAr: 'النمذجة التفاعلية',
    },
    {
      num: '02',
      titleEn: 'Performance Optimization',
      titleAr: 'تحسين الأداء والسرعة الفائقة',
      descEn: 'Sub-second digital builds tuned for Core Web Vitals, technical SEO authority, and fluid interaction.',
      descAr: 'منصات ومواقع فائقة السرعة مهيأة لمعايير محركات البحث وتجربة تصفح فورية.',
      accentColor: '#1D4ED8',
      link: '/services/performance-seo',
      metaEn: 'Core Web Vitals 99+',
      metaAr: 'سرعة استجابة فائقة',
    },
    {
      num: '03',
      titleEn: 'Web Development',
      titleAr: 'تطوير وبرمجة الويب المتكاملة',
      descEn: 'Bespoke Next.js applications and custom software architecture built without fragile themes or bloat.',
      descAr: 'مواقع وتطبيقات سحابية مخصصة بالكامل مبنية بأحدث تقنيات الويب دون أي قوالب.',
      accentColor: '#0EA5E9',
      link: '/services/custom-websites',
      metaEn: 'Next.js 15 App Router',
      metaAr: 'معمارية Next.js الحديثة',
    },
  ];

  return (
    <section
      className="py-20 lg:py-28 w-full bg-[#F5F9FF] text-[#08090D] border-b border-[#D8E6FA] relative overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(circle at 12% 28%, rgba(14,165,233,0.09) 0%, transparent 45%), radial-gradient(circle at 88% 82%, rgba(53,99,255,0.08) 0%, transparent 45%)',
      }}
    >
      <div className="w-full max-w-none mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10">
        {/* Top 3 Numbered Pillars (Zero Icons) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-24">
          {servicesPillars.map((pillar, idx) => (
            <motion.div
              key={pillar.num}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 sm:p-10 rounded-2xl border border-[#D8E6FA] bg-white hover:border-[#3563FF]/60 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group shadow-[0_10px_30px_rgba(53,99,255,0.05)] hover:shadow-[0_18px_44px_rgba(53,99,255,0.12)] relative overflow-hidden"
            >
              <div
                className="absolute inset-x-0 top-0 h-[3px] opacity-80 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: pillar.accentColor }}
              />

              <div>
                <div className="flex items-baseline justify-between gap-4 mb-8">
                  <span
                    className="font-mono text-4xl sm:text-5xl font-black tracking-tight leading-none select-none transition-transform duration-300 group-hover:translate-x-0.5"
                    style={{ color: pillar.accentColor }}
                  >
                    {pillar.num}
                  </span>

                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    {t(pillar.metaEn, pillar.metaAr)}
                  </span>
                </div>

                <h3 className="font-heading text-2xl font-bold text-[#08090D] mb-3 group-hover:text-[#3563FF] transition-colors">
                  {t(pillar.titleEn, pillar.titleAr)}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {t(pillar.descEn, pillar.descAr)}
                </p>
              </div>

              <div className="pt-4 border-t border-[#EFF6FF]">
                <Link
                  href={pillar.link}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#08090D] hover:text-[#3563FF] transition-colors group/link"
                >
                  <span>{t('View Details', 'تفاصيل الخدمة')}</span>
                  <span className="font-mono text-[#3563FF] transition-transform duration-200 group-hover/link:translate-x-1 rtl:group-hover/link:-translate-x-1">
                    {arrowChar}
                  </span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6 text-start"
          >
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#3563FF]">
              {t('01 / MEASURABLE OUTCOMES', '01 / مؤشرات النجاح')}
            </div>

            <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-black text-[#08090D] tracking-tight leading-[1.08]">
              {t('The', 'أرقام')}{' '}
              <span className="font-special text-[#3563FF] underline decoration-[#38BDF8]/60 decoration-4 underline-offset-8">
                {t('Numbers', 'النجاح')}
              </span>{' '}
              {t('Behind Our Success', 'التي تميز استوديونا')}
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {t(
                "We don't just build digital products, we create experiences that convert, engage, and scale. Our track record speaks for itself, with measurable outcomes that have helped brands across industries achieve their ambitious growth goals.",
                'نحن لا نكتفي ببرمجة المواقع، بل نبني تجارب رقمية تزيد من المبيعات وتدعم التوسع. سجل إنجازاتنا يتحدث عن نفسه، بنتائج حقيقية ملموسة ساعدت الشركات الرائدة على تحقيق أهدافها بتميز.'
              )}
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-4">
              <Link
                href="/work"
                className="px-7 py-3.5 rounded-xl bg-[#08090D] hover:bg-[#3563FF] text-white font-bold text-sm shadow-[0_10px_28px_rgba(8,9,13,0.18)] transition-colors duration-200 inline-flex items-center gap-2"
              >
                <span>{t('See Our Work', 'استكشف أعمالنا')}</span>
                <span className="font-mono">{arrowChar}</span>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-[#3563FF] transition-colors py-2 group/about"
              >
                <span>{t('Read client testimonials', 'آراء شركائنا')}</span>
                <span className="font-mono text-[#3563FF] transition-transform duration-200 group-hover/about:translate-x-1 rtl:group-hover/about:-translate-x-1">
                  {arrowChar}
                </span>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6"
          >
            {/* Spotlight Blue Tile */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#0EA5E9] to-[#3563FF] text-white shadow-[0_16px_42px_rgba(53,99,255,0.28)] flex flex-col justify-between min-h-[220px] hover:-translate-y-1 transition-transform duration-200">
              <div className="flex items-start justify-between">
                <AnimatedCounter
                  target={95}
                  duration={1.5}
                  suffix="%"
                  className="text-5xl sm:text-6xl font-black font-mono tracking-tight"
                />
                <span className="font-mono text-xs font-bold text-white/75">01</span>
              </div>
              <div className="space-y-1">
                <div className="text-base font-bold text-white">
                  {t('Client Retention Rate', 'نسبة استمرار ورضا العملاء')}
                </div>
                <div className="text-xs text-sky-50 leading-relaxed">
                  {t(
                    'Our clients stick around because we deliver results, not just designs. Long-term partnerships built on trust.',
                    'عملاؤنا يثقون في استمراريتنا لأننا نحقق نتائج ملموسة. شراكات طويلة الأمد مبنية على النجاح.'
                  )}
                </div>
              </div>
            </div>

            {/* Tile 2 */}
            <div className="p-8 rounded-2xl border border-[#D8E6FA] bg-white text-[#08090D] flex flex-col justify-between min-h-[220px] shadow-[0_12px_32px_rgba(53,99,255,0.06)] hover:-translate-y-1 transition-transform duration-200">
              <div className="flex items-start justify-between">
                <AnimatedCounter
                  target={200}
                  duration={1.6}
                  prefix="+"
                  className="text-5xl sm:text-6xl font-black font-mono tracking-tight text-[#08090D]"
                />
                <span className="font-mono text-xs font-bold text-slate-400">02</span>
              </div>
              <div className="space-y-1">
                <div className="text-base font-bold text-[#08090D]">
                  {t('Projects Delivered', 'مشروعاً ناجحاً تم تسليمه')}
                </div>
                <div className="text-xs text-slate-600 leading-relaxed">
                  {t(
                    'From MVP launches to full-scale digital transformations, bringing client visions to life.',
                    'من إطلاق المشاريع الريادية إلى التحولات الرقمية الشاملة لكبرى المؤسسات.'
                  )}
                </div>
              </div>
            </div>

            {/* Tile 3 */}
            <div className="p-8 rounded-2xl border border-[#D8E6FA] bg-white text-[#08090D] flex flex-col justify-between min-h-[220px] shadow-[0_12px_32px_rgba(53,99,255,0.06)] hover:-translate-y-1 transition-transform duration-200">
              <div className="flex items-start justify-between">
                <AnimatedCounter
                  target={3.2}
                  decimals={1}
                  duration={1.7}
                  prefix="+"
                  suffix={isRtl ? ' مليون' : 'M'}
                  className="text-5xl sm:text-6xl font-black font-mono tracking-tight text-[#08090D]"
                />
                <span className="font-mono text-xs font-bold text-slate-400">03</span>
              </div>
              <div className="space-y-1">
                <div className="text-base font-bold text-[#08090D]">
                  {t('Users Reached', 'مستخدم نشط حول العالم')}
                </div>
                <div className="text-xs text-slate-600 leading-relaxed">
                  {t(
                    "The digital products we've built collectively serve millions of active users daily.",
                    'المنصات التي بنيناها تخدم ملايين المستخدمين يومياً بتجربة استخدام انسيابية ومريحة.'
                  )}
                </div>
              </div>
            </div>

            {/* Tile 4 */}
            <div className="p-8 rounded-2xl border border-[#D8E6FA] bg-white text-[#08090D] flex flex-col justify-between min-h-[220px] shadow-[0_12px_32px_rgba(53,99,255,0.06)] hover:-translate-y-1 transition-transform duration-200">
              <div className="flex items-start justify-between">
                <AnimatedCounter
                  target={40}
                  duration={1.5}
                  suffix="%"
                  className="text-5xl sm:text-6xl font-black font-mono tracking-tight text-[#3563FF]"
                />
                <span className="font-mono text-xs font-bold text-[#3563FF]">04</span>
              </div>
              <div className="space-y-1">
                <div className="text-base font-bold text-[#08090D]">
                  {t('Average Conversion Lift', 'متوسط ارتفاع نسبة المبيعات')}
                </div>
                <div className="text-xs text-slate-600 leading-relaxed">
                  {t(
                    'Through strategic UX improvements and data-driven design, driving measurable business ROI.',
                    'بفضل تحسين مسارات الشراء وهندسة التحويل، نحقق قفزة نوعية في العائد الاستثماري لعملائنا.'
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
