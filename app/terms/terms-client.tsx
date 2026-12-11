'use client';

import React from 'react';
import { useApp } from '@/lib/app-context';
import { Hairline } from '@/components/ui/hairline';

export function TermsClient() {
  const { t } = useApp();

  return (
    <div className="pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 bg-transparent min-h-screen text-start selection:bg-[#0066FF] selection:text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066FF] mb-3">
            {t('Legal Documentation', 'الوثائق القانونية')}
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#0B1324] mb-4">
            {t('Terms of Service', 'شروط الاستخدام والتعاقد')}
          </h1>
          <p className="text-xs font-mono text-[#64748B]">
            {t('Effective: October 2026 · SONDEV DIGITAL SYSTEMS', 'سارية المفعول: أكتوبر 2026 · شركة سون ديف للأنظمة الرقمية')}
          </p>
        </div>

        <Hairline variant="subtle" className="mb-10" />

        <div className="p-8 sm:p-10 rounded-3xl bg-white/95 border border-[#D8E6FA] shadow-[0_12px_36px_rgba(0,102,255,0.06)] space-y-8 text-sm sm:text-base text-[#475569] leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#0B1324]">
              {t('1. Website Use & Proprietary Content', '1. استخدام الموقع والمحتوى')}
            </h2>
            <p>
              {t(
                'All architectural diagrams, visual demonstrations, code examples, and brand trademarks displayed on this domain are the intellectual property of SONDEV DIGITAL SYSTEMS unless otherwise stated.',
                'كافة المخططات المعمارية، والنماذج التفاعلية، والأكواد المعروضة على هذا الموقع هي ملكية فكرية حصرية لشركة سون ديف ما لم يُنص على خلاف ذلك.'
              )}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#0B1324]">
              {t('2. Proposals and Commercial Agreements', '2. عروض الأسعار والاتفاقيات')}
            </h2>
            <p>
              {t(
                'Estimates and questionnaire summaries generated on this platform serve as non-binding planning guides. Binding engagements are governed exclusively by formal Master Services Agreements (MSA) and executed Statements of Work (SOW).',
                'التقديرات الناتجة عن الاستبيان تمثل دليلاً تخطيطياً غير ملزم. العقود الرسمية الملزمة تخضع لاتفاقيات تقديم الخدمات المعتمدة (MSA) ونطاق العمل الموقع بين الطرفين.'
              )}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#0B1324]">
              {t('3. Intellectual Property Handover', '3. تسليم حقوق الملكية الفكرية')}
            </h2>
            <p>
              {t(
                'Upon complete settlement of contractual milestones, all bespoke source code, UI design tokens, documentation, and asset files are assigned 100% to the client without ongoing licensing fees or proprietary lock-ins.',
                'عند سداد كامل المستحقات التعاقدية المعتمدة، تنتقل ملكية الكود المصدري المطور، ونظام التصميم، والملفات بالكامل إلى العميل بنسبة 100% بدون أي رسوم تراخيص مستمرة.'
              )}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#0B1324]">
              {t('4. Limitation of Liability', '4. حدود المسؤولية القانونية')}
            </h2>
            <p>
              {t(
                'This website is provided on an "as-is" basis for informational and portfolio demonstration purposes. Specific technical service warranties and SLA guarantees are stipulated in individual client agreements.',
                'يُقدم هذا الموقع بحالته الراهنة لأغراض التعريف بالأعمال والخدمات. الضمانات الفنية واتفاقيات مستوى الخدمة (SLA) تُحدد في العقود المستقلة مع كل عميل.'
              )}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
