'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

export function CosmicCta() {
  const { t } = useApp();
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className="relative w-full overflow-hidden bg-[#DCEBFF] select-none py-24 sm:py-32 lg:py-44 flex flex-col items-center justify-center transition-colors"
      style={{
        backgroundImage:
          'radial-gradient(circle at 15% 15%, rgba(255,255,255,0.75) 0%, transparent 45%), radial-gradient(circle at 85% 85%, rgba(56,189,248,0.28) 0%, transparent 48%), linear-gradient(45deg, #CBE2FF 0%, #DCEBFF 50%, #EDF5FF 100%)',
      }}
    >
      {/* Full-Screen Expanding Pure White Circle (Hover Layer) */}
      {!prefersReducedMotion && (
        <motion.div
          initial={false}
          animate={{
            scale: isHovered ? 1 : 0,
            opacity: isHovered ? 1 : 0,
          }}
          transition={{
            duration: 0.72,
            ease: [0.16, 1, 0.3, 1],
          }}
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220vw] h-[220vw] max-w-[2600px] max-h-[2600px] rounded-full bg-white pointer-events-none origin-center z-[1] ${
            isHovered ? 'will-change-transform' : ''
          }`}
        />
      )}

      {/* Interactive Content Zone */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 flex flex-col items-center justify-center">
        <Link
          href="/get-started"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative z-10 flex flex-col items-center justify-center text-center cursor-pointer group py-8 px-6 sm:px-12"
          aria-label="Start a project - Let's talk"
        >
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[34px] font-medium tracking-tight text-[#08090D] mb-5 sm:mb-8 transition-colors duration-300">
            {t('Got a project in mind?', 'هل لديك مشروع في بالك؟')}
          </h2>

          <div className="relative mb-5 sm:mb-8 px-7 sm:px-12 md:px-16 py-2 sm:py-3 rounded-[999px] border-2 border-[#3563FF] bg-white/45 group-hover:bg-[#EFF6FF] group-hover:scale-105 active:scale-95 transition-all duration-300 -rotate-1 flex items-center justify-center shadow-[0_10px_30px_rgba(53,99,255,0.12)]">
            <span className="font-special text-4xl sm:text-6xl md:text-7xl lg:text-[80px] text-[#08090D] group-hover:text-[#3563FF] tracking-normal leading-none transition-colors">
              {t("Let's talk", 'دعنا نتحدث')}
            </span>
          </div>

          <div className="relative h-7 flex items-center justify-center overflow-visible">
            <AnimatePresence mode="wait" initial={false}>
              {!isHovered ? (
                <motion.div
                  key="start-project"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-1.5 text-xs sm:text-sm md:text-base font-normal tracking-wide text-[#08090D] lowercase"
                >
                  <span>{t('start', 'ابدأ')}</span>
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white text-[#3563FF] font-bold text-[11px] shadow-sm shrink-0 border border-[#CFE0FA]">
                    {t('a', 'الـ')}
                  </span>
                  <span>{t('project', 'مشروع')}</span>
                </motion.div>
              ) : (
                <motion.div
                  key="lets-do-it"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="text-xs sm:text-sm md:text-base font-semibold text-[#3563FF] tracking-wide"
                >
                  {t("let's do it!", 'يلا نبدأ معاً!')}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Link>
      </div>
    </section>
  );
}
