'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/lib/app-context';
import { useIntroPhase } from '@/lib/intro-store';
import { motion, AnimatePresence } from 'motion/react';
import {
  MAIN_NAV_ITEMS,
  PRIMARY_NAV_SERVICES,
  ABOUT_NAV_LINKS,
  NAV_CTA,
  SOCIAL_LINKS,
  type MegaMenuId,
  type NavIconKey,
} from '@/lib/navigation';
import { ServicesMegaMenu } from '@/components/layout/services-mega-menu';
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Globe,
  Layout,
  Info,
  Compass,
  DollarSign,
  Briefcase,
  BookOpen,
  PhoneCall,
} from 'lucide-react';

const ABOUT_ICON_MAP: Partial<Record<NavIconKey, React.ElementType>> = {
  Info,
  Compass,
  DollarSign,
  Briefcase,
  BookOpen,
  PhoneCall,
};

// SONDEV 3D Origami Ribbon S Logo in unified Sky-to-Cobalt Blue Palette
export function SondevLogo() {
  return (
    <div className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
      <div className="relative w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center shrink-0">
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full relative z-10"
        >
          <defs>
            <linearGradient id="sondevSkyRibbon" x1="16" y1="16" x2="84" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#0066FF" />
            </linearGradient>

            <linearGradient id="sondevCobaltRibbon" x1="16" y1="48" x2="84" y2="84" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="50%" stopColor="#0066FF" />
              <stop offset="100%" stopColor="#1E40AF" />
            </linearGradient>

            <linearGradient id="ribbonHighlightTop" x1="24" y1="18" x2="68" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="ribbonHighlightBottom" x1="42" y1="58" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0066FF" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d="M 50 14 L 78 29 C 82 31 82 36 78 39 L 48 57 L 28 45 L 56 31 L 32 18 L 48 14 Z"
            fill="url(#sondevSkyRibbon)"
          />
          <path
            d="M 28 32 L 50 14 L 76 28 L 56 39 L 36 27 Z"
            fill="url(#ribbonHighlightTop)"
            opacity="0.75"
          />
          <path
            d="M 50 86 L 22 71 C 18 69 18 64 22 61 L 52 43 L 72 55 L 44 69 L 68 82 L 52 86 Z"
            fill="url(#sondevCobaltRibbon)"
          />
          <path
            d="M 72 68 L 50 86 L 24 71 L 44 61 L 64 73 Z"
            fill="url(#ribbonHighlightBottom)"
            opacity="0.75"
          />
          <path
            d="M 48 57 L 68 44 L 52 43 L 32 56 Z"
            fill="#0B224B"
            opacity="0.35"
          />
        </svg>
      </div>

      <div className="flex items-center tracking-tight font-heading font-black text-lg sm:text-xl lg:text-2xl leading-none">
        <span className="text-[#0B1324]">SONDEV</span>
      </div>
    </div>
  );
}

function SocialLinksBar({ t }: { t: (en: string, ar: string) => string }) {
  return (
    <div className="pt-4 border-t border-[#DCE8FA] flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <span className="text-[10px] font-mono font-bold tracking-wider text-slate-500 uppercase">
          {t('CONNECT WITH SONDEV', 'تواصل مع سون ديف')}
        </span>
        <div className="flex items-center gap-1.5">
          {SOCIAL_LINKS.map((network) => (
            <a
              key={network.code}
              href={network.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`SONDEV on ${network.label}`}
              className="w-6 h-6 rounded-full bg-[#EFF6FF] hover:bg-[#0066FF] hover:text-white text-slate-600 text-[9px] font-mono font-bold flex items-center justify-center transition-colors border border-[#D8E6FA]"
            >
              {network.code}
            </a>
          ))}
        </div>
      </div>

      <div className="text-[11px] font-mono text-slate-500">
        {t('Web · Mobile · Cloud · SaaS', 'مواقع · تطبيقات · استضافة · SaaS')}
      </div>
    </div>
  );
}

export function MegaNavbar() {
  const { lang, setLang, toggleLang, t, isRtl } = useApp();
  const introPhase = useIntroPhase();
  const pathname = usePathname();
  const navVisible = pathname !== '/' || introPhase !== 'active';

  const [activeMenu, setActiveMenu] = useState<MegaMenuId | null>(null);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<'services' | 'about' | null>('services');

  const [isScrolled, setIsScrolled] = useState(false);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerWrapperRef = useRef<HTMLElement>(null);
  const megaMenuWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const getScrollThreshold = () => {
      const hero = document.getElementById('hero-section');
      if (hero && hero.offsetHeight > 0) {
        return Math.min(Math.max(Math.round(hero.offsetHeight * 0.15), 96), 144);
      }
      return 64;
    };

    const syncScrollState = () => {
      rafId = null;
      const threshold = getScrollThreshold();
      const enterAt = threshold + 12;
      const exitAt = Math.max(threshold - 16, 20);
      const y = window.scrollY;

      setIsScrolled((prev) => {
        if (!prev && y >= enterAt) return true;
        if (prev && y <= exitAt) return false;
        return prev;
      });
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(syncScrollState);
    };

    syncScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveMenu(null);
        setLangMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      const inHeader = headerWrapperRef.current?.contains(target) ?? false;
      const inMegaMenu = megaMenuWrapperRef.current?.contains(target) ?? false;
      if (!inHeader && !inMegaMenu) {
        setActiveMenu(null);
        setLangMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setActiveMenu(null);
    setLangMenuOpen(false);
    setMobileMenuOpen(false);
  }

  const closeAllMenus = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(null);
    setLangMenuOpen(false);
    setMobileMenuOpen(false);
  };

  const handleMenuEnter = (menu: MegaMenuId) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setLangMenuOpen(false);
    setActiveMenu(menu);
  };

  const handleMenuLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 200);
  };

  return (
    <>
      {/* Scroll-Aware Navbar: Seamlessly Integrated at Top, Frosted Floating Bar on Scroll */}
      <header
        ref={headerWrapperRef}
        className="fixed top-0 inset-x-0 z-50 w-full pointer-events-none"
      >
        <motion.div
          initial={false}
          animate={navVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.42, delay: pathname === '/' && introPhase === 'transitioning' ? 0.14 : 0, ease: [0.16, 1, 0.3, 1] }}
          className={`w-[92%] sm:w-[90%] max-w-none mx-auto pt-2.5 sm:pt-3.5 ${navVisible ? 'pointer-events-auto' : 'pointer-events-none'}`}
        >
          <div
            className={`relative flex items-center justify-between h-16 sm:h-[68px] px-4 sm:px-5 rounded-[20px] border transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isScrolled
                ? 'bg-white/90 backdrop-blur-xl border-[#D8E6FA]/90 shadow-[0_12px_36px_rgba(8,9,13,0.08),0_2px_12px_rgba(53,99,255,0.06)]'
                : 'bg-transparent border-transparent shadow-none'
            }`}
          >
            {/* Left Brandmark */}
            <Link href="/" onClick={closeAllMenus} className="relative z-10 flex items-center shrink-0">
              <SondevLogo />
            </Link>

            {/* Center Navigation Links: Services, Work, About */}
            <nav aria-label={t('Primary navigation', 'التنقل الرئيسي')} className="hidden lg:flex items-center gap-1.5 2xl:gap-2.5 relative z-10">
              {MAIN_NAV_ITEMS.map((item) => {
                if (item.id === 'services') {
                  const isActive = activeMenu === 'services' || pathname.startsWith('/services');
                  return (
                    <div
                      key={item.id}
                      className="relative"
                      onMouseEnter={() => handleMenuEnter('services')}
                      onMouseLeave={handleMenuLeave}
                    >
                      <button
                        type="button"
                        aria-expanded={activeMenu === 'services'}
                        aria-haspopup="true"
                        onClick={() => setActiveMenu(activeMenu === 'services' ? null : 'services')}
                        className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                          isActive
                            ? 'text-[#3563FF] bg-[#3563FF]/10'
                            : 'text-[#08090D]/80 hover:text-[#08090D] hover:bg-[#3563FF]/[0.06]'
                        }`}
                      >
                        <span>{t(item.labelEn, item.labelAr)}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${
                            activeMenu === 'services' ? 'rotate-180 text-[#3563FF]' : ''
                          }`}
                        />
                      </button>
                    </div>
                  );
                }

                if (item.id === 'about') {
                  const isActive = activeMenu === 'about' || pathname === '/about';
                  return (
                    <div
                      key={item.id}
                      className={`relative flex items-center rounded-xl transition-colors ${
                        isActive
                          ? 'text-[#3563FF] bg-[#3563FF]/10'
                          : 'text-[#08090D]/80 hover:text-[#08090D] hover:bg-[#3563FF]/[0.06]'
                      }`}
                      onMouseEnter={() => handleMenuEnter('about')}
                      onMouseLeave={handleMenuLeave}
                    >
                      <Link
                        href={item.href}
                        onClick={closeAllMenus}
                        className="ps-3.5 pe-1 py-2 text-xs sm:text-sm font-semibold transition-colors"
                      >
                        {t(item.labelEn, item.labelAr)}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={activeMenu === 'about'}
                        aria-haspopup="true"
                        aria-label={t('Toggle About submenu', 'فتح قائمة من نحن')}
                        onClick={() => setActiveMenu(activeMenu === 'about' ? null : 'about')}
                        className="pe-3 ps-1 py-2 rounded-e-xl text-slate-500 hover:text-[#3563FF] transition-colors cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            activeMenu === 'about' ? 'rotate-180 text-[#3563FF]' : ''
                          }`}
                        />
                      </button>
                    </div>
                  );
                }

                const isActive = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={closeAllMenus}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                      isActive
                        ? 'text-[#3563FF] bg-[#3563FF]/10'
                        : 'text-[#08090D]/80 hover:text-[#08090D] hover:bg-[#3563FF]/[0.06]'
                    }`}
                  >
                    <span>{t(item.labelEn, item.labelAr)}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Section: Language Selector, Start a Project CTA & Mobile Hamburger */}
            <div className="flex items-center gap-2 sm:gap-3 relative z-10 shrink-0">
              <div className="hidden lg:block h-5 w-[1px] bg-[#08090D]/12" />

              {/* Language Selector - Desktop */}
              <div className="hidden lg:block relative">
                <button
                  type="button"
                  aria-expanded={langMenuOpen}
                  aria-haspopup="true"
                  aria-label={t('Select language', 'اختيار اللغة')}
                  onClick={() => {
                    setActiveMenu(null);
                    setLangMenuOpen(!langMenuOpen);
                  }}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono font-bold text-[#08090D] hover:text-[#3563FF] rounded-lg hover:bg-[#3563FF]/[0.06] transition-colors cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5 text-[#3563FF]" />
                  <span>{lang.toUpperCase()}</span>
                  <ChevronDown className="w-3 h-3 text-slate-500" />
                </button>

                {langMenuOpen && (
                  <div className="absolute top-full end-0 mt-2 w-28 rounded-xl bg-white border border-[#D8E6FA] shadow-xl p-1.5 z-50">
                    <button
                      type="button"
                      onClick={() => {
                        setLang('en');
                        setLangMenuOpen(false);
                      }}
                      className={`w-full text-start px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-colors ${
                        lang === 'en' ? 'bg-[#3563FF] text-white' : 'text-slate-700 hover:text-[#08090D] hover:bg-[#EFF6FF]'
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLang('ar');
                        setLangMenuOpen(false);
                      }}
                      className={`w-full text-start px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-colors ${
                        lang === 'ar' ? 'bg-[#3563FF] text-white' : 'text-slate-700 hover:text-[#08090D] hover:bg-[#EFF6FF]'
                      }`}
                    >
                      العربية
                    </button>
                  </div>
                )}
              </div>

              {/* Primary CTA */}
              <Link
                href={NAV_CTA.href}
                onClick={closeAllMenus}
                className="hidden lg:inline-flex relative items-center gap-2 px-5 sm:px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#3563FF] to-[#1D4ED8] hover:from-[#2550E6] hover:to-[#1E40AF] shadow-[0_8px_22px_rgba(53,99,255,0.28)] hover:shadow-[0_10px_28px_rgba(53,99,255,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all group shrink-0 cursor-pointer"
              >
                <span>{t(NAV_CTA.labelEn, NAV_CTA.labelAr)}</span>
                <span className="text-sm leading-none transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">→</span>
              </Link>

              {/* Mobile Sidebar Toggle Button */}
              <button
                type="button"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle mobile navigation"
                className={`lg:hidden w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-95 border ${
                  isScrolled
                    ? 'bg-[#EFF6FF] hover:bg-[#DCEBFF] border-[#CFE0FA] text-[#08090D]'
                    : 'bg-white/60 hover:bg-white/85 border-[#D8E6FA]/70 text-[#08090D] backdrop-blur-sm'
                }`}
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-[#3563FF]" /> : <Menu className="w-5 h-5 text-[#08090D]" />}
              </button>
            </div>
          </div>
        </motion.div>
      </header>

      {/* DESKTOP MEGA-MENU POPUPS */}
      <AnimatePresence>
        {activeMenu && (
          <div className="fixed top-20 sm:top-24 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none">
            <div
              ref={megaMenuWrapperRef}
              onMouseEnter={() => {
                if (timeoutRef.current) clearTimeout(timeoutRef.current);
              }}
              onMouseLeave={handleMenuLeave}
              className={`relative mx-auto pointer-events-auto ${
                activeMenu === 'services' ? 'max-w-[840px]' : 'max-w-4xl'
              }`}
            >
              {/* Invisible hover bridge between navbar trigger and floating popup */}
              <div aria-hidden="true" className="absolute -top-5 inset-x-0 h-5 pointer-events-auto" />

              {/* 01. SERVICES MEGA-MENU — Compact Architectural Directory + Brand Signature */}
              {activeMenu === 'services' && (
                <ServicesMegaMenu t={t} isRtl={isRtl} onNavigate={closeAllMenus} />
              )}

              {/* 02. SIMPLIFIED ABOUT DROPDOWN */}
              {activeMenu === 'about' && (
                <motion.div
                  initial={{ opacity: 0, y: -12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-[22px] sm:rounded-[24px] bg-white/98 backdrop-blur-3xl border border-[#D8E6FA] shadow-[0_30px_80px_rgba(0,102,255,0.12)] p-6 sm:p-7 text-start max-h-[calc(100vh-6.75rem)] overflow-y-auto"
                >
                  <div className="space-y-4 pb-5">
                    <Link
                      href="/about"
                      onClick={closeAllMenus}
                      className="w-full flex items-center justify-between px-4 py-3 rounded-xl sm:rounded-2xl font-bold transition-all shadow-md bg-gradient-to-r from-[#0EA5E9] via-[#0066FF] to-[#1D4ED8] text-white hover:brightness-105"
                    >
                      <span className="font-serif italic font-extrabold text-base sm:text-lg text-white">
                        {t('Studio & Engineering Practice', 'عن الاستوديو ومنهجية العمل')}
                      </span>
                      <ArrowUpRight className="w-5 h-5 text-white stroke-[2.5]" />
                    </Link>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {ABOUT_NAV_LINKS.map((link) => {
                        const Icon = ABOUT_ICON_MAP[link.icon] ?? Info;
                        return (
                          <Link
                            key={link.id}
                            href={link.href}
                            onClick={closeAllMenus}
                            className="group flex items-start gap-3 p-3.5 rounded-2xl border border-[#EFF6FF] hover:border-[#CFE0FA] hover:bg-[#F5F9FF] transition-all"
                          >
                            <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] border border-[#DCE8FA] text-[#0066FF] flex items-center justify-center shrink-0 group-hover:bg-[#0066FF] group-hover:text-white transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs sm:text-sm font-bold text-[#0B1324] group-hover:text-[#0066FF] transition-colors">
                                {t(link.titleEn, link.titleAr)}
                              </div>
                              <div className="text-[11px] text-slate-600 leading-snug mt-0.5">
                                {t(link.subtitleEn, link.subtitleAr)}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  <SocialLinksBar t={t} />
                </motion.div>
              )}
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* MOBILE SIDEBAR DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t('Mobile navigation', 'قائمة التنقل')}
            initial={{ opacity: 0, x: isRtl ? 60 : -60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isRtl ? 60 : -60 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#F5F9FF]/98 backdrop-blur-3xl overflow-y-auto lg:hidden flex flex-col justify-between text-[#0B1324]"
          >
            <div>
              {/* Sidebar Header */}
              <div className="sticky top-0 z-20 px-5 py-4 bg-white/95 backdrop-blur-xl border-b border-[#D8E6FA] flex items-center justify-between">
                <Link href="/" onClick={closeAllMenus}>
                  <SondevLogo />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation"
                  className="w-10 h-10 rounded-full bg-[#EFF6FF] hover:bg-[#DCEBFF] border border-[#CFE0FA] flex items-center justify-center text-[#0066FF] transition-all active:scale-95"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-6 space-y-5 text-start">
                {/* Language Switcher */}
                <button
                  type="button"
                  onClick={toggleLang}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-white border border-[#CFE0FA] hover:border-[#0066FF] text-xs font-bold text-[#0B1324] transition-all active:scale-98 shadow-sm cursor-pointer"
                >
                  <Globe className="w-4 h-4 text-[#0066FF]" />
                  <span>{lang === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}</span>
                </button>

                {/* Primary CTA */}
                <Link
                  href={NAV_CTA.href}
                  onClick={closeAllMenus}
                  className="w-full py-3.5 px-6 rounded-2xl font-bold text-sm sm:text-base text-white bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] shadow-[0_8px_25px_rgba(0,102,255,0.35)] hover:brightness-105 flex items-center justify-center gap-2 transition-all active:scale-98 group"
                >
                  <span>{t(NAV_CTA.labelEn, NAV_CTA.labelAr)}</span>
                  <span className="text-lg leading-none transition-transform group-hover:translate-x-0.5">→</span>
                </Link>

                {/* Simplified Navigation Items: Services, Work, About */}
                <div className="space-y-2.5 pt-1">
                  {/* Expandable Services (All 7 Primary Services) */}
                  <div className="rounded-2xl border border-[#D8E6FA] overflow-hidden bg-white">
                    <button
                      type="button"
                      aria-expanded={mobileExpandedSection === 'services'}
                      onClick={() =>
                        setMobileExpandedSection(mobileExpandedSection === 'services' ? null : 'services')
                      }
                      className="w-full flex items-center justify-between p-4 text-base font-bold text-[#0B1324] hover:bg-[#F5F9FF] transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <Layout className="w-4 h-4 text-[#0066FF]" />
                        <span>{t('Services', 'الخدمات')}</span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                          mobileExpandedSection === 'services' ? 'rotate-180 text-[#0066FF]' : ''
                        }`}
                      />
                    </button>

                    {mobileExpandedSection === 'services' && (
                      <div className="p-4 pt-2 space-y-2.5 border-t border-[#EFF6FF]">
                        {PRIMARY_NAV_SERVICES.map((service) => (
                          <div key={service.id} className="pb-2.5 border-b border-[#EFF6FF] last:border-b-0 last:pb-0">
                            <Link
                              href={service.href}
                              onClick={closeAllMenus}
                              className="group flex items-baseline gap-2.5 py-2 text-sm font-bold text-[#08090D] hover:text-[#3563FF] transition-colors"
                            >
                              <span className="font-mono tabular-nums text-[11px] font-semibold text-[#3563FF] shrink-0">
                                {service.number}
                              </span>
                              <span className="tracking-tight">{t(service.titleEn, service.titleAr)}</span>
                            </Link>
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 ps-6.5 text-[11px] text-slate-600">
                              {service.subcategories.map((sub, subIdx) => (
                                <React.Fragment key={sub.id}>
                                  {subIdx > 0 && <span aria-hidden="true" className="text-slate-300">·</span>}
                                  <Link
                                    href={sub.href}
                                    onClick={closeAllMenus}
                                    className="py-0.5 hover:text-[#3563FF] transition-colors"
                                  >
                                    {t(sub.labelEn, sub.labelAr)}
                                  </Link>
                                </React.Fragment>
                              ))}
                            </div>
                          </div>
                        ))}

                        <Link
                          href="/services"
                          onClick={closeAllMenus}
                          className="flex items-center justify-between p-3 rounded-xl bg-[#EFF6FF] border border-[#CFE0FA] text-xs font-bold text-[#3563FF]"
                        >
                          <span>{t('View All Services', 'استعراض جميع الخدمات')}</span>
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* Direct Link: Work */}
                  <Link
                    href="/work"
                    onClick={closeAllMenus}
                    className="flex items-center justify-between p-4 rounded-2xl border border-[#D8E6FA] bg-white text-base font-bold text-[#0B1324] hover:bg-[#F5F9FF] transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <Briefcase className="w-4 h-4 text-[#0EA5E9]" />
                      <span>{t('Work', 'الأعمال والمشاريع')}</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400" />
                  </Link>

                  {/* Expandable About */}
                  <div className="rounded-2xl border border-[#D8E6FA] overflow-hidden bg-white">
                    <button
                      type="button"
                      aria-expanded={mobileExpandedSection === 'about'}
                      onClick={() =>
                        setMobileExpandedSection(mobileExpandedSection === 'about' ? null : 'about')
                      }
                      className="w-full flex items-center justify-between p-4 text-base font-bold text-[#0B1324] hover:bg-[#F5F9FF] transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <Info className="w-4 h-4 text-[#0066FF]" />
                        <span>{t('About', 'من نحن')}</span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                          mobileExpandedSection === 'about' ? 'rotate-180 text-[#0066FF]' : ''
                        }`}
                      />
                    </button>
                    {mobileExpandedSection === 'about' && (
                      <div className="p-4 pt-1 space-y-2 border-t border-[#EFF6FF] text-sm">
                        {ABOUT_NAV_LINKS.map((link) => (
                          <Link
                            key={link.id}
                            href={link.href}
                            onClick={closeAllMenus}
                            className="flex items-center justify-between py-2 text-slate-700 hover:text-[#0066FF] font-medium"
                          >
                            <span>{t(link.titleEn, link.titleAr)}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar Footer */}
            <div className="p-5 sm:p-6 border-t border-[#D8E6FA] bg-white text-start space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">
                  {t('CONNECT WITH SONDEV', 'تواصل مع سون ديف')}
                </span>
                <div className="flex items-center gap-1.5">
                  {SOCIAL_LINKS.map((net) => (
                    <a
                      key={net.code}
                      href={net.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`SONDEV on ${net.label}`}
                      className="w-6 h-6 rounded-full bg-[#EFF6FF] hover:bg-[#0066FF] hover:text-white border border-[#D8E6FA] text-[#0066FF] text-[9px] font-mono font-bold flex items-center justify-center transition-colors"
                    >
                      {net.code}
                    </a>
                  ))}
                </div>
              </div>
              <p className="text-[11px] font-mono text-slate-500 text-center">
                © {new Date().getFullYear()} SONDEV
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
