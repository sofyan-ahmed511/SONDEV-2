'use client';

import React from 'react';
import dynamic from 'next/dynamic';

const CinematicFlyover = dynamic(
  () => import('@/components/showcase/cinematic-flyover').then((m) => m.CinematicFlyover),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[100dvh] w-full flex items-center justify-center bg-[#F5F9FF] text-[#08090D]">
        <div className="text-center space-y-2">
          <div className="font-heading text-2xl text-[#3563FF]">SONDEV Studio</div>
          <p className="text-xs font-mono text-slate-500">Preparing 3D stage...</p>
        </div>
      </div>
    ),
  }
);

export function ShowcaseClientLoader() {
  return <CinematicFlyover />;
}
