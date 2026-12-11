'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { processStages } from '@/lib/data';
import { ArrowUpRight, CheckCircle2, UserCheck } from 'lucide-react';

export function ProcessClient() {
  const { t } = useApp();

  return (
    <div className="pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 bg-transparent min-h-screen text-start selection:bg-[#0066FF] selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066FF] mb-3">
            {t('The Project Journey', 'مسار تنفيذ المشاريع')}
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#0B1324] leading-[1.08] text-balance mb-6">
            {t(
              'PRECISION ENGINEERING. FROM FIRST DISCOVERY TO GLOBAL SCALE.',
              'هندسة متقنة. من الجلسة الاستكشافية الأولى وحتى الإطلاق العالمي.'
            )}
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed text-balance">
            {t(
              'A transparent, six-stage product lifecycle engineered to eliminate ambiguity, mitigate scope creep, and ensure every milestone meets production-grade standards.',
              'دورة عمل منهجية من ست مراحل صُممت لإزالة أي غموض، والتحكم الدقيق في نطاق العمل، وضمان مطابقة كل مخرج للمواصفات العالمية.'
            )}
          </p>
        </div>

        <div className="space-y-8 sm:space-y-10 mb-24">
          {processStages.map((stage) => (
            <div
              key={stage.step}
              className="p-8 sm:p-12 rounded-3xl border border-[#D8E6FA] bg-white/95 shadow-[0_10px_28px_rgba(0,102,255,0.06)] transition-all hover:border-[#0066FF]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl sm:text-4xl font-black font-mono text-[#0066FF]">
                      {stage.step}
                    </span>
                    <span className="text-xs font-mono uppercase text-[#64748B]">
                      Phase {stage.step}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-[#0B1324]">
                    {t(stage.titleEn, stage.titleAr)}
                  </h2>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {t(stage.summaryEn, stage.summaryAr)}
                  </p>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <div className="text-xs font-mono font-bold uppercase text-[#64748B]">
                    {t('Key Activities & Workstreams', 'الأنشطة والمهام الرئيسية')}
                  </div>
                  <div className="space-y-2.5">
                    {stage.detailsEn.map((detail, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155]">
                        <CheckCircle2 className="w-4 h-4 text-[#0066FF] shrink-0 mt-0.5" />
                        <span>{t(detail, stage.detailsAr[idx] || detail)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-3 p-5 rounded-2xl bg-[#F5F9FF] border border-[#CFE0FA] space-y-4">
                  <div>
                    <div className="text-[11px] font-mono text-[#64748B] uppercase mb-1">
                      {t('Formal Deliverable', 'المخرج المعتمد')}
                    </div>
                    <div className="text-xs font-bold text-[#0B1324]">
                      {t(stage.deliverableEn, stage.deliverableAr)}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#D8E6FA]">
                    <div className="flex items-center gap-1.5 text-xs font-mono text-[#0066FF] font-semibold">
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>{t('Client Approval Point', 'نقطة المراجعة والاعتماد')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0EA5E9] via-[#0066FF] to-[#1D4ED8] text-white border border-white/20 text-center shadow-[0_24px_60px_rgba(0,102,255,0.25)]">
          <h2 className="text-2xl sm:text-4xl font-bold mb-4">
            {t('Ready to initiate Stage 01?', 'هل أنت مستعد لبدء المرحلة الأولى؟')}
          </h2>
          <p className="text-sm sm:text-base text-[#E0F2FE] max-w-xl mx-auto mb-8">
            {t(
              'Our discovery process takes under an hour and yields a concrete technical specification for your product.',
              'جلستنا الاستكشافية تستغرق أقل من ساعة وتنتج وثيقة مواصفات معمارية وفنية واضحة لمشروعك.'
            )}
          </p>
          <Link
            href="/get-started"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0066FF] font-bold text-sm hover:bg-[#F5F9FF] shadow-lg transition-all"
          >
            <span>{t('Start Discovery Intake', 'ابدأ استبيان الاكتشاف والتخطيط')}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
