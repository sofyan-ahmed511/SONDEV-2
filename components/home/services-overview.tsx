'use client';

import React, { useState, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { PRIMARY_NAV_SERVICES } from '@/lib/navigation';
import { servicesData } from '@/lib/data';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ServiceArchitectureVisual } from '@/components/ui/service-architecture-visual';

const STAGE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ServicesOverview() {
  const { t, isRtl } = useApp();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const alignedServices = useMemo(() => {
    const detailsBySlug = new Map(servicesData.map((s) => [s.slug, s]));
    return PRIMARY_NAV_SERVICES.map((navService) => {
      const detail = detailsBySlug.get(navService.slug);
      return {
        nav: navService,
        timeline: detail?.timeline ?? 'Custom Timeline',
        taglineEn: detail?.taglineEn ?? navService.descriptionEn,
        taglineAr: detail?.taglineAr ?? navService.descriptionAr,
        deliverablesEn: detail?.deliverablesEn.slice(0, 4) ?? navService.subcategories.map((s) => s.labelEn),
        deliverablesAr: detail?.deliverablesAr.slice(0, 4) ?? navService.subcategories.map((s) => s.labelAr),
        technologies: detail?.technologies.slice(0, 5) ?? [],
      };
    });
  }, []);

  const total = alignedServices.length;
  const activeItem = alignedServices[activeIndex];

  const selectIndex = useCallback(
    (nextIdx: number) => {
      if (nextIdx === activeIndex) return;
      setDirection(nextIdx > activeIndex ? 1 : -1);
      setActiveIndex(nextIdx);
    },
    [activeIndex]
  );

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleKeyNavigation = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (isRtl) handlePrev();
      else handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (isRtl) handleNext();
      else handlePrev();
    }
  };

  const slideDir = (isRtl ? -1 : 1) * direction;

  return (
    <section
      id="services-showcase"
      className="py-20 lg:py-28 w-full bg-[#F5F9FF] text-[#08090D] border-b border-[#D8E6FA] relative overflow-x-clip"
    >
      <div className="w-full max-w-none mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 sm:mb-12">
          <div className="max-w-3xl text-start">
            <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#3563FF] mb-3.5">
              <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#0EA5E9] inline-block shrink-0" />
              <span>{t('07 Core Engineering Disciplines', '07 تخصصات هندسية أساسية')}</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-black text-[#08090D] tracking-tight leading-[1.08] [text-wrap:balance]">
              {t('Focused digital capabilities built for', 'خدمات برمجية متخصصة صُممت')}{' '}
              <span className="text-[#3563FF]">
                {t('Production Scale.', 'للأداء والنمو الحقيقي.')}
              </span>
            </h2>

            <p className="mt-4 text-sm sm:text-base lg:text-[17px] text-slate-600 leading-relaxed max-w-2xl">
              {t(
                'Every capability in our studio—from custom websites and mobile apps to cloud hosting, dashboards, CRM, and SaaS architecture—follows clean, template-free engineering.',
                'نفس الباقة الهندسية الدقيقة التي تراها في قائمة الخدمات: مواقع مخصصة، تطبيقات هواتف، استضافة، نطاقات، لوحات تحكم، أنظمة CRM، ومنصات SaaS سحابية.'
              )}
            </p>
          </div>

          {/* Crisp Index Counter + Signature Slide-Fill Carousel Navigation Controls */}
          <div className="flex items-center gap-4 self-start lg:self-end shrink-0">
            <div className="font-mono tabular-nums text-xs sm:text-sm font-bold text-slate-500 px-3.5 py-2 rounded-xl bg-white border border-[#D8E6FA]">
              <span className="text-[#3563FF]">{activeItem.nav.number}</span>
              <span className="mx-1.5 text-slate-300">/</span>
              <span>0{total}</span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t('Previous service', 'الخدمة السابقة')}
                className="group relative overflow-hidden h-11 px-4 rounded-xl bg-white border border-[#CFE0FA] text-xs font-mono font-bold text-[#08090D] hover:border-[#3563FF] hover:text-white transition-colors duration-200 cursor-pointer active:scale-[0.97]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#08090D] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
                <span className="relative z-10 flex items-center gap-1.5">
                  <span aria-hidden="true">{isRtl ? '→' : '←'}</span>
                  <span>{t('Prev', 'السابق')}</span>
                </span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label={t('Next service', 'الخدمة التالية')}
                className="group relative overflow-hidden h-11 px-5 rounded-xl bg-[#3563FF] text-xs font-mono font-bold text-white shadow-[0_8px_20px_rgba(53,99,255,0.24)] hover:shadow-[0_12px_26px_rgba(53,99,255,0.38)] transition-shadow duration-200 cursor-pointer active:scale-[0.97]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#08090D] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
                <span className="relative z-10 flex items-center gap-1.5">
                  <span>{t('Next', 'التالي')}</span>
                  <span aria-hidden="true">{isRtl ? '←' : '→'}</span>
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Interactive 7-Card Horizontal Carousel Rail (Icon-Free, Fast Compositor Hover) */}
        <div
          role="tablist"
          aria-label={t('SONDEV Core Services', 'خدمات سون ديف الأساسية')}
          onKeyDown={handleKeyNavigation}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5 sm:gap-3 mb-6"
        >
          {alignedServices.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.nav.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectIndex(idx)}
                className={`group relative text-start p-3.5 sm:p-4 rounded-2xl border transition-[transform,border-color,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3563FF]/50 ${
                  isSelected
                    ? 'bg-[#08090D] border-[#08090D] text-white shadow-[0_12px_28px_rgba(8,9,13,0.16)] -translate-y-0.5'
                    : 'bg-white border-[#D8E6FA] text-[#08090D] hover:border-[#3563FF]/65 hover:-translate-y-0.5'
                }`}
              >
                {/* Top Active Architectural Accent Bar */}
                <span
                  aria-hidden="true"
                  className={`absolute top-0 inset-x-4 h-[2px] rounded-full transition-transform duration-200 ${
                    isSelected
                      ? 'bg-[#3563FF] scale-x-100'
                      : 'bg-[#3563FF]/60 scale-x-0 group-hover:scale-x-100'
                  }`}
                />

                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`font-mono tabular-nums text-[11px] font-bold transition-colors ${
                      isSelected ? 'text-[#0EA5E9]' : 'text-[#3563FF]'
                    }`}
                  >
                    {item.nav.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`w-1.5 h-1.5 rotate-45 transition-all duration-200 ${
                      isSelected ? 'bg-[#3563FF] scale-100' : 'bg-slate-300 scale-75 group-hover:bg-[#3563FF]'
                    }`}
                  />
                </div>

                <div
                  className={`text-xs sm:text-[13px] font-bold leading-snug line-clamp-2 ${
                    isSelected ? 'text-white' : 'text-[#08090D] group-hover:text-[#3563FF] transition-colors'
                  }`}
                >
                  {t(item.nav.titleEn, item.nav.titleAr)}
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Architectural Spotlight Carousel Stage */}
        <div className="relative rounded-[24px] border border-[#D8E6FA] bg-white shadow-[0_16px_44px_rgba(8,9,13,0.06)] overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeItem.nav.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: slideDir * 24 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: slideDir * -24 }
              }
              transition={{ duration: 0.24, ease: STAGE_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* LEFT SIDE (7 Cols) — Clean Editorial Specification & Deliverables */}
              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between text-start">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-200/80">
                    <div className="flex items-center gap-3 text-xs font-mono">
                      <span className="font-bold text-[#0EA5E9] tabular-nums">
                        {activeItem.nav.number}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="font-semibold text-[#3563FF] uppercase tracking-wider">
                        {t('Engineering Scope', 'النطاق الهندسي')}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="text-slate-500 tabular-nums">{activeItem.timeline}</span>
                    </div>

                    <span className="font-mono tabular-nums text-[11px] font-semibold text-slate-400">
                      {t('SONDEV Core', 'خدمات سون ديف')}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-black text-[#08090D] tracking-tight leading-tight">
                    {t(activeItem.nav.titleEn, activeItem.nav.titleAr)}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-base font-semibold text-[#3563FF]">
                    {t(activeItem.taglineEn, activeItem.taglineAr)}
                  </p>

                  <p className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-2xl">
                    {t(activeItem.nav.descriptionEn, activeItem.nav.descriptionAr)}
                  </p>

                  {/* Numbered Key Deliverables Grid (Zero Icons) */}
                  <div className="mt-7 pt-5 border-t border-slate-200/75">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-slate-500 mb-3.5">
                      {t('Key Deliverables & Outcomes', 'أهم المخرجات المعتمدة')}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeItem.deliverablesEn.map((delivEn, dIdx) => (
                        <div
                          key={dIdx}
                          className="flex items-baseline gap-3 py-2.5 px-3.5 rounded-xl bg-[#F7FAFF] border border-[#E2ECFE] text-xs font-medium text-[#08090D]"
                        >
                          <span className="font-mono tabular-nums text-[11px] font-bold text-[#3563FF] shrink-0">
                            0{dIdx + 1}
                          </span>
                          <span className="truncate">
                            {t(delivEn, activeItem.deliverablesAr[dIdx] || delivEn)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tech Stack & Signature Hover CTAs */}
                <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="text-[11px] font-mono text-slate-500 leading-relaxed">
                    {activeItem.technologies.join(' · ')}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <Link
                      href={`/services/${activeItem.nav.slug}`}
                      className="group relative overflow-hidden inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#3563FF] text-white text-xs sm:text-sm font-bold shadow-[0_10px_24px_rgba(53,99,255,0.28)] hover:shadow-[0_14px_30px_rgba(53,99,255,0.4)] transition-shadow duration-200 active:scale-[0.98]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-[#08090D] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      />
                      <span className="relative z-10">{t('Explore Specification', 'استعراض التفاصيل')}</span>
                      <span
                        aria-hidden="true"
                        className="relative z-10 inline-block transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                      >
                        {isRtl ? '←' : '→'}
                      </span>
                    </Link>

                    <Link
                      href={`/contact?service=${activeItem.nav.slug}`}
                      className="group relative inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#CFE0FA] bg-white hover:border-[#3563FF] text-xs sm:text-sm font-semibold text-[#08090D] hover:text-[#3563FF] transition-colors duration-200"
                    >
                      <span>{t('Request Scope', 'اطلب خطة عمل')}</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE (5 Cols) — Signature #08090D Dark Architectural Preview Panel */}
              <div className="lg:col-span-5 bg-[#08090D] text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden border-t lg:border-t-0 lg:border-s border-white/10">
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern id="servicesStageGrid" width="28" height="28" patternUnits="userSpaceOnUse">
                      <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(53, 99, 255, 0.24)" strokeWidth="0.6" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#servicesStageGrid)" />
                </svg>

                <div className="relative z-10 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-400 uppercase tracking-[0.16em]">
                    {t('System Architecture', 'البنية الهندسية')}
                  </span>
                  <span className="flex items-center gap-1.5 text-slate-300 tabular-nums">
                    <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#0EA5E9] inline-block" />
                    {activeItem.nav.number}
                  </span>
                </div>

                {/* Technical Wireframe Visual Stage */}
                <div className="relative z-10 my-5 h-[190px] sm:h-[210px] w-full rounded-2xl bg-[#0D1119] border border-white/10 p-3 flex items-center justify-center">
                  <ServiceArchitectureVisual serviceId={activeItem.nav.id} />
                </div>

                {/* Interactive Subcategories Directory (Aligned with Mega Menu, Zero Icons) */}
                <div className="relative z-10 space-y-2.5 text-start">
                  <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-slate-400">
                    {t('Included Tracks', 'المسارات الفرعية')}
                  </div>

                  <div className="divide-y divide-white/10 border-t border-white/10">
                    {activeItem.nav.subcategories.map((sub, sIdx) => (
                      <Link
                        key={sub.id}
                        href={sub.href}
                        className="group flex items-center justify-between py-2 text-xs text-slate-300 hover:text-white transition-colors"
                      >
                        <span className="flex items-baseline gap-2.5">
                          <span className="font-mono tabular-nums text-[10px] text-[#3563FF] group-hover:text-[#0EA5E9] transition-colors">
                            0{sIdx + 1}
                          </span>
                          <span className="font-medium group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform duration-200">
                            {t(sub.labelEn, sub.labelAr)}
                          </span>
                        </span>
                        <span aria-hidden="true" className="text-[11px] font-mono text-slate-500 group-hover:text-[#3563FF] transition-colors">
                          {isRtl ? '←' : '→'}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Progress & Directory Link */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-2">
            {alignedServices.map((item, dotIdx) => (
              <button
                key={item.nav.id}
                type="button"
                onClick={() => selectIndex(dotIdx)}
                aria-label={`${t('Select', 'اختيار')} ${t(item.nav.titleEn, item.nav.titleAr)}`}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-200 cursor-pointer ${
                  dotIdx === activeIndex
                    ? 'w-8 bg-[#3563FF]'
                    : 'w-2 bg-[#CBD5E1] hover:bg-[#3563FF]/50'
                }`}
              />
            ))}
          </div>

          <Link
            href="/services"
            className="group inline-flex items-center gap-2 font-bold text-[#08090D] hover:text-[#3563FF] transition-colors"
          >
            <span>{t('View All Services Directory', 'عرض دليل الخدمات الكامل')}</span>
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
              {isRtl ? '←' : '→'}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
