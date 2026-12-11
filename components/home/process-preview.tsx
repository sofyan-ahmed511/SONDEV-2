'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { SectionHeading } from '@/components/ui/section-heading';
import { Button } from '@/components/ui/button';
import { processStages } from '@/lib/data';
import { ArrowUpRight } from 'lucide-react';

export function ProcessPreview() {
  const { t } = useApp();

  return (
    <section className="py-20 lg:py-28 border-b border-black/[0.06] dark:border-white/[0.06] bg-[#FAFAFC] dark:bg-[#08090D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <SectionHeading
            kicker={t('How We Deliver', 'منهجية العمل')}
            title={t(
              'A structured, transparent engineering lifecycle.',
              'دورة عمل هندسية شفافة ومنظمة تضمن النجاح.'
            )}
            description={t(
              'No black boxes or vague delays. Every sprint produces tangible milestones, verifiable deliverables, and clear review checkpoints.',
              'بدون غموض أو تأخيرات غير مبررة. كل مرحلة تنتج مخرجات برمجية وتصميمية ملموسة يتم مراجعتها واعتمادها معك خطوة بخطوة.'
            )}
            className="mb-0"
          />
          <Button href="/process" variant="outline" size="md" icon={<ArrowUpRight className="w-4 h-4" />}>
            {t('Explore Full Process', 'اطلع على تفاصيل المراحل')}
          </Button>
        </div>

        {/* 6 Step Visual Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {processStages.map((stage) => (
            <div
              key={stage.step}
              className="p-8 rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#0E1017] flex flex-col justify-between hover:border-[#3563FF]/50 transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-2xl font-black font-mono text-[#3563FF] group-hover:text-[#0EA5E9] transition-colors">
                    {stage.step}
                  </span>
                  <span className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase">
                    Stage {stage.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  {t(stage.titleEn, stage.titleAr)}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t(stage.summaryEn, stage.summaryAr)}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-black/[0.06] dark:border-white/[0.06]">
                <div className="text-[11px] font-mono text-slate-400 uppercase mb-1">
                  {t('Key Deliverable', 'المخرج الرئيسي')}
                </div>
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                  {t(stage.deliverableEn, stage.deliverableAr)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
