'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import {
  Flame,
  GraduationCap,
  Landmark,
  UtensilsCrossed,
  Building2,
  Factory,
  HeartPulse,
  ShoppingBag,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export function IndustriesClient() {
  const { t } = useApp();

  const industries = [
    {
      slug: 'energy-oil-gas',
      icon: Flame,
      titleEn: 'Energy, Oil & Gas',
      titleAr: 'الطاقة والنفط والغاز',
      descEn: 'Industrial IoT monitoring portals, field logistics dashboards, and high-security compliance software for energy conglomerates.',
      descAr: 'بوابات مراقبة شبكات IoT الصناعية، ولوحات تتبع العمليات اللوجستية، وحلول برمجية عالية الأمان لشركات الطاقة الكبرى.',
    },
    {
      slug: 'education-training',
      icon: GraduationCap,
      titleEn: 'Education & Training',
      titleAr: 'التعليم والتدريب الأكاديمي',
      descEn: 'Scalable LMS platforms, live virtual classroom video infrastructure, and automated student lifecycle systems.',
      descAr: 'منصات تعليم إلكتروني متقدمة، وبنى تحتية للفصول الافتراضية المباشرة، وأنظمة إدارة مسار الطلاب والامتحانات الآلية.',
    },
    {
      slug: 'banking-finance',
      icon: Landmark,
      titleEn: 'Banking, Finance & Insurance',
      titleAr: 'البنوك والخدمات المالية والتأمين',
      descEn: 'Secure institutional trading consoles, compliant fintech mobile apps, and automated risk scoring engines.',
      descAr: 'منصات تداول مالية مؤسسية، تطبيقات بنكية وتأمين متوافقة مع معايير البنوك المركزية، ومحركات تقييم ائتماني آلي.',
    },
    {
      slug: 'food-beverages',
      icon: UtensilsCrossed,
      titleEn: 'Food & Beverages',
      titleAr: 'المطاعم والأغذية والمشروبات',
      descEn: 'Omnichannel ordering engines, ghost kitchen dispatch software, and high-conversion direct-to-consumer digital menus.',
      descAr: 'محركات طلب وتسليم متعددة الفروع، إدارة المطابخ السحابية، وقوائم طعام رقمية تفاعلية ترفع متوسط قيمة الطلب.',
    },
    {
      slug: 'real-estate',
      icon: Building2,
      titleEn: 'Real Estate & Construction',
      titleAr: 'العقارات والمقاولات والتطوير',
      descEn: '3D interactive property walkthroughs, tenant portal apps, and enterprise project timeline ERPs.',
      descAr: 'جولات افتراضية ثلاثية الأبعاد للمشاريع، تطبيقات إدارة العقارات للمستأجرين، وأنظمة ERP للمقاولات والمشاريع.',
    },
    {
      slug: 'industrial-engineering',
      icon: Factory,
      titleEn: 'Industrial & Engineering',
      titleAr: 'الصناعة والهندسة والإنتاج',
      descEn: 'SCADA monitoring dashboards, supply chain pipeline tracking, and predictive maintenance portals.',
      descAr: 'لوحات تحكم ومراقبة خطوط الإنتاج الصناعية، تتبع سلاسل الإمداد العالمية، وبوابات الصيانة التنبؤية.',
    },
    {
      slug: 'healthcare',
      icon: HeartPulse,
      titleEn: 'Healthcare & Medical Systems',
      titleAr: 'الرعاية الصحية والأنظمة الطبية',
      descEn: 'HIPAA-compliant telemedicine platforms, patient scheduling engines, and electronic health record (EHR) sync.',
      descAr: 'منصات تطبيب عن بعد مشفرة بالكامل، محركات حجز ومواعيد عيادات ذكية، وتكامل السجلات الصحية الإلكترونية.',
    },
    {
      slug: 'retail-ecommerce',
      icon: ShoppingBag,
      titleEn: 'Retail, Fashion & E-Commerce',
      titleAr: 'التجزئة والأزياء والتجارة الإلكترونية',
      descEn: 'Headless storefronts with sub-second checkout, multi-currency localization, and real-time inventory management.',
      descAr: 'متاجر إلكترونية فائقة السرعة مع بوابات دفع متعددة العملات واللغات، ومزامنة فورية لحركة المخزون والمبيعات.',
    },
  ];

  return (
    <div className="min-h-screen bg-transparent text-[#0B1324] pt-28 sm:pt-36 lg:pt-40 pb-20 selection:bg-[#0066FF] selection:text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 sm:mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFF6FF] border border-[#CFE0FA] text-xs sm:text-sm font-mono font-bold text-[#0066FF] mb-6">
          <Sparkles className="w-4 h-4" />
          <span>{t('INDUSTRY-SPECIFIC DIGITAL ARCHITECTURES', 'حلول رقمية متخصصة لقطاعات الأعمال')}</span>
        </div>

        <h1 className="font-special text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-[#0B1324] mb-6">
          {t('Software Tailored to the Specific Demands of Your Sector', 'برمجيات مصممة خصيصاً لتحديات ومتطلبات قطاعك')}
        </h1>

        <p className="text-base sm:text-xl text-[#475569] max-w-2xl mx-auto leading-relaxed">
          {t(
            'We combine deep domain familiarity with modern web architecture to build software that satisfies industry regulations and delights users.',
            'ندمج الفهم العميق لخصوصية قطاع عملك مع أحدث البنى البرمجية لتقديم منصات تلبي المعايير التنظيمية وتتفوق في الأداء.'
          )}
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {industries.map((ind) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.slug}
                className="group p-6 rounded-3xl bg-white/95 border border-[#D8E6FA] shadow-[0_10px_28px_rgba(0,102,255,0.06)] hover:border-[#0066FF] hover:shadow-[0_18px_44px_rgba(0,102,255,0.14)] transition-all duration-300 flex flex-col justify-between text-start"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] border border-[#CFE0FA] flex items-center justify-center text-[#0066FF] group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-[#0EA5E9] group-hover:to-[#0066FF] group-hover:text-white transition-all mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0B1324] mb-2 leading-snug group-hover:text-[#0066FF] transition-colors">
                    {t(ind.titleEn, ind.titleAr)}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {t(ind.descEn, ind.descAr)}
                  </p>
                </div>

                <Link
                  href="/services"
                  className="pt-5 mt-5 border-t border-[#E6F0FD] flex items-center justify-between text-xs font-mono font-bold text-[#0066FF]"
                >
                  <span>{t('View Solutions', 'استكشف الحلول')}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0EA5E9] via-[#0066FF] to-[#1D4ED8] text-white border border-white/20 shadow-[0_24px_60px_rgba(0,102,255,0.25)]">
          <h3 className="text-2xl sm:text-3xl font-black mb-3">
            {t('Trusted Across Saudi Arabia, Egypt, the UAE & Worldwide', 'شريك تقني موثوق في السعودية، مصر، الإمارات وحول العالم')}
          </h3>
          <p className="text-sm sm:text-base text-[#E0F2FE] max-w-xl mx-auto mb-8">
            {t('Over 3,000 successful projects delivered with strict SLA uptime, local compliance, and bilingual English/Arabic implementations.', 'أكثر من 3000 مشروع منجز مع دعم كامل لتوطين الأنظمة باللغتين العربية والإنجليزية وأعلى معايير الأمان.')}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#0066FF] font-bold hover:bg-[#F5F9FF] transition-colors shadow-lg"
          >
            <span>{t('Discuss Your Sector Architecture', 'ناقش حلول قطاعك مع خبرائنا')}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
}
