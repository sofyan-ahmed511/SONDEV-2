'use client';

import React from 'react';
import { motion } from 'motion/react';

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Architectural reveal of the authentic SONDEV 3D origami S-shaped brand mark
 * in the website's unified icy-white, sky-cyan (#0EA5E9), and electric-blue (#3563FF) palette.
 */
export function LogoReveal() {
  return (
    <div className="relative flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36">
      {/* Soft controlled icy-blue ambient aura anchored directly behind the emblem */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.78 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.05, delay: 0.65, ease: SMOOTH_EASE }}
        className="absolute -inset-4 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 46% 42%, rgba(53, 99, 255, 0.22) 0%, rgba(14, 165, 233, 0.12) 48%, transparent 74%)',
        }}
      />

      {/* Converging outer architectural engineering rails (Sky Cyan & Electric Blue) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 180"
        fill="none"
        className="absolute -inset-8 sm:-inset-10 w-[calc(100%+4rem)] sm:w-[calc(100%+5rem)] h-[calc(100%+4rem)] sm:h-[calc(100%+5rem)] pointer-events-none"
      >
        <motion.path
          d="M 18 52 L 56 52 L 90 28"
          stroke="#0EA5E9"
          strokeWidth="1.35"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 1], opacity: [0, 0.9, 0.28] }}
          transition={{ duration: 1.45, times: [0, 0.6, 1], ease: SMOOTH_EASE }}
        />
        <motion.path
          d="M 162 128 L 124 128 L 90 152"
          stroke="#3563FF"
          strokeWidth="1.35"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 1], opacity: [0, 0.9, 0.28] }}
          transition={{
            duration: 1.45,
            delay: 0.12,
            times: [0, 0.6, 1],
            ease: SMOOTH_EASE,
          }}
        />
        <motion.rect
          x="26"
          y="26"
          width="128"
          height="128"
          rx="28"
          stroke="rgba(53, 99, 255, 0.18)"
          strokeWidth="0.9"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 1.15, delay: 0.2, ease: SMOOTH_EASE }}
        />
      </svg>

      {/* Authentic SONDEV 3D Origami Ribbon S-Mark */}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="SONDEV Logo"
        className="relative z-10 w-full h-full overflow-visible drop-shadow-[0_14px_28px_rgba(53,99,255,0.22)]"
      >
        <defs>
          <linearGradient id="introSkyRibbon" x1="16" y1="16" x2="84" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#0066FF" />
          </linearGradient>

          <linearGradient id="introCobaltRibbon" x1="16" y1="48" x2="84" y2="84" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="50%" stopColor="#3563FF" />
            <stop offset="100%" stopColor="#1E40AF" />
          </linearGradient>

          <linearGradient id="introHighlightTop" x1="24" y1="18" x2="68" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="introHighlightBottom" x1="42" y1="58" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#3563FF" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="introCreaseGleam" x1="30" y1="56" x2="70" y2="43" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#3563FF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
          </linearGradient>

          <clipPath id="introLogoSpecularClip">
            <path d="M 50 14 L 78 29 C 82 31 82 36 78 39 L 48 57 L 28 45 L 56 31 L 32 18 L 48 14 Z" />
            <path d="M 50 86 L 22 71 C 18 69 18 64 22 61 L 52 43 L 72 55 L 44 69 L 68 82 L 52 86 Z" />
          </clipPath>

          <linearGradient id="introSpecularBand" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.68)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>

        {/* STEP 1: Unhurried Geometric Line Tracing (Electric Blue & Sky Cyan) */}
        <motion.path
          d="M 50 14 L 78 29 C 82 31 82 36 78 39 L 48 57 L 28 45 L 56 31 L 32 18 L 48 14 Z"
          stroke="#0EA5E9"
          strokeWidth="1.65"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.9 }}
          animate={{ pathLength: 1, opacity: [0.95, 1, 0] }}
          transition={{ duration: 1.25, delay: 0.12, times: [0, 0.65, 1], ease: SMOOTH_EASE }}
        />

        <motion.path
          d="M 50 86 L 22 71 C 18 69 18 64 22 61 L 52 43 L 72 55 L 44 69 L 68 82 L 52 86 Z"
          stroke="#3563FF"
          strokeWidth="1.65"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.9 }}
          animate={{ pathLength: 1, opacity: [0.95, 1, 0] }}
          transition={{ duration: 1.25, delay: 0.22, times: [0, 0.65, 1], ease: SMOOTH_EASE }}
        />

        {/* STEP 2: Upper S-Ribbon Symmetrical Isometric Assembly */}
        <motion.g
          initial={{ opacity: 0, x: -13, y: -8 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.78, delay: 0.72, ease: SMOOTH_EASE }}
        >
          <path
            d="M 50 14 L 78 29 C 82 31 82 36 78 39 L 48 57 L 28 45 L 56 31 L 32 18 L 48 14 Z"
            fill="url(#introSkyRibbon)"
          />
          <path
            d="M 28 32 L 50 14 L 76 28 L 56 39 L 36 27 Z"
            fill="url(#introHighlightTop)"
            opacity="0.78"
          />
        </motion.g>

        {/* STEP 3: Lower S-Ribbon Symmetrical Isometric Assembly */}
        <motion.g
          initial={{ opacity: 0, x: 13, y: 8 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.78, delay: 0.78, ease: SMOOTH_EASE }}
        >
          <path
            d="M 50 86 L 22 71 C 18 69 18 64 22 61 L 52 43 L 72 55 L 44 69 L 68 82 L 52 86 Z"
            fill="url(#introCobaltRibbon)"
          />
          <path
            d="M 72 68 L 50 86 L 24 71 L 44 61 L 64 73 Z"
            fill="url(#introHighlightBottom)"
            opacity="0.78"
          />
        </motion.g>

        {/* Center Origami Crease Depth & Sky-Blue Edge Glint */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.08 }}
        >
          <path
            d="M 48 57 L 68 44 L 52 43 L 32 56 Z"
            fill="#0B224B"
            opacity="0.35"
          />
          <motion.path
            d="M 32 56 L 68 44"
            stroke="url(#introCreaseGleam)"
            strokeWidth="1.2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0, 1, 0.5] }}
            transition={{ duration: 0.75, delay: 1.15, ease: SMOOTH_EASE }}
          />
        </motion.g>

        {/* STEP 4: Controlled Specular Illumination Sweep */}
        <g clipPath="url(#introLogoSpecularClip)">
          <motion.rect
            x="-40"
            y="0"
            width="38"
            height="120"
            fill="url(#introSpecularBand)"
            transform="skewX(-22)"
            initial={{ x: -55, opacity: 0 }}
            animate={{ x: 145, opacity: [0, 0.95, 0] }}
            transition={{ duration: 0.85, delay: 1.38, ease: SMOOTH_EASE }}
          />
        </g>
      </svg>
    </div>
  );
}
