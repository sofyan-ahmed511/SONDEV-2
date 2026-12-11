'use client';

import React, { useEffect, useId, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '@/lib/app-context';
import {
  useIntroPhase,
  setIntroPhase,
  skipIntroToHero,
  completeIntroImmediately,
} from '@/lib/intro-store';
import { LogoReveal } from '@/components/intro/logo-reveal';

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export function IntroExperience() {
  const phase = useIntroPhase();
  const pathname = usePathname();
  const { t, isRtl } = useApp();
  const maskId = useId();
  const gradId = useId();
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  // Ensure intro never traps non-home internal navigation
  useEffect(() => {
    if (pathname !== '/' && (phase === 'active' || phase === 'transitioning')) {
      clearTimers();
      completeIntroImmediately();
    }
  }, [pathname, phase]);

  // Orchestrate unhurried Intro -> Expanding Portal Transition -> Distinct Staggered Hero Reveal
  useEffect(() => {
    if (pathname !== '/') return;

    document.documentElement.removeAttribute('data-intro');

    if (phase === 'active') {
      clearTimers();

      // Allow full graceful logo construction + wordmark appreciation (~2.75s)
      const transitionTimer = window.setTimeout(() => {
        setIntroPhase('transitioning');
      }, 2750);

      // Once expanding portal clears viewport (~0.75s), begin distinct Hero content cascade
      const heroRevealTimer = window.setTimeout(() => {
        setIntroPhase('hero-reveal');
      }, 3500);

      // Final settle once all 7 Hero stages finish cascading
      const settleTimer = window.setTimeout(() => {
        setIntroPhase('complete');
      }, 5150);

      timersRef.current = [transitionTimer, heroRevealTimer, settleTimer];
      return clearTimers;
    }

    if (phase === 'hero-reveal') {
      clearTimers();
      const settleTimer = window.setTimeout(() => {
        setIntroPhase('complete');
      }, 1650);

      timersRef.current = [settleTimer];
      return clearTimers;
    }

    return undefined;
  }, [phase, pathname]);

  const handleSkip = () => {
    clearTimers();
    skipIntroToHero();
  };

  const isIntroMounted =
    pathname === '/' && (phase === 'active' || phase === 'transitioning');

  return (
    <AnimatePresence>
      {isIntroMounted && (
        <motion.div
          key="sondev-signature-intro"
          role="dialog"
          aria-modal="true"
          aria-label={t('SONDEV Brand Introduction', 'مقدمة العلامة التجارية لسون ديف')}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.28, ease: 'easeOut' } }}
          className={`fixed inset-0 z-[100] overflow-hidden select-none flex items-center justify-center ${
            phase === 'transitioning' ? 'pointer-events-none' : 'pointer-events-auto touch-none'
          }`}
        >
          {/* SVG Center-Outward Portal Mask Using Exact Website Icy-Blue Canvas */}
          <svg
            aria-hidden="true"
            viewBox="-50 -50 100 100"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F9FBFF" />
                <stop offset="52%" stopColor="#EEF4FF" />
                <stop offset="100%" stopColor="#E3EEFE" />
              </linearGradient>

              <mask id={maskId}>
                <rect x="-150" y="-150" width="300" height="300" fill="white" />
                <motion.circle
                  cx="0"
                  cy="0"
                  fill="black"
                  initial={{ r: 0 }}
                  animate={{ r: phase === 'transitioning' ? 128 : 0 }}
                  transition={{ duration: 0.82, ease: SMOOTH_EASE }}
                />
              </mask>
            </defs>

            {/* Primary Icy-White/Sky-Blue Stage Masked Open From Center Logo */}
            <rect
              x="-150"
              y="-150"
              width="300"
              height="300"
              fill={`url(#${gradId})`}
              mask={`url(#${maskId})`}
            />

            {/* Expanding Portal Perimeter Rim Traces (Electric Blue + Sky Cyan) */}
            {phase === 'transitioning' && (
              <>
                <motion.circle
                  cx="0"
                  cy="0"
                  fill="none"
                  stroke="#3563FF"
                  strokeWidth="0.6"
                  initial={{ r: 0, opacity: 0.9 }}
                  animate={{ r: 128, opacity: 0 }}
                  transition={{ duration: 0.82, ease: SMOOTH_EASE }}
                />
                <motion.circle
                  cx="0"
                  cy="0"
                  fill="none"
                  stroke="#0EA5E9"
                  strokeWidth="0.32"
                  initial={{ r: 0, opacity: 0.85 }}
                  animate={{ r: 120, opacity: 0 }}
                  transition={{ duration: 0.78, delay: 0.05, ease: SMOOTH_EASE }}
                />
              </>
            )}
          </svg>

          {/* Atmospheric Website Lighting & Precision Grid Details */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: phase === 'transitioning' ? 0 : 1,
              scale: phase === 'transitioning' ? 1.03 : 1,
            }}
            transition={{ duration: 0.48, ease: SMOOTH_EASE }}
            className="absolute inset-0 pointer-events-none"
          >
            {/* Soft White-Sky Center Lift */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 56% 50% at 50% 44%, rgba(255, 255, 255, 0.94) 0%, transparent 72%)',
              }}
            />

            {/* Controlled Electric-Blue Ambient Illumination */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 46% 42% at 62% 38%, rgba(53, 99, 255, 0.12) 0%, transparent 72%)',
              }}
            />

            {/* Soft Sky-Cyan Lower Ambient Reflection */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 38% 34% at 38% 66%, rgba(14, 165, 233, 0.085) 0%, transparent 72%)',
              }}
            />

            {/* Fine Technical Grid Fading Smoothly Toward Edges */}
            <div
              className="absolute inset-0 opacity-75"
              style={{
                backgroundSize: '44px 44px',
                backgroundImage:
                  'linear-gradient(to right, rgba(53, 99, 255, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(53, 99, 255, 0.055) 1px, transparent 1px)',
                maskImage:
                  'radial-gradient(ellipse 68% 64% at 50% 50%, black 22%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 68% 64% at 50% 50%, black 22%, transparent 100%)',
              }}
            />

            {/* Architectural Corner Brackets Matching Light Palette */}
            <div className="hidden sm:block absolute top-8 start-8 w-5 h-5 border-t border-s border-[#B8D2FA]" />
            <div className="hidden sm:block absolute top-8 end-8 w-5 h-5 border-t border-e border-[#3563FF]/45" />
            <div className="hidden sm:block absolute bottom-8 start-8 w-5 h-5 border-b border-s border-[#0EA5E9]/45" />
            <div className="hidden sm:block absolute bottom-8 end-8 w-5 h-5 border-b border-e border-[#B8D2FA]" />

            {/* Subtle Architectural Coordinates */}
            <div className="hidden md:flex absolute top-8 inset-x-16 items-center justify-between text-[10px] font-mono tracking-[0.26em] text-slate-400 uppercase">
              <span>51.45° N · 2.58° W</span>
              <span>BUILD · INNOVATE · GROW</span>
            </div>
          </motion.div>

          {/* CENTRAL BRAND CONSTRUCTION COMPOSITION */}
          <motion.div
            animate={
              phase === 'transitioning'
                ? { opacity: 0, y: -12, scale: 1.05 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.46, ease: SMOOTH_EASE }}
            className="relative z-10 flex flex-col items-center justify-center text-center px-6 max-w-2xl"
          >
            {/* Actual S-Shaped SONDEV Emblem Reveal */}
            <LogoReveal />

            {/* Secondary Wordmark Reveal via Masked Unfold */}
            <div className="mt-7 sm:mt-8 overflow-hidden" dir="ltr">
              <motion.div
                initial={{
                  clipPath: 'inset(0% 0% 100% 0%)',
                  y: 18,
                  opacity: 0,
                  letterSpacing: '0.16em',
                }}
                animate={{
                  clipPath: 'inset(0% 0% 0% 0%)',
                  y: 0,
                  opacity: 1,
                  letterSpacing: '0.03em',
                }}
                transition={{ duration: 0.72, delay: 1.32, ease: SMOOTH_EASE }}
                className="font-heading text-4xl sm:text-5xl md:text-6xl text-[#08090D] leading-none [font-synthesis:none]"
              >
                SONDEV
              </motion.div>
            </div>

            {/* Subtle Controlled Divider Line (Sky Cyan to Electric Blue) */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.62, delay: 1.56, ease: SMOOTH_EASE }}
              className="mt-4 h-[1.5px] w-24 sm:w-32 bg-gradient-to-r from-[#0EA5E9] via-[#3563FF] to-[#1D4ED8] origin-center"
            />

            {/* Supporting Engineering Signature */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 1.72, ease: SMOOTH_EASE }}
              className={`mt-4 text-[10px] sm:text-xs font-mono tracking-[0.22em] sm:tracking-[0.28em] text-slate-600 uppercase ${
                isRtl ? 'tracking-normal sm:tracking-normal font-sans text-xs sm:text-sm' : ''
              }`}
            >
              {t(
                'DIGITAL EXPERIENCES. ENGINEERED WITH PRECISION.',
                'تجارب رقمية. مصممة بدقة هندسية.'
              )}
            </motion.p>
          </motion.div>

          {/* Subtle Accessible Skip Intro Action */}
          {phase === 'active' && (
            <motion.button
              type="button"
              onClick={handleSkip}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.55 }}
              className="fixed bottom-6 end-5 sm:bottom-9 sm:end-10 z-20 inline-flex items-center gap-2 min-h-[42px] px-4 sm:px-5 py-2 rounded-full border border-[#CFE0FA] bg-white/90 hover:border-[#3563FF] hover:bg-white text-xs text-[#08090D] shadow-[0_6px_18px_rgba(53,99,255,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3563FF] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t('Skip Intro', 'تخطي المقدمة')}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#3563FF] rtl:rotate-180" />
            </motion.button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
