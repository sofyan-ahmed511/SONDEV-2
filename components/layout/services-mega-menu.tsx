'use client';

import React, { useState, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useMotionValue, useMotionTemplate, useReducedMotion } from 'motion/react';
import { PRIMARY_NAV_SERVICES, type PrimaryNavService } from '@/lib/navigation';
import { ServiceArchitectureVisual } from '@/components/ui/service-architecture-visual';

interface ServicesMegaMenuProps {
  t: (en: string, ar: string) => string;
  isRtl: boolean;
  onNavigate: () => void;
}

const MENU_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ServiceDirectoryRowProps {
  service: PrimaryNavService;
  index: number;
  isActive: boolean;
  isDimmed: boolean;
  isRtl: boolean;
  shouldReduceMotion: boolean;
  t: (en: string, ar: string) => string;
  onActivate: (id: string) => void;
  onNavigate: () => void;
}

function ServiceDirectoryRow({
  service,
  index,
  isActive,
  isDimmed,
  isRtl,
  shouldReduceMotion,
  t,
  onActivate,
  onNavigate,
}: ServiceDirectoryRowProps) {
  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        shouldReduceMotion
          ? { duration: 0.1 }
          : { duration: 0.22, delay: 0.03 + index * 0.02, ease: MENU_EASE }
      }
      className="relative"
    >
      <Link
        href={service.href}
        onMouseEnter={() => onActivate(service.id)}
        onFocus={() => onActivate(service.id)}
        onClick={onNavigate}
        className={`group relative flex items-baseline gap-3 py-2.5 px-1 border-b border-slate-200/75 transition-opacity duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3563FF]/50 focus-visible:rounded-md ${
          isDimmed ? 'opacity-45' : 'opacity-100'
        }`}
      >
        <span
          className={`font-mono tabular-nums text-[11px] font-semibold transition-colors duration-200 shrink-0 ${
            isActive ? 'text-[#3563FF]' : 'text-slate-400'
          }`}
        >
          {service.number}
        </span>

        <span
          className={`min-w-0 flex-1 text-[13.5px] sm:text-[14px] tracking-[-0.015em] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] truncate ${
            isActive
              ? `font-bold text-[#3563FF] ${isRtl ? '-translate-x-1.5' : 'translate-x-1.5'}`
              : 'font-semibold text-[#08090D]'
          }`}
        >
          {t(service.titleEn, service.titleAr)}
        </span>

        {/* Custom Drawn Electric-Blue Architectural Rule + Micro Geometric Marker (CSS, Zero Icons) */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-[-1px] inset-x-0 h-[1.5px] bg-[#3563FF] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isRtl ? 'origin-right' : 'origin-left'
          } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-[-3px] ${
            isRtl ? 'left-0' : 'right-0'
          } w-1.5 h-1.5 rotate-45 bg-[#3563FF] transition-all duration-200 ${
            isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}
        />
      </Link>
    </motion.div>
  );
}

export function ServicesMegaMenu({ t, isRtl, onNavigate }: ServicesMegaMenuProps) {
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const cachedRectRef = React.useRef<{ left: number; top: number } | null>(null);

  const mouseX = useMotionValue(420);
  const mouseY = useMotionValue(180);
  const pointerHighlight = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, rgba(53, 99, 255, 0.055), transparent 72%)`;

  const handlePointerEnter = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (shouldReduceMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      cachedRectRef.current = { left: rect.left, top: rect.top };
    },
    [shouldReduceMotion]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (shouldReduceMotion) return;
      const rect = cachedRectRef.current ?? e.currentTarget.getBoundingClientRect();
      cachedRectRef.current = rect;
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    },
    [mouseX, mouseY, shouldReduceMotion]
  );

  const activeService = PRIMARY_NAV_SERVICES.find((s) => s.id === activeServiceId) ?? null;
  const activeKey = activeService ? activeService.id : 'brand-signature';

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: -8, clipPath: 'inset(0% 0% 100% 0% round 22px)' }
      }
      animate={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 22px)' }
      }
      exit={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: -6, clipPath: 'inset(0% 0% 100% 0% round 22px)' }
      }
      transition={shouldReduceMotion ? { duration: 0.12 } : { duration: 0.22, ease: MENU_EASE }}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onMouseLeave={() => {
        cachedRectRef.current = null;
        setActiveServiceId(null);
      }}
      className="relative w-full max-w-[840px] mx-auto rounded-[22px] bg-white/[0.98] backdrop-blur-md border border-[#D8E6FA] shadow-[0_24px_60px_rgba(8,9,13,0.12),0_4px_18px_rgba(53,99,255,0.08)] p-5 sm:p-6 text-start overflow-hidden max-h-[calc(100vh-6.5rem)] overflow-y-auto"
    >
      {/* Subtle Top Structural Accent Hairline */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-12 h-[2px] bg-gradient-to-r from-transparent via-[#3563FF]/55 to-transparent pointer-events-none"
      />

      {/* Ambient Pointer-Reactive Light Layer */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: pointerHighlight }}
          className="absolute inset-0 pointer-events-none"
        />
      )}

      {/* TRUE 50/50 BALANCED TWO-COLUMN LAYOUT */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-5 sm:gap-6 items-stretch">
        {/* LEFT COLUMN (50%) — SERVICES NAVIGATION DIRECTORY */}
        <div className="flex flex-col justify-between min-w-0">
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-200/80 shrink-0">
            <span className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.16em] text-slate-500">
              {t('Engineering Capabilities', 'الخدمات الهندسية')}
            </span>
            <Link
              href="/services"
              onClick={onNavigate}
              className="text-[11px] font-mono font-semibold text-[#3563FF] hover:text-[#08090D] transition-colors"
            >
              {t('All Services', 'جميع الخدمات')}
            </Link>
          </div>

          <div className="flex-1 flex flex-col justify-between py-1">
            {PRIMARY_NAV_SERVICES.map((service, idx) => (
              <ServiceDirectoryRow
                key={service.id}
                service={service}
                index={idx}
                isActive={activeServiceId === service.id}
                isDimmed={activeServiceId !== null && activeServiceId !== service.id}
                isRtl={isRtl}
                shouldReduceMotion={shouldReduceMotion}
                t={t}
                onActivate={setActiveServiceId}
                onNavigate={onNavigate}
              />
            ))}
          </div>

          <div className="pt-2.5 border-t border-slate-200/80 flex items-center justify-between text-[11px] text-slate-500 shrink-0">
            <span className="font-mono tabular-nums">
              {t('07 Core Disciplines', '07 تخصصات أساسية')}
            </span>
            <Link
              href="/contact"
              onClick={onNavigate}
              className="font-semibold text-[#08090D] hover:text-[#3563FF] transition-colors"
            >
              {t('Request Scope', 'اطلب خطة عمل')}
            </Link>
          </div>
        </div>

        {/* RIGHT COLUMN (50%) — FIXED-GEOMETRY DYNAMIC SERVICE PREVIEW CARD */}
        <div className="min-w-0 h-full rounded-[16px] bg-[#08090D] text-white p-5 flex flex-col justify-between relative overflow-hidden border border-white/10">
          {/* Subtle Architectural Grid Geometry */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern id="sondevPrecisionGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(53, 99, 255, 0.25)" strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#sondevPrecisionGrid)" />
          </svg>

          {/* Controlled Electric Blue Ambient Glow (Zero runtime blur filter) */}
          <div
            aria-hidden="true"
            className="absolute -bottom-12 -end-12 w-48 h-48 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(53,99,255,0.28) 0%, transparent 70%)',
            }}
          />

          {/* 1. Top Identity Bar (Fixed Height) */}
          <div className="relative z-10 h-5 shrink-0 flex items-center justify-between">
            <span className="font-heading font-black tracking-tight text-sm text-white">
              SONDEV
            </span>
            <span className="flex items-center gap-1.5 text-[10px] font-mono tabular-nums text-slate-400">
              <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#0EA5E9] inline-block" />
              {activeService ? activeService.number : 'STUDIO'}
            </span>
          </div>

          {/* 2. Visual Preview Stage (Locked 144px Height — Zero Layout Shift) */}
          <div className="relative z-10 mt-3 h-[144px] w-full shrink-0 rounded-[12px] overflow-hidden bg-[#0D1119] border border-white/10">
            <AnimatePresence initial={false}>
              <motion.div
                key={`visual-${activeKey}`}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)', scale: 0.985 }
                }
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }
                }
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 1.015 }
                }
                transition={{ duration: 0.22, ease: MENU_EASE }}
                className="absolute inset-0 flex items-center justify-center p-2"
              >
                <ServiceArchitectureVisual serviceId={activeService?.id ?? null} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3. Editorial Copy Stage (Locked 138px Height — Zero Layout Shift) */}
          <div className="relative z-10 mt-3.5 h-[138px] shrink-0 overflow-hidden">
            <AnimatePresence initial={false}>
              {activeService ? (
                <motion.div
                  key={`copy-${activeService.id}`}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 7 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
                  transition={{ duration: 0.18, ease: MENU_EASE }}
                  className="absolute inset-0 flex flex-col justify-start"
                >
                  <div className="text-[13.5px] font-bold text-[#3563FF] tracking-tight truncate">
                    {t(activeService.titleEn, activeService.titleAr)}
                  </div>
                  <p className="mt-1.5 text-[12px] text-slate-300 leading-[1.55] line-clamp-3">
                    {t(activeService.descriptionEn, activeService.descriptionAr)}
                  </p>
                  <div className="mt-2.5 text-[10.5px] font-mono text-slate-400 leading-[1.45] line-clamp-2">
                    {activeService.subcategories
                      .map((sub) => t(sub.labelEn, sub.labelAr))
                      .join(' · ')}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="copy-brand-signature"
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 7 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
                  transition={{ duration: 0.18, ease: MENU_EASE }}
                  className="absolute inset-0 flex flex-col justify-start"
                >
                  <p className="text-[15px] font-semibold text-white leading-snug tracking-tight">
                    {t(
                      'Digital experiences, engineered with precision.',
                      'تجارب رقمية مصممة ومطورة بدقة هندسية.'
                    )}
                  </p>
                  <p className="mt-2 text-[12px] text-slate-400 leading-[1.55] line-clamp-3">
                    {t(
                      'Select a capability on the left to preview its technical architecture and core deliverables.',
                      'اختر إحدى الخدمات من القائمة لاستعراض البنية الهندسية ومخرجات العمل.'
                    )}
                  </p>
                  <div className="mt-3 text-[10.5px] font-mono text-slate-500 truncate">
                    {t(
                      'Web · Mobile · Cloud · Domains · Dashboards · CRM · SaaS',
                      'مواقع · تطبيقات · استضافة · نطاقات · لوحات · CRM · SaaS'
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 4. Card Footer (Fixed Height) */}
          <div className="relative z-10 mt-2.5 pt-2.5 border-t border-white/10 shrink-0 flex items-center justify-between text-[11px]">
            <span className="font-mono text-slate-400">
              {activeService
                ? t('Focused Scope', 'نطاق مخصص')
                : t('Custom Software', 'برمجة مخصصة')}
            </span>
            <Link
              href={activeService ? activeService.href : '/services'}
              onClick={onNavigate}
              className="font-semibold text-white hover:text-[#3563FF] transition-colors"
            >
              {activeService ? t('Explore', 'عرض الخدمة') : t('Overview', 'نظرة عامة')}
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
