'use client';

import React from 'react';
import { useApp } from '@/lib/app-context';
import { Hairline } from '@/components/ui/hairline';

export function PrivacyClient() {
  const { t } = useApp();

  return (
    <div className="pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 bg-transparent min-h-screen text-start selection:bg-[#0066FF] selection:text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066FF] mb-3">
            {t('Legal Documentation', 'الوثائق القانونية')}
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#0B1324] mb-4">
            {t('Privacy Policy', 'سياسة الخصوصية')}
          </h1>
          <p className="text-xs font-mono text-[#64748B]">
            {t('Last updated: October 2026 · SONDEV DIGITAL SYSTEMS', 'آخر تحديث: أكتوبر 2026 · شركة سون ديف للأنظمة الرقمية')}
          </p>
        </div>

        <Hairline variant="subtle" className="mb-10" />

        <div className="p-8 sm:p-10 rounded-3xl bg-white/95 border border-[#D8E6FA] shadow-[0_12px_36px_rgba(0,102,255,0.06)] space-y-8 text-sm sm:text-base text-[#475569] leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#0B1324]">
              {t('1. Information We Collect', '1. المعلومات التي نجمعها')}
            </h2>
            <p>
              {t(
                'When you interact with our website, submit a project inquiry, or utilize our intake questionnaire, we collect personal information you explicitly provide, including your name, email address, company affiliation, and project scope details.',
                'عند زيارتك لموقعنا أو إرسال استفسار أو تعبئة استبيان المشاريع، نجمع البيانات التي تزودنا بها بمحض إرادتك، مثل الاسم، والبريد الإلكتروني، واسم الشركة، ومواصفات المشروع.'
              )}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#0B1324]">
              {t('2. Purpose of Processing', '2. أغراض معالجة البيانات')}
            </h2>
            <p>
              {t(
                'We use collected data solely for technical proposal preparation, direct communications regarding your project requirements, and fulfilling contractual service obligations. We do not sell or license your data to third-party advertisers.',
                'نستخدم البيانات المجمعة حصرياً لإعداد عروض الأسعار والدراسات المعمارية، والتواصل معك بشأن متطلباتك، وتنفيذ الالتزامات التعاقدية. لا نبيع بياناتك ولا نشاركها مع أي جهات إعلانية.'
              )}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#0B1324]">
              {t('3. Data Retention and Security', '3. الاحتفاظ بالبيانات والأمان')}
            </h2>
            <p>
              {t(
                'Your inquiries are stored using encrypted transit (TLS 1.3) and secure cloud repositories. Inquiries that do not materialize into projects are pruned periodically after 12 months unless ongoing communication is requested.',
                'تُحفظ بياناتك عبر بروتوكولات نقل مشفرة ومستودعات سحابية آمنة. تُحذف الاستفسارات غير المفعلة دورياً بعد 12 شهراً ما لم يتم طلب استمرار التواصل.'
              )}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#0B1324]">
              {t('4. Your Rights', '4. حقوقك القانونية')}
            </h2>
            <p>
              {t(
                'You retain the right to request access to, rectification of, or permanent deletion of your submitted contact records at any time by contacting hello@sondev.io.',
                'يحق لك في أي وقت طلب الاطلاع على بياناتك أو تصحيحها أو حذفها نهائياً من سجلاتنا عبر مراسلتنا على hello@sondev.io.'
              )}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
