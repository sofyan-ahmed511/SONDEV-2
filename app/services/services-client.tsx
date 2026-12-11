'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { servicesData } from '@/lib/data';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Globe,
  Layout,
  ShieldCheck,
  Zap,
  RefreshCw,
  ShoppingBag,
  Target,
  Cpu,
  Smartphone,
  Palette,
  GraduationCap,
  FileCode2,
  BookOpen,
  Clock,
  CalendarCheck,
  Megaphone,
  Server,
  Video,
  Share2,
  Search,
  Sparkles,
} from 'lucide-react';

function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

const iconMap: Record<string, React.ElementType> = {
  Globe,
  Layout,
  ShoppingBag,
  Cpu,
  Target,
  RefreshCw,
  Zap,
  ShieldCheck,
  Code2,
  Smartphone,
  Palette,
  GraduationCap,
  FileCode2,
  BookOpen,
  Clock,
  CalendarCheck,
  Megaphone,
  Server,
  Video,
  Share2,
};

export function ServicesClient() {
  const { t } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', labelEn: 'All Capabilities', labelAr: 'جميع الخدمات' },
    { id: 'code', labelEn: 'Web, Mobile & Software', labelAr: 'الويب والجوال والبرمجيات' },
    { id: 'custom-systems', labelEn: 'Dashboards, CRM & SaaS', labelAr: 'اللوحات والأنظمة السحابية' },
    { id: 'design', labelEn: 'Design & Identity', labelAr: 'الهوية والتصميم' },
    { id: 'business', labelEn: 'Hosting, Domains & Growth', labelAr: 'الاستضافة والنطاقات والنمو' },
  ];

  const getCategoryGroup = (slug: string) => {
    if (['custom-websites', 'mobile-apps', 'ecommerce-platforms', 'custom-software'].includes(slug)) {
      return 'code';
    }
    if (['branding-identity', 'media-production', 'social-media'].includes(slug)) {
      return 'design';
    }
    if (
      [
        'dashboards-admin-panels',
        'crm-systems',
        'saas-development',
        'school-management',
        'cms',
        'elearning',
        'time-management',
        'online-reservations',
      ].includes(slug)
    ) {
      return 'custom-systems';
    }
    return 'business';
  };

  const filteredServices = useMemo(() => {
    return servicesData.filter((service) => {
      const matchesCategory =
        activeCategory === 'all' || getCategoryGroup(service.slug) === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        service.titleEn.toLowerCase().includes(q) ||
        service.titleAr.includes(q) ||
        service.taglineEn.toLowerCase().includes(q) ||
        service.taglineAr.includes(q) ||
        service.technologies.some((tech) => tech.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="w-full pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 bg-transparent min-h-screen text-start selection:bg-[#0066FF] selection:text-white overflow-x-hidden">
      <div className="w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-20 mx-auto max-w-[1920px]">

        <div className="relative mb-16 sm:mb-20">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#EFF6FF] border border-[#CFE0FA] text-[#0066FF] shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('ENGINEERING & ARCHITECTURAL PRACTICE', 'مجالات الخبرة والتطوير الهندسي')}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight text-[#0B1324] leading-[1.05] text-balance">
              {t(
                'THE RIGHT DIGITAL CAPABILITIES. ENGINEERED AROUND YOUR BUSINESS.',
                'قدرات رقمية استثنائية. مصممة خصيصاً لنمو وتفوق أعمالك.'
              )}
            </h1>

            <p className="text-base sm:text-xl text-[#475569] leading-relaxed max-w-3xl">
              {t(
                'We do not offer one-size-fits-all packages. Every capability we deliver is rooted in technical rigor, clean architectural standards, and measurable commercial value.',
                'لا نؤمن بالحلول الجاهزة أو القوالب المعلبة. كل خدمة نقدمها تنطلق من دراسة دقيقة لاحتياجاتك وهندسة برمجية متطورة تحقق عائداً حقيقياً على استثمارك.'
              )}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm sm:text-base text-white bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] hover:from-[#0284C7] hover:to-[#0052CC] shadow-[0_8px_28px_rgba(0,102,255,0.28)] transition-all hover:scale-102"
              >
                <span>{t('Request Tailored Proposal', 'اطلب دراسة وعرض عمل مخصص')}</span>
                <span className="text-lg leading-none">↗</span>
              </Link>
              <a
                href="https://wa.me/201080182554"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm sm:text-base text-[#0B1324] bg-white hover:bg-[#F5F9FF] border border-[#CFE0FA] shadow-sm hover:border-[#0066FF] transition-all"
              >
                <WhatsAppIcon className="w-5 h-5 text-[#0066FF]" />
                <span>{t('WhatsApp Us', 'تواصل عبر واتساب')}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="w-full mb-12 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-3 rounded-2xl bg-white/95 border border-[#D8E6FA] shadow-[0_8px_24px_rgba(0,102,255,0.06)]">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] text-white shadow-md shadow-[#0066FF]/20'
                    : 'text-[#475569] hover:bg-[#EFF6FF] hover:text-[#0066FF]'
                }`}
              >
                {t(cat.labelEn, cat.labelAr)}
              </button>
            ))}
          </div>

          <div className="relative min-w-[260px] md:w-72">
            <Search className="w-4 h-4 text-[#64748B] absolute start-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              aria-label={t('Search capabilities', 'ابحث في الخدمات والتقنيات')}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('Search capabilities...', 'ابحث في الخدمات والتقنيات...')}
              className="w-full ps-9 pe-4 py-2.5 rounded-xl bg-[#F5F9FF] border border-[#CFE0FA] text-xs sm:text-sm text-[#0B1324] placeholder:text-slate-400 focus:outline-none focus:border-[#0066FF] focus:bg-white"
            />
          </div>
        </div>

        {filteredServices.length === 0 ? (
          <div className="text-center py-20 p-8 rounded-3xl bg-white/95 border border-[#D8E6FA]">
            <p className="text-base text-[#475569] font-mono">
              {t('No capabilities matched your filter query.', 'لم يتم العثور على خدمات مطابقة لبحثك.')}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 mb-24">
            {filteredServices.map((service, idx) => {
              const Icon = iconMap[service.iconName] || Code2;
              const formattedIndex = String(idx + 1).padStart(2, '0');
              const accent = '#0066FF';

              return (
                <motion.div
                  key={service.slug}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="p-8 sm:p-10 rounded-3xl border border-[#D8E6FA] bg-white/95 flex flex-col justify-between hover:border-[#0066FF] transition-all duration-300 group shadow-[0_10px_30px_rgba(0,102,255,0.06)] hover:shadow-[0_18px_44px_rgba(0,102,255,0.12)] hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className="w-14 h-14 rounded-2xl bg-[#EFF6FF] border border-[#CFE0FA] flex items-center justify-center transition-all group-hover:scale-105 group-hover:bg-gradient-to-br group-hover:from-[#0EA5E9] group-hover:to-[#0066FF] group-hover:text-white"
                        style={{ color: accent }}
                      >
                        <Icon className="w-7 h-7 transition-colors group-hover:text-white" />
                      </div>
                      <span className="text-xs font-mono font-bold text-[#0066FF] bg-[#EFF6FF] border border-[#D8E6FA] px-2.5 py-1 rounded-full">
                        {formattedIndex}
                      </span>
                    </div>

                    <h2 className="text-2xl font-black text-[#0B1324] group-hover:text-[#0066FF] transition-colors mb-2.5 tracking-tight">
                      <Link href={`/services/${service.slug}`} className="inline-flex items-center gap-2">
                        <span>{t(service.titleEn, service.titleAr)}</span>
                        <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity text-[#0066FF]" />
                      </Link>
                    </h2>

                    <p className="text-sm font-semibold mb-4 text-[#0284C7]">
                      {t(service.taglineEn, service.taglineAr)}
                    </p>

                    <p className="text-sm text-[#475569] leading-relaxed mb-6 line-clamp-3">
                      {t(service.descriptionEn, service.descriptionAr)}
                    </p>

                    <div className="space-y-2 mb-6 pt-3 border-t border-[#E6F0FD]">
                      <div className="text-[11px] font-mono font-semibold uppercase text-[#64748B] mb-2">
                        {t('Guaranteed Deliverables', 'أهم المخرجات')}
                      </div>
                      {service.deliverablesEn.slice(0, 3).map((del, dIdx) => (
                        <div key={dIdx} className="flex items-center gap-2 text-xs text-[#334155]">
                          <Check className="w-3.5 h-3.5 text-[#0066FF] shrink-0" />
                          <span className="truncate">{t(del, service.deliverablesAr[dIdx] || del)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#E6F0FD] flex items-center justify-between">
                    <div className="text-xs font-mono text-[#64748B]">
                      <span>{t('Timeline: ', 'المدة التقديرية: ')}</span>
                      <span className="text-[#0B1324] font-bold">{service.timeline}</span>
                    </div>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#0066FF] group-hover:underline"
                    >
                      <span>{t('Explore Capability', 'تفاصيل الخدمة')}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
