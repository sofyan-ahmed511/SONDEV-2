import { describe, it, expect } from 'bun:test';
import {
  MAIN_NAV_ITEMS,
  PRIMARY_NAV_SERVICES,
  ABOUT_NAV_LINKS,
  NAV_CTA,
} from '../lib/navigation';
import { servicesData } from '../lib/data';

describe('Navigation Architecture & Services Restructuring', () => {
  it('contains only the three simplified main navigation items (Services, Work, About)', () => {
    const ids = MAIN_NAV_ITEMS.map((item) => item.id);
    expect(ids).toEqual(['services', 'work', 'about']);

    const labels = MAIN_NAV_ITEMS.map((item) => item.labelEn);
    expect(labels.includes('Offshore Teams')).toBe(false);
    expect(labels.includes('Industries')).toBe(false);
    expect(labels.includes('Entrepreneurs')).toBe(false);
  });

  it('organizes the 7 primary services cleanly across left (4) and right (3) columns', () => {
    expect(PRIMARY_NAV_SERVICES.length).toBe(7);

    const left = PRIMARY_NAV_SERVICES.filter((s) => s.column === 'left');
    const right = PRIMARY_NAV_SERVICES.filter((s) => s.column === 'right');

    expect(left.map((s) => s.titleEn)).toEqual([
      'Website Development',
      'Mobile Application Development',
      'Hosting Solutions',
      'Domain Registration',
    ]);

    expect(right.map((s) => s.titleEn)).toEqual([
      'Dashboards & Admin Panels',
      'CRM Systems',
      'SaaS Development',
    ]);
  });

  it('maps every navigation service link and subcategory to existing service slugs', () => {
    const validSlugs = new Set(servicesData.map((s) => s.slug));

    for (const service of PRIMARY_NAV_SERVICES) {
      expect(validSlugs.has(service.slug)).toBe(true);
      expect(service.href).toBe(`/services/${service.slug}`);
      expect(service.subcategories.length).toBeGreaterThanOrEqual(3);

      for (const sub of service.subcategories) {
        const slug = sub.href.replace('/services/', '');
        expect(validSlugs.has(slug)).toBe(true);
      }
    }
  });

  it('keeps simplified About links and real Start a Project CTA destination', () => {
    expect(NAV_CTA.href).toBe('/contact');
    expect(ABOUT_NAV_LINKS.some((link) => link.href === '/about')).toBe(true);
    expect(ABOUT_NAV_LINKS.some((link) => link.href === '/offshore-teams')).toBe(false);
  });
});
