'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { Home, Globe, Briefcase, Mail } from 'lucide-react';

export default function NotFoundPage() {
  const { t } = useApp();

  return (
    <div className="min-h-[80vh] flex items-center justify-center pt-28 pb-20 px-4 bg-transparent text-start selection:bg-[#0066FF] selection:text-white">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <div className="text-8xl sm:text-9xl font-black font-mono tracking-tighter bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] bg-clip-text text-transparent">
          404
        </div>

        <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#0284C7]">
          {t('COORDINATE RESOLUTION FAILED', 'فشل الوصول إلى الصفحة المطلوبة')}
        </div>

        <h1 className="text-2xl sm:text-4xl font-bold text-[#0B1324]">
          {t('This route does not exist in our system.', 'هذا الرابط غير موجود في معمارية الموقع.')}
        </h1>

        <p className="text-sm sm:text-base text-[#475569] max-w-md mx-auto leading-relaxed">
          {t(
            'The requested URL might have been relocated, refactored, or does not exist. Use the verified navigation destinations below.',
            'ربما تم نقل الصفحة أو تغيير مسارها البرمجي. يمكنك استخدام الروابط المعتمدة التالية للوصول لما تبحث عنه.'
          )}
        </p>

        {/* Quick Verified Links */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 max-w-lg mx-auto">
          <Link
            href="/"
            className="p-3.5 rounded-xl border border-[#D8E6FA] bg-white/95 hover:border-[#0066FF] transition-colors flex flex-col items-center gap-1.5 text-xs font-mono text-[#0B1324] shadow-xs"
          >
            <Home className="w-4 h-4 text-[#0066FF]" />
            <span>{t('Home', 'الرئيسية')}</span>
          </Link>
          <Link
            href="/services"
            className="p-3.5 rounded-xl border border-[#D8E6FA] bg-white/95 hover:border-[#0066FF] transition-colors flex flex-col items-center gap-1.5 text-xs font-mono text-[#0B1324] shadow-xs"
          >
            <Globe className="w-4 h-4 text-[#0066FF]" />
            <span>{t('Services', 'الخدمات')}</span>
          </Link>
          <Link
            href="/work"
            className="p-3.5 rounded-xl border border-[#D8E6FA] bg-white/95 hover:border-[#0066FF] transition-colors flex flex-col items-center gap-1.5 text-xs font-mono text-[#0B1324] shadow-xs"
          >
            <Briefcase className="w-4 h-4 text-[#0066FF]" />
            <span>{t('Portfolio', 'الأعمال')}</span>
          </Link>
          <Link
            href="/contact"
            className="p-3.5 rounded-xl border border-[#D8E6FA] bg-white/95 hover:border-[#0066FF] transition-colors flex flex-col items-center gap-1.5 text-xs font-mono text-[#0B1324] shadow-xs"
          >
            <Mail className="w-4 h-4 text-[#0EA5E9]" />
            <span>{t('Contact', 'تواصل معنا')}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
