'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { useIntroPhase } from '@/lib/intro-store';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

export function HeroDynamic() {
  const { t, isRtl } = useApp();
  const introPhase = useIntroPhase();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const carouselRef = useRef<HTMLDivElement>(null);
  const isCarouselInView = useInView(carouselRef, { amount: 0.02 });
  const [isTabVisible, setIsTabVisible] = useState(true);

  useEffect(() => {
    const syncVisibility = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => document.removeEventListener('visibilitychange', syncVisibility);
  }, []);

  // Stage 01 background activates smoothly as the intro portal opens;
  // Stages 02-07 hold cleanly until intro finishes lifting, then cascade distinctly.
  const isBackgroundVisible = shouldReduceMotion || introPhase !== 'active';
  const isHeroVisible =
    shouldReduceMotion || introPhase === 'hero-reveal' || introPhase === 'complete';
  const shouldAnimateCarousel =
    !shouldReduceMotion && isHeroVisible && isCarouselInView && isTabVisible;

  const dynamicWordsEn = ['Ideas', 'Vision', 'Brands', 'Growth', 'Impact'];
  const dynamicWordsAr = ['أفكارك', 'رؤيتك', 'علامتك', 'طموحك', 'نموك'];

  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || !isHeroVisible || !isCarouselInView || !isTabVisible) return;
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % dynamicWordsEn.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [dynamicWordsEn.length, shouldReduceMotion, isHeroVisible, isCarouselInView, isTabVisible]);

  const currentWord = isRtl ? dynamicWordsAr[wordIndex] : dynamicWordsEn[wordIndex];

  const column1Projects = [
    {
      titleEn: 'Apex Dynamics — Hypercar Studio',
      titleAr: 'أبيكس ديناميكس — استوديو المركبات',
      categoryEn: 'Automotive & 3D WebGL',
      categoryAr: 'محاكاة سيارات وتطوير ثلاثي الأبعاد',
      tag: '60 FPS 3D',
      image: '/assets/aistudio/WhatsApp_Image_2026-03-04_at_1.17.02_PM_9b64477c.jpeg',
      url: '/work/apex-automotive-hypercar',
    },
    {
      titleEn: 'Aura Living — Luxury Hospitality',
      titleAr: 'أورا — أناقة فندقية تليق بضيوفك',
      categoryEn: 'Direct Booking Engine',
      categoryAr: 'محرك حجز وضيافة فاخرة',
      tag: '0.28s LCP',
      image: '/assets/aistudio/WhatsApp_Image_2026-03-04_at_1.17.02_PM__1__40339435.jpeg',
      url: '/work/aura-hospitality-suites',
    },
    {
      titleEn: 'Al-Ameed — Artisan Tea & Herbal Living',
      titleAr: 'شاي وأعشاب لكل أوقاتك — العميد',
      categoryEn: 'E-Commerce Storefront',
      categoryAr: 'متجر تجارة إلكترونية متقدم',
      tag: 'Global Checkout',
      image: '/assets/aistudio/WhatsApp_Image_2026-03-04_at_1.17.02_PM__2__21b5e997.jpeg',
      url: '/work/al-ameed-tea-commerce',
    },
    {
      titleEn: 'Vanguard — Institutional Wealth',
      titleAr: 'فانجارد — المنصة المالية المؤسسية',
      categoryEn: 'Fintech & Real-time Telemetry',
      categoryAr: 'إدارة أصول وبث أسعار لحظي',
      tag: 'Sub-50ms Sync',
      image: '/assets/images/project_fintech_portal_1793388646235.jpg',
      url: '/work/vanguard-fintech-portal',
    },
    {
      titleEn: 'Archipelago — Architecture & Living',
      titleAr: 'أرخبيل — متجر الأثاث المعماري',
      categoryEn: 'Headless Luxury Commerce',
      categoryAr: 'تجارة إلكترونية معمارية فاخرة',
      tag: 'Shopify GraphQL',
      image: '/assets/images/project_ecommerce_luxury_1793388646017.jpg',
      url: '/work/archipelago-luxury-commerce',
    },
  ];

  const column2Projects = [
    {
      titleEn: 'Make Sense & Stand Out',
      titleAr: 'استوديو الهوية البصرية والعلامات',
      categoryEn: 'Brand Strategy & Digital Voice',
      categoryAr: 'هوية رقمية واستراتيجية بصرية',
      tag: 'Creative Agency',
      image: '/assets/aistudio/WhatsApp_Image_2026-10-28_at_12.21.23_PM_b1fe8c49.jpeg',
      url: '/work',
    },
    {
      titleEn: 'Nomad — Ancient Wonders & Marvels',
      titleAr: 'نوماد — عجائب أثرية وسياحة معاصرة',
      categoryEn: 'Travel Booking Platform',
      categoryAr: 'منصة استكشاف وسياحة عالمية',
      tag: 'Multi-Currency',
      image: '/assets/aistudio/WhatsApp_Image_2026-04-29_at_11.12.04_PM__3___1__94df1c69.jpeg',
      url: '/work',
    },
    {
      titleEn: 'Habayeb — Gourmet Kitchen Delivery',
      titleAr: 'حبايب — أشهى الأكل لحد باب بيتك',
      categoryEn: 'Food Delivery & Ordering App',
      categoryAr: 'تطبيق طلب وتوصيل أطعمة فوري',
      tag: 'Live Order GPS',
      image: '/assets/aistudio/WhatsApp_Image_2026-04-29_at_11.12.08_PM__2__e6d9a2fc.jpeg',
      url: '/work',
    },
    {
      titleEn: 'Aether Systems — AI Distributed Console',
      titleAr: 'أنظمة إيثر — بنية تحتية سحابية ذكية',
      categoryEn: 'Enterprise Cloud Intelligence',
      categoryAr: 'إدارة عقد الذكاء الاصطناعي',
      tag: '99.99% Uptime',
      image: '/assets/images/project_ai_platform_1793388647406.jpg',
      url: '/work/aether-ai-systems-platform',
    },
    {
      titleEn: 'Kinetic Studio — Digital Craft Practice',
      titleAr: 'استوديو كاينتيك — الهندسة البرمجية',
      categoryEn: 'Workstation Environment',
      categoryAr: 'مقر العمل والتطوير الهندسي',
      tag: 'Pure Code',
      image: '/assets/images/agency_studio_space_1793388647334.jpg',
      url: '/about',
    },
  ];

  return (
    <section
      id="hero-section"
      className="relative w-full min-h-[100dvh] overflow-x-clip bg-[linear-gradient(170deg,#F9FBFF_0%,#EEF4FF_52%,#E3EEFE_100%)] text-[#08090D] flex flex-col justify-between"
    >
      {/* STAGE 01 — Background Activation (Ambient Lighting & Technical Grid) */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.02 }}
        animate={isBackgroundVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.02 }}
        transition={{ duration: 0.48, ease: EASE_CURVE }}
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      >
        {/* Crisp top-left highlight ensuring high-contrast editorial typography */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 54% 48% at 16% 26%, rgba(255, 255, 255, 0.92) 0%, transparent 72%)',
          }}
        />
        {/* Controlled Electric-Blue atmospheric illumination anchored behind the carousel */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 46% 58% at 77% 48%, rgba(53, 99, 255, 0.14) 0%, rgba(53, 99, 255, 0.045) 54%, transparent 78%)',
          }}
        />
        {/* Subtle Sky-Cyan ambient micro-reflection */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 30% 24% at 62% 86%, rgba(14, 165, 233, 0.065) 0%, transparent 72%)',
          }}
        />
        {/* Precision Technical Grid with Smooth Radial Edge Fade */}
        <div
          className="absolute inset-0 opacity-75"
          style={{
            backgroundSize: '44px 44px',
            backgroundImage:
              'linear-gradient(to right, rgba(53, 99, 255, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(53, 99, 255, 0.055) 1px, transparent 1px)',
            maskImage:
              'radial-gradient(ellipse 80% 72% at 58% 44%, black 28%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 72% at 58% 44%, black 28%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* Main Hero Full-Width Content Container */}
      <div className="relative z-10 w-full max-w-none mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-24 sm:pt-28 lg:pt-30 pb-10 sm:pb-12 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-10 xl:gap-14 2xl:gap-20 items-center">
          {/* LEFT COLUMN — Strictly Coordinated Editorial Stagger */}
          <div className="lg:col-span-6 min-w-0 flex flex-col items-start text-start relative z-20">
            {/* STAGE 02 — Eyebrow Reveal */}
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }
                  : { opacity: 0, y: 12, clipPath: 'inset(0% 0% 100% 0%)' }
              }
              animate={
                isHeroVisible
                  ? { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }
                  : { opacity: 0, y: 12, clipPath: 'inset(0% 0% 100% 0%)' }
              }
              transition={{ duration: 0.36, delay: 0.04, ease: EASE_CURVE }}
              className="flex items-center gap-3 mb-5 sm:mb-6 max-w-full"
            >
              <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#0EA5E9] shrink-0" />
              <span className="text-[11px] sm:text-xs font-mono tracking-[0.22em] text-[#3563FF] uppercase font-bold">
                {t('SOFTWARE DEVELOPMENT AGENCY', 'وكالة تطوير البرمجيات المتقدمة')}
              </span>
              <span aria-hidden="true" className="hidden sm:block w-14 h-[1px] bg-gradient-to-r from-[#3563FF]/45 to-transparent" />
            </motion.div>

            {/* STAGE 03 — Main Headline Line-by-Line Reveal */}
            <h1 className="font-special w-full max-w-full text-[clamp(1.85rem,6.6vw,2.65rem)] sm:text-[clamp(2.4rem,4.7vw,3.1rem)] lg:text-[clamp(2.35rem,3.25vw,3.45rem)] xl:text-[clamp(2.65rem,3.45vw,3.85rem)] tracking-[0.01em] leading-[1.15] text-[#08090D] [text-wrap:balance]">
              {isRtl ? (
                <>
                  {/* Line 1 */}
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={shouldReduceMotion ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      animate={isHeroVisible ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      transition={{ duration: 0.48, delay: 0.16, ease: EASE_CURVE }}
                      className="inline-flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-3.5"
                    >
                      <span className="text-[#08090D]">نحوّل</span>
                      <span className="relative inline-flex items-baseline">
                        <svg
                          aria-hidden="true"
                          className="absolute -top-2.5 -bottom-2.5 -left-3 -right-3 w-[calc(100%+24px)] h-[calc(100%+20px)] pointer-events-none z-0"
                          viewBox="0 0 160 80"
                          fill="none"
                        >
                          <path
                            d="M 10 65 C 30 10, 135 5, 155 35"
                            stroke="#3563FF"
                            strokeWidth="1.35"
                            strokeDasharray="4 4"
                            opacity="0.45"
                          />
                          <path
                            d="M 15 55 C 40 10, 130 5, 150 30"
                            stroke="url(#heroOrbitGradRtl)"
                            strokeWidth="2.1"
                          />
                          <circle cx="148" cy="30" r="3.5" fill="#0EA5E9" />
                          <defs>
                            <linearGradient id="heroOrbitGradRtl" x1="0" y1="0" x2="160" y2="40" gradientUnits="userSpaceOnUse">
                              <stop offset="0%" stopColor="#60A5FA" />
                              <stop offset="55%" stopColor="#3563FF" />
                              <stop offset="100%" stopColor="#1D4ED8" />
                            </linearGradient>
                          </defs>
                        </svg>

                        <span className="relative z-10 inline-flex items-center overflow-hidden h-[1.22em] align-baseline">
                          <AnimatePresence mode="popLayout">
                            <motion.span
                              key={currentWord}
                              initial={
                                shouldReduceMotion
                                  ? { opacity: 0 }
                                  : { y: '112%', opacity: 0, rotateX: -30 }
                              }
                              animate={{ y: '0%', opacity: 1, rotateX: 0 }}
                              exit={
                                shouldReduceMotion
                                  ? { opacity: 0 }
                                  : { y: '-112%', opacity: 0, rotateX: 30 }
                              }
                              transition={{
                                duration: 0.52,
                                ease: EASE_CURVE,
                              }}
                              className="inline-block whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-[#3563FF] via-[#2563EB] to-[#1D4ED8] origin-center pe-1"
                            >
                              {currentWord}
                            </motion.span>
                          </AnimatePresence>
                        </span>
                      </span>
                    </motion.span>
                  </span>

                  {/* Line 2 */}
                  <span className="block overflow-hidden mt-1 sm:mt-1.5">
                    <motion.span
                      initial={shouldReduceMotion ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      animate={isHeroVisible ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      transition={{ duration: 0.48, delay: 0.3, ease: EASE_CURVE }}
                      className="block text-[#08090D]"
                    >
                      إلى حلول رقمية
                    </motion.span>
                  </span>

                  {/* Line 3 */}
                  <span className="block overflow-hidden mt-1 sm:mt-1.5">
                    <motion.span
                      initial={shouldReduceMotion ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      animate={isHeroVisible ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      transition={{ duration: 0.48, delay: 0.44, ease: EASE_CURVE }}
                      className="block text-[#08090D]"
                    >
                      استثنائية<span className="text-[#3563FF]">.</span>
                    </motion.span>
                  </span>
                </>
              ) : (
                <>
                  {/* Line 1 */}
                  <span className="block overflow-hidden">
                    <motion.span
                      initial={shouldReduceMotion ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      animate={isHeroVisible ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      transition={{ duration: 0.48, delay: 0.16, ease: EASE_CURVE }}
                      className="inline-flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-3.5"
                    >
                      <span className="text-[#08090D]">Turn Your</span>
                      <span className="relative inline-flex items-baseline">
                        <svg
                          aria-hidden="true"
                          className="absolute -top-2.5 -bottom-2.5 -left-2.5 -right-2.5 w-[calc(100%+20px)] h-[calc(100%+20px)] pointer-events-none z-0"
                          viewBox="0 0 160 80"
                          fill="none"
                        >
                          <path
                            d="M 10 65 C 30 10, 135 5, 155 35"
                            stroke="#3563FF"
                            strokeWidth="1.35"
                            strokeDasharray="4 4"
                            opacity="0.45"
                          />
                          <path
                            d="M 15 55 C 40 10, 130 5, 150 30"
                            stroke="url(#heroOrbitGradLtr)"
                            strokeWidth="2.1"
                          />
                          <circle cx="148" cy="30" r="3.5" fill="#0EA5E9" />
                          <defs>
                            <linearGradient id="heroOrbitGradLtr" x1="0" y1="0" x2="160" y2="40" gradientUnits="userSpaceOnUse">
                              <stop offset="0%" stopColor="#60A5FA" />
                              <stop offset="55%" stopColor="#3563FF" />
                              <stop offset="100%" stopColor="#1D4ED8" />
                            </linearGradient>
                          </defs>
                        </svg>

                        <span className="relative z-10 inline-flex items-center overflow-hidden h-[1.22em] align-baseline">
                          <AnimatePresence mode="popLayout">
                            <motion.span
                              key={currentWord}
                              initial={
                                shouldReduceMotion
                                  ? { opacity: 0 }
                                  : { y: '112%', opacity: 0, rotateX: -30 }
                              }
                              animate={{ y: '0%', opacity: 1, rotateX: 0 }}
                              exit={
                                shouldReduceMotion
                                  ? { opacity: 0 }
                                  : { y: '-112%', opacity: 0, rotateX: 30 }
                              }
                              transition={{
                                duration: 0.52,
                                ease: EASE_CURVE,
                              }}
                              className="inline-block whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-[#3563FF] via-[#2563EB] to-[#1D4ED8] origin-center pe-1"
                            >
                              {currentWord}
                            </motion.span>
                          </AnimatePresence>
                        </span>
                      </span>
                    </motion.span>
                  </span>

                  {/* Line 2 */}
                  <span className="block overflow-hidden mt-1 sm:mt-1.5">
                    <motion.span
                      initial={shouldReduceMotion ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      animate={isHeroVisible ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      transition={{ duration: 0.48, delay: 0.3, ease: EASE_CURVE }}
                      className="block text-[#08090D]"
                    >
                      Into Powerful Digital
                    </motion.span>
                  </span>

                  {/* Line 3 */}
                  <span className="block overflow-hidden mt-1 sm:mt-1.5">
                    <motion.span
                      initial={shouldReduceMotion ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      animate={isHeroVisible ? { opacity: 1, y: '0%' } : { opacity: 0, y: '104%' }}
                      transition={{ duration: 0.48, delay: 0.44, ease: EASE_CURVE }}
                      className="block text-[#08090D]"
                    >
                      Solutions<span className="text-[#3563FF]">.</span>
                    </motion.span>
                  </span>
                </>
              )}
            </h1>

            {/* STAGE 04 — Supporting Paragraph */}
            <motion.p
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.42, delay: 0.62, ease: EASE_CURVE }}
              className="mt-5 sm:mt-6 text-sm sm:text-base lg:text-[17px] text-slate-600 max-w-xl font-normal leading-relaxed text-balance"
            >
              {t(
                'Fast, responsive builds with page speed, precision engineering, and search visibility handled from day one — plus native mobile apps and modern bespoke platforms.',
                'بنى برمجية فائقة السرعة مع تصدر محركات البحث وتوافق استثنائي من اليوم الأول — بالإضافة إلى تطبيقات الهواتف وتجارب رقمية متطورة تزيد نمو أعمالك.'
              )}
            </motion.p>

            {/* STAGE 05 — Primary & Secondary CTA Buttons (Staggered Entrance) */}
            <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                transition={{ duration: 0.36, delay: 0.78, ease: EASE_CURVE }}
              >
                <Link
                  href="/work"
                  className="group relative inline-flex items-center gap-2.5 min-h-[46px] px-7 sm:px-8 py-3 rounded-full font-bold text-sm sm:text-base text-white bg-gradient-to-r from-[#3563FF] to-[#1D4ED8] hover:from-[#2550E6] hover:to-[#1E40AF] shadow-[0_10px_28px_rgba(53,99,255,0.28)] hover:shadow-[0_14px_34px_rgba(53,99,255,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <span>{t('See our work', 'استعرض أعمالنا')}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </Link>
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                transition={{ duration: 0.36, delay: 0.9, ease: EASE_CURVE }}
              >
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 sm:px-7 py-3 rounded-full font-semibold text-sm sm:text-base text-[#08090D] border border-[#CFE0FA] bg-white/85 hover:bg-white hover:border-[#3563FF]/50 backdrop-blur-md transition-all shadow-sm"
                >
                  <span>{t('Our services', 'خدماتنا البرمجية')}</span>
                </Link>
              </motion.div>
            </div>

            {/* STAGE 07 — Availability Indicator & Tabular Statistics */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.38, delay: 1.06, ease: EASE_CURVE }}
              className="mt-9 sm:mt-12 pt-5 border-t border-[#D8E6FA]/90 w-full flex flex-wrap items-center justify-between gap-4 text-xs font-mono"
            >
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: 0.34, delay: 1.1, ease: EASE_CURVE }}
                className="flex items-center gap-2 text-[#3563FF]"
              >
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#3563FF] shrink-0" />
                <span className="font-semibold tracking-wide">
                  {t('Available for New Projects', 'متاح لبدء مشاريع جديدة')}
                </span>
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: 0.34, delay: 1.2, ease: EASE_CURVE }}
                className="flex items-center gap-3.5 sm:gap-5 text-slate-600 tabular-nums"
              >
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-[#08090D]">200+</span>
                  <span className="text-slate-500">{t('Projects', 'مشروع')}</span>
                </div>
                <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-[#08090D]">99.8%</span>
                  <span className="text-slate-500">{t('Success', 'نسبة النجاح')}</span>
                </div>
                <span aria-hidden="true" className="text-[#CBD5E1] hidden sm:inline">·</span>
                <div className="hidden sm:flex items-center gap-1.5">
                  <span className="font-bold text-[#08090D]">60fps</span>
                  <span className="text-slate-500">{t('High Perf', 'أداء فائق')}</span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* STAGE 06 — Portfolio Carousel (Progressive Card-by-Card Stagger Entrance + Off-Screen Pause) */}
          <div
            ref={carouselRef}
            className="lg:col-span-6 min-w-0 w-full relative z-10 h-[430px] sm:h-[520px] lg:h-[600px] xl:h-[660px] overflow-hidden rounded-3xl"
            style={{
              maskImage:
                'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
            }}
          >
            <div className="w-full h-full grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5 px-0.5 sm:px-1">
              {/* COLUMN 1 */}
              <div className="relative h-full overflow-hidden">
                <div
                  className={`flex flex-col gap-3.5 sm:gap-5 ${
                    shouldReduceMotion
                      ? ''
                      : `animate-hero-up ${shouldAnimateCarousel ? 'will-change-transform' : 'animate-marquee-paused'}`
                  }`}
                >
                  {[...column1Projects, ...column1Projects].map((proj, idx) => (
                    <motion.div
                      key={`col1-${idx}`}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1, y: 0, scale: 1 }
                          : { opacity: 0, y: 26, scale: 0.94 }
                      }
                      animate={
                        isHeroVisible
                          ? { opacity: 1, y: 0, scale: 1 }
                          : { opacity: 0, y: 26, scale: 0.94 }
                      }
                      transition={{
                        duration: 0.48,
                        delay: 0.68 + (idx % 5) * 0.11,
                        ease: EASE_CURVE,
                      }}
                    >
                      <Link
                        href={proj.url}
                        className="group relative block rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-[#DCE8FA] shadow-[0_10px_28px_rgba(8,9,13,0.06)] hover:border-[#3563FF]/55 hover:shadow-[0_16px_38px_rgba(53,99,255,0.14)] transition-all duration-300"
                      >
                        <div className="px-3 py-2 bg-[#F7FAFF] border-b border-[#E5EFFC] flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#3563FF]" />
                            <span className="w-2 h-2 rounded-full bg-[#0EA5E9]" />
                            <span className="w-2 h-2 rounded-full bg-slate-300" />
                          </div>
                          <span className="text-[9px] font-mono font-medium text-slate-500 truncate max-w-[100px]">
                            {proj.tag}
                          </span>
                        </div>

                        <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#EFF6FF]">
                          <Image
                            src={proj.image}
                            alt={t(proj.titleEn, proj.titleAr)}
                            fill
                            priority={idx === 0}
                            sizes="(max-width: 768px) 46vw, 24vw"
                            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>

                        <div className="p-3 sm:p-3.5 bg-white">
                          <p className="font-heading text-xs sm:text-sm text-[#08090D] truncate">
                            {t(proj.titleEn, proj.titleAr)}
                          </p>
                          <p className="text-[10px] sm:text-[11px] text-[#3563FF] font-medium mt-0.5 truncate">
                            {t(proj.categoryEn, proj.categoryAr)}
                          </p>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* COLUMN 2 */}
              <div className="relative h-full overflow-hidden">
                <div
                  className={`flex flex-col gap-3.5 sm:gap-5 ${
                    shouldReduceMotion
                      ? ''
                      : `animate-hero-down ${shouldAnimateCarousel ? 'will-change-transform' : 'animate-marquee-paused'}`
                  }`}
                >
                  {[...column2Projects, ...column2Projects].map((proj, idx) => (
                    <motion.div
                      key={`col2-${idx}`}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1, y: 0, scale: 1 }
                          : { opacity: 0, y: -26, scale: 0.94 }
                      }
                      animate={
                        isHeroVisible
                          ? { opacity: 1, y: 0, scale: 1 }
                          : { opacity: 0, y: -26, scale: 0.94 }
                      }
                      transition={{
                        duration: 0.48,
                        delay: 0.74 + (idx % 5) * 0.115,
                        ease: EASE_CURVE,
                      }}
                    >
                      <Link
                        href={proj.url}
                        className="group relative block rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-[#DCE8FA] shadow-[0_10px_28px_rgba(8,9,13,0.06)] hover:border-[#3563FF]/55 hover:shadow-[0_16px_38px_rgba(53,99,255,0.14)] transition-all duration-300"
                      >
                        <div className="px-3 py-2 bg-[#F7FAFF] border-b border-[#E5EFFC] flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#3563FF]" />
                            <span className="w-2 h-2 rounded-full bg-[#0EA5E9]" />
                            <span className="w-2 h-2 rounded-full bg-slate-300" />
                          </div>
                          <span className="text-[9px] font-mono font-medium text-slate-500 truncate max-w-[100px]">
                            {proj.tag}
                          </span>
                        </div>

                        <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#EFF6FF]">
                          <Image
                            src={proj.image}
                            alt={t(proj.titleEn, proj.titleAr)}
                            fill
                            priority={idx === 0}
                            sizes="(max-width: 768px) 46vw, 24vw"
                            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>

                        <div className="p-3 sm:p-3.5 bg-white">
                          <p className="font-heading text-xs sm:text-sm text-[#08090D] truncate">
                            {t(proj.titleEn, proj.titleAr)}
                          </p>
                          <p className="text-[10px] sm:text-[11px] text-[#3563FF] font-medium mt-0.5 truncate">
                            {t(proj.categoryEn, proj.categoryAr)}
                          </p>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
