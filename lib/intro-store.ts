'use client';

import { useSyncExternalStore } from 'react';

export type IntroPhase = 'active' | 'transitioning' | 'hero-reveal' | 'complete';

const INTRO_EVENT = 'sondev_intro_phase_change';

let hasEvaluatedInitial = false;
let currentPhase: IntroPhase = 'complete';

function clearBootAttribute() {
  if (typeof document !== 'undefined') {
    document.documentElement.removeAttribute('data-intro');
  }
}

function evaluateInitialPhase(): IntroPhase {
  if (hasEvaluatedInitial || typeof window === 'undefined') {
    return currentPhase;
  }
  hasEvaluatedInitial = true;

  try {
    const isHome = window.location.pathname === '/';
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Replay on every fresh load or browser reload/refresh on home page;
    // in-memory state prevents re-triggering on client-side SPA route transitions.
    if (isHome && !prefersReducedMotion) {
      currentPhase = 'active';
    } else {
      currentPhase = 'complete';
      clearBootAttribute();
    }
  } catch {
    currentPhase = 'complete';
    clearBootAttribute();
  }

  return currentPhase;
}

function emitIntroChange() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(INTRO_EVENT));
  }
}

function subscribeIntro(callback: () => void) {
  window.addEventListener(INTRO_EVENT, callback);
  return () => {
    window.removeEventListener(INTRO_EVENT, callback);
  };
}

function getIntroSnapshot(): IntroPhase {
  return evaluateInitialPhase();
}

function getIntroServerSnapshot(): IntroPhase {
  return 'complete';
}

export function setIntroPhase(nextPhase: IntroPhase) {
  if (currentPhase === nextPhase) return;
  currentPhase = nextPhase;

  if (nextPhase !== 'active') {
    clearBootAttribute();
  }

  emitIntroChange();
}

export function skipIntroToHero() {
  clearBootAttribute();
  currentPhase = 'hero-reveal';
  emitIntroChange();
}

export function completeIntroImmediately() {
  clearBootAttribute();
  if (currentPhase !== 'complete') {
    currentPhase = 'complete';
    emitIntroChange();
  }
}

export function useIntroPhase(): IntroPhase {
  return useSyncExternalStore(subscribeIntro, getIntroSnapshot, getIntroServerSnapshot);
}
