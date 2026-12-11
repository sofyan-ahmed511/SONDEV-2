import { describe, it, expect, beforeEach } from 'bun:test';
import { NextRequest } from 'next/server';
import { GET as getHealth } from '../app/api/health/route';
import { POST as postContact } from '../app/api/contact/route';
import { POST as postProjectInquiry } from '../app/api/project-inquiry/route';
import { POST as postCareers } from '../app/api/careers/route';
import { POST as postAudit } from '../app/api/audit/route';
import { clearRateLimitStore } from '../lib/security';

function makeJsonRequest(path: string, body: unknown, ip = '203.0.113.42'): NextRequest {
  return new NextRequest(`http://localhost:3000${path}`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-forwarded-for': ip,
    },
    body: JSON.stringify(body),
  });
}

describe('API Route Handlers', () => {
  beforeEach(() => {
    clearRateLimitStore();
  });

  it('GET /api/health returns 200 with ok status and no-store cache header', async () => {
    const res = await getHealth();
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(res.headers.get('cache-control')).toContain('no-store');
    expect(json.status).toBe('ok');
    expect(json.service).toBe('sondev-web');
  });

  it('POST /api/contact creates inquiry (201) and rejects invalid body (400)', async () => {
    const validRes = await postContact(
      makeJsonRequest('/api/contact', {
        name: 'Karim Mansour',
        email: 'karim@company.com',
        company: 'Mansour Group',
        projectType: 'Web Application',
        budget: '$15k - $30k',
        timeline: '6 Weeks',
        description: 'Building a bilingual customer portal and booking engine.',
      })
    );
    const validJson = await validRes.json();

    expect(validRes.status).toBe(201);
    expect(validJson.success).toBe(true);
    expect(validJson.inquiryId).toStartWith('SON-INQ-');

    const badRes = await postContact(
      makeJsonRequest('/api/contact', {
        name: 'K',
        email: 'not-an-email',
        description: 'hi',
      })
    );
    expect(badRes.status).toBe(400);
  });

  it('POST /api/project-inquiry validates allowlisted payload and returns 201', async () => {
    const res = await postProjectInquiry(
      makeJsonRequest('/api/project-inquiry', {
        projectTypes: ['Mobile App', 'Cloud Architecture'],
        businessName: 'Nile Logistics',
        industry: 'Logistics',
        name: 'Hana Mostafa',
        email: 'hana@nilelogistics.com',
        budgetRange: '$40k+',
        timelineTarget: 'Q2',
      })
    );
    const json = await res.json();

    expect(res.status).toBe(201);
    expect(json.success).toBe(true);
    expect(json.inquiryId).toStartWith('SON-PRJ-');
  });

  it('POST /api/careers accepts valid candidate submissions and rejects disallowed CV extensions or missing consent', async () => {
    const validBody = {
      fullName: 'Tarek Ziad',
      email: 'tarek@engineers.dev',
      phone: '+971501234567',
      location: 'Dubai',
      linkedinUrl: 'https://linkedin.com/in/tarekziad',
      githubUrl: 'https://github.com/tarekziad',
      selectedRole: 'Senior Full-Stack Engineer',
      experienceYears: '6',
      primaryStack: 'Next.js, Node.js, PostgreSQL',
      architectureChallenge: 'Scaled payment webhook ingestion with idempotency keys.',
      testingMethodology: 'Unit + integration tests with schema validation assertions.',
      cvFileName: 'Tarek_Ziad_CV.pdf',
      cvFileSizeBytes: 102400,
      termsAgreed: true,
    };

    const validRes = await postCareers(makeJsonRequest('/api/careers', validBody));
    const validJson = await validRes.json();
    expect(validRes.status).toBe(201);
    expect(validJson.success).toBe(true);
    expect(validJson.applicationId).toStartWith('SON-APP-');

    const invalidCvRes = await postCareers(
      makeJsonRequest('/api/careers', { ...validBody, cvFileName: 'script.sh' })
    );
    expect(invalidCvRes.status).toBe(400);

    const noConsentRes = await postCareers(
      makeJsonRequest('/api/careers', { ...validBody, termsAgreed: false })
    );
    expect(noConsentRes.status).toBe(400);
  });

  it('POST /api/audit allows public domains, blocks SSRF targets, and enforces rate limiting', async () => {
    const validRes = await postAudit(
      makeJsonRequest('/api/audit', { url: 'example.com' }, '198.51.100.1')
    );
    const validJson = await validRes.json();
    expect(validRes.status).toBe(201);
    expect(validJson.domain).toBe('example.com');

    const ssrfRes = await postAudit(
      makeJsonRequest('/api/audit', { url: 'http://169.254.169.254/latest/meta-data/' }, '198.51.100.2')
    );
    expect(ssrfRes.status).toBe(400);

    // Exhaust 5/min limit for a single client IP
    for (let i = 0; i < 5; i += 1) {
      const ok = await postAudit(
        makeJsonRequest('/api/audit', { url: 'https://sondev.digital' }, '198.51.100.99')
      );
      expect(ok.status).toBe(201);
    }
    const throttled = await postAudit(
      makeJsonRequest('/api/audit', { url: 'https://sondev.digital' }, '198.51.100.99')
    );
    expect(throttled.status).toBe(429);
    expect(throttled.headers.get('retry-after')).toBeTruthy();
  });
});
