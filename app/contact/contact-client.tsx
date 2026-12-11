'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { Mail, MapPin, Phone, CheckCircle2, AlertCircle, Send, Loader2 } from 'lucide-react';

export function ContactClient() {
  const { t } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: 'Custom Website',
    budget: '$10k - $25k',
    timeline: '1 - 2 Months',
    description: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [inquiryId, setInquiryId] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'loading') return;
    setStatus('loading');
    setErrorMessage('');

    if (formData.name.trim().length < 2) {
      setStatus('error');
      setErrorMessage(t('Name must be at least 2 characters.', 'يرجى إدخال اسم صحيح مكون من حرفين على الأقل.'));
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) {
      setStatus('error');
      setErrorMessage(t('Please enter a valid email address.', 'يرجى إدخال بريد إلكتروني صحيح.'));
      return;
    }

    if (formData.description.trim().length < 10) {
      setStatus('error');
      setErrorMessage(t('Please provide at least a brief description (10+ characters).', 'يرجى كتابة نبذة تفصيلية لا تقل عن 10 أحرف.'));
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit form');
      }

      setStatus('success');
      setInquiryId(data.inquiryId);
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  const fieldClass =
    'w-full px-4 py-3 rounded-xl border border-[#CFE0FA] bg-[#F5F9FF] text-[#0B1324] placeholder:text-slate-400 text-sm focus:outline-none focus:border-[#0066FF] focus:bg-white focus:ring-2 focus:ring-[#0066FF]/15 transition-all';

  return (
    <div className="pt-28 sm:pt-36 lg:pt-40 pb-16 sm:pb-24 bg-transparent min-h-screen text-start selection:bg-[#0066FF] selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066FF] mb-3">
            {t('Direct Communication', 'تواصل هندسي مباشر')}
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#0B1324] leading-[1.08] text-balance mb-6">
            {t('LET’S TALK ABOUT WHAT YOU WANT TO BUILD.', 'دعنا نتحدث عما تريد بناءه وتطويره.')}
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed text-balance">
            {t(
              'Whether you have a fully formed RFP or an early concept, we are ready to analyze the architecture and provide an actionable proposal.',
              'سواء كان لديك كراسة شروط ومواصفات معتمدة أو مجرد فكرة أولية، نحن مستعدون لدراسة المعمارية وتقديم خطة عمل هندسية دقيقة.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-8 p-8 sm:p-10 rounded-3xl border border-[#CFE0FA] bg-white/95 shadow-[0_14px_40px_rgba(0,102,255,0.08)]">
            <div>
              <div className="text-xs font-mono font-bold uppercase text-[#0066FF] mb-2">
                {t('Studio Contact', 'بيانات التواصل')}
              </div>
              <h2 className="text-2xl font-bold text-[#0B1324] mb-4">
                {t('Connect Directly With Our Team', 'تواصل مع فريقنا مباشرة')}
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                {t(
                  'Every inquiry is reviewed directly by a technical partner, not a junior sales representative.',
                  'كل استفسار يتم مراجعته مباشرة من قِبل شريك تقني خبير لتقديم استشارة هندسية حقيقية.'
                )}
              </p>
            </div>

            <div className="space-y-6 pt-4 border-t border-[#E6F0FD]">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#CFE0FA] text-[#0066FF] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-[#64748B] uppercase">{t('Email Address', 'البريد الإلكتروني')}</div>
                  <a
                    href="mailto:hello@sondev.io"
                    className="text-base font-bold text-[#0B1324] hover:text-[#0066FF] transition-colors"
                  >
                    hello@sondev.io
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#CFE0FA] text-[#0EA5E9] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-[#64748B] uppercase">{t('Engineering Hubs', 'المراكز الهندسية')}</div>
                  <div className="text-sm font-semibold text-[#0B1324]">
                    Cairo, Egypt · Riyadh, KSA · Dubai, UAE
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#CFE0FA] text-[#0066FF] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-[#64748B] uppercase">{t('Response Time', 'سرعة الرد')}</div>
                  <div className="text-sm font-semibold text-[#0B1324]">
                    {t('Guaranteed within 24 business hours', 'خلال 24 ساعة عمل كحد أقصى')}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#F5F9FF] border border-[#CFE0FA] text-xs font-mono text-[#475569] space-y-1">
              <div className="text-[#0066FF] font-bold">NON-DISCLOSURE GUARANTEE</div>
              <div>{t('All project information is treated under strict mutual confidentiality.', 'كافة بيانات وأسرار مشاريعكم تعامل بسرية تامة ومحمية قانونياً.')}</div>
            </div>
          </div>

          <div className="lg:col-span-7 p-8 sm:p-12 rounded-3xl border border-[#CFE0FA] bg-white/95 shadow-[0_14px_40px_rgba(0,102,255,0.08)]">
            {status === 'success' ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#EFF6FF] border border-[#93C5FD] text-[#0066FF] mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-[#0B1324]">
                  {t('Inquiry Dispatched Successfully', 'تم استلام طلبك بنجاح')}
                </h3>
                <p className="text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
                  {t(
                    'Thank you for reaching out. A senior technical architect is reviewing your inquiry and will contact you within 24 hours.',
                    'شكراً لتواصلك معنا. يقوم مهندس تقني متخصص بمراجعة تفاصيل طلبك وسنتواصل معك خلال 24 ساعة.'
                  )}
                </p>
                <div className="text-xs font-mono text-[#0066FF] font-semibold">
                  Ref ID: {inquiryId}
                </div>
                <div className="pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setFormData({
                        name: '',
                        email: '',
                        company: '',
                        projectType: 'Custom Website',
                        budget: '$10k - $25k',
                        timeline: '1 - 2 Months',
                        description: '',
                      });
                    }}
                    className="text-xs font-mono font-bold text-[#0066FF] hover:underline cursor-pointer"
                  >
                    {t('Send Another Message', 'إرسال استفسار آخر')}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#334155] uppercase mb-2">
                      {t('Your Name *', 'الاسم الكريم *')}
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={t('e.g. Alexander Vance', 'مثال: أحمد عبد الله')}
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#334155] uppercase mb-2">
                      {t('Work Email *', 'البريد الإلكتروني *')}
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={t('name@company.com', 'name@company.com')}
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#334155] uppercase mb-2">
                      {t('Company Name (Optional)', 'اسم الشركة (اختياري)')}
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder={t('e.g. Acme Ventures', 'مثال: شركة الحلول المتقدمة')}
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#334155] uppercase mb-2">
                      {t('Project Type', 'نوع المشروع')}
                    </label>
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className={fieldClass}
                    >
                      <option value="Custom Website">{t('Custom Website', 'موقع ويب مخصص')}</option>
                      <option value="E-commerce">{t('Headless E-commerce', 'متجر إلكتروني متطور')}</option>
                      <option value="Web Application">{t('Web Application / SaaS', 'تطبيق ويب / منصة SaaS')}</option>
                      <option value="UI/UX Redesign">{t('UI/UX Redesign', 'إعادة تصميم واجهات وتجربة مستخدم')}</option>
                      <option value="Performance & SEO">{t('Performance & Technical SEO', 'تحسين سرعة وأرشفة الموقع')}</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#334155] uppercase mb-2">
                      {t('Estimated Budget (USD)', 'الميزانية التقديرية')}
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className={fieldClass}
                    >
                      <option value="Under $10k">{t('Under $10k', 'أقل من 10 آلاف دولار')}</option>
                      <option value="$10k - $25k">$10k - $25k</option>
                      <option value="$25k - $50k">$25k - $50k</option>
                      <option value="$50k+">$50k+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#334155] uppercase mb-2">
                      {t('Desired Timeline', 'المدة الزمنية المستهدفة')}
                    </label>
                    <select
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                      className={fieldClass}
                    >
                      <option value="Immediate (Under 1 mo)">{t('Immediate (< 1 month)', 'عاجل (أقل من شهر)')}</option>
                      <option value="1 - 2 Months">{t('1 - 2 Months', '1 - 2 شهر')}</option>
                      <option value="3+ Months">{t('3+ Months', '3 أشهر فأكثر')}</option>
                      <option value="Flexible">{t('Flexible', 'مرن')}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-[#334155] uppercase mb-2">
                    {t('Project Overview & Goals *', 'نبذة عن المشروع والأهداف المستهدفة *')}
                  </label>
                  <textarea
                    name="description"
                    rows={4}
                    required
                    value={formData.description}
                    onChange={handleChange}
                    placeholder={t(
                      'Describe your business goals, target audience, and any specific technical requirements...',
                      'اشرح باختصار فكرة المشروع، والجمهور المستهدف، وأي متطلبات فنية خاصة تود تضمينها...'
                    )}
                    className={fieldClass}
                  />
                </div>

                {status === 'error' && (
                  <div role="alert" className="flex items-center gap-2 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-xs font-mono">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={status === 'loading'}
                  variant="primary"
                  size="lg"
                  className="w-full"
                  icon={status === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                >
                  {status === 'loading'
                    ? t('Transmitting Specifications...', 'جارٍ إرسال البيانات...')
                    : t('Transmit Project Inquiry', 'إرسال تفاصيل المشروع')}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
