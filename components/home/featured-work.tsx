'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { SectionHeading } from '@/components/ui/section-heading';
import { Button } from '@/components/ui/button';
import { projectsData } from '@/lib/data';
import { ArrowUpRight } from 'lucide-react';

export function FeaturedWork() {
  const { t } = useApp();
  const featured = projectsData.filter((p) => p.featured);

  return (
    <section className="py-20 lg:py-28 border-b border-black/[0.06] dark:border-white/[0.06] bg-[#FAFAFC] dark:bg-[#08090D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <SectionHeading
            kicker={t('Selected Projects', 'أعمال مختارة')}
            title={t(
              'Digital solutions engineered for concrete business outcomes.',
              'حلول رقمية متقدمة مصممة لتحقيق نتائج تجارية ملموسة.'
            )}
            description={t(
              'Each project is built from scratch with tailored architecture, Swiss typographic hierarchy, and extreme attention to detail.',
              'كل مشروع نقوم ببنائه من الصفر بمعمارية خاصة، وطباعة متقنة، واهتمام فائق بأدق تفاصيل الأداء.'
            )}
            className="mb-0"
          />
          <Button href="/work" variant="outline" size="md" icon={<ArrowUpRight className="w-4 h-4" />}>
            {t('View All Work', 'شاهد جميع الأعمال')}
          </Button>
        </div>

        {/* Featured Projects Grid */}
        <div className="space-y-12">
          {featured.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <div
                key={project.slug}
                className="group rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#0E1017] overflow-hidden transition-all duration-300 hover:border-[#3563FF]/50"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 lg:p-10 ${
                    isReversed ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Visual container */}
                  <div
                    className={`lg:col-span-7 relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-950 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={project.titleEn}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 1024px) 100vw, 60vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  </div>

                  {/* Content details */}
                  <div
                    className={`lg:col-span-5 space-y-5 text-start ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    {/* Unboxed metadata */}
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                      <span className="text-[#3563FF] font-semibold">
                        {t(project.categoryLabelEn, project.categoryLabelAr)}
                      </span>
                      <span>·</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-[#3563FF] transition-colors">
                      {t(project.titleEn, project.titleAr)}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {t(project.challengeEn, project.challengeAr)}
                    </p>

                    {/* Metrics strip */}
                    <div className="grid grid-cols-3 gap-3 py-3 border-y border-black/[0.06] dark:border-white/[0.06]">
                      {project.impactMetrics.map((m, idx) => (
                        <div key={idx} className="text-start">
                          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                            {t(m.labelEn, m.labelAr)}
                          </div>
                          <div className="text-base font-bold text-slate-900 dark:text-white font-mono mt-0.5">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tech stack tags */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/[0.05]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2">
                      <Button
                        href={`/work/${project.slug}`}
                        variant="primary"
                        size="sm"
                        icon={<ArrowUpRight className="w-3.5 h-3.5" />}
                      >
                        {t('Read Case Study', 'تفاصيل دراسة الحالة')}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
