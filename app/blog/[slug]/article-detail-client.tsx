'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import type { ArticleItem } from '@/lib/types';
import { Hairline } from '@/components/ui/hairline';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

export function ArticleDetailClient({
  article,
  relatedArticles,
}: {
  article: ArticleItem;
  relatedArticles: ArticleItem[];
}) {
  const { t, isRtl } = useApp();

  return (
    <div className="pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 bg-transparent min-h-screen text-start selection:bg-[#0066FF] selection:text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#475569] hover:text-[#0066FF] transition-colors"
          >
            {isRtl ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
            <span>{t('Back to Insights', 'العودة لجميع المقالات')}</span>
          </Link>
        </div>

        <div className="mb-12">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#0066FF] mb-4">
            <span>{article.category}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0B1324] leading-[1.12] mb-6">
            {t(article.titleEn, article.titleAr)}
          </h1>

          <p className="text-lg text-[#475569] leading-relaxed mb-8">
            {t(article.excerptEn, article.excerptAr)}
          </p>

          <div className="flex items-center justify-between py-4 border-y border-[#CFE0FA] text-xs font-mono text-[#64748B]">
            <div className="flex items-center gap-4">
              <span>{article.author}</span>
              <span>·</span>
              <span>{article.date}</span>
            </div>
            <div>
              <span className="text-[#0066FF] font-semibold">PEER-REVIEWED</span>
            </div>
          </div>
        </div>

        <article className="prose max-w-none mb-16 space-y-6 text-[#334155] text-base sm:text-lg leading-relaxed whitespace-pre-line">
          {t(article.contentEn, article.contentAr)}
        </article>

        <Hairline variant="subtle" className="my-12" />

        <div className="mb-16">
          <h3 className="text-xl font-bold text-[#0B1324] mb-6">
            {t('Related Insights', 'مقالات ذات صلة')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="p-6 rounded-2xl border border-[#D8E6FA] bg-white/95 hover:border-[#0066FF] shadow-xs transition-all group"
              >
                <div className="text-xs font-mono text-[#0066FF] mb-2">{rel.category}</div>
                <h4 className="text-base font-bold text-[#0B1324] group-hover:text-[#0066FF] transition-colors mb-2">
                  {t(rel.titleEn, rel.titleAr)}
                </h4>
                <p className="text-xs text-[#475569] line-clamp-2">
                  {t(rel.excerptEn, rel.excerptAr)}
                </p>
              </Link>
            ))}
          </div>
        </div>

        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#0EA5E9] via-[#0066FF] to-[#1D4ED8] text-white border border-white/20 text-center shadow-[0_24px_60px_rgba(0,102,255,0.25)]">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            {t('Apply these principles to your product', 'طبق هذه المعايير الهندسية في مشروعك')}
          </h2>
          <p className="text-sm text-[#E0F2FE] max-w-lg mx-auto mb-6">
            {t(
              'Our team builds websites that adhere to these exact performance and architectural disciplines.',
              'فريقنا يصمم ويطور المواقع بدقة بالغة وفق أحدث المعايير الهندسية والسرعة الفائقة.'
            )}
          </p>
          <Link
            href="/get-started"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white text-[#0066FF] font-bold text-sm hover:bg-[#F5F9FF] shadow-lg transition-all"
          >
            <span>{t('Start a Project Intake', 'ابدأ استبيان مشروعك')}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
