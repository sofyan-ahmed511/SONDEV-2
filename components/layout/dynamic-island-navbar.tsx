'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/lib/app-context';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
  Layers,
  Briefcase,
  Compass,
  DollarSign,
  FileText,
  Mail,
  ChevronDown,
  Zap,
} from 'lucide-react';

export function DynamicIslandNavbar() {
  const pathname = usePathname();
  const { lang, toggleLang, t, isRtl } = useApp();
  const [expandedPath, setExpandedPath] = useState<string | null>(null);
  const [sidebarPath, setSidebarPath] = useState<string | null>(null);
  const isExpanded = expandedPath === pathname;
  const isSidebarOpen = sidebarPath === pathname;

  const navLinks = [
    { href: '/', labelEn: 'Home', labelAr: 'الرئيسية', icon: Compass },
    { href: '/services', labelEn: 'Services', labelAr: 'الخدمات', icon: Layers },
    { href: '/work', labelEn: 'Work', labelAr: 'الأعمال', icon: Briefcase },
    { href: '/process', labelEn: 'Process', labelAr: 'المنهجية', icon: Zap },
    { href: '/pricing', labelEn: 'Pricing', labelAr: 'الأسعار', icon: DollarSign },
    { href: '/about', labelEn: 'About', labelAr: 'الاستوديو', icon: Sparkles },
    { href: '/blog', labelEn: 'Insights', labelAr: 'المقالات', icon: FileText },
  ];


  return (
    <>
      <header className="fixed top-4 sm:top-6 inset-x-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none">
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          className={`pointer-events-auto rounded-full border shadow-xl transition-colors duration-300 backdrop-blur-2xl bg-white/92 border-[#D8E6FA] text-[#0B1324] shadow-[0_10px_30px_rgba(0,102,255,0.10)] ${
            isExpanded ? 'rounded-3xl max-w-2xl w-full p-4 sm:p-6' : 'px-4 sm:px-6 py-2.5 max-w-fit'
          }`}
        >
          {!isExpanded ? (
            <div className="flex items-center gap-2 sm:gap-5">
              <Link
                href="/"
                className="flex items-center gap-2 group font-black tracking-tight text-sm sm:text-base whitespace-nowrap"
              >
                <div className="relative flex items-center justify-center w-6 h-6 rounded-full bg-[#0066FF]/15 text-[#0066FF]">
                  <span className="w-2 h-2 rounded-full bg-[#0066FF] animate-ping absolute" />
                  <span className="w-2 h-2 rounded-full bg-[#0066FF] relative" />
                </div>
                <span className="font-extrabold tracking-tight text-[#0B1324]">SONDEV</span>
              </Link>

              <div className="h-4 w-[1px] bg-[#D8E6FA]" />

              <nav className="hidden md:flex items-center gap-1 sm:gap-2">
                {navLinks.slice(0, 4).map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                        isActive
                          ? 'bg-[#0066FF] text-white shadow-sm'
                          : 'hover:bg-[#EAF2FF] text-slate-600'
                      }`}
                    >
                      {t(link.labelEn, link.labelAr)}
                    </Link>
                  );
                })}
              </nav>

              <button
                onClick={() => setExpandedPath(pathname)}
                className="flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-[#EFF6FF] hover:bg-[#0066FF] hover:text-white transition-all"
                title={t('Expand Menu & Options', 'فتح القائمة والخيارات')}
              >
                <span>{t('Menu', 'القائمة')}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              <div className="h-4 w-[1px] bg-[#D8E6FA]" />

              <Link
                href="/get-started"
                className="flex items-center gap-1 text-xs font-bold px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] text-white transition-all shadow-[0_6px_18px_rgba(0,102,255,0.28)] whitespace-nowrap active:scale-95"
              >
                <span>{t('Start', 'ابدأ')}</span>
                <ArrowUpRight className="w-3 h-3" />
              </Link>

              <button
                onClick={() => setSidebarPath(pathname)}
                className="p-1.5 rounded-full hover:bg-[#EAF2FF] transition-colors text-slate-600"
                aria-label="Open Fullscreen Sidebar"
              >
                <Menu className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#D8E6FA]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#0066FF] animate-pulse" />
                  <span className="font-mono text-xs font-bold tracking-wider uppercase text-slate-500">
                    {t('SONDEV CONTROL PANEL', 'لوحة تحكم سون ديف')}
                  </span>
                </div>
                <button
                  onClick={() => setExpandedPath(null)}
                  className="p-1.5 rounded-full hover:bg-[#EAF2FF] transition-colors"
                  aria-label="Close Island"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setExpandedPath(null)}
                      className={`p-3 rounded-2xl flex flex-col items-start gap-1.5 transition-all text-start ${
                        isActive
                          ? 'bg-[#0066FF] text-white shadow-md'
                          : 'bg-[#F5F9FF] hover:bg-[#EAF2FF] text-[#0B1324]'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#0066FF]'}`} />
                      <span className="text-xs font-bold">{t(link.labelEn, link.labelAr)}</span>
                    </Link>
                  );
                })}
                <Link
                  href="/contact"
                  onClick={() => setExpandedPath(null)}
                  className="p-3 rounded-2xl flex flex-col items-start gap-1.5 bg-[#F5F9FF] hover:bg-[#EAF2FF] text-[#0B1324] transition-all text-start"
                >
                  <Mail className="w-4 h-4 text-[#0066FF]" />
                  <span className="text-xs font-bold">{t('Contact', 'تواصل')}</span>
                </Link>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#D8E6FA] text-xs">
                <button
                  onClick={toggleLang}
                  className="px-3 py-1 rounded-full border border-[#CFE0FA] font-bold hover:border-[#0066FF] transition-colors"
                >
                  {lang === 'en' ? 'العربية' : 'English'}
                </button>

                <Link
                  href="/get-started"
                  onClick={() => setExpandedPath(null)}
                  className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] text-white font-bold inline-flex items-center gap-1 shadow-md hover:brightness-105 transition-all"
                >
                  <span>{t('Launch Project Intake', 'بدء استبيان المشروع')}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </motion.div>
      </header>

      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0B1324]/30 backdrop-blur-md flex justify-end"
          >
            <motion.div
              initial={{ x: isRtl ? -400 : 400 }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? -400 : 400 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-md h-full bg-white border-x border-[#D8E6FA] text-[#0B1324] p-6 sm:p-10 flex flex-col justify-between overflow-y-auto shadow-2xl"
            >
              <div className="flex items-center justify-between pb-6 border-b border-[#D8E6FA]">
                <span className="text-xl font-black text-[#0B1324]">SONDEV</span>
                <button
                  onClick={() => setSidebarPath(null)}
                  className="p-2 rounded-full bg-[#EFF6FF] hover:bg-[#DCEBFF] text-[#0B1324] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 my-8 text-start">
                <div className="text-xs font-mono uppercase text-[#0066FF] tracking-widest font-bold">
                  {t('NAVIGATION DIRECTORY', 'دليل الأقسام')}
                </div>
                <div className="space-y-3">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setSidebarPath(null)}
                      className="group flex items-center justify-between text-2xl font-bold text-slate-700 hover:text-[#0066FF] transition-colors"
                    >
                      <span className="group-hover:translate-x-2 transition-transform">
                        {t(link.labelEn, link.labelAr)}
                      </span>
                      <ArrowUpRight className="w-5 h-5 text-[#0066FF] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-[#D8E6FA] text-start text-xs font-mono">
                <button
                  onClick={toggleLang}
                  className="w-full py-2 rounded-xl bg-[#EFF6FF] hover:bg-[#DCEBFF] text-[#0B1324] font-bold transition-colors text-center"
                >
                  {lang === 'en' ? 'العربية' : 'English'}
                </button>

                <Link
                  href="/get-started"
                  onClick={() => setSidebarPath(null)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#0066FF] text-white font-bold flex items-center justify-center gap-2 transition-colors text-sm shadow-md"
                >
                  <span>{t('Start a Project Today', 'ابدأ مشروعك اليوم')}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
