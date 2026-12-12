'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useReducedMotion } from 'motion/react';
import { Play, Pause, RotateCcw, ArrowLeft } from 'lucide-react';
import { useApp } from '@/lib/app-context';
import { SondevLogo } from '@/components/layout/mega-navbar';

const TOTAL_DURATION = 14.5;

interface CameraPose {
  tx: number;
  ty: number;
  tz: number;
  rx: number;
  ry: number;
  rz: number;
  scale: number;
  cardLift: number;
  pageOpacity: number;
  brandOpacity: number;
  brandScale: number;
  phaseLabelEn: string;
  phaseLabelAr: string;
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function easeInOutCubic(t: number): number {
  const u = clamp01(t);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
}

function easeOutQuart(t: number): number {
  const u = clamp01(t);
  return 1 - Math.pow(1 - u, 4);
}

function evaluateCameraPose(timeSec: number): CameraPose {
  const t = Math.max(0, Math.min(TOTAL_DURATION, timeSec));

  // Segment 1: 0.00s - 8.20s — Continuous oblique aerial glide across homepage surface
  const flightT = easeInOutCubic(clamp01(t / 8.2));
  let tx = lerp(90, -70, flightT);
  let ty = lerp(520, -740, flightT);
  let tz = lerp(60, 10, flightT);
  let rx = lerp(52, 44, flightT);
  let ry = lerp(-6, 5, flightT);
  let rz = lerp(-12, 8, flightT);
  let scale = lerp(0.96, 0.88, flightT);

  // Subtle spatial float elevation peak during hero & portfolio fly-over
  const cardLift = lerp(0.65, 1, smoothstep(0.6, 3.8, t)) * (1 - smoothstep(8.2, 9.15, t));

  // Segment 2: 7.75s - 9.25s — Controlled gimbal rise into full-page overhead composition
  if (t >= 7.75) {
    const riseT = easeInOutCubic(clamp01((t - 7.75) / (9.25 - 7.75)));
    tx = lerp(tx, 0, riseT);
    ty = lerp(ty, -120, riseT);
    tz = lerp(tz, 0, riseT);
    rx = lerp(rx, 0, riseT);
    ry = lerp(ry, 0, riseT);
    rz = lerp(rz, 0, riseT);
    scale = lerp(scale, 0.44, riseT);
  }

  // Segment 3: 9.25s - 9.47s — Overhead architectural lock (stays crisp at 0/0/0 scale 0.44)

  // Segment 4: 9.47s - 9.97s — Direct spatial dive straight toward Hero surface
  if (t >= 9.47) {
    const diveT = easeInOutCubic(clamp01((t - 9.47) / (9.97 - 9.47)));
    tx = lerp(0, 0, diveT);
    ty = lerp(-120, 420, diveT);
    tz = lerp(0, 140, diveT);
    rx = lerp(0, 8, diveT);
    scale = lerp(0.44, 1.12, diveT);
  }

  // Segment 5: 9.97s - 14.50s — Resolve from Hero dive into architectural SONDEV logo reveal
  const brandResolveT = easeOutQuart(clamp01((t - 9.97) / 1.15));
  const pageOpacity = t < 9.97 ? 1 : clamp01(1 - brandResolveT * 1.15);
  const brandOpacity = t < 9.97 ? 0 : brandResolveT;
  const brandScale = t < 9.97 ? 0.92 : lerp(0.92, 1, brandResolveT);

  let phaseLabelEn = '01 · Aerial Surface Flight';
  let phaseLabelAr = '01 · التحليق فوق الصفحة الرئيسية';

  if (t >= 7.75 && t < 9.25) {
    phaseLabelEn = '02 · Gimbal Overhead Rise';
    phaseLabelAr = '02 · الارتفاع للمنظور العلوي';
  } else if (t >= 9.25 && t < 9.47) {
    phaseLabelEn = '03 · Architectural Composition';
    phaseLabelAr = '03 · الإطار المعماري الكامل';
  } else if (t >= 9.47 && t < 9.97) {
    phaseLabelEn = '04 · Hero Focal Dive';
    phaseLabelAr = '04 · الغوص نحو الواجهة الرئيسية';
  } else if (t >= 9.97) {
    phaseLabelEn = '05 · SONDEV Signature Lockup';
    phaseLabelAr = '05 · الخاتمة والهوية البصرية';
  }

  return {
    tx,
    ty,
    tz,
    rx,
    ry,
    rz,
    scale,
    cardLift,
    pageOpacity,
    brandOpacity,
    brandScale,
    phaseLabelEn,
    phaseLabelAr,
  };
}

const SLAB_PROJECTS = [
  {
    title: 'Apex Dynamics',
    tag: '60 FPS 3D',
    metric: '+185% Dwell',
    image: '/assets/aistudio/WhatsApp_Image_2026-03-04_at_1.17.02_PM_9b64477c.jpeg',
    liftMultiplier: 44,
  },
  {
    title: 'Vanguard Wealth',
    tag: 'Sub-50ms Sync',
    metric: '0.38s LCP',
    image: '/assets/images/project_fintech_portal_1793388646235.jpg',
    liftMultiplier: 32,
  },
  {
    title: 'Aura Hospitality',
    tag: 'Booking Engine',
    metric: '+42% Direct',
    image: '/assets/aistudio/WhatsApp_Image_2026-03-04_at_1.17.02_PM__1__40339435.jpeg',
    liftMultiplier: 52,
  },
  {
    title: 'Archipelago Living',
    tag: 'Headless Store',
    metric: '99 Lighthouse',
    image: '/assets/images/project_ecommerce_luxury_1793388646017.jpg',
    liftMultiplier: 36,
  },
  {
    title: 'Aether AI Cloud',
    tag: '99.99% Uptime',
    metric: '50K+ Conns',
    image: '/assets/images/project_ai_platform_1793388647406.jpg',
    liftMultiplier: 48,
  },
  {
    title: 'SONDEV Studio',
    tag: 'Precision Eng',
    metric: '200+ Delivered',
    image: '/assets/images/agency_studio_space_1793388647334.jpg',
    liftMultiplier: 28,
  },
];

export function CinematicFlyover() {
  const { t } = useApp();
  const shouldReduceMotion = Boolean(useReducedMotion());

  const [currentTime, setCurrentTime] = useState(shouldReduceMotion ? 9.35 : 0);
  const [isPlaying, setIsPlaying] = useState(!shouldReduceMotion);
  const [fitScale, setFitScale] = useState(1);

  const stageRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);
  const timeRef = useRef<number>(shouldReduceMotion ? 9.35 : 0);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateScale = () => {
      const w = el.clientWidth;
      setFitScale(w > 0 ? Math.min(1, Math.max(0.32, (w - 32) / 1120)) : 1);
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const stopPlayback = useCallback(() => {
    setIsPlaying(false);
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    lastFrameRef.current = null;
  }, []);

  useEffect(() => {
    if (!isPlaying || shouldReduceMotion) return;

    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const deltaSec = Math.min((now - lastFrameRef.current) / 1000, 0.05);
      lastFrameRef.current = now;

      const nextTime = timeRef.current + deltaSec;
      if (nextTime >= TOTAL_DURATION) {
        timeRef.current = TOTAL_DURATION;
        setCurrentTime(TOTAL_DURATION);
        stopPlayback();
        return;
      }

      timeRef.current = nextTime;
      setCurrentTime(nextTime);
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameRef.current = null;
    };
  }, [isPlaying, shouldReduceMotion, stopPlayback]);

  const handleTogglePlay = () => {
    if (shouldReduceMotion) return;
    if (isPlaying) {
      stopPlayback();
      return;
    }
    if (timeRef.current >= TOTAL_DURATION - 0.05) {
      timeRef.current = 0;
      setCurrentTime(0);
    }
    lastFrameRef.current = null;
    setIsPlaying(true);
  };

  const handleReplay = () => {
    timeRef.current = 0;
    setCurrentTime(0);
    lastFrameRef.current = null;
    if (!shouldReduceMotion) {
      setIsPlaying(true);
    }
  };

  const handleScrub = (nextSec: number) => {
    stopPlayback();
    timeRef.current = nextSec;
    setCurrentTime(nextSec);
  };

  const pose = evaluateCameraPose(currentTime);
  const combinedScale = pose.scale * fitScale;

  return (
    <section
      aria-label={t('SONDEV 14.5-second 3D architectural fly-over', 'العرض المعماري ثلاثي الأبعاد لسون ديف')}
      className="relative w-full min-h-[100dvh] pt-24 pb-28 overflow-hidden flex flex-col justify-between bg-[radial-gradient(ellipse_90%_70%_at_50%_20%,#FFFFFF_0%,#F4F8FF_45%,#E5EFFD_100%)] text-[#08090D]"
    >
      {/* Bright Architectural Studio Floor & Soft Cyclorama Reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 68% 44% at 50% 62%, rgba(53, 99, 255, 0.09) 0%, rgba(14, 165, 233, 0.03) 50%, transparent 80%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-65"
        style={{
          backgroundSize: '48px 48px',
          backgroundImage:
            'linear-gradient(to right, rgba(53, 99, 255, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(53, 99, 255, 0.045) 1px, transparent 1px)',
          maskImage: 'radial-gradient(ellipse 80% 72% at 50% 50%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 72% at 50% 50%, black 30%, transparent 100%)',
        }}
      />

      {/* 3D Perspective Stage Viewport */}
      <div
        ref={stageRef}
        dir="ltr"
        className="relative z-10 flex-1 w-full flex items-center justify-center overflow-hidden"
        style={{ perspective: '1650px', perspectiveOrigin: '50% 48%' }}
      >
        {/* 0.00s - 9.97s Continuous 3D Homepage Architectural Slab */}
        {pose.pageOpacity > 0.01 && (
          <div
            className="relative"
            style={{
              opacity: pose.pageOpacity,
              transformStyle: 'preserve-3d',
              transform: `translate3d(${(pose.tx * fitScale).toFixed(2)}px, ${(pose.ty * fitScale).toFixed(2)}px, ${(pose.tz * fitScale).toFixed(2)}px) rotateX(${pose.rx.toFixed(2)}deg) rotateY(${pose.ry.toFixed(2)}deg) rotateZ(${pose.rz.toFixed(2)}deg) scale(${combinedScale.toFixed(4)})`,
              willChange: isPlaying ? 'transform, opacity' : 'auto',
            }}
          >
            {/* Soft Realistic Studio Floor Cast Shadow beneath the elevated slab */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 rounded-[48px] bg-[#08090D]/14"
              style={{
                transform: 'translateZ(-68px) scale(1.03)',
                filter: 'blur(36px)',
              }}
            />

            {/* Main 3D Homepage Surface Slab */}
            <div
              className="w-[1060px] rounded-[28px] border border-[#CFE0FA] bg-[#F5F9FF] shadow-[0_32px_90px_rgba(11,19,36,0.12)] overflow-visible p-7 space-y-7"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* 1. Miniature Sticky Navbar Header */}
              <div className="flex items-center justify-between px-6 py-4 rounded-2xl bg-white/95 border border-[#D8E6FA] shadow-sm">
                <SondevLogo />
                <div className="flex items-center gap-6 text-xs font-semibold text-slate-600">
                  <span>Services</span>
                  <span>Work</span>
                  <span>About</span>
                </div>
                <div className="px-4 py-2 rounded-full bg-gradient-to-r from-[#3563FF] to-[#1D4ED8] text-white text-xs font-bold shadow-sm">
                  Start a Project →
                </div>
              </div>

              {/* 2. Hero Composition Surface */}
              <div
                className="grid grid-cols-12 gap-6 items-center p-8 rounded-3xl border border-[#DCE8FA] bg-[linear-gradient(170deg,#FFFFFF_0%,#EEF4FF_55%,#E3EEFE_100%)] relative"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="col-span-6 space-y-4">
                  <div className="text-[10px] font-mono font-bold tracking-[0.22em] text-[#3563FF] uppercase">
                    SOFTWARE DEVELOPMENT AGENCY
                  </div>
                  <div className="font-heading text-4xl leading-[1.12] text-[#08090D]">
                    Turn Your <span className="text-[#3563FF]">Vision</span> Into Powerful Digital Solutions.
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Fast, responsive builds with page speed, precision engineering, and search visibility handled from day one.
                  </p>
                  <div className="flex items-center gap-3 pt-1">
                    <span className="px-5 py-2.5 rounded-full bg-[#3563FF] text-white text-xs font-bold shadow-md">
                      See our work →
                    </span>
                    <span className="px-5 py-2.5 rounded-full bg-white border border-[#CFE0FA] text-xs font-semibold text-[#08090D]">
                      Our services
                    </span>
                  </div>
                </div>

                {/* Lifting Hero Showcase Cards in Z-depth */}
                <div className="col-span-6 grid grid-cols-2 gap-4" style={{ transformStyle: 'preserve-3d' }}>
                  {SLAB_PROJECTS.slice(0, 4).map((proj, pIdx) => {
                    const liftZ = pose.cardLift * proj.liftMultiplier;
                    return (
                      <div
                        key={proj.title}
                        className="relative rounded-2xl bg-white border border-[#D8E6FA] overflow-hidden"
                        style={{
                          transform: `translateZ(${liftZ.toFixed(1)}px)`,
                          boxShadow: `0 ${Math.round(12 + liftZ * 0.45)}px ${Math.round(28 + liftZ * 0.8)}px rgba(53, 99, 255, ${0.12 + pose.cardLift * 0.08})`,
                        }}
                      >
                        <div className="relative aspect-[16/10] w-full bg-[#EFF6FF]">
                          <Image
                            src={proj.image}
                            alt={proj.title}
                            fill
                            sizes="240px"
                            priority={pIdx < 2}
                            className="object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="px-3 py-2 bg-white flex items-center justify-between gap-2">
                          <span className="font-heading text-[11px] text-[#08090D] truncate">
                            {proj.title}
                          </span>
                          <span className="font-mono text-[9px] font-bold text-[#3563FF] shrink-0">
                            {proj.tag}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3. Capabilities Ribbon */}
              <div className="px-6 py-3 rounded-xl bg-[#ECF3FF] border border-[#D8E6FA] flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-slate-600">
                <span>01 Digital Strategy</span>
                <span className="text-[#3563FF]">/</span>
                <span>02 UI/UX Design</span>
                <span className="text-[#3563FF]">/</span>
                <span>03 Frontend Engineering</span>
                <span className="text-[#3563FF]">/</span>
                <span>04 Full-Stack Systems</span>
                <span className="text-[#3563FF]">/</span>
                <span>05 Performance</span>
              </div>

              {/* 4. The Numbers Behind Our Success (Selected Floating Metrics) */}
              <div className="grid grid-cols-12 gap-5 items-center" style={{ transformStyle: 'preserve-3d' }}>
                <div className="col-span-5 p-6 rounded-2xl bg-white border border-[#D8E6FA] space-y-2">
                  <div className="text-[10px] font-mono font-bold text-[#3563FF] uppercase">
                    01 / MEASURABLE OUTCOMES
                  </div>
                  <div className="font-heading text-3xl text-[#08090D] leading-tight">
                    The <span className="text-[#3563FF]">Numbers</span> Behind Our Success
                  </div>
                  <p className="text-xs text-slate-600">
                    Measurable engineering outcomes across 200+ digital launches.
                  </p>
                </div>

                <div className="col-span-7 grid grid-cols-2 gap-4" style={{ transformStyle: 'preserve-3d' }}>
                  <div
                    className="p-5 rounded-2xl bg-gradient-to-br from-[#0EA5E9] to-[#3563FF] text-white"
                    style={{
                      transform: `translateZ(${(pose.cardLift * 38).toFixed(1)}px)`,
                      boxShadow: `0 22px 44px rgba(53, 99, 255, ${0.22 + pose.cardLift * 0.1})`,
                    }}
                  >
                    <div className="font-mono text-3xl font-black">95%</div>
                    <div className="text-xs font-semibold mt-1 text-sky-50">Client Retention Rate</div>
                  </div>

                  <div
                    className="p-5 rounded-2xl bg-white border border-[#D8E6FA]"
                    style={{
                      transform: `translateZ(${(pose.cardLift * 22).toFixed(1)}px)`,
                      boxShadow: '0 14px 32px rgba(53, 99, 255, 0.08)',
                    }}
                  >
                    <div className="font-mono text-3xl font-black text-[#08090D]">+200</div>
                    <div className="text-xs font-semibold mt-1 text-slate-600">Projects Delivered</div>
                  </div>

                  <div
                    className="p-5 rounded-2xl bg-white border border-[#D8E6FA]"
                    style={{
                      transform: `translateZ(${(pose.cardLift * 18).toFixed(1)}px)`,
                      boxShadow: '0 14px 32px rgba(53, 99, 255, 0.08)',
                    }}
                  >
                    <div className="font-mono text-3xl font-black text-[#08090D]">+3.2M</div>
                    <div className="text-xs font-semibold mt-1 text-slate-600">Users Reached</div>
                  </div>

                  <div
                    className="p-5 rounded-2xl bg-white border border-[#D8E6FA]"
                    style={{
                      transform: `translateZ(${(pose.cardLift * 34).toFixed(1)}px)`,
                      boxShadow: '0 18px 40px rgba(53, 99, 255, 0.12)',
                    }}
                  >
                    <div className="font-mono text-3xl font-black text-[#3563FF]">40%</div>
                    <div className="text-xs font-semibold mt-1 text-slate-600">Conversion Lift</div>
                  </div>
                </div>
              </div>

              {/* 5. Featured Work Elevated Cards */}
              <div className="grid grid-cols-3 gap-5" style={{ transformStyle: 'preserve-3d' }}>
                {SLAB_PROJECTS.slice(2, 5).map((proj, idx) => {
                  const liftZ = pose.cardLift * (28 + idx * 11);
                  return (
                    <div
                      key={proj.title}
                      className="rounded-2xl bg-white border border-[#D8E6FA] overflow-hidden"
                      style={{
                        transform: `translateZ(${liftZ.toFixed(1)}px)`,
                        boxShadow: `0 18px 42px rgba(53, 99, 255, ${0.09 + pose.cardLift * 0.07})`,
                      }}
                    >
                      <div className="relative h-36 w-full bg-[#EFF6FF]">
                        <Image
                          src={proj.image}
                          alt={proj.title}
                          fill
                          sizes="300px"
                          className="object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="p-4 flex items-center justify-between">
                        <span className="font-heading text-sm text-[#08090D]">{proj.title}</span>
                        <span className="font-mono text-[10px] font-bold text-[#3563FF]">
                          {proj.metric}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 6. Monumental Pacifico Footer Surface */}
              <div className="rounded-3xl bg-white border border-[#CFE0FA] p-6 space-y-4">
                <div className="font-logo text-[72px] leading-none flex items-baseline justify-between tracking-tight">
                  <span className="text-[#08090D]">S</span>
                  <span className="text-[#08090D]">O</span>
                  <span className="text-[#08090D]">N</span>
                  <span className="text-[#3563FF]">D</span>
                  <span className="text-[#08090D]">E</span>
                  <span className="text-[#08090D]">V</span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[#EFF6FF] text-xs text-slate-500 font-mono">
                  <span>Your Trusted Digital Engineering Partner</span>
                  <span>Web · Mobile · Cloud · SaaS</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 9.97s - 14.50s — Final SONDEV Logo Tile & Brand Signature Reveal */}
        {pose.brandOpacity > 0.01 && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
            style={{
              opacity: pose.brandOpacity,
              transform: `scale(${pose.brandScale.toFixed(4)})`,
            }}
          >
            <div className="relative flex flex-col items-center gap-6 pointer-events-auto">
              {/* Architectural Sculpted Origami Tile Pedestal */}
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-[28px] bg-white border border-[#CFE0FA] shadow-[0_28px_70px_rgba(53,99,255,0.18)] flex items-center justify-center">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-20 h-20"
                >
                  <defs>
                    <linearGradient id="showcaseSkyRibbon" x1="16" y1="16" x2="84" y2="52" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="50%" stopColor="#0EA5E9" />
                      <stop offset="100%" stopColor="#0066FF" />
                    </linearGradient>
                    <linearGradient id="showcaseCobaltRibbon" x1="16" y1="48" x2="84" y2="84" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#0284C7" />
                      <stop offset="50%" stopColor="#0066FF" />
                      <stop offset="100%" stopColor="#1E40AF" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 50 14 L 78 29 C 82 31 82 36 78 39 L 48 57 L 28 45 L 56 31 L 32 18 L 48 14 Z"
                    fill="url(#showcaseSkyRibbon)"
                  />
                  <path
                    d="M 50 86 L 22 71 C 18 69 18 64 22 61 L 52 43 L 72 55 L 44 69 L 68 82 L 52 86 Z"
                    fill="url(#showcaseCobaltRibbon)"
                  />
                </svg>
              </div>

              <div className="font-heading text-5xl sm:text-7xl tracking-tight text-[#08090D]">
                SON<span className="text-[#3563FF]">DEV</span>
              </div>

              <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
                {t(
                  'Digital experiences, engineered with precision.',
                  'تجارب رقمية مصممة ومطورة بدقة هندسية.'
                )}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  href="/work"
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-[#3563FF] to-[#1D4ED8] text-white text-xs sm:text-sm font-bold shadow-[0_12px_28px_rgba(53,99,255,0.28)] hover:scale-[1.02] transition-transform"
                >
                  {t('Explore Live Case Studies', 'استكشف الأعمال الحقيقية')}
                </Link>
                <button
                  type="button"
                  onClick={handleReplay}
                  className="px-5 py-3 rounded-full bg-white border border-[#CFE0FA] text-xs sm:text-sm font-semibold text-[#08090D] hover:border-[#3563FF] transition-colors cursor-pointer"
                >
                  {t('Replay 14.5s Fly-Over', 'إعادة العرض')}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Unobtrusive Studio Timeline Controls Docked at Bottom */}
      <div className="fixed bottom-4 inset-x-0 z-30 px-4 sm:px-6 pointer-events-none">
        <div className="max-w-4xl mx-auto rounded-2xl bg-white/95 backdrop-blur-md border border-[#CFE0FA] shadow-[0_16px_44px_rgba(8,9,13,0.1)] px-4 sm:px-5 py-3 pointer-events-auto space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                disabled={shouldReduceMotion}
                aria-label={isPlaying ? t('Pause fly-over', 'إيقاف مؤقت') : t('Play fly-over', 'تشغيل العرض')}
                className="w-9 h-9 rounded-xl bg-[#3563FF] hover:bg-[#1D4ED8] disabled:opacity-50 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={handleReplay}
                aria-label={t('Restart fly-over', 'إعادة من البداية')}
                className="w-9 h-9 rounded-xl bg-[#EFF6FF] hover:bg-[#DCEBFF] border border-[#CFE0FA] text-[#08090D] flex items-center justify-center transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <div className="ms-1 text-start">
                <div className="text-xs font-mono font-bold text-[#08090D]">
                  {t(pose.phaseLabelEn, pose.phaseLabelAr)}
                </div>
                <div className="text-[11px] font-mono tabular-nums text-slate-500">
                  {currentTime.toFixed(2)}s / {TOTAL_DURATION.toFixed(2)}s
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {shouldReduceMotion && (
                <div className="flex items-center gap-1.5">
                  {[
                    { label: 'Aerial', tSec: 3.5 },
                    { label: 'Overhead', tSec: 9.35 },
                    { label: 'Signature', tSec: 12.2 },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => handleScrub(preset.tSec)}
                      className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] hover:bg-[#DCEBFF] text-[11px] font-mono font-bold text-[#3563FF] cursor-pointer"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              )}

              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F5F9FF] hover:bg-[#EFF6FF] border border-[#D8E6FA] text-xs font-semibold text-[#08090D] transition-colors whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{t('Exit Studio', 'العودة للموقع')}</span>
              </Link>
            </div>
          </div>

          {/* Scrub Timeline */}
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={TOTAL_DURATION}
              step={0.01}
              value={currentTime}
              onChange={(e) => handleScrub(parseFloat(e.target.value))}
              aria-label={t('Fly-over timeline scrub', 'شريط التحكم الزمني في العرض')}
              className="w-full accent-[#3563FF] cursor-pointer h-1.5"
            />
          </div>

          <p className="text-[10.5px] font-mono text-slate-500 text-center">
            {t(
              'Real-time interactive CSS 3D browser presentation (not an exported .mp4 video file).',
              'عرض تفاعلي حي بتقنية CSS 3D مباشرة داخل المتصفح (وليس ملف فيديو MP4 مُصدَّر).'
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
