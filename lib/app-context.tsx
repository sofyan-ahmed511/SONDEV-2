'use client';

import React, { createContext, useContext, useEffect, useSyncExternalStore } from 'react';
import { MotionConfig } from 'motion/react';
import { Language, Theme } from './types';

interface AppContextType {
  lang: Language;
  theme: Theme;
  setLang: (lang: Language) => void;
  setTheme: (theme: Theme) => void;
  toggleLang: () => void;
  toggleTheme: () => void;
  t: (en: string, ar: string) => string;
  isRtl: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_EVENT = 'kinetic_storage_update';

function emitChange() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(STORAGE_EVENT));
  }
}

function subscribe(callback: () => void) {
  window.addEventListener(STORAGE_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(STORAGE_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getLangSnapshot(): Language {
  try {
    const stored = localStorage.getItem('kinetic_lang');
    if (stored === 'ar' || stored === 'en') return stored;
  } catch {
    // Ignore
  }
  return 'en';
}

function getLangServerSnapshot(): Language {
  return 'en';
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const theme: Theme = 'light';
  const lang = useSyncExternalStore(subscribe, getLangSnapshot, getLangServerSnapshot);

  // Enforce single unified icy-white/blue light theme and synchronize language direction
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('light');
    root.classList.remove('dark');
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  }, [lang]);

  const setTheme = () => {
    // Theme locked to unified icy-white & sky-blue palette
  };

  const setLang = (newLang: Language) => {
    try {
      localStorage.setItem('kinetic_lang', newLang);
    } catch {
      // Ignore
    }
    emitChange();
  };

  const toggleTheme = () => {
    // Theme switching disabled
  };

  const toggleLang = () => {
    setLang(lang === 'en' ? 'ar' : 'en');
  };

  const t = (en: string, ar: string) => {
    return lang === 'ar' ? ar : en;
  };

  const isRtl = lang === 'ar';

  return (
    <AppContext.Provider
      value={{
        lang,
        theme,
        setLang,
        setTheme,
        toggleLang,
        toggleTheme,
        t,
        isRtl,
      }}
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
