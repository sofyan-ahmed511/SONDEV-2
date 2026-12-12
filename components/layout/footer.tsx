'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useInView, useReducedMotion } from 'motion/react';
import { Check, Loader2 } from 'lucide-react';
import { useApp } from '@/lib/app-context';
import {
  ABOUT_NAV_LINKS,
  PRIMARY_NAV_SERVICES,
  NAV_CTA,
} from '@/lib/navigation';

interface FooterProjectCard {
  titleEn: string;
  titleAr: string;
  image: string;
  href: string;
}

const FOOTER_SHOWCASE_PROJECTS: FooterProjectCard[] = [
  {
    titleEn: 'Apex Dynamics',
    titleAr: 'أبيكس ديناميكس',
    image: '/assets/aistudio/WhatsApp_Image_2026-03-04_at_1.17.02_PM_9b64477c.jpeg',
    href: '/work/apex-automotive-hypercar',
  },
  {
    titleEn: 'Vanguard Wealth',
    titleAr: 'فانجارد المالية',
    image: '/assets/images/project_fintech_portal_1793388646235.jpg',
    href: '/work/vanguard-fintech-portal',
  },
  {
    titleEn: 'Aura Living Suites',
    titleAr: 'أورا للضيافة',
    image: '/assets/aistudio/WhatsApp_Image_2026-03-04_at_1.17.02_PM__1__40339435.jpeg',
    href: '/work/aura-hospitality-suites',
  },
  {
    titleEn: 'Archipelago Living',
    titleAr: 'أرخبيل المعمارية',
    image: '/assets/images/project_ecommerce_luxury_1793388646017.jpg',
    href: '/work/archipelago-luxury-commerce',
  },
  {
    titleEn: 'Aether Cloud Console',
    titleAr: 'أنظمة إيثر السحابية',
    image: '/assets/images/project_ai_platform_1793388647406.jpg',
    href: '/work/aether-ai-systems-platform',
  },
  {
    titleEn: 'Al-Ameed Artisan',
    titleAr: 'متجر العميد',
    image: '/assets/aistudio/WhatsApp_Image_2026-03-04_at_1.17.02_PM__2__21b5e997.jpeg',
    href: '/work/al-ameed-tea-commerce',
  },
];

export function Footer() {
  const { t } = useApp();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const footerCarouselRef = useRef<HTMLDivElement>(null);
  const isFooterCarouselInView = useInView(footerCarouselRef, { amount: 0.02 });
  const [isTabVisible, setIsTabVisible] = useState(true);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const syncVisibility = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => document.removeEventListener('visibilitychange', syncVisibility);
  }, []);

  const isCarouselAnimating = !shouldReduceMotion && isFooterCarouselInView && isTabVisible;

  const [auditUrl, setAuditUrl] = useState('');
  const [auditLoading, setAuditLoading] = useState(false);
  const [auditSuccess, setAuditSuccess] = useState(false);
  const [auditError, setAuditError] = useState('');
  const [auditId, setAuditId] = useState('');

  const primaryFooterLinks = [
    { id: 'home', href: '/', labelEn: 'Home', labelAr: 'الرئيسية' },
    { id: 'services', href: '/services', labelEn: 'Services', labelAr: 'الخدمات' },
    { id: 'work', href: '/work', labelEn: 'Work', labelAr: 'الأعمال' },
    ...ABOUT_NAV_LINKS.map((item) => ({
      id: item.id,
      href: item.href,
      labelEn: item.titleEn,
      labelAr: item.titleAr,
    })),
  ];

  const handleAuditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (auditLoading) return;
    if (!auditUrl.trim()) {
      setAuditError(
        t('Please enter a valid website domain.', 'يرجى إدخال رابط موقع إلكتروني صحيح.')
      );
      return;
    }

    setAuditLoading(true);
    setAuditError('');
    setAuditSuccess(false);

    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: auditUrl.trim() }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to schedule audit.');
      }

      setAuditId(data.auditId || '');
      setAuditSuccess(true);
    } catch (err) {
      setAuditError(
        err instanceof Error
          ? err.message
          : t(
              'Unable to schedule audit right now. Please try again.',
              'تعذر جدولة الفحص حالياً. يرجى المحاولة مرة أخرى.'
            )
      );
    } finally {
      setAuditLoading(false);
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#CFE0FA] bg-[linear-gradient(172deg,#F8FBFF_0%,#EDF4FF_52%,#DFECFE_100%)] text-[#08090D] pt-10 sm:pt-14 pb-8 sm:pb-10">
      {/* Lightweight Atmospheric Blue Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 48% at 78% 28%, rgba(53, 99, 255, 0.11) 0%, rgba(14, 165, 233, 0.04) 55%, transparent 80%)',
        }}
      />

      {/* TOP FULL-WIDTH MONUMENTAL WORDMARK (100% PAGE WIDTH · PACIFICO) */}
      <div
        dir="ltr"
        className="relative z-10 w-full px-3 sm:px-6 lg:px-10 xl:px-12 pb-6 sm:pb-8 lg:pb-10 select-none overflow-hidden"
        aria-label="SONDEV"
      >
        <div className="font-logo w-full py-1.5 leading-[1.08] text-[clamp(3.6rem,17.2vw,22rem)] flex items-baseline justify-between">
          <span className="text-[#08090D]">S</span>
          <span className="text-[#08090D]">O</span>
          <span className="text-[#08090D]">N</span>
          <span className="text-[#3563FF]">D</span>
          <span className="text-[#08090D]">E</span>
          <span className="text-[#08090D]">V</span>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-none mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">

        {/* MAIN ASYMMETRIC ARCHITECTURAL GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-8 lg:gap-10 xl:gap-12">
          {/* LEFT COLUMN — PURE TEAM / STUDIO IMAGE AT PRESERVED SIZE */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="relative w-full h-full min-h-[340px] sm:min-h-[400px] lg:min-h-[450px] rounded-3xl overflow-hidden border border-[#CFE0FA] bg-white shadow-[0_20px_50px_rgba(37,99,235,0.1)] group">
              <Image
                src="/assets/images/agency_studio_space_1793388647334.jpg"
                alt={t(
                  'SONDEV Digital Engineering Studio',
                  'استوديو سون ديف للهندسة البرمجية'
                )}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* RIGHT COLUMN — HERO-STYLE HORIZONTAL FADE CAROUSEL + FORM + NAVIGATION */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8 lg:gap-10 min-w-0">
            {/* TOP: HORIZONTAL CONTINUOUS CAROUSEL WITH EXACT HERO EDGE-FADE MASK (Off-Screen Paused) */}
            <div ref={footerCarouselRef} className="w-full min-w-0">
              <div
                dir="ltr"
                className="relative w-full overflow-hidden py-1"
                style={{
                  maskImage:
                    'linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)',
                }}
              >
                <div
                  className={`flex w-max items-stretch gap-4 sm:gap-5 ${
                    shouldReduceMotion
                      ? ''
                      : `animate-footer-marquee ${isCarouselAnimating ? 'will-change-transform' : 'animate-marquee-paused'}`
                  }`}
                >
                  {[...FOOTER_SHOWCASE_PROJECTS, ...FOOTER_SHOWCASE_PROJECTS].map(
                    (project, idx) => (
                      <Link
                        key={`footer-proj-${idx}`}
                        href={project.href}
                        aria-label={t(project.titleEn, project.titleAr)}
                        className="group relative block w-[205px] sm:w-[235px] xl:w-[260px] shrink-0 aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-[#D8E6FA] shadow-[0_10px_28px_rgba(8,9,13,0.06)] hover:border-[#3563FF]/60 hover:shadow-[0_14px_34px_rgba(53,99,255,0.14)] transition-all duration-300"
                      >
                        <Image
                          src={project.image}
                          alt={t(project.titleEn, project.titleAr)}
                          fill
                          sizes="(max-width: 640px) 205px, 260px"
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </Link>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* MIDDLE: BRAND STATEMENT + PILL WEBSITE AUDIT FORM */}
            <div className="space-y-5 max-w-2xl">
              <h2 className="font-special text-2xl sm:text-3xl lg:text-[2.2rem] text-[#08090D] leading-[1.18] [text-wrap:balance]">
                {t(
                  'Your Trusted Digital Engineering Partner',
                  'شريكك الموثوق في الهندسة الرقمية'
                )}
              </h2>

              <form onSubmit={handleAuditSubmit} className="space-y-2.5">
                <div className="flex items-center gap-2 rounded-full bg-white/95 border border-[#C5DAFA] focus-within:border-[#3563FF] focus-within:ring-4 focus-within:ring-[#3563FF]/10 p-1.5 ps-5 sm:ps-6 shadow-[0_8px_24px_rgba(37,99,235,0.06)] transition-all">
                  <input
                    type="text"
                    required
                    value={auditUrl}
                    onChange={(e) => {
                      setAuditUrl(e.target.value);
                      if (auditSuccess) setAuditSuccess(false);
                      if (auditError) setAuditError('');
                    }}
                    aria-label={t(
                      'Website domain for free performance audit',
                      'رابط الموقع الإلكتروني للفحص المجاني'
                    )}
                    placeholder={t(
                      'Enter your website domain (e.g. yoursite.com)',
                      'أدخل رابط موقعك للفحص المجاني (مثال: yoursite.com)'
                    )}
                    className="w-full min-w-0 bg-transparent py-2 text-sm sm:text-[15px] text-[#08090D] placeholder-slate-400 focus:outline-none"
                  />

                  <button
                    type="submit"
                    disabled={auditLoading}
                    className="shrink-0 min-h-[44px] px-5 sm:px-7 py-2.5 rounded-full bg-gradient-to-r from-[#3563FF] to-[#1D4ED8] hover:from-[#2550E6] hover:to-[#1E40AF] text-white text-xs sm:text-sm whitespace-nowrap shadow-[0_8px_22px_rgba(53,99,255,0.28)] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-70 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {auditLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>{t('Scanning...', 'جارٍ الفحص...')}</span>
                      </>
                    ) : (
                      <span>{t('Free Audit', 'فحص مجاني')}</span>
                    )}
                  </button>
                </div>

                {auditError && (
                  <p role="alert" className="text-xs text-rose-600 font-medium ps-4">
                    {auditError}
                  </p>
                )}

                {auditSuccess && (
                  <div
                    aria-live="polite"
                    className="flex items-center gap-2 text-xs text-[#3563FF] font-semibold ps-4"
                  >
                    <Check className="w-4 h-4 shrink-0" />
                    <p>
                      {t(
                        `Audit queued (${auditId || 'READY'}). Our diagnostic report will follow shortly.`,
                        `تم تسجيل الفحص بنجاح (${auditId || 'READY'}). سيتم إرسال التقرير قريباً.`
                      )}
                    </p>
                  </div>
                )}
              </form>
            </div>

            {/* SYNCHRONIZED NAVBAR & SIDEBAR NAVIGATION LINKS */}
            <div className="space-y-4 pt-2 border-t border-[#CFE0FA]/80">
              {/* Main Navigation Links (Matches Navbar & About Drawer) */}
              <nav
                aria-label={t('Primary footer navigation', 'روابط التصفح الرئيسية')}
                className="flex flex-wrap items-center gap-x-6 sm:gap-x-7 gap-y-2.5"
              >
                {primaryFooterLinks.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="text-sm sm:text-[15px] text-[#08090D] hover:text-[#3563FF] transition-colors whitespace-nowrap shrink-0"
                  >
                    {t(item.labelEn, item.labelAr)}
                  </Link>
                ))}
              </nav>

              {/* Services Quick Links (Matches Services Mega Menu & Mobile Sidebar) */}
              <nav
                aria-label={t('Services directory', 'دليل الخدمات البرمجية')}
                className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2 text-xs text-slate-600"
              >
                {PRIMARY_NAV_SERVICES.map((service, index) => (
                  <React.Fragment key={service.id}>
                    {index > 0 && (
                      <span aria-hidden="true" className="text-[#B8D2FA] hidden sm:inline">
                        ·
                      </span>
                    )}
                    <Link
                      href={service.href}
                      className="text-xs sm:text-[13px] text-slate-600 hover:text-[#3563FF] transition-colors whitespace-nowrap shrink-0"
                    >
                      {t(service.titleEn, service.titleAr)}
                    </Link>
                  </React.Fragment>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* BOTTOM BASELINE BAR */}
        <div className="mt-10 sm:mt-12 pt-6 border-t border-[#CFE0FA] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-600">
          <p className="text-center sm:text-start">
            &copy; {currentYear} SONDEV. {t('All rights reserved.', 'جميع الحقوق محفوظة.')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link
              href="/showcase"
              className="text-xs sm:text-sm text-slate-700 hover:text-[#3563FF] transition-colors whitespace-nowrap"
            >
              {t('3D Fly-Over', 'العرض الثلاثي الأبعاد')}
            </Link>
            <Link
              href="/terms"
              className="text-xs sm:text-sm text-slate-700 hover:text-[#3563FF] transition-colors whitespace-nowrap"
            >
              {t('Terms & Conditions', 'الشروط والأحكام')}
            </Link>
            <Link
              href="/privacy"
              className="text-xs sm:text-sm text-slate-700 hover:text-[#3563FF] transition-colors whitespace-nowrap"
            >
              {t('Privacy Policy', 'سياسة الخصوصية')}
            </Link>
            <Link
              href={NAV_CTA.href}
              className="text-xs sm:text-sm text-[#3563FF] hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
            >
              {t(NAV_CTA.labelEn, NAV_CTA.labelAr)}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
