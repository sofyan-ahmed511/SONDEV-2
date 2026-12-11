'use client';

import React from 'react';
import { useApp } from '@/lib/app-context';
import { SectionHeading } from '@/components/ui/section-heading';
import { CheckCircle2, ShieldCheck, FileCode, Gauge, KeyRound, Award } from 'lucide-react';

export function TrustPrinciples() {
  const { t } = useApp();

  const standards = [
    {
      icon: Gauge,
      titleEn: 'Core Web Vitals Guarantee',
      titleAr: 'ضمان مؤشرات سرعة الويب',
      descEn: 'We benchmark every production build against Google Lighthouse, targeting 95+ performance scores and sub-second Largest Contentful Paint.',
      descAr: 'نقيس كل تحديث برمجي وفق معايير Google Lighthouse الدقيقة لضمان سرعة تحميل فورية واستقرار كامل للواجهة.'
    },
    {
      icon: FileCode,
      titleEn: '100% Strict Type Safety',
      titleAr: 'كود نقي وخالٍ من الأخطاء العشوائية',
      descEn: 'Zero `any` escape hatches. We write comprehensive TypeScript types and validated API schemas that eliminate runtime regressions.',
      descAr: 'نكتب أكواداً برمجية صارمة ومحمية بلغة TypeScript تمنع الأخطاء غير المتوقعة وتضمن سهولة الصيانة والتطوير.'
    },
    {
      icon: KeyRound,
      titleEn: 'Total IP & Code Ownership',
      titleAr: 'ملكية فكرية وكود مصدري كامل لك',
      descEn: 'You own 100% of the repository, assets, documentation, and credentials upon project sign-off. Zero proprietary lock-in.',
      descAr: 'تمتلك كامل الكود المصدري، والتصميمات، وحسابات الخوادم دون أي شروط احتكارية أو قيود مستقبلية.'
    },
    {
      icon: ShieldCheck,
      titleEn: 'WCAG 2.2 AA Accessibility',
      titleAr: 'معايير إمكانية الوصول وسهولة الاستخدام',
      descEn: 'High-contrast ratios, keyboard focus indicators, screen-reader friendly semantic DOM tree, and reduced-motion compliance.',
      descAr: 'تباين ألوان مدروس بعناية، توافق تام مع قوارئ الشاشة ولوحة المفاتيح، وسهولة تصفح لكافة فئات المستخدمين.'
    },
    {
      icon: Award,
      titleEn: 'Isolated Staging Environments',
      titleAr: 'بيئة معاينة تجريبية قبل الإطلاق',
      descEn: 'Preview every feature on dedicated staging URLs before anything touches your production domain or live customers.',
      descAr: 'معاينة حية وتجربة شاملة لكل الميزات على روابط تجريبية مخصصة ومحمية قبل اعتماد النشر على الدومين الرئيسي.'
    },
    {
      icon: CheckCircle2,
      titleEn: 'Post-Launch Warranty',
      titleAr: 'ضمان برمجي ودعم فني بعد التسليم',
      descEn: 'Every deployment includes a dedicated warranty window for rapid bug resolution, performance audits, and team handover.',
      descAr: 'نوفر فترة ضمان ودعم فني مخصص بعد التسليم لمعالجة أي ملاحظات وتدريب فريقك على إدارة النظام.'
    }
  ];

  return (
    <section className="py-20 lg:py-28 border-b border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-[#08090D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t('Transparent Standards', 'معايير الجودة والشفافية')}
          title={t(
            'The delivery principles that govern our engineering.',
            'المبادئ الهندسية الصارمة التي تحكم كل سطر برمجي نكتبه.'
          )}
          description={t(
            'Rather than hollow promises, we hold ourselves accountable to verifiable engineering benchmarks and transparent contractual deliverables.',
            'بعيداً عن الوعود التسويقية الإنشائية، نلتزم بمؤشرات فنية قابلة للقياس وعقود واضحة تضمن استثمارك الرقمي.'
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {standards.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="p-8 rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-slate-50/50 dark:bg-[#0E1017] hover:border-[#3563FF]/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#3563FF]/10 text-[#3563FF] flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {t(item.titleEn, item.titleAr)}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t(item.descEn, item.descAr)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
