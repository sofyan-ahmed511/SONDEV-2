'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { motion, useReducedMotion } from 'motion/react';

export function MethodologyFour() {
  const { t, isRtl } = useApp();
  const prefersReducedMotion = useReducedMotion();
  const arrowChar = isRtl ? '←' : '→';

  const steps = [
    {
      num: '01',
      titleEn: 'Discovery & Alignment',
      titleAr: 'الاكتشاف وتحديد الرؤية',
      descEn: "The digital products we've built collectively serve millions of active users, creating meaningful interactions every single day.",
      descAr: 'دراسة متعمقة لأهداف عملك التجاري والجمهور المستهدف والقيود التقنية لضمان تأسيس استراتيجي دقيق.',
    },
    {
      num: '02',
      titleEn: 'Strategy & Architecture',
      titleAr: 'التخطيط والمعمارية البرمجية',
      descEn: 'We ensure a smooth launch and provide architectural roadmaps to help you scale without tech debt.',
      descAr: 'تصميم هيكل البيانات، وعقود الـ API، ومعايير الأمان المتقدمة لضمان استقرار النظام تحت أعلى ضغط.',
    },
    {
      num: '03',
      titleEn: 'Design & Build',
      titleAr: 'التصميم والهندسة البرمجية',
      descEn: 'We bring your vision to life with stunning Swiss designs, fluid micro-interactions, and robust Next.js development.',
      descAr: 'تحويل الرؤية إلى واجهات تفاعلية مذهلة بكود برمجي نقي ومعايير جودة عالمية تدعم نموك.',
    },
    {
      num: '04',
      titleEn: 'Launch & Continuous Scale',
      titleAr: 'الإطلاق والتوسع المستمر',
      descEn: 'We ensure a zero-downtime launch, sub-second edge distribution, and provide ongoing engineering support to help you grow.',
      descAr: 'نشر سحابي فوري بدون أي انقطاع، مع مراقبة حية للأداء ودعم فني مخصص يرافق نجاحك.',
    },
  ];

  return (
    <section className="py-20 lg:py-28 w-full bg-white text-[#08090D] border-b border-[#D8E6FA] relative overflow-hidden">
      <div className="w-full max-w-none mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10 text-start">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="max-w-4xl mb-16 sm:mb-20"
        >
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#3563FF] mb-3">
            {t('04 / DELIVERY PROCESS', '04 / منهجية التنفيذ')}
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-black text-[#08090D] tracking-tight leading-[1.08]">
            {t('A proven methodology that ensures', 'منهجية هندسية معتمدة تضمن')}{' '}
            <span className="font-special text-[#3563FF] underline decoration-[#38BDF8]/60 decoration-4 underline-offset-8">
              {t('Exceptional', 'نتائج استثنائية')}
            </span>{' '}
            {t('results, every time.', 'في كل مشروع.')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 border-t border-b border-[#D8E6FA] py-12">
          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`pt-6 pb-6 flex flex-col justify-between group transition-all duration-300 ${
                idx % 2 === 1 ? 'md:border-s md:border-[#D8E6FA] md:ps-10' : 'md:pe-10'
              }`}
            >
              <div className="flex items-start gap-6">
                <div className="text-6xl sm:text-8xl font-black font-mono tracking-tighter text-[#3563FF]/20 group-hover:text-[#3563FF] transition-colors duration-300 shrink-0 select-none">
                  {step.num}
                </div>

                <div className="space-y-3 pt-2">
                  <h3 className="font-heading text-2xl font-bold text-[#08090D] group-hover:text-[#3563FF] transition-colors">
                    {t(step.titleEn, step.titleAr)}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {t(step.descEn, step.descAr)}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="pt-10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
          <span className="text-slate-500">ENGINEERING LIFECYCLE 01 — 04</span>
          <Link
            href="/process"
            className="inline-flex items-center gap-2 font-bold text-[#3563FF] hover:text-[#08090D] transition-colors group"
          >
            <span>{t('Explore Complete Process Documentation', 'استكشف الوثائق الكاملة للمنهجية')}</span>
            <span className="transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
              {arrowChar}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
