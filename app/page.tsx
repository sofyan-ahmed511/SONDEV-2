import React from 'react';
import dynamic from 'next/dynamic';
import { HeroDynamic } from '@/components/home/hero-dynamic';
import { Capabilities } from '@/components/home/capabilities';

// Code-split below-the-fold interactive sections while preserving SSR HTML for SEO
const NumbersSuccess = dynamic(() =>
  import('@/components/home/numbers-success').then((m) => m.NumbersSuccess)
);
const TransformationSlider = dynamic(() =>
  import('@/components/home/transformation-slider').then((m) => m.TransformationSlider)
);
const EffectivenessChart = dynamic(() =>
  import('@/components/home/effectiveness-chart').then((m) => m.EffectivenessChart)
);
const MethodologyFour = dynamic(() =>
  import('@/components/home/methodology-four').then((m) => m.MethodologyFour)
);
const FeaturedCarousel = dynamic(() =>
  import('@/components/home/featured-carousel').then((m) => m.FeaturedCarousel)
);
const ServicesOverview = dynamic(() =>
  import('@/components/home/services-overview').then((m) => m.ServicesOverview)
);
const TechnologyShowcase = dynamic(() =>
  import('@/components/home/technology-showcase').then((m) => m.TechnologyShowcase)
);
const TestimonialsCarousel = dynamic(() =>
  import('@/components/home/testimonials-carousel').then((m) => m.TestimonialsCarousel)
);
const Faq = dynamic(() => import('@/components/home/faq').then((m) => m.Faq));
const CosmicCta = dynamic(() =>
  import('@/components/home/cosmic-cta').then((m) => m.CosmicCta)
);

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* 01. Dynamic Island Full-Bleed 100% Width Hero */}
      <HeroDynamic />

      {/* 02. Infinite Capability Marquee Strip */}
      <Capabilities />

      {/* 03. 3D Holographic Cards & "The Numbers Behind Our Success" */}
      <NumbersSuccess />

      {/* 04. Interactive "Before & After" Transformation Lab */}
      <TransformationSlider />

      {/* 05. Stack Effectiveness Telemetry Vertical Pill Chart */}
      <EffectivenessChart />

      {/* 06. 4-Stage Methodology with Giant Outline Numerals */}
      <MethodologyFour />

      {/* 07. Featured Work Project Carousel */}
      <FeaturedCarousel />

      {/* 08. 07 Core Engineering Disciplines Interactive Stage */}
      <ServicesOverview />

      {/* 10. Interactive Architecture & Design Inspector */}
      <TechnologyShowcase />

      {/* 11. Client Endorsements Carousel */}
      <TestimonialsCarousel />

      {/* 12. Frequently Asked Questions Accordion */}
      <Faq />

      {/* 13. Cosmic CTA Card */}
      <CosmicCta />
    </div>
  );
}
