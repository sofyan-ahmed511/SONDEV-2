'use client';

import React from 'react';
import { useApp } from '@/lib/app-context';
import { SectionHeading } from '@/components/ui/section-heading';
import { Check, Shield, Zap, Terminal, Code, Cpu, Smartphone, HeartHandshake } from 'lucide-react';

export function WhyUs() {
  const { t } = useApp();

  const reasons = [
    {
      icon: Code,
      titleEn: 'Zero-Template Craftsmanship',
      titleAr: 'تطوير مخصص بدون أي قوالب',
      descEn: 'Every digital product is engineered specifically around your business model. No generic bloated WordPress themes or sluggish page builders.',
      descAr: 'كل منتج رقمي نبنيه من الصفر ليلائم نموذج عملك وهويتك. بدون قوالب جاهزة تثقل الموقع أو إضافات غير موثوقة.'
    },
    {
      icon: Zap,
      titleEn: 'Sub-Second Page Transitions',
      titleAr: 'سرعة استجابة في أجزاء من الثانية',
      descEn: 'We optimize Largest Contentful Paint (LCP) and eliminate layout shifts (CLS), consistently achieving 95+ scores on Google Lighthouse.',
      descAr: 'نحقق سرعات تحميل قياسية واستقراراً بصرياً تاماً مع درجات 95+ في مؤشرات أداء Google Lighthouse.'
    },
    {
      icon: Smartphone,
      titleEn: 'Rigorous Multi-Device Testing',
      titleAr: 'توافق كامل مع مختلف الشاشات',
      descEn: 'Tested across physical smartphones, tablets, and high-resolution monitors to ensure zero horizontal scroll and fluid ergonomic navigation.',
      descAr: 'اختبارات واقعية على مختلف أجهزة الهواتف الذكية والأجهزة اللوحية لضمان تجربة لمس سهلة ومريحة دون أي خطأ.'
    },
    {
      icon: Terminal,
      titleEn: 'Strict TypeScript Discipline',
      titleAr: 'أكواد برمجية معيارية ومحمية',
      descEn: 'Clean modular component separation, strictly typed contracts, and automated testing pipelines to ensure seamless developer handover.',
      descAr: 'هيكلية برمجية منظمة، وعقود بيانات واضحة تسهل التوسع المستقبلي وتضمن استقرار النظام عند التحديثات.'
    },
    {
      icon: Shield,
      titleEn: 'Enterprise Security & Privacy',
      titleAr: 'أعلى معايير الأمان وحماية البيانات',
      descEn: 'Server-side secrets management, strict Content Security Policies, secure authentication, and compliance with data privacy standards.',
      descAr: 'إدارة آمنة لبيانات الاعتماد البرمجية، حماية من الهجمات الإلكترونية، والتزام تام بخصوصية معلومات العملاء.'
    },
    {
      icon: HeartHandshake,
      titleEn: 'Dedicated Post-Launch Partnership',
      titleAr: 'شراكة ودعم مستمر بعد الإطلاق',
      descEn: 'We do not disappear after deployment. Our team provides active maintenance, uptime telemetry, and feature scaling roadmaps.',
      descAr: 'علاقتنا لا تنتهي بيوم الإطلاق. نوفر دعماً فنياً نشطاً ومراقبة مستمرة للأداء وتطويراً دورياً لميزات موقعك.'
    }
  ];

  return (
    <section className="py-20 lg:py-28 border-b border-black/[0.06] dark:border-white/[0.06] bg-[#FAFAFC] dark:bg-[#08090D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t('Engineering Principles', 'معاييرنا الهندسية')}
          title={t(
            'Built with discipline. Engineered for longevity.',
            'بناء متقن بمعايير هندسية تضمن الاستدامة والنمو.'
          )}
          description={t(
            'We combine creative design intuition with rigorous systems engineering. Here is why discerning businesses choose to partner with us.',
            'نجمع بين الحس الإبداعي في التصميم والصرامة الهندسية في كتابة الكود. إليك الأسباب التي تجعل الشركات الرائدة تختارنا.'
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="p-8 rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#0E1017] hover:border-[#3563FF]/40 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-black/[0.06] dark:border-white/[0.08] flex items-center justify-center text-[#3563FF] mb-6 group-hover:scale-110 group-hover:bg-[#3563FF] group-hover:text-white transition-all">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                  {t(item.titleEn, item.titleAr)}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t(item.descEn, item.descAr)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
