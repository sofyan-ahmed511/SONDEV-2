'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

export function EntrepreneursClient() {
  const { t, lang } = useApp();

  const models = [
    {
      badge: 'POPULAR',
      titleEn: 'Revenue-Share Co-Building',
      titleAr: 'الشراكة بالنمو وتقاسم الإيرادات',
      descEn: 'Zero upfront agency fees. We design, build, and deploy your complete software platform in exchange for a performance-based revenue percentage.',
      descAr: 'بدون أي تكاليف تأسيس أولية. نصمم ونبني ونطلق منصتك البرمجية بالكامل مقابل نسبة من المبيعات والأرباح الفعلية المحققة.',
      featuresEn: [
        'Complete MVP in 60 Days',
        'Senior Full-Stack & UI/UX Team',
        'Cloud Infrastructure & CI/CD Included',
        'Post-Launch Technical Maintenance',
        'Aligned Incentives with Your Growth',
      ],
      featuresAr: [
        'إطلاق النموذج الأولي MVP خلال 60 يوماً',
        'فريق تصميم وتطوير متكامل تحت تصرفك',
        'تغطية الاستضافة والبنية التحتية السحابية',
        'صيانة وتحديثات برمجية مستمرة بعد الإطلاق',
        'توافق كامل لمصالحنا مع نمو مبيعاتك',
      ],
    },
    {
      badge: 'FLEXIBLE',
      titleEn: 'Tech Co-Founder As-A-Service',
      titleAr: 'الشريك التقني المؤسس كخدمة',
      descEn: 'For non-technical founders needing CTO-level architecture, roadmap governance, investor pitch decks, and an elite engineering squad.',
      descAr: 'لرواد الأعمال الذين يحتاجون إلى قيادة تقنية بمستوى CTO، وتخطيط هندسي، وإعداد العروض للمستثمرين مع فريق برمجي رفيع المستوى.',
      featuresEn: [
        'Dedicated Technical Architecture',
        'Investor Due Diligence Readiness',
        'Scalable Microservices Topology',
        'Security & IP Protection Contracts',
        'Weekly Strategic Sprints',
      ],
      featuresAr: [
        'تخطيط معمارية برمجية تدعم التوسع لملايين الزوار',
        'جاهزية كاملة للفحص النافي للجهالة أمام المستثمرين',
        'عقود ملكية فكرية وحماية برمجية 100% لمؤسس المشروع',
        'إدارة أسبوعية لاجتماعات التطوير والـ Sprints',
        'مرونة عالية للتكيف مع ملاحظات السوق والعملاء',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-transparent text-[#0B1324] pt-28 sm:pt-36 lg:pt-40 pb-20 selection:bg-[#0066FF] selection:text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 sm:mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFF6FF] border border-[#CFE0FA] text-xs sm:text-sm font-mono font-bold text-[#0066FF] mb-6">
          <Sparkles className="w-4 h-4" />
          <span>{t('SERVICES FOR ENTREPRENEURS & STARTUPS', 'خدمات مخصصة لرواد الأعمال والشركات الناشئة')}</span>
        </div>

        <h1 className="font-special text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] text-[#0B1324] mb-6">
          {t('No Upfront Fee. Paid from Your Sales.', 'بدون رسوم مقدمة. الدفع من واقع مبيعاتك.')}
        </h1>

        <p className="text-base sm:text-xl text-[#475569] max-w-2xl mx-auto leading-relaxed">
          {t(
            'We partner with ambitious founders to engineer world-class products. We invest our engineering capability alongside your vision.',
            'نتعاون مع رواد الأعمال الطموحين لبناء منتجات رقمية عالمية. نستثمر خبراتنا البرمجية والهندسية جنباً إلى جنب مع رؤيتك.'
          )}
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {models.map((m, idx) => (
            <div
              key={idx}
              className="p-8 sm:p-10 rounded-3xl bg-white/95 border border-[#CFE0FA] shadow-[0_14px_40px_rgba(0,102,255,0.08)] hover:border-[#0066FF] transition-all flex flex-col justify-between text-start"
            >
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-[#EFF6FF] border border-[#CFE0FA] text-[#0066FF] mb-4">
                  {m.badge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-[#0B1324] mb-4">
                  {t(m.titleEn, m.titleAr)}
                </h3>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6">
                  {t(m.descEn, m.descAr)}
                </p>

                <div className="space-y-3 pt-4 border-t border-[#E6F0FD] mb-8">
                  {(lang === 'ar' ? m.featuresAr : m.featuresEn).map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#334155] font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#0066FF] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/contact?topic=entrepreneur"
                className="w-full py-3.5 rounded-full text-center font-bold text-sm bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] hover:from-[#0284C7] hover:to-[#0052CC] text-white shadow-lg shadow-[#0066FF]/25 hover:scale-102 active:scale-98 transition-all"
              >
                <span>{t('Apply for Partnership', 'قدم فكرة مشروعك للشراكة')}</span>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0EA5E9] via-[#0066FF] to-[#1D4ED8] text-white border border-white/20 shadow-[0_24px_60px_rgba(0,102,255,0.25)]">
          <h3 className="text-2xl sm:text-3xl font-black mb-3">
            {t('Have a validated product idea ready to build?', 'هل تملك فكرة مشروع واعدة وجاهزة للتنفيذ؟')}
          </h3>
          <p className="text-sm sm:text-base text-[#E0F2FE] max-w-xl mx-auto mb-8">
            {t('We review applications on a rolling basis and accept 3 venture co-builds per quarter.', 'نراجع طلبات الشراكة أسبوعياً ونقبل 3 مشاريع فقط كل ربع سنة لضمان أقصى درجات التركيز.')}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#0066FF] font-bold hover:bg-[#F5F9FF] transition-colors shadow-lg"
          >
            <span>{t('Submit Your Pitch Deck', 'أرسل ملخص فكرتك الآن')}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
}
