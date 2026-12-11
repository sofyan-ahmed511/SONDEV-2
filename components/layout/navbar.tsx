'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { Hairline } from '@/components/ui/hairline';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const { lang, toggleLang, t } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/services', labelEn: 'Services', labelAr: 'خدماتنا' },
    { href: '/work', labelEn: 'Work', labelAr: 'أعمالنا' },
    { href: '/process', labelEn: 'Process', labelAr: 'منهجية العمل' },
    { href: '/pricing', labelEn: 'Pricing', labelAr: 'الأسعار' },
    { href: '/about', labelEn: 'About', labelAr: 'عن الاستوديو' },
    { href: '/blog', labelEn: 'Insights', labelAr: 'المقالات' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-[#D8E6FA]'
            : 'bg-transparent border-b border-[#D8E6FA]/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
          <Link
            href="/"
            className="text-xl sm:text-2xl font-black tracking-tight text-[#0B1324] whitespace-nowrap shrink-0 group flex items-center gap-1.5"
          >
            <span className="text-[#0066FF] font-mono text-lg font-bold">/</span>
            <span>{t('SONDEV', 'سون ديف')}</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition-colors whitespace-nowrap shrink-0 relative py-1 ${
                    isActive
                      ? 'text-[#0066FF] font-semibold'
                      : 'hover:text-[#0B1324]'
                  }`}
                >
                  {t(link.labelEn, link.labelAr)}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0066FF] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            <button
              onClick={toggleLang}
              aria-label="Switch Language"
              className="px-2.5 py-1 text-xs font-semibold rounded-md border border-[#CFE0FA] text-slate-700 hover:text-[#0B1324] hover:border-[#0066FF] transition-colors"
            >
              {lang === 'en' ? 'العربية' : 'English'}
            </button>

            <div className="hidden sm:block">
              <Button
                href="/get-started"
                variant="primary"
                size="sm"
                icon={<ArrowUpRight className="w-3.5 h-3.5" />}
              >
                {t('Start a Project', 'ابدأ مشروعك')}
              </Button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 hover:text-[#0B1324]"
              aria-label="Open Mobile Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden bg-[#F5F9FF]/98 backdrop-blur-xl flex flex-col pt-24 px-6 pb-8 transition-opacity duration-200">
          <div className="flex flex-col gap-5 py-4">
            <Link
              href="/"
              className="text-xl font-bold text-[#0B1324] hover:text-[#0066FF]"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('Home', 'الرئيسية')}
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xl font-bold text-slate-700 hover:text-[#0066FF] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t(link.labelEn, link.labelAr)}
              </Link>
            ))}
          </div>

          <div className="my-6">
            <Hairline variant="subtle" />
          </div>

          <div className="flex flex-col gap-4 mt-auto">
            <Button
              href="/get-started"
              variant="primary"
              size="lg"
              className="w-full text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('Start a Project', 'ابدأ مشروعك الآن')}
            </Button>
            <Button
              href="/contact"
              variant="outline"
              size="md"
              className="w-full text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('Direct Contact', 'تواصل معنا مباشرة')}
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
