'use client';

import React from 'react';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, MessageSquareCode } from 'lucide-react';

export function FinalCta() {
  const { t } = useApp();

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-[#08090D] text-white">
      {/* Volumetric background lights */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#3563FF]/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[400px] h-[250px] bg-[#0EA5E9]/15 blur-[120px] rounded-full pointer-events-none" />
      
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#3563FF] mb-6">
          <span>03</span>
          <span>·</span>
          <span>{t('READY TO SCALE', 'جاهزون للانطلاق')}</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08] text-balance mb-6">
          {t(
            'YOUR NEXT DIGITAL PRODUCT DESERVES BETTER ENGINEERING.',
            'منتجك الرقمي القادم يستحق بنية هندسية استثنائية.'
          )}
        </h2>

        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10 text-balance">
          {t(
            'Stop settling for fragile templates and sluggish user experiences. Let us build a fast, scalable, and beautifully crafted web application tailored to your ambitions.',
            'توقف عن الاعتماد على القوالب الهشة وتجارب التصفح البطيئة. دعنا نبني لك منصة رقمية سريعة وعصرية تلائم طموحات نموك.'
          )}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button
            href="/get-started"
            variant="accent"
            size="lg"
            icon={<ArrowUpRight className="w-5 h-5" />}
          >
            {t('Let’s Build Something Exceptional', 'دعنا نبني شيئاً استثنائياً')}
          </Button>
          <Button
            href="/contact"
            variant="outline"
            size="lg"
            className="text-white border-white/20 hover:bg-white/10"
            icon={<MessageSquareCode className="w-5 h-5" />}
          >
            {t('Direct Conversation', 'محادثة مباشرة')}
          </Button>
        </div>

        <div className="mt-12 text-xs font-mono text-slate-500">
          {t(
            'Fixed-Scope Proposals · Sub-Second Performance Standards · Global Availability',
            'عروض أسعار واضحة ومحددة · مستهدفات سرعة قياسية · جاهزية للتنفيذ الفوري'
          )}
        </div>
      </div>
    </section>
  );
}
