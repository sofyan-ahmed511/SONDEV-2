import React from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { GetStartedClient } from './get-started-client';

export const metadata: Metadata = buildPageMetadata({
  title: 'Start a Project — Scope & Proposal Intake',
  description:
    'Define your digital product architecture, technical capabilities, timeline, and budget in 6 quick steps to receive an engineering proposal within 24 hours.',
  path: '/get-started',
});

export default function GetStartedPage() {
  return <GetStartedClient />;
}
