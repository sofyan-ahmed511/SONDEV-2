'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, Code2, Layers, Cpu, ShieldCheck } from 'lucide-react';

export function Hero() {
  const { t, isRtl } = useApp();

  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden border-b border-black/[0.06] dark:border-white/[0.06] bg-[#FAFAFC] dark:bg-[#08090D] py-16 lg:py-24">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#3563FF]/10 dark:bg-[#3563FF]/15 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-2/3 right-1/4 w-[350px] h-[250px] bg-[#0EA5E9]/8 blur-[100px] rounded-full pointer-events-none" />

      {/* Grid texture overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Editorial Headline & Copy */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-start">
            {/* Unboxed natural kicker */}
            <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
              <span className="text-[#3563FF] font-bold">01</span>
              <span>·</span>
              <span className="text-slate-700 dark:text-slate-200">
                {t('Bespoke Digital Product Studio', 'استوديو هندسة وتطوير المنتجات الرقمية')}
              </span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.08] text-balance">
              {t('WE ENGINEER', 'نبتكر ونصمم')}{' '}
              <span className="text-[#3563FF] underline decoration-[#3563FF]/30 decoration-4 underline-offset-8">
                {t('DIGITAL EXPERIENCES', 'تجارب رقمية')}
              </span>{' '}
              {t('THAT MOVE BUSINESS FORWARD.', 'تقود أعمالك نحو المستقبل.')}
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl text-balance">
              {t(
                'We design and develop fast, scalable, conversion-focused websites and web applications. Combining Swiss typographic discipline with cutting-edge frontend engineering.',
                'نصمم ونبني مواقع وتطبيقات ويب فائقة السرعة والتجاوب تزيد من مبيعاتك وتعزز ريادتك في السوق، بهندسة معمارية نظيفة ودقة بصرية متناهية.'
              )}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button
                href="/get-started"
                variant="primary"
                size="lg"
                icon={<ArrowUpRight className="w-4 h-4" />}
              >
                {t('Start a Project', 'ابدأ مشروعك معنا')}
              </Button>
              <Button
                href="/work"
                variant="outline"
                size="lg"
              >
                {t('Explore Our Work', 'استعرض أعمالنا')}
              </Button>
            </div>

            {/* Trust line */}
            <div className="pt-4 flex items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
              <span>{t('Strategy', 'استراتيجية')}</span>
              <span>·</span>
              <span>{t('Design', 'تصميم')}</span>
              <span>·</span>
              <span>{t('Engineering', 'هندسة برمجية')}</span>
              <span>·</span>
              <span className="text-[#0EA5E9] font-semibold">{t('Growth', 'نمو متسارع')}</span>
            </div>
          </div>

          {/* Right Column: High-Fidelity Interactive Visual */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-black/[0.08] dark:border-white/[0.12] bg-[#08090D] shadow-2xl group transition-transform duration-500 hover:scale-[1.01]">
              {/* Browser bar header */}
              <div className="px-4 py-3 bg-[#0E1017] border-b border-white/[0.08] flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#0EA5E9]/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#60A5FA]/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#3563FF]/80" />
                </div>
                <div className="text-[11px] font-mono text-slate-400 tracking-wider">
                  kinetic-platform.v3.live
                </div>
                <div className="w-12 text-end text-[10px] font-mono text-slate-500">
                  99.9%
                </div>
              </div>

              {/* High-Fidelity Generated Visual */}
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/assets/images/hero_kinetic_interface_1793388644528.jpg"
                  alt="High performance digital engineering architecture preview"
                  fill
                  priority
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/90 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Bottom Telemetry Strip */}
              <div className="p-4 bg-[#08090D] border-t border-white/[0.08] grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.04]">
                  <div className="text-slate-400 text-[10px]">{t('LCP SPEED', 'سرعة التحميل')}</div>
                  <div className="text-[#3563FF] font-bold text-sm">0.38s</div>
                </div>
                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.04]">
                  <div className="text-slate-400 text-[10px]">{t('LIGHTHOUSE', 'مؤشر الجودة')}</div>
                  <div className="text-white font-bold text-sm">99/100</div>
                </div>
                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.04]">
                  <div className="text-slate-400 text-[10px]">{t('CONVERSION', 'زيادة التحويل')}</div>
                  <div className="text-[#0EA5E9] font-bold text-sm">+42%</div>
                </div>
              </div>
            </div>

            {/* Subtle glow edge behind visual */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#3563FF]/20 to-[#0EA5E9]/20 rounded-2xl blur-xl -z-10 opacity-70" />
          </div>
        </div>
      </div>
    </section>
  );
}
