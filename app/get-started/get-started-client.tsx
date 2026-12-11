'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2, Sparkles } from 'lucide-react';

export function GetStartedClient() {
  const { t, isRtl } = useApp();

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 6;

  const [formData, setFormData] = useState({
    projectTypes: ['Custom Website Development'],
    businessName: '',
    industry: 'Technology / SaaS',
    primaryGoal: 'Generate qualified inbound enterprise leads',
    pageVolume: '5 - 10 Pages',
    features: ['Bilingual Support (AR/EN)', 'Custom Micro-Interactions'],
    contentStatus: 'Copy and brand assets ready',
    budgetRange: '$15,000 - $30,000',
    timelineTarget: '1 - 2 Months',
    name: '',
    email: '',
    phoneOrTelegram: '',
    additionalNotes: '',
  });

  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'submitting' | 'complete' | 'error'>('idle');
  const [inquiryId, setInquiryId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const toggleArrayItem = (field: 'projectTypes' | 'features', item: string) => {
    setFormData((prev) => {
      const exists = prev[field].includes(item);
      const updated = exists
        ? prev[field].filter((i) => i !== item)
        : [...prev[field], item];
      return { ...prev, [field]: updated.length > 0 ? updated : [item] };
    });
  };

  const handleNext = () => {
    if (currentStep === 2 && !formData.businessName.trim()) {
      setErrorMsg(t('Please provide your business or project name.', 'يرجى كتابة اسم الشركة أو المشروع.'));
      return;
    }
    if (currentStep === 5) {
      if (!formData.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) {
        setErrorMsg(t('Please provide your name and a valid email.', 'يرجى إدخال اسمك وبريد إلكتروني صحيح.'));
        return;
      }
    }
    setErrorMsg('');
    setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
  };

  const handlePrev = () => {
    setErrorMsg('');
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (submissionStatus === 'submitting') return;
    setSubmissionStatus('submitting');
    setErrorMsg('');

    try {
      const res = await fetch('/api/project-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');

      setInquiryId(data.inquiryId);
      setSubmissionStatus('complete');
    } catch (err: unknown) {
      setSubmissionStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Failed to submit proposal. Please try again.');
    }
  };

  const projectTypeOptions = [
    { id: 'Custom Website Development', en: 'Custom Website Development', ar: 'تطوير موقع ويب مخصص' },
    { id: 'UI/UX & Product Design', en: 'UI/UX & Product Design', ar: 'تصميم واجهات وتجربة المستخدم' },
    { id: 'E-commerce Platform', en: 'E-commerce Platform', ar: 'متجر تجارة إلكترونية متطور' },
    { id: 'Full-Stack Web App', en: 'Full-Stack Web Application', ar: 'تطبيق ويب متكامل (Full-Stack)' },
    { id: 'Website Redesign', en: 'Website Redesign & Modernization', ar: 'إعادة تصميم وتحديث موقع قديم' },
    { id: 'Performance Optimization', en: 'Performance & Technical SEO', ar: 'تحسين السرعة والسيو التقني' },
  ];

  const featureOptions = [
    { id: 'Bilingual Support (AR/EN)', en: 'Bilingual Support (Arabic & English)', ar: 'دعم ثنائي اللغة (عربي وإنجليزي)' },
    { id: 'Custom Micro-Interactions', en: 'Custom Micro-Interactions & Motion', ar: 'أنيميشن وتفاعلات بصرية متقدمة' },
    { id: 'Headless CMS', en: 'Headless CMS for Self-Editing', ar: 'لوحة إدارة محتوى سهلة وسريعة' },
    { id: 'Payment Gateway', en: 'Payment Gateway Integration', ar: 'ربط بوابات الدفع الإلكتروني' },
    { id: 'User Accounts & Auth', en: 'User Accounts & Authentication', ar: 'تسجيل دخول وحسابات مستخدمين' },
    { id: 'Analytics & Telemetry', en: 'Comprehensive Conversion Analytics', ar: 'تتبع دقيق لأحداث المبيعات والتحويل' },
  ];

  const fieldClass =
    'w-full px-4 py-3 rounded-xl border border-[#CFE0FA] bg-[#F5F9FF] text-[#0B1324] text-sm focus:outline-none focus:border-[#0066FF] focus:bg-white focus:ring-2 focus:ring-[#0066FF]/15 transition-all';

  return (
    <div className="pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 bg-transparent min-h-screen text-start selection:bg-[#0066FF] selection:text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:text-start">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066FF] mb-2">
            {t('Project Intake Wizard', 'استبيان متطلبات المشروع')}
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-[#0B1324]">
            {t('Define Your Architectural Scope', 'حدد المواصفات الهندسية لمشروعك')}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#475569]">
            {t(
              'Complete these 6 short steps to receive an itemized proposal and timeline within 24 hours.',
              'أكمل هذه الخطوات البسيطة لطلب دراسة معمارية وعرض سعر دقيق خلال 24 ساعة.'
            )}
          </p>
        </div>

        <div className="mb-10">
          <div className="flex items-center justify-between text-xs font-mono text-[#64748B] mb-2">
            <span>
              {t('STEP', 'المرحلة')} 0{currentStep} / 0{totalSteps}
            </span>
            <span className="text-[#0066FF] font-bold">
              {Math.round((currentStep / totalSteps) * 100)}% {t('COMPLETE', 'مكتمل')}
            </span>
          </div>
          <div className="h-2 w-full bg-[#E2EEFD] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        <div className="p-8 sm:p-12 rounded-3xl border border-[#CFE0FA] bg-white/95 shadow-[0_20px_50px_rgba(0,102,255,0.1)]">
          {submissionStatus === 'complete' ? (
            <div className="py-12 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#EFF6FF] border border-[#93C5FD] text-[#0066FF] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1324]">
                {t('Project Blueprint Received', 'تم استلام تفاصيل مشروعك بنجاح')}
              </h2>
              <p className="text-sm sm:text-base text-[#475569] max-w-lg mx-auto leading-relaxed">
                {t(
                  'Our senior engineering partner is currently synthesizing your specifications into an architectural roadmap and formal proposal. We will email you at ',
                  'يقوم مهندس تقني متخصص حالياً بصياغة المخطط المعماري وخطة العمل المقترحة. سنرسل إليك العرض عبر بريدك '
                )}
                <span className="text-[#0066FF] font-bold">{formData.email}</span>.
              </p>
              <div className="text-xs font-mono text-[#0066FF] font-semibold">
                Inquiry Reference: {inquiryId}
              </div>
              <div className="pt-4">
                <Button href="/" variant="primary" size="md">
                  {t('Return to Homepage', 'العودة للرئيسية')}
                </Button>
              </div>
            </div>
          ) : (
            <div>
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-[#0B1324]">
                      {t('What type of digital product are you building?', 'ما هو نوع المنتج الرقمي الذي ترغب في بنائه؟')}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] mt-1">
                      {t('Select one or more relevant categories.', 'يمكنك اختيار فئة واحدة أو أكثر.')}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {projectTypeOptions.map((opt) => {
                      const selected = formData.projectTypes.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => toggleArrayItem('projectTypes', opt.id)}
                          className={`p-4 rounded-xl border text-start transition-all flex items-center justify-between cursor-pointer ${
                            selected
                              ? 'border-[#0066FF] bg-[#EFF6FF] text-[#0B1324] shadow-xs'
                              : 'border-[#D8E6FA] bg-[#F8FBFF] text-[#334155] hover:border-[#93C5FD]'
                          }`}
                        >
                          <span className="text-sm font-semibold">{t(opt.en, opt.ar)}</span>
                          <div
                            className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 ${
                              selected
                                ? 'bg-[#0066FF] border-[#0066FF] text-white'
                                : 'border-[#93C5FD]'
                            }`}
                          >
                            {selected && <Check className="w-3.5 h-3.5" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-[#0B1324]">
                      {t('Tell us about your organization and objectives', 'أخبرنا عن شركتك والأهداف المستهدفة')}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] mt-1">
                      {t('Context allows us to tailor the user journey appropriately.', 'فهم السياق يمكننا من تصميم رحلة مستخدم دقيقة.')}
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono font-semibold uppercase text-[#334155] mb-2">
                        {t('Company / Project Name *', 'اسم الشركة أو المشروع *')}
                      </label>
                      <input
                        type="text"
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                        placeholder={t('e.g. Apex Global Logistics', 'مثال: شركة آفاق العالمية')}
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono font-semibold uppercase text-[#334155] mb-2">
                        {t('Industry / Sector', 'القطاع أو المجال التجاري')}
                      </label>
                      <select
                        value={formData.industry}
                        onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                        className={fieldClass}
                      >
                        <option value="Technology / SaaS">Technology / Software</option>
                        <option value="Fintech / Finance">Finance & Fintech</option>
                        <option value="E-commerce / Retail">E-commerce & Luxury Retail</option>
                        <option value="Consulting / Professional Services">Professional Services</option>
                        <option value="Health / Biotech">Health & Biotech</option>
                        <option value="Real Estate / Architecture">Real Estate & Architecture</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-mono font-semibold uppercase text-[#334155] mb-2">
                        {t('Primary Business Objective', 'الهدف التجاري الأساسي')}
                      </label>
                      <input
                        type="text"
                        value={formData.primaryGoal}
                        onChange={(e) => setFormData({ ...formData, primaryGoal: e.target.value })}
                        placeholder={t('e.g. Increase qualified leads and reposition brand for Series A', 'مثال: مضاعفة المبيعات وإعادة التموضع الاستثماري')}
                        className={fieldClass}
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-[#0B1324]">
                      {t('Scope, Pages & Integrations', 'نطاق العمل، الصفحات والميزات')}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] mt-1">
                      {t('Select technical features required for launch.', 'حدد الميزات والقدرات الفنية المطلوبة.')}
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono font-semibold uppercase text-[#334155] mb-2">
                        {t('Estimated Page Volume', 'العدد التقديري للصفحات')}
                      </label>
                      <select
                        value={formData.pageVolume}
                        onChange={(e) => setFormData({ ...formData, pageVolume: e.target.value })}
                        className={fieldClass}
                      >
                        <option value="Single Page Launch">{t('Single Landing Page (CRO Focus)', 'صفحة هبوط واحدة مركزة')}</option>
                        <option value="3 - 5 Pages">{t('3 - 5 Core Pages', '3 - 5 صفحات رئيسية')}</option>
                        <option value="5 - 10 Pages">{t('5 - 10 Pages (Comprehensive Presence)', '5 - 10 صفحات شاملة')}</option>
                        <option value="10+ Pages / Dynamic">{t('10+ Pages (Large Enterprise / Dynamic Catalog)', 'أكثر من 10 صفحات / كتالوج ديناميكي')}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-semibold uppercase text-[#334155] mb-2">
                        {t('Desired Platform Capabilities', 'القدرات البرمجية المطلوبة')}
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {featureOptions.map((feat) => {
                          const active = formData.features.includes(feat.id);
                          return (
                            <button
                              key={feat.id}
                              type="button"
                              onClick={() => toggleArrayItem('features', feat.id)}
                              className={`p-3 rounded-xl border text-start flex items-center justify-between text-xs font-medium transition-all cursor-pointer ${
                                active
                                  ? 'border-[#0066FF] bg-[#EFF6FF] text-[#0B1324]'
                                  : 'border-[#D8E6FA] bg-[#F8FBFF] text-[#475569]'
                              }`}
                            >
                              <span>{t(feat.en, feat.ar)}</span>
                              {active && <Check className="w-3.5 h-3.5 text-[#0066FF] shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-[#0B1324]">
                      {t('Budget & Timeline Expectations', 'الميزانية التقديرية والجدول الزمني')}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] mt-1">
                      {t('Helps us calibrate architecture recommendations realistically.', 'يساعدنا في اقتراح المعمارية الأنسب لميزانيتك بدقة.')}
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono font-semibold uppercase text-[#334155] mb-2">
                        {t('Planning Budget Range (USD)', 'نطاق الميزانية المخطط لها')}
                      </label>
                      <select
                        value={formData.budgetRange}
                        onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                        className={fieldClass}
                      >
                        <option value="$5,000 - $10,000">$5,000 - $10,000 (Targeted Landing Page)</option>
                        <option value="$10,000 - $25,000">$10,000 - $25,000 (Custom Corporate Site)</option>
                        <option value="$25,000 - $50,000">$25,000 - $50,000 (Headless Store / Platform)</option>
                        <option value="$50,000+">$50,000+ (Full Custom Enterprise Ecosystem)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-semibold uppercase text-[#334155] mb-2">
                        {t('Target Launch Window', 'الموعد المستهدف للإطلاق')}
                      </label>
                      <select
                        value={formData.timelineTarget}
                        onChange={(e) => setFormData({ ...formData, timelineTarget: e.target.value })}
                        className={fieldClass}
                      >
                        <option value="Urgent (2 - 4 Weeks)">{t('Urgent (2 - 4 Weeks)', 'عاجل (2 - 4 أسابيع)')}</option>
                        <option value="Standard (1 - 2 Months)">{t('Standard (1 - 2 Months)', 'معتاد (1 - 2 شهر)')}</option>
                        <option value="Flexible (Quarterly)">{t('Flexible / Multi-Quarter Roadmap', 'مرن / خطة ربع سنوية')}</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 5 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-[#0B1324]">
                      {t('Where should we send your proposal?', 'أين نرسل لك المقترح الفني والمالي؟')}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] mt-1">
                      {t('Direct contact for the project stakeholder.', 'بيانات التواصل المباشرة لصاحب القرار.')}
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono font-semibold uppercase text-[#334155] mb-2">
                        {t('Your Full Name *', 'الاسم بالكامل *')}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={t('e.g. Marc Hauser', 'مثال: فيصل الشمري')}
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono font-semibold uppercase text-[#334155] mb-2">
                        {t('Business Email Address *', 'البريد الإلكتروني للعمل *')}
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={t('marc@company.com', 'name@company.com')}
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono font-semibold uppercase text-[#334155] mb-2">
                        {t('Direct WhatsApp / Telegram (Optional)', 'رقم واتساب أو تيليجرام (اختياري)')}
                      </label>
                      <input
                        type="text"
                        value={formData.phoneOrTelegram}
                        onChange={(e) => setFormData({ ...formData, phoneOrTelegram: e.target.value })}
                        placeholder="+20 100 000 0000"
                        className={fieldClass}
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 6 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-[#0B1324]">
                      {t('Review Your Project Specification', 'مراجعة ملخص بيانات المشروع قبل الإرسال')}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] mt-1">
                      {t('Ensure all details are accurate before transmission.', 'تأكد من صحة البيانات لتزويدك بأدق مقترح ممكن.')}
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#F5F9FF] border border-[#CFE0FA] space-y-4 text-xs font-mono">
                    <div className="flex justify-between items-center pb-2 border-b border-[#D8E6FA]">
                      <span className="text-[#64748B]">{t('Target Product:', 'نوع المشروع:')}</span>
                      <span className="font-bold text-[#0B1324]">
                        {formData.projectTypes.join(', ')}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-[#D8E6FA]">
                      <span className="text-[#64748B]">{t('Company / Project:', 'الشركة / المشروع:')}</span>
                      <span className="font-bold text-[#0B1324]">{formData.businessName}</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-[#D8E6FA]">
                      <span className="text-[#64748B]">{t('Scope Volume:', 'حجم الصفحات:')}</span>
                      <span className="font-bold text-[#0B1324]">{formData.pageVolume}</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-[#D8E6FA]">
                      <span className="text-[#64748B]">{t('Budget Range:', 'الميزانية التقديرية:')}</span>
                      <span className="font-bold text-[#0066FF]">{formData.budgetRange}</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-[#D8E6FA]">
                      <span className="text-[#64748B]">{t('Timeline Target:', 'المدة الزمنية:')}</span>
                      <span className="font-bold text-[#0284C7]">{formData.timelineTarget}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#64748B]">{t('Contact Stakeholder:', 'المسؤول والبريد:')}</span>
                      <span className="font-bold text-[#0B1324]">
                        {formData.name} ({formData.email})
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div role="alert" className="mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-xs font-mono">
                  {errorMsg}
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-[#E6F0FD] flex items-center justify-between">
                {currentStep > 1 ? (
                  <Button
                    type="button"
                    onClick={handlePrev}
                    variant="outline"
                    size="sm"
                    icon={isRtl ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
                    iconPosition="left"
                  >
                    {t('Previous', 'السابق')}
                  </Button>
                ) : (
                  <div />
                )}

                {currentStep < totalSteps ? (
                  <Button
                    type="button"
                    onClick={handleNext}
                    variant="primary"
                    size="sm"
                    icon={isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                  >
                    {t('Next Step', 'التالي')}
                  </Button>
                ) : (
                  <Button
                    type="button"
                    disabled={submissionStatus === 'submitting'}
                    onClick={handleSubmit}
                    variant="primary"
                    size="md"
                    icon={
                      submissionStatus === 'submitting' ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Sparkles className="w-4 h-4" />
                      )
                    }
                  >
                    {submissionStatus === 'submitting'
                      ? t('Synthesizing Proposal...', 'جارٍ معالجة الطلب...')
                      : t('Submit & Generate Proposal', 'إرسال واستلام المقترح')}
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
