'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import type { ProjectItem } from '@/lib/types';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

export function CaseStudyClient({
  project,
  relatedProjects,
}: {
  project: ProjectItem;
  relatedProjects: ProjectItem[];
}) {
  const { t, isRtl } = useApp();

  return (
    <div className="pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 bg-transparent min-h-screen text-start selection:bg-[#0066FF] selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#475569] hover:text-[#0066FF] transition-colors"
          >
            {isRtl ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
            <span>{t('Back to All Projects', 'العودة لجميع الأعمال')}</span>
          </Link>
        </div>

        <div className="max-w-4xl mb-12 sm:mb-16">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#0066FF] mb-3">
            <span>{t(project.categoryLabelEn, project.categoryLabelAr)}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#0B1324] leading-[1.08] text-balance mb-6">
            {t(project.titleEn, project.titleAr)}
          </h1>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-[#CFE0FA] my-8">
            <div>
              <div className="text-[11px] font-mono text-[#64748B] uppercase">{t('Client', 'العميل')}</div>
              <div className="text-sm font-bold text-[#0B1324] mt-1">
                {t(project.clientEn, project.clientAr)}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-mono text-[#64748B] uppercase">{t('Timeline', 'مدة الإنجاز')}</div>
              <div className="text-sm font-bold text-[#0B1324] mt-1">6 Weeks</div>
            </div>
            <div>
              <div className="text-[11px] font-mono text-[#64748B] uppercase">{t('Industry', 'القطاع')}</div>
              <div className="text-sm font-bold text-[#0B1324] mt-1">Enterprise</div>
            </div>
            <div>
              <div className="text-[11px] font-mono text-[#64748B] uppercase">{t('Role', 'دورنا')}</div>
              <div className="text-sm font-bold text-[#0066FF] mt-1">Full-Stack & UX</div>
            </div>
          </div>
        </div>

        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-16 sm:mb-24 border border-[#CFE0FA] shadow-[0_24px_60px_rgba(0,102,255,0.14)] bg-[#EFF6FF]">
          <Image
            src={project.image}
            alt={project.titleEn}
            fill
            priority
            className="object-cover object-center"
            referrerPolicy="no-referrer"
            sizes="100vw"
          />
        </div>

        <div className="p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-[#0EA5E9] via-[#0066FF] to-[#1D4ED8] text-white mb-20 shadow-[0_18px_44px_rgba(0,102,255,0.22)]">
          <div className="text-xs font-mono font-bold uppercase text-[#E0F2FE] mb-4">
            {t('Measurable Business Impact', 'نتائج وأرقام قابلة للقياس')}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {project.impactMetrics.map((m, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-3xl sm:text-4xl font-black font-mono text-white">
                  {m.value}
                </div>
                <div className="text-sm text-[#E0F2FE] font-medium">
                  {t(m.labelEn, m.labelAr)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="p-8 sm:p-10 rounded-2xl border border-[#D8E6FA] bg-white/95 shadow-[0_10px_28px_rgba(0,102,255,0.06)] space-y-4">
            <div className="text-xs font-mono font-bold uppercase text-[#0284C7]">
              {t('01. The Challenge', '01. التحدي والمشكلة')}
            </div>
            <h2 className="text-2xl font-bold text-[#0B1324]">
              {t('The Bottlenecks Limiting Business Scale', 'العقبات التي كانت تعرقل نمو وتوسع العميل')}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {t(project.challengeEn, project.challengeAr)}
            </p>
          </div>

          <div className="p-8 sm:p-10 rounded-2xl border border-[#D8E6FA] bg-white/95 shadow-[0_10px_28px_rgba(0,102,255,0.06)] space-y-4">
            <div className="text-xs font-mono font-bold uppercase text-[#0066FF]">
              {t('02. The Strategy', '02. الرؤية والاستراتيجية')}
            </div>
            <h2 className="text-2xl font-bold text-[#0B1324]">
              {t('Architectural Planning & User Journey Mapping', 'التخطيط المعماري وهندسة رحلة المستخدم')}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {t(project.strategyEn, project.strategyAr)}
            </p>
          </div>
        </div>

        <div className="p-8 sm:p-12 rounded-3xl border border-[#CFE0FA] bg-white/95 mb-20 space-y-6 shadow-[0_12px_36px_rgba(0,102,255,0.08)]">
          <div className="text-xs font-mono font-bold uppercase text-[#0066FF]">
            {t('03. Technical Execution', '03. التنفيذ الهندسي')}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1324]">
            {t('Full-Stack Architectural Decisions', 'القرارات المعمارية في البنية التحتية')}
          </h2>
          <p className="text-base text-[#475569] leading-relaxed max-w-3xl">
            {t(project.architectureEn || '', project.architectureAr || '')}
          </p>

          <div className="pt-4 border-t border-[#E6F0FD]">
            <div className="text-xs font-mono text-[#64748B] mb-3 uppercase">
              {t('Technologies Utilized', 'الحزمة التقنية المستخدمة')}
            </div>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-[#EFF6FF] border border-[#CFE0FA] text-xs font-mono text-[#0B1324] font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-20">
          <h3 className="text-xl sm:text-2xl font-bold text-[#0B1324] mb-8">
            {t('Explore More Selected Work', 'استكشف المزيد من أعمالنا')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.slug}
                href={`/work/${rel.slug}`}
                className="group rounded-2xl border border-[#D8E6FA] bg-white/95 overflow-hidden hover:border-[#0066FF] shadow-sm transition-all"
              >
                <div className="relative aspect-[16/10] bg-[#EFF6FF]">
                  <Image
                    src={rel.image}
                    alt={rel.titleEn}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <div className="text-xs font-mono text-[#0066FF] mb-1">
                    {t(rel.categoryLabelEn, rel.categoryLabelAr)}
                  </div>
                  <h4 className="text-lg font-bold text-[#0B1324] group-hover:text-[#0066FF] transition-colors">
                    {t(rel.titleEn, rel.titleAr)}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0EA5E9] via-[#0066FF] to-[#1D4ED8] text-white border border-white/20 text-center shadow-[0_24px_60px_rgba(0,102,255,0.25)]">
          <h2 className="text-2xl sm:text-4xl font-bold mb-4">
            {t('Have a similar challenge to solve?', 'هل لديك تحدٍ تقني مماثل تود حله؟')}
          </h2>
          <p className="text-sm sm:text-base text-[#E0F2FE] max-w-xl mx-auto mb-8">
            {t(
              'Let us discuss your project scope and design a custom architectural solution for your enterprise.',
              'تحدث مع مهندسينا لمناقشة نطاق مشروعك وبناء حل برمجي ومعماري فريد لشركتك.'
            )}
          </p>
          <Link
            href="/get-started"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0066FF] font-bold text-sm hover:bg-[#F5F9FF] shadow-lg transition-all"
          >
            <span>{t('Discuss Your Project', 'ناقش مشروعك معنا')}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
