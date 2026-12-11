'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { SectionHeading } from '@/components/ui/section-heading';
import { ArrowUpRight } from 'lucide-react';

export function AboutClient() {
  const { t } = useApp();

  const principles = [
    {
      titleEn: 'Clarity Before Complexity',
      titleAr: 'الوضوح قبل التعقيد',
      descEn: 'We resist unnecessary abstractions. Software must be as simple as possible to remain maintainable and fast.',
      descAr: 'نتجنب التعقيدات غير المبررة. البرمجيات يجب أن تكون واضحة ومباشرة لتبقى سهلة الصيانة وسريعة الاستجابة.',
    },
    {
      titleEn: 'Design with Purpose',
      titleAr: 'تصميم هادف يخدم الأعمال',
      descEn: 'Aesthetic elegance without functional utility is mere art. Every layout and typographic choice drives a user outcome.',
      descAr: 'الجمال البصري دون فائدة وظيفية هو مجرد زخرفة. كل تنسيق بصري نضعه صُمم ليقود المستخدم لاتخاذ إجراء محدد.',
    },
    {
      titleEn: 'Engineering with Discipline',
      titleAr: 'انضباط هندسي صارم',
      descEn: 'We adhere to mathematical grid systems, strict TypeScript contracts, and automated quality testing.',
      descAr: 'نلتزم بالأنظمة الشبكية المنضبطة، والأكواد المعيارية المحمية، واختبارات الجودة الآلية قبل كل إطلاق.',
    },
    {
      titleEn: 'Performance as a Feature',
      titleAr: 'السرعة الفائقة ميزة أساسية',
      descEn: 'Speed directly impacts conversion, search rank, and customer perception. Sub-second response is non-negotiable.',
      descAr: 'سرعة التحميل تؤثر مباشرة على المبيعات وثقة الزوار وتصنيف Google. تحقيق سرعة قياسية هو معيار ثابت لا تهاون فيه.',
    },
    {
      titleEn: 'Accessibility by Default',
      titleAr: 'سهولة الاستخدام للجميع كمعيار افتراضي',
      descEn: 'Websites must be usable by everyone. We enforce WCAG 2.2 AA standards across typography, contrast, and navigation.',
      descAr: 'المواقع يجب أن تكون سهلة التصفح لجميع المستخدمين وفق أعلى معايير سهولة الوصول وتباين الألوان العالمي.',
    },
    {
      titleEn: 'Continuous Improvement',
      titleAr: 'التطوير والشراكة المستمرة',
      descEn: 'Digital products must evolve alongside business growth. We maintain long-term partnerships with our clients.',
      descAr: 'المنتجات الرقمية تحتاج للتطور الدائم مع نمو الأعمال، لذا نبني شراكات طويلة الأمد تضمن استمرار تفوقك.',
    },
  ];

  return (
    <div className="pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 bg-transparent min-h-screen text-start selection:bg-[#0066FF] selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066FF] mb-3">
            {t('Studio Philosophy', 'فلسفة الاستوديو')}
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#0B1324] leading-[1.08] text-balance mb-6">
            {t('WE CARE ABOUT HOW THE WEB IS BUILT.', 'نهتم بالأسلوب الذي يُبنى به الويب.')}
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed text-balance">
            {t(
              'SONDEV was founded on the belief that modern businesses deserve better digital engineering than disposable templates and bloated plugins. We treat software development as an exact craft.',
              'تأسست SONDEV انطلاقاً من إيمان راسخ بأن الشركات الطموحة تستحق بنية هندسية راقية تتجاوز القوالب الجاهزة والحلول المؤقتة. نتعامل مع تطوير البرمجيات كفن هندسي دقيق.'
            )}
          </p>
        </div>

        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden mb-20 sm:mb-28 border border-[#CFE0FA] shadow-[0_24px_60px_rgba(0,102,255,0.14)] bg-[#EFF6FF]">
          <Image
            src="/assets/images/agency_studio_space_1793388647334.jpg"
            alt="SONDEV Digital Studio Workstation Environment"
            fill
            priority
            className="object-cover object-center"
            referrerPolicy="no-referrer"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1324]/75 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 text-white font-mono text-xs bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-[#CFE0FA] shadow-lg">
            <div className="text-[#0066FF] font-bold">SONDEV DIGITAL STUDIO</div>
            <div className="text-[#475569]">Engineering Hub · Digital Product Practice</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-24">
          <div className="p-8 sm:p-12 rounded-2xl border border-[#D8E6FA] bg-white/95 shadow-[0_10px_28px_rgba(0,102,255,0.06)] space-y-4">
            <div className="text-xs font-mono font-bold uppercase text-[#0066FF]">
              {t('Our Mission', 'رسالتنا')}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1324]">
              {t(
                'Transforming complex business ideas into high-performance digital reality.',
                'تحويل الرؤى والأفكار التجارية الطموحة إلى منصات رقمية عالية الأداء.'
              )}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {t(
                'We empower forward-thinking brands with software architecture that does not fail under load, scales effortlessly, and presents their product with unmatched visual authority.',
                'نمكن الشركات الرائدة من امتلاك بنية برمجية متطورة تصمد أمام أعداد الزوار المتزايدة، وتتوسع بمرونة، وتبرز قيمة منتجاتها بأعلى درجات الفخامة والمصداقية.'
              )}
            </p>
          </div>

          <div className="p-8 sm:p-12 rounded-2xl border border-[#D8E6FA] bg-white/95 shadow-[0_10px_28px_rgba(0,102,255,0.06)] space-y-4">
            <div className="text-xs font-mono font-bold uppercase text-[#0EA5E9]">
              {t('Our Vision', 'رؤيتنا')}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1324]">
              {t(
                'Setting the global benchmark for web craftsmanship and integrity.',
                'إرساء معايير عالمية رائدة في الحرفية البرمجية والنزاهة الهندسية.'
              )}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {t(
                'A web free of sluggish bloat, disposable code, and opaque contracts. We build products designed to last years, generating compounding business value.',
                'نتطلع إلى فضاء رقمي خالٍ من الأكواد المهملة والمواقع البطيئة والعقود غير الواضحة. نبني منتجات صُممت لتعيش طويلاً وتدر عوائد متراكمة لأصحابها.'
              )}
            </p>
          </div>
        </div>

        <div className="mb-24">
          <SectionHeading
            kicker={t('Core Values', 'المبادئ التوجيهية')}
            title={t(
              'The principles guiding every line of code and visual decision.',
              'المبادئ الأساسية التي توجه كل سطر برمجي وقرار تصميمي نتخذه.'
            )}
            description={t(
              'These six tenets form our operational constitution across every project engagement.',
              'هذه الركائز الست تمثل دستور العمل الصارم الذي نلتزم به في كل مشروع.'
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {principles.map((principle, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl border border-[#D8E6FA] bg-white/95 shadow-[0_8px_24px_rgba(0,102,255,0.05)] space-y-3 hover:border-[#0066FF] transition-colors"
              >
                <div className="text-xs font-mono font-bold text-[#0066FF]">
                  0{index + 1}.
                </div>
                <h3 className="text-lg font-bold text-[#0B1324]">
                  {t(principle.titleEn, principle.titleAr)}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {t(principle.descEn, principle.descAr)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0EA5E9] via-[#0066FF] to-[#1D4ED8] text-white border border-white/20 text-center shadow-[0_24px_60px_rgba(0,102,255,0.25)]">
          <h2 className="text-2xl sm:text-4xl font-bold mb-4">
            {t('Interested in collaborating with us?', 'هل تود بناء شراكة رقمية ناجحة معنا؟')}
          </h2>
          <p className="text-sm sm:text-base text-[#E0F2FE] max-w-xl mx-auto mb-8">
            {t(
              'We partner with a limited number of clients each quarter to guarantee uncompromising quality and senior engineering focus.',
              'نتعاون مع عدد محدود من العملاء كل ربع سنة لضمان التركيز الهندسي الكامل والجودة الفائقة لكل مشروع.'
            )}
          </p>
          <Link
            href="/get-started"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0066FF] font-bold text-sm hover:bg-[#F5F9FF] shadow-lg transition-all"
          >
            <span>{t('Start a Conversation', 'ابدأ المحادثة الآن')}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
