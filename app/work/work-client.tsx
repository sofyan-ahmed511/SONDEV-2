'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { projectsData } from '@/lib/data';
import { ArrowUpRight } from 'lucide-react';

export function WorkClient() {
  const { t } = useApp();
  const [activeFilter, setActiveFilter] = useState<'all' | 'web-app' | 'ecommerce' | 'brand'>('all');

  const filteredProjects = projectsData.filter((project) => {
    if (activeFilter === 'all') return true;
    return project.category === activeFilter;
  });

  const filterTabs = [
    { id: 'all', labelEn: 'All 10 Projects', labelAr: 'جميع الـ 10 مشاريع' },
    { id: 'web-app', labelEn: 'SaaS & Platforms', labelAr: 'المنصات والذكاء الاصطناعي' },
    { id: 'ecommerce', labelEn: 'Luxury Commerce', labelAr: 'التجارة الفاخرة' },
    { id: 'brand', labelEn: 'Automotive & 3D Web', labelAr: 'السيارات والعروض التفاعلية' },
  ] as const;

  return (
    <div className="pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 bg-transparent min-h-screen text-start selection:bg-[#0066FF] selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066FF] mb-3">
            {t('Selected Portfolio', 'معرض الأعمال')}
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#0B1324] leading-[1.08] text-balance mb-6">
            {t('SELECTED WORK. BUILT WITH INTENTION.', 'أعمال مختارة. صُممت وطُوّرت بعناية فائقة.')}
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed text-balance">
            {t(
              'A curated collection of web platforms, e-commerce architectures, and enterprise applications built to solve genuine business challenges.',
              'مجموعة مختارة من المنصات الرقمية ومتاجر التجارة الإلكترونية المصممة خصيصاً لحل تحديات حقيقية وتحقيق أقصى درجات النجاح لعملائنا.'
            )}
          </p>
        </div>

        <div className="flex items-center gap-2 pb-4 mb-12 overflow-x-auto no-scrollbar">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] text-white shadow-md shadow-[#0066FF]/20 font-semibold'
                    : 'bg-white border border-[#D8E6FA] text-[#475569] hover:border-[#0066FF] hover:text-[#0066FF]'
                }`}
              >
                {t(tab.labelEn, tab.labelAr)}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 mb-24">
          {filteredProjects.map((project) => (
            <div
              key={project.slug}
              className="group rounded-2xl border border-[#D8E6FA] bg-white/95 overflow-hidden flex flex-col justify-between hover:border-[#0066FF] shadow-[0_10px_30px_rgba(0,102,255,0.06)] hover:shadow-[0_18px_44px_rgba(0,102,255,0.14)] transition-all duration-300"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFF6FF]">
                  <Image
                    src={project.image}
                    alt={project.titleEn}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1324]/45 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-[#64748B]">
                    <span className="text-[#0066FF] font-semibold">
                      {t(project.categoryLabelEn, project.categoryLabelAr)}
                    </span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#0B1324] group-hover:text-[#0066FF] transition-colors">
                    <Link href={`/work/${project.slug}`}>
                      {t(project.titleEn, project.titleAr)}
                    </Link>
                  </h3>

                  <p className="text-sm text-[#475569] leading-relaxed">
                    {t(project.challengeEn, project.challengeAr)}
                  </p>

                  <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#E6F0FD]">
                    {project.impactMetrics.map((m, idx) => (
                      <div key={idx} className="text-start">
                        <div className="text-[10px] font-mono text-[#64748B] truncate">
                          {t(m.labelEn, m.labelAr)}
                        </div>
                        <div className="text-sm font-bold font-mono text-[#0066FF]">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-[#EFF6FF] text-[#0B1324] border border-[#CFE0FA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 pt-0">
                <Button
                  href={`/work/${project.slug}`}
                  variant="primary"
                  size="sm"
                  className="w-full"
                  icon={<ArrowUpRight className="w-4 h-4" />}
                >
                  {t('View Full Case Study', 'عرض تفاصيل المشروع')}
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0EA5E9] via-[#0066FF] to-[#1D4ED8] text-white border border-white/20 text-center shadow-[0_24px_60px_rgba(0,102,255,0.25)]">
          <h2 className="text-2xl sm:text-4xl font-bold mb-4">
            {t('Have a challenging project to build?', 'هل تود بناء مشروع رقمي استثنائي؟')}
          </h2>
          <p className="text-sm sm:text-base text-[#E0F2FE] max-w-xl mx-auto mb-8">
            {t(
              'Explore our multi-step intake questionnaire to get an architectural breakdown and proposal.',
              'استكشف استبيان المشاريع وسنزودك بدراسة معمارية وعرض سعر مخصص.'
            )}
          </p>
          <Link
            href="/get-started"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0066FF] font-bold text-sm hover:bg-[#F5F9FF] shadow-lg transition-all"
          >
            <span>{t('Launch Project Intake', 'بدء استبيان المشروع')}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
