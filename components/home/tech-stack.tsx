'use client';

import React from 'react';
import { useApp } from '@/lib/app-context';
import { SectionHeading } from '@/components/ui/section-heading';

export function TechStack() {
  const { t } = useApp();

  const categories = [
    {
      groupEn: 'Frontend Framework & Runtime',
      groupAr: 'واجهة المستخدم وأطر العمل',
      items: [
        { name: 'Next.js 15', desc: 'App Router & Server Components' },
        { name: 'React 19', desc: 'Concurrent Rendering & Transitions' },
        { name: 'TypeScript', desc: 'Strict End-to-End Type Safety' },
        { name: 'Tailwind CSS v4', desc: 'Modern High-Performance Styling' },
      ],
    },
    {
      groupEn: 'Animation & Interaction',
      groupAr: 'الأنيميشن والتفاعل البصري',
      items: [
        { name: 'Motion / Framer', desc: 'Hardware-Accelerated Physics' },
        { name: 'Canvas & WebGL', desc: 'High-Density Data Visualizations' },
        { name: 'Hairline Architecture', desc: 'Sub-Pixel Structural Boundaries' },
        { name: 'CSS Transitions', desc: 'Zero-JS Micro-Interactions' },
      ],
    },
    {
      groupEn: 'Backend & Data Storage',
      groupAr: 'الأنظمة الخلفية وقواعد البيانات',
      items: [
        { name: 'Node.js & Edge Runtime', desc: 'Sub-50ms Global Request Execution' },
        { name: 'PostgreSQL', desc: 'ACID Relational Data Storage' },
        { name: 'REST & GraphQL APIs', desc: 'Typed Data Exchange Schemas' },
        { name: 'Redis / In-Memory Cache', desc: 'High-Frequency Query Caching' },
      ],
    },
    {
      groupEn: 'Infrastructure & Tooling',
      groupAr: 'البنية السحابية وإدارة النشر',
      items: [
        { name: 'Global Edge CDN', desc: 'Worldwide Asset Distribution' },
        { name: 'GitHub CI/CD Actions', desc: 'Automated Build & Lint Pipelines' },
        { name: 'Lighthouse & CWV', desc: 'Continuous Speed Benchmarking' },
        { name: 'Sentry Telemetry', desc: 'Proactive Exception Monitoring' },
      ],
    },
  ];

  return (
    <section className="py-20 lg:py-28 border-b border-black/[0.06] dark:border-white/[0.06] bg-[#FAFAFC] dark:bg-[#08090D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t('Modern Toolchain', 'الحزمة التقنية')}
          title={t(
            'Technologies chosen for stability, performance, and scale.',
            'أحدث التقنيات المنتقاة بعناية لضمان الاستقرار والسرعة وقابلية التوسع.'
          )}
          description={t(
            'We build exclusively with modern, actively maintained open-source ecosystems that provide long-term enterprise viability.',
            'نعتمد حصرياً على بيئات برمجية معاصرة ومستقرة عالمياً تضمن استدامة منتجك لسنوات قادمة دون الحاجة لإعادة البناء.'
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#0E1017] flex flex-col justify-between"
            >
              <div>
                <h4 className="text-xs font-mono font-bold uppercase text-[#3563FF] tracking-wider mb-4 pb-3 border-b border-black/[0.06] dark:border-white/[0.06]">
                  {t(cat.groupEn, cat.groupAr)}
                </h4>
                <div className="space-y-4">
                  {cat.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="space-y-0.5">
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {item.name}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
                        {item.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
