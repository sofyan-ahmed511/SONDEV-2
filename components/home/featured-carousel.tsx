'use client';

import React, { useState, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { motion, AnimatePresence, useReducedMotion, type PanInfo } from 'motion/react';
import { projectsData } from '@/lib/data';

const SPRING_TRANSITION = {
  type: 'spring' as const,
  stiffness: 360,
  damping: 32,
  mass: 0.85,
};

export function FeaturedCarousel() {
  const { t, isRtl } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const arrowChar = isRtl ? '←' : '→';

  const categories = [
    { id: 'all', labelEn: 'All (10)', labelAr: 'الكل (10)' },
    { id: 'web-app', labelEn: 'SaaS & AI', labelAr: 'الأنظمة والذكاء الاصطناعي' },
    { id: 'ecommerce', labelEn: 'E-Commerce', labelAr: 'المتاجر الفاخرة' },
    { id: 'brand', labelEn: 'Automotive & 3D', labelAr: 'المركبات والتجارب ثلاثية الأبعاد' },
  ];

  const filteredProjects =
    activeCategory === 'all'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  const itemsPerPage = 3;
  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
  const currentProjects = filteredProjects.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const handleNext = useCallback(() => {
    if (totalPages <= 1) return;
    setDirection(1);
    setCurrentPage((prev) => (prev + 1) % totalPages);
  }, [totalPages]);

  const handlePrev = useCallback(() => {
    if (totalPages <= 1) return;
    setDirection(-1);
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  }, [totalPages]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (prefersReducedMotion || totalPages <= 1) return;
    const threshold = 52;
    const velocity = info.velocity.x;
    const offset = info.offset.x;
    if (offset < -threshold || velocity < -420) {
      if (isRtl) handlePrev();
      else handleNext();
    } else if (offset > threshold || velocity > 420) {
      if (isRtl) handleNext();
      else handlePrev();
    }
  };

  const swipeDir = (isRtl ? -1 : 1) * direction;

  return (
    <section className="py-20 lg:py-28 w-full bg-[#F5F9FF] text-[#08090D] border-b border-[#D8E6FA] relative overflow-hidden">
      <div className="w-full max-w-none mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10 text-start">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#3563FF] mb-2">
              {t('05 / FEATURED WORK PORTFOLIO', '05 / معرض المشاريع المختارة')}
            </div>
            <h2 className="font-heading text-3xl sm:text-5xl font-black text-[#08090D] tracking-tight">
              {t('Featured Work', 'أعمال مميزة')}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              {t('Real results for real businesses.', 'نتائج حقيقية لشركات وعلامات طموحة.')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white border border-[#CFE0FA] shadow-sm">
              {categories.map((cat) => {
                const isSelected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setDirection(1);
                      setActiveCategory(cat.id);
                      setCurrentPage(0);
                    }}
                    className={`relative px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-colors duration-150 cursor-pointer ${
                      isSelected ? 'text-white' : 'text-slate-600 hover:text-[#08090D]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="featuredCategoryIndicator"
                        transition={prefersReducedMotion ? { duration: 0.1 } : SPRING_TRANSITION}
                        className="absolute inset-0 rounded-lg bg-[#08090D] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{t(cat.labelEn, cat.labelAr)}</span>
                  </button>
                );
              })}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-xl border border-[#CFE0FA] bg-white hover:bg-[#EFF6FF] active:scale-95 flex items-center justify-center text-[#08090D] font-mono text-base font-bold transition-transform duration-150 shadow-sm cursor-pointer"
                  aria-label={t('Previous Project Page', 'الصفحة السابقة')}
                >
                  {isRtl ? '→' : '←'}
                </button>
                <span className="font-mono text-xs font-bold text-slate-500 tabular-nums px-1.5">
                  0{currentPage + 1}/0{totalPages}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-10 h-10 rounded-xl border border-[#08090D] bg-[#08090D] hover:bg-[#3563FF] hover:border-[#3563FF] active:scale-95 flex items-center justify-center text-white font-mono text-base font-bold transition-all duration-150 shadow-md cursor-pointer"
                  aria-label={t('Next Project Page', 'الصفحة التالية')}
                >
                  {isRtl ? '←' : '→'}
                </button>
              </div>
            )}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${activeCategory}-${currentPage}`}
            drag={prefersReducedMotion || totalPages <= 1 ? false : 'x'}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.14}
            onDragEnd={handleDragEnd}
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, x: swipeDir * 28, scale: 0.985 }
            }
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, x: swipeDir * -24, scale: 0.985 }
            }
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 touch-pan-y cursor-grab active:cursor-grabbing"
          >
            {currentProjects.map((project, idx) => {
              const cardIndex = String(currentPage * itemsPerPage + idx + 1).padStart(2, '0');
              return (
                <motion.div
                  key={project.slug}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.34,
                    delay: idx * 0.055,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group rounded-2xl border border-[#D8E6FA] bg-white overflow-hidden flex flex-col justify-between shadow-[0_12px_32px_rgba(53,99,255,0.06)] hover:border-[#3563FF]/60 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(53,99,255,0.14)] transition-[transform,border-color,box-shadow] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)]"
                >
                  <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#EFF6FF]">
                    <Image
                      src={project.image}
                      alt={project.titleEn}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/75 via-[#08090D]/15 to-transparent" />

                    <div className="absolute top-4 start-4 end-4 flex items-center justify-between z-10">
                      <span className="px-3 py-1 rounded-lg bg-white/95 border border-[#D8E6FA] text-xs font-mono font-bold text-[#08090D]">
                        {cardIndex} · {project.clientEn.split(' ')[0]}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-[#3563FF] text-white text-[11px] font-mono font-bold shadow-md">
                        {project.year}
                      </span>
                    </div>

                    <div className="absolute bottom-4 start-4 z-10">
                      <span className="px-3 py-1.5 rounded-lg bg-white/95 border border-[#D8E6FA] text-xs font-mono font-bold text-[#08090D] shadow-sm">
                        {project.impactMetrics[0]?.value}{' '}
                        {t(project.impactMetrics[0]?.labelEn, project.impactMetrics[0]?.labelAr)}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col justify-between flex-1">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-wider text-[#3563FF] font-bold block mb-2">
                        {t(project.categoryLabelEn, project.categoryLabelAr)}
                      </span>
                      <h3 className="font-heading text-xl font-bold text-[#08090D] group-hover:text-[#3563FF] transition-colors leading-snug">
                        {t(project.titleEn, project.titleAr)}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2">
                        {t(project.challengeEn, project.challengeAr)}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#EFF6FF] flex items-center justify-between gap-3">
                      <span className="text-[11px] font-mono text-slate-500 truncate">
                        {project.techStack.slice(0, 3).join(' · ')}
                      </span>

                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3563FF] hover:text-[#08090D] transition-colors shrink-0"
                      >
                        <span>{t('Case Study', 'التفاصيل')}</span>
                        <span className="font-mono">{arrowChar}</span>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <div className="mt-14 text-center">
          <Link
            href="/work"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-sm bg-[#08090D] hover:bg-[#3563FF] text-white shadow-[0_12px_32px_rgba(8,9,13,0.18)] transition-colors duration-200"
          >
            <span>{t('Explore All 10 Client Case Studies', 'استكشف كامل معرض الـ 10 دراسات حالة')}</span>
            <span className="font-mono">{arrowChar}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
