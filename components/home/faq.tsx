'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/app-context';
import { faqsData } from '@/lib/data';
import { ChevronDown } from 'lucide-react';

export function Faq() {
  const { t } = useApp();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 lg:py-28 border-b border-[#D8E6FA] bg-white">
      <div className="w-full max-w-none mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 text-start">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#3563FF] mb-3">
              {t('09 / FREQUENTLY ASKED QUESTIONS', '09 / الأسئلة الشائعة')}
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#08090D] leading-[1.12] text-balance">
              {t(
                'Clear answers to common questions about working with us.',
                'إجابات واضحة ومباشرة لأهم التساؤلات حول التعاون معنا.'
              )}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {t(
                'Everything you need to know about our timelines, processes, code delivery, and ongoing support models.',
                'كل ما تود معرفته عن المدد الزمنية، وتسليم الكود، وإجراءات العمل، وخدمات الدعم الفني المستمر.'
              )}
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#D8E6FA] border-y border-[#D8E6FA]">
            {faqsData.map((faq, index) => {
              const isOpen = openIndex === index;
              const num = String(index + 1).padStart(2, '0');
              return (
                <div key={index} className="py-5 sm:py-6">
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-start font-bold text-base sm:text-lg text-[#08090D] hover:text-[#3563FF] transition-colors focus-visible:outline-none focus-visible:text-[#3563FF] cursor-pointer"
                  >
                    <span className="flex items-baseline gap-3.5">
                      <span className="font-mono text-xs font-bold text-[#3563FF] shrink-0">
                        {num}
                      </span>
                      <span>{t(faq.questionEn, faq.questionAr)}</span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#3563FF]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed ps-8 text-start">
                      {t(faq.answerEn, faq.answerAr)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
