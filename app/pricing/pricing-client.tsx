'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { SectionHeading } from '@/components/ui/section-heading';
import { Button } from '@/components/ui/button';
import { pricingModels } from '@/lib/data';
import { ArrowUpRight, Check } from 'lucide-react';

export function PricingClient() {
  const { t } = useApp();

  const pricingFaqs = [
    {
      qEn: 'How are projects quoted and billed?',
      qAr: 'كيف يتم تسعير المشاريع وجدولة الدفعات؟',
      aEn: 'Most projects are structured on a fixed-scope milestone basis: 40% upon kickoff and architectural approval, 30% upon staging review, and 30% upon final validation and production release.',
      aAr: 'تُبنى معظم المشاريع على نظام الدفعات المرتبطة بالمراحل المعتمدة: 40% عند البدء واعتماد المخطط، 30% عند فحص النسخة التجريبية، و30% عند التسليم النهائي والنشر الحي.',
    },
    {
      qEn: 'What happens if scope requirements change during development?',
      qAr: 'ماذا يحدث إذا تغيرت المتطلبات أثناء مرحلة التطوير؟',
      aEn: 'We practice transparent scope governance. If you request additional features outside the initial agreement, we provide an itemized change-order with an exact cost and timeline adjustment before any work begins.',
      aAr: 'نتبع سياسة واضحة في إدارة التغييرات. إذا طلبت ميزات إضافية خارج النطاق المتفق عليه، نقدم ملحقاً فصلياً مفصلاً بالتكلفة والمدة الإضافية للموافقة عليه مسبقاً.',
    },
    {
      qEn: 'Are domain names and cloud hosting included in project fees?',
      qAr: 'هل تشمل الرسوم حجز النطاق والاستضافة السحابية؟',
      aEn: 'Domain registration and direct infrastructure bills (e.g. Vercel, AWS, Cloudflare, Supabase) are registered directly in your company accounts so you retain 100% legal control and billing ownership.',
      aAr: 'يتم حجز الدومين وحسابات الاستضافة السحابية (مثل Vercel أو Cloudflare أو AWS) مباشرة باسم شركتك وبطاقتك لتبقى المالك القانوني الحصري لكافة أصولك الرقمية.',
    },
  ];

  return (
    <div className="pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 bg-transparent min-h-screen text-start selection:bg-[#0066FF] selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066FF] mb-3">
            {t('Transparent Engagement Models', 'نماذج التعاقد والأسعار')}
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#0B1324] leading-[1.08] text-balance mb-6">
            {t(
              'INVESTMENT STRUCTURED AROUND SCOPE AND VALUE.',
              'استثمار تقني مدروس وفق نطاق وقيمة مشروعك.'
            )}
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed text-balance">
            {t(
              'We quote engagements individually based on technical complexity, integrations, and performance requirements. Explore our primary engagement models below.',
              'نقدم عروض أسعار مخصصة لكل مشروع وفق درجة التعقيد الفني والربط المطلوب ومستهدفات الأداء. استكشف نماذج التعاقد المعتمدة لدينا أدناه.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 items-stretch">
          {pricingModels.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 ${
                tier.popular
                  ? 'bg-gradient-to-br from-[#0EA5E9] via-[#0066FF] to-[#1D4ED8] text-white shadow-[0_24px_60px_rgba(0,102,255,0.28)] relative scale-[1.01]'
                  : 'bg-white/95 text-[#0B1324] border border-[#CFE0FA] shadow-[0_10px_30px_rgba(0,102,255,0.06)]'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-8 px-3.5 py-1 bg-white text-[#0066FF] text-[10px] font-mono font-bold uppercase tracking-wider rounded-full shadow-md border border-[#CFE0FA]">
                  {t('Most Requested Engagement', 'الخيار الأكثر طلباً')}
                </div>
              )}

              <div>
                <div className={`text-xs font-mono mb-2 ${tier.popular ? 'text-[#E0F2FE]' : 'text-[#64748B]'}`}>
                  {t(tier.timelineEn, tier.timelineAr)}
                </div>
                <h3 className="text-2xl font-bold mb-3">{t(tier.titleEn, tier.titleAr)}</h3>
                <p className={`text-sm leading-relaxed mb-6 ${tier.popular ? 'text-[#E0F2FE]' : 'text-[#475569]'}`}>
                  {t(tier.taglineEn, tier.taglineAr)}
                </p>

                <div className={`pt-6 border-t mb-6 space-y-3 ${tier.popular ? 'border-white/20' : 'border-[#E6F0FD]'}`}>
                  <div className={`text-xs font-mono font-bold uppercase mb-2 ${tier.popular ? 'text-white' : 'text-[#0066FF]'}`}>
                    {t('Scope & Deliverables', 'المخرجات المشمولة')}
                  </div>
                  {tier.featuresEn.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${tier.popular ? 'text-white' : 'text-[#0066FF]'}`} />
                      <span className={tier.popular ? 'text-[#F0F7FF]' : 'text-[#334155]'}>
                        {t(feat, tier.featuresAr[idx] || feat)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`pt-6 border-t ${tier.popular ? 'border-white/20' : 'border-[#E6F0FD]'}`}>
                <div className={`text-[11px] font-mono mb-4 ${tier.popular ? 'text-[#E0F2FE]' : 'text-[#64748B]'}`}>
                  <span className={`font-semibold ${tier.popular ? 'text-white' : 'text-[#0B1324]'}`}>{t('Ideal For: ', 'الأنسب لـ: ')}</span>
                  <span>{t(tier.idealForEn, tier.idealForAr)}</span>
                </div>
                {tier.popular ? (
                  <Link
                    href={`/get-started?model=${tier.id}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#0066FF] font-bold text-sm hover:bg-[#F5F9FF] shadow-lg transition-all"
                  >
                    <span>{t('Request Custom Quote', 'طلب عرض سعر مخصص')}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <Button
                    href={`/get-started?model=${tier.id}`}
                    variant="outline"
                    size="md"
                    className="w-full text-center"
                    icon={<ArrowUpRight className="w-4 h-4" />}
                  >
                    {t('Request Custom Quote', 'طلب عرض سعر مخصص')}
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto mb-20">
          <SectionHeading
            kicker={t('Contractual Clarity', 'وضوح تعاقدي')}
            title={t('Frequently Asked Questions on Engagements', 'الأسئلة الشائعة حول العقود والأسعار')}
            description={t(
              'Transparent answers regarding invoicing milestones, infrastructure costs, and scope adjustments.',
              'إجابات شفافة حول دفعات الفواتير، وتكاليف الاستضافة، وإجراءات تعديل نطاق العمل.'
            )}
          />

          <div className="space-y-6">
            {pricingFaqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-[#D8E6FA] bg-white/95 shadow-xs space-y-2"
              >
                <h4 className="font-bold text-base sm:text-lg text-[#0B1324]">
                  {t(faq.qEn, faq.qAr)}
                </h4>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {t(faq.aEn, faq.aAr)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0EA5E9] via-[#0066FF] to-[#1D4ED8] text-white border border-white/20 text-center shadow-[0_24px_60px_rgba(0,102,255,0.25)]">
          <h2 className="text-2xl sm:text-4xl font-bold mb-4">
            {t('Ready to define your exact project scope?', 'جاهز لتحديد مواصفات مشروعك بدقة؟')}
          </h2>
          <p className="text-sm sm:text-base text-[#E0F2FE] max-w-xl mx-auto mb-8">
            {t(
              'Complete our multi-step intake questionnaire for an itemized estimate and proposal within 24 hours.',
              'أكمل استبيان المشروع لتحصل على تقدير زمني وتكلفة مفصلة خلال 24 ساعة عمل.'
            )}
          </p>
          <Link
            href="/get-started"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0066FF] font-bold text-sm hover:bg-[#F5F9FF] shadow-lg transition-all"
          >
            <span>{t('Launch Project Questionnaire', 'بدء استبيان تحديد المتطلبات')}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
