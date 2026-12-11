'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { articlesData } from '@/lib/data';
import { ArrowUpRight } from 'lucide-react';

export function BlogClient() {
  const { t } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'Engineering', 'Design', 'E-commerce'];

  const filteredArticles = articlesData.filter((art) => {
    if (selectedCategory === 'all') return true;
    return art.category === selectedCategory;
  });

  const featured = articlesData[0];

  return (
    <div className="pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 bg-transparent min-h-screen text-start selection:bg-[#0066FF] selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066FF] mb-3">
            {t('Technical Insights & Publication', 'المقالات والرؤى الهندسية')}
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#0B1324] leading-[1.08] text-balance mb-6">
            {t(
              'THOUGHTFUL PERSPECTIVES ON DESIGN, DEVELOPMENT, AND DIGITAL GROWTH.',
              'مقالات ورؤى فنية في التصميم، والهندسة المعمارية، ونمو المنتجات الرقمية.'
            )}
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed text-balance">
            {t(
              'Engineering benchmarks, architectural teardowns, and design systems analysis direct from our studio floor.',
              'تحليلات فنية، ودراسات معمارية، واستراتيجيات أداء نكتبها مباشرة من واقع خبراتنا العملية في بناء المنصات الرقمية.'
            )}
          </p>
        </div>

        {featured && (
          <div className="mb-20 p-8 sm:p-12 rounded-3xl border border-[#CFE0FA] bg-gradient-to-br from-[#F0F7FF] via-white to-[#E3EFFE] group hover:border-[#0066FF] shadow-[0_14px_40px_rgba(0,102,255,0.08)] transition-all duration-300">
            <div className="max-w-3xl space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#64748B]">
                <span className="text-[#0066FF] font-bold uppercase">{featured.category}</span>
                <span>·</span>
                <span>{featured.date}</span>
                <span>·</span>
                <span>{featured.readTime}</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-bold text-[#0B1324] group-hover:text-[#0066FF] transition-colors">
                <Link href={`/blog/${featured.slug}`}>
                  {t(featured.titleEn, featured.titleAr)}
                </Link>
              </h2>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {t(featured.excerptEn, featured.excerptAr)}
              </p>

              <div className="pt-2">
                <Button
                  href={`/blog/${featured.slug}`}
                  variant="primary"
                  size="sm"
                  icon={<ArrowUpRight className="w-3.5 h-3.5" />}
                >
                  {t('Read Full Article', 'قراءة المقال بالكامل')}
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2 mb-10 overflow-x-auto no-scrollbar">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all capitalize whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] text-white shadow-md shadow-[#0066FF]/20 font-semibold'
                    : 'bg-white border border-[#D8E6FA] text-[#475569] hover:border-[#0066FF] hover:text-[#0066FF]'
                }`}
              >
                {cat === 'all' ? t('All Perspectives', 'جميع المقالات') : cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {filteredArticles.map((art) => (
            <div
              key={art.slug}
              className="p-8 rounded-2xl border border-[#D8E6FA] bg-white/95 flex flex-col justify-between hover:border-[#0066FF] shadow-[0_8px_24px_rgba(0,102,255,0.06)] transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] mb-3">
                  <span className="text-[#0066FF] font-semibold">{art.category}</span>
                  <span>·</span>
                  <span>{art.readTime}</span>
                </div>

                <h3 className="text-xl font-bold text-[#0B1324] group-hover:text-[#0066FF] transition-colors mb-3">
                  <Link href={`/blog/${art.slug}`}>
                    {t(art.titleEn, art.titleAr)}
                  </Link>
                </h3>

                <p className="text-sm text-[#475569] leading-relaxed mb-6">
                  {t(art.excerptEn, art.excerptAr)}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E6F0FD] flex items-center justify-between text-xs font-mono text-[#64748B]">
                <span>{art.date}</span>
                <Link
                  href={`/blog/${art.slug}`}
                  className="font-bold text-[#0066FF] hover:text-[#0284C7] transition-colors inline-flex items-center gap-1"
                >
                  <span>{t('Read', 'قراءة')}</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0EA5E9] via-[#0066FF] to-[#1D4ED8] text-white border border-white/20 text-center shadow-[0_24px_60px_rgba(0,102,255,0.25)]">
          <h2 className="text-2xl sm:text-4xl font-bold mb-4">
            {t('Have a question about modern web architecture?', 'هل لديك استفسار تقني حول معمارية الويب الحديثة؟')}
          </h2>
          <p className="text-sm sm:text-base text-[#E0F2FE] max-w-xl mx-auto mb-8">
            {t(
              'Our engineering team is always ready to discuss technical specifications and architectural trade-offs.',
              'فريقنا الهندسي مستعد دائماً لمناقشة التحديات المعمارية والبدائل التقنية لمشروعك.'
            )}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0066FF] font-bold text-sm hover:bg-[#F5F9FF] shadow-lg transition-all"
          >
            <span>{t('Get in Touch with Engineering', 'تواصل مع الفريق الهندسي')}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
