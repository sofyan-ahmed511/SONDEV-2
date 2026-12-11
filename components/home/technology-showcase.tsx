'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/app-context';
import { SectionHeading } from '@/components/ui/section-heading';

export function TechnologyShowcase() {
  const { t } = useApp();
  const [activeTab, setActiveTab] = useState<
    'design' | 'responsive' | 'motion' | 'performance' | 'architecture'
  >('design');

  const tabs = [
    { id: 'design', num: '01', labelEn: 'Design System', labelAr: 'نظام التصميم' },
    { id: 'responsive', num: '02', labelEn: 'Responsive Layout', labelAr: 'التجاوب التام' },
    { id: 'motion', num: '03', labelEn: 'Motion & Flow', labelAr: 'الأنيميشن والتفاعل' },
    { id: 'performance', num: '04', labelEn: 'Performance', labelAr: 'الأداء والسرعة' },
    { id: 'architecture', num: '05', labelEn: 'Architecture', labelAr: 'المعمارية البرمجية' },
  ] as const;

  return (
    <section className="py-20 lg:py-28 border-b border-[#D8E6FA] bg-white">
      <div className="w-full max-w-none mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <SectionHeading
          kicker={t('07 / INTERACTIVE DEMONSTRATION', '07 / عرض تفاعلي حي')}
          title={t(
            'From architectural blueprint to production-grade software.',
            'من المخطط المعماري الأولي إلى كود برمجي فائق الدقة.'
          )}
          description={t(
            'Explore the core disciplines that power our engineering process. Switch tabs to see how our design decisions translate into working software.',
            'استكشف الركائز الهندسية التي يقوم عليها عملنا. تنقل بين التبويبات لتشاهد كيف تتحول قرارات التصميم إلى برمجيات حقيقية.'
          )}
          className="max-w-4xl"
        />

        <div
          role="tablist"
          aria-label={t('Engineering disciplines', 'التخصصات الهندسية')}
          className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-8 no-scrollbar"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#08090D] text-white shadow-md shadow-[#08090D]/15'
                    : 'bg-[#EFF6FF] text-slate-600 hover:bg-[#DCEBFF] hover:text-[#08090D] border border-[#D8E6FA]'
                }`}
              >
                <span className={`font-mono text-xs font-bold ${isActive ? 'text-[#38BDF8]' : 'text-[#3563FF]'}`}>
                  {tab.num}
                </span>
                <span>{t(tab.labelEn, tab.labelAr)}</span>
              </button>
            );
          })}
        </div>

        {/* Light Frosted Icy-Blue Inspector Window */}
        <div className="rounded-2xl border border-[#CFE0FA] bg-white text-[#08090D] overflow-hidden shadow-[0_24px_60px_rgba(53,99,255,0.08)]">
          <div className="px-5 py-3.5 bg-[#EFF6FF] border-b border-[#D8E6FA] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#0EA5E9]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#3563FF]" />
              <span className="ms-2 text-xs font-mono text-slate-600 font-semibold">
                sondev-inspector // {activeTab}.ts
              </span>
            </div>
            <div className="text-[11px] font-mono text-[#3563FF] font-bold">
              STATUS: READY
            </div>
          </div>

          <div className="p-6 sm:p-10">
            {activeTab === 'design' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-5 text-start">
                  <div className="text-xs font-mono text-[#3563FF] font-semibold uppercase">
                    {t('Design System Tokens', 'رموز ومحددات التصميم')}
                  </div>
                  <h3 className="text-2xl font-bold text-[#08090D]">
                    {t('Mathematical Precision & Swiss Typography', 'دقة رياضية وطباعة سويسرية')}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t(
                      'We reject chaotic pixel-pushing. Every spacing unit, color contrast ratio, and font scale follows a strict harmonic system (4px baseline, 1.25 major third scale).',
                      'نعتمد نظاماً تصميمياً موحداً يضبط المسافات، ونسب التباين اللوني، والتدرج الطباعي، لضمان مظهر متناغم يعكس الاحترافية.'
                    )}
                  </p>
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    <div className="p-3 rounded-lg bg-[#F5F9FF] border border-[#D8E6FA]">
                      <div className="text-xs text-slate-500 font-mono">Contrast</div>
                      <div className="text-lg font-bold text-[#3563FF] font-mono">14.8:1</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#F5F9FF] border border-[#D8E6FA]">
                      <div className="text-xs text-slate-500 font-mono">Font Scale</div>
                      <div className="text-lg font-bold text-[#08090D] font-mono">1.25x</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#F5F9FF] border border-[#D8E6FA]">
                      <div className="text-xs text-slate-500 font-mono">Grid Base</div>
                      <div className="text-lg font-bold text-[#0EA5E9] font-mono">8pt</div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 p-5 rounded-xl bg-[#F5F9FF] border border-[#D8E6FA] space-y-4">
                  <div className="text-xs font-mono text-slate-500 font-semibold">Icy-White & Azure Palette</div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="h-16 rounded-lg bg-[#F5F9FF] border border-[#CFE0FA] p-2 flex flex-col justify-between">
                      <span className="text-[10px] text-slate-600">Icy White</span>
                      <span className="text-[10px] font-mono font-bold text-[#08090D]">#F5F9FF</span>
                    </div>
                    <div className="h-16 rounded-lg bg-[#0EA5E9] p-2 flex flex-col justify-between">
                      <span className="text-[10px] text-white">Sky Cyan</span>
                      <span className="text-[10px] font-mono font-bold text-white">#0EA5E9</span>
                    </div>
                    <div className="h-16 rounded-lg bg-[#3563FF] p-2 flex flex-col justify-between">
                      <span className="text-[10px] text-white">Electric Blue</span>
                      <span className="text-[10px] font-mono font-bold text-white">#3563FF</span>
                    </div>
                  </div>
                  <div className="pt-2 text-xs font-mono text-slate-500">Typography Hierarchy</div>
                  <div className="p-3 rounded-lg bg-white border border-[#D8E6FA] space-y-1 text-xs">
                    <div className="font-special text-sm text-[#3563FF]">SONDEV SPECIAL — Mogra Display</div>
                    <div className="text-[#08090D]">Body &amp; Arabic System — Plus Jakarta Sans / Alexandria</div>
                    <div className="text-slate-500 font-mono">Tabular Numeric — JetBrains Mono</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'responsive' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-5 text-start">
                  <div className="text-xs font-mono text-[#3563FF] font-semibold uppercase">
                    {t('Fluid Viewport Engine', 'محرك التجاوب المرن')}
                  </div>
                  <h3 className="text-2xl font-bold text-[#08090D]">
                    {t('Flawless Ergonomics From 360px to 4K', 'تصفح انسيابي من أصغر شاشة حتى 4K')}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t(
                      'We do not simply scale down desktop websites. We re-orchestrate navigation drawers, button tap zones (minimum 44px), and typography clamp rules for each device.',
                      'لا نكتفي بتصغير أحجام الموقع للحاسوب، بل نعيد ترتيب القوائم، وأزرار اللمس (بأبعاد مريحة 44px كحد أدنى)، وحجوم الخطوط لتناسب يد المستخدم.'
                    )}
                  </p>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    <li className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-bold text-[#3563FF]">01</span>
                      <span>{t('Touch targets strictly >= 44px for thumb accessibility', 'أزرار لمس مريحة بمقاس 44 بكسل على الأقل')}</span>
                    </li>
                    <li className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-bold text-[#3563FF]">02</span>
                      <span>{t('Zero horizontal scroll anomalies or clipped text', 'انعدام تام لأي تمرير عرضي غير مقصود')}</span>
                    </li>
                    <li className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-bold text-[#3563FF]">03</span>
                      <span>{t('Native iOS and Android gestures & smooth drawer locks', 'دعم كامل لإيماءات الهواتف مع قفل حركة الخلفية')}</span>
                    </li>
                  </ul>
                </div>
                <div className="lg:col-span-5 p-6 rounded-xl bg-[#F5F9FF] border border-[#D8E6FA] text-center">
                  <div className="inline-block p-4 rounded-2xl bg-white border border-[#CFE0FA] w-48 shadow-lg">
                    <div className="w-12 h-1 bg-[#D8E6FA] rounded-full mx-auto mb-3" />
                    <div className="h-20 rounded-lg bg-gradient-to-br from-[#0EA5E9]/20 to-[#3563FF]/10 p-2 text-start text-[10px] font-bold text-[#3563FF]">
                      Mobile Viewport Active
                    </div>
                    <div className="mt-3 space-y-1">
                      <div className="h-2 bg-[#E5EFFC] rounded w-full" />
                      <div className="h-2 bg-[#EFF6FF] rounded w-4/5" />
                    </div>
                    <div className="mt-4 h-6 rounded bg-[#08090D] text-white text-[9px] font-bold flex items-center justify-center">
                      44px Tap Target
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'motion' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-5 text-start">
                  <div className="text-xs font-mono text-[#0EA5E9] font-semibold uppercase">
                    {t('Micro-Interactions & Physics', 'فيزياء الحركة والانسيابية')}
                  </div>
                  <h3 className="text-2xl font-bold text-[#08090D]">
                    {t('Purposeful Motion, Zero Latency Delay', 'حركة هادفة بدون أي تأخير في الوصول')}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t(
                      'Motion must clarify hierarchy and guide the eye, never block content or cause motion sickness. All animations adhere to the 200ms latency budget and use compositor-only properties (transform, opacity).',
                      'الحركة صُممت لتوجيه عين العميل نحو الإجراء المطلوب، دون إبطاء التصفح. نعتمد تسريع كرت الشاشة لتحقيق أعلى سلاسة (60fps) دون استهلاك البطارية.'
                    )}
                  </p>
                  <div className="p-4 rounded-xl bg-[#F5F9FF] border border-[#D8E6FA] font-mono text-xs text-slate-700 space-y-2">
                    <div className="text-[#3563FF] font-semibold">Compositor Easing Curve</div>
                    <div className="text-slate-600">cubic-bezier(0.16, 1, 0.3, 1)</div>
                    <div className="text-[11px] text-slate-500">Duration: 180ms · Layout Shifts: 0.00</div>
                  </div>
                </div>
                <div className="lg:col-span-5 p-6 rounded-xl bg-[#F5F9FF] border border-[#D8E6FA] flex flex-col items-center justify-center gap-4">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-[#0EA5E9] to-[#3563FF] flex items-center justify-center text-white font-mono font-bold text-lg shadow-[0_12px_32px_rgba(53,99,255,0.28)]">
                    60 FPS
                  </div>
                  <div className="text-xs font-mono text-slate-600">GPU Accelerated Hardware Layer</div>
                </div>
              </div>
            )}

            {activeTab === 'performance' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-5 text-start">
                  <div className="text-xs font-mono text-[#3563FF] font-semibold uppercase">
                    {t('Core Web Vitals Engine', 'معايير السرعة والأداء')}
                  </div>
                  <h3 className="text-2xl font-bold text-[#08090D]">
                    {t('Audited Sub-500ms Edge Delivery', 'سرعة تسليم فائقة من الخوادم السحابية')}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t(
                      'We aggressively prune bundle sizes, inline critical styles, stream server components, and cache immutable image assets at edge points across the globe.',
                      'نقوم بضغط حزم الأكواد، وبث المكونات لحظياً من السيرفر، وتخزين الصور مؤقتاً في شبكات توزيع عالمية لضمان أسرع استجابة في أي دولة.'
                    )}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    <div className="p-3 rounded-lg bg-[#F5F9FF] border border-[#D8E6FA] text-center">
                      <div className="text-xs text-slate-500 font-mono">Performance</div>
                      <div className="text-xl font-bold text-[#3563FF] font-mono mt-1">100</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#F5F9FF] border border-[#D8E6FA] text-center">
                      <div className="text-xs text-slate-500 font-mono">Accessibility</div>
                      <div className="text-xl font-bold text-[#08090D] font-mono mt-1">100</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#F5F9FF] border border-[#D8E6FA] text-center">
                      <div className="text-xs text-slate-500 font-mono">Best Practices</div>
                      <div className="text-xl font-bold text-[#08090D] font-mono mt-1">100</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#F5F9FF] border border-[#D8E6FA] text-center">
                      <div className="text-xs text-slate-500 font-mono">SEO Score</div>
                      <div className="text-xl font-bold text-[#0EA5E9] font-mono mt-1">100</div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5 p-5 rounded-xl bg-[#F5F9FF] border border-[#D8E6FA] space-y-3 font-mono text-xs">
                  <div className="text-slate-500 pb-1 border-b border-[#D8E6FA]">
                    Core Web Vitals Telemetry
                  </div>
                  <div className="flex justify-between items-center text-[#08090D]">
                    <span>Largest Contentful Paint (LCP)</span>
                    <span className="text-[#3563FF] font-bold">0.38s</span>
                  </div>
                  <div className="flex justify-between items-center text-[#08090D]">
                    <span>Interaction to Next Paint (INP)</span>
                    <span className="text-[#0EA5E9] font-bold">18ms</span>
                  </div>
                  <div className="flex justify-between items-center text-[#08090D]">
                    <span>Cumulative Layout Shift (CLS)</span>
                    <span className="text-[#3563FF] font-bold">0.000</span>
                  </div>
                  <div className="flex justify-between items-center text-[#08090D]">
                    <span>Time to First Byte (TTFB)</span>
                    <span className="text-[#0284C7] font-bold">42ms</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'architecture' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-5 text-start">
                  <div className="text-xs font-mono text-[#3563FF] font-semibold uppercase">
                    {t('Full-Stack Stack Topology', 'طوبولوجيا المعمارية البرمجية')}
                  </div>
                  <h3 className="text-2xl font-bold text-[#08090D]">
                    {t('Decoupled, Resilient, Type-Safe Architecture', 'معمارية مرنة، آمنة ومترابطة بعقود واضحة')}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t(
                      'Our architecture separates presentation, API routing, and persistent relational data layers. We use Next.js 15 App Router, TypeScript, and edge database pools for bulletproof reliability.',
                      'تفصل معماريتنا واجهة العرض عن معالجة البيانات وقواعد البيانات، مما يضمن استقراراً كاملاً وسهولة الصيانة والإضافة المستمرة.'
                    )}
                  </p>
                  <div className="p-4 rounded-xl bg-[#F5F9FF] border border-[#D8E6FA] space-y-2 text-xs font-mono text-[#08090D]">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-bold text-[#3563FF]">01</span>
                      <span>Next.js 15 Server Components (SSR & Edge ISR)</span>
                    </div>
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-bold text-[#3563FF]">02</span>
                      <span>Server Actions & Type-Safe API Routes</span>
                    </div>
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-bold text-[#3563FF]">03</span>
                      <span>PostgreSQL & Connection Pooling (Zero Latency)</span>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5 p-6 rounded-xl bg-[#F5F9FF] border border-[#D8E6FA] text-center font-mono text-xs">
                  <div className="border border-dashed border-[#B8D2FA] p-4 rounded-lg space-y-2 bg-white">
                    <div className="p-2 rounded bg-[#EFF6FF] text-[#3563FF] font-bold border border-[#CFE0FA]">
                      CLIENT BROWSER (REACT 19)
                    </div>
                    <div className="text-slate-500">↓ SSL / HTTP3 Transport ↓</div>
                    <div className="p-2 rounded bg-[#F5F9FF] text-[#08090D] border border-[#D8E6FA]">
                      EDGE RUNTIME / API GATEWAY
                    </div>
                    <div className="text-slate-500">↓ Pooled Query ↓</div>
                    <div className="p-2 rounded bg-[#3563FF]/10 text-[#3563FF] font-bold border border-[#3563FF]/30">
                      RELATIONAL DATABASE TIER
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
