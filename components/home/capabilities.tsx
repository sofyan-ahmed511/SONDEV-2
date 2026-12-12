'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '@/lib/app-context';
import { useInView, useReducedMotion } from 'motion/react';

export function Capabilities() {
  const { t } = useApp();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.05 });
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isTabVisible, setIsTabVisible] = useState(true);

  useEffect(() => {
    const syncVisibility = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => document.removeEventListener('visibilitychange', syncVisibility);
  }, []);

  const isPaused = prefersReducedMotion || !isInView || !isTabVisible;

  const capabilities = [
    { num: '01', en: 'Digital Strategy', ar: 'الاستراتيجية الرقمية' },
    { num: '02', en: 'UI/UX Design', ar: 'تصميم تجربة المستخدم' },
    { num: '03', en: 'Frontend Engineering', ar: 'الهندسة الأمامية' },
    { num: '04', en: 'Full-Stack Development', ar: 'تطوير الويب المتكامل' },
    { num: '05', en: 'Performance Optimization', ar: 'تحسين الأداء والسرعة' },
    { num: '06', en: 'Technical SEO', ar: 'السيو التقني والأرشفة' },
    { num: '07', en: 'Headless Commerce', ar: 'التجارة الإلكترونية المعاصرة' },
    { num: '08', en: 'Micro-Interactions', ar: 'الأنيميشن والتفاعلات الحية' },
  ];

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="py-5 border-y border-[#D8E6FA] bg-[#ECF3FF]/90 text-[#08090D] overflow-hidden select-none scroll-mt-20"
    >
      <div className="relative w-full flex overflow-x-hidden">
        <div
          className={`animate-marquee motion-reduce:animate-none flex items-center gap-8 text-xs sm:text-sm font-mono tracking-wider uppercase shrink-0 ${
            isPaused ? 'animate-marquee-paused' : 'will-change-transform'
          }`}
        >
          {[...capabilities, ...capabilities, ...capabilities].map((item, index) => (
            <div key={index} className="flex items-center gap-8 shrink-0">
              <span className="inline-flex items-center gap-2.5 text-slate-700 hover:text-[#3563FF] transition-colors cursor-default whitespace-nowrap font-semibold">
                <span className="text-[11px] font-bold text-[#3563FF]">{item.num}</span>
                <span>{t(item.en, item.ar)}</span>
              </span>
              <span className="text-[#3563FF]/50 font-black">/</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
