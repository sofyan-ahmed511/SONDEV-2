import { describe, it, expect, beforeEach } from 'bun:test';
import {
  sanitizeText,
  isValidEmail,
  validatePublicHttpUrl,
  validateContactPayload,
  validateProjectInquiryPayload,
  validateCareerApplicationPayload,
} from '../lib/validation';
import { checkRateLimit, clearRateLimitStore, maskEmail } from '../lib/security';

describe('Validation & Input Sanitization', () => {
  it('strips ASCII control characters and enforces maxLength in sanitizeText', () => {
    const raw = '  Hello\u0000World\u0007Test  ';
    expect(sanitizeText(raw, 50)).toBe('HelloWorldTest');
    expect(sanitizeText('abcdefghij', 5)).toBe('abcde');
    expect(sanitizeText(12345, 10)).toBe('');
  });

  it('validates standard email formats and rejects malformed addresses', () => {
    expect(isValidEmail('founder@sondev.digital')).toBe(true);
    expect(isValidEmail('invalid-email')).toBe(false);
    expect(isValidEmail('user@localhost')).toBe(false);
  });

  it('allows valid public HTTP/HTTPS domains and blocks localhost/private/metadata SSRF targets', () => {
    const valid = validatePublicHttpUrl('sondev.digital', false);
    expect(valid.success).toBe(true);
    if (valid.success) {
      expect(valid.data).toBe('https://sondev.digital/');
    }

    const blockedUrls = [
      'http://localhost:3000',
      'http://127.0.0.1/admin',
      'http://169.254.169.254/latest/meta-data/',
      'http://10.0.0.5/internal',
      'http://192.168.1.1/',
      'http://172.16.0.10/',
      'http://[::1]/',
      'http://internal-service.local/',
      'javascript:alert(1)',
      'data:text/html,<script>alert(1)</script>',
      'file:///etc/passwd',
    ];

    for (const url of blockedUrls) {
      const res = validatePublicHttpUrl(url, false);
      expect(res.success).toBe(false);
    }
  });

  it('validates contact payloads and rejects short descriptions', () => {
    const valid = validateContactPayload({
      name: 'Omar Hassan',
      email: 'OMAR@Example.com',
      company: 'Horizon Tech',
      projectType: 'Custom Software',
      budget: '$25k - $50k',
      timeline: '2-3 Months',
      description: 'We need an enterprise multi-tenant logistics platform built in Next.js.',
    });
    expect(valid.success).toBe(true);
    if (valid.success) {
      expect(valid.data.email).toBe('omar@example.com');
    }

    const invalid = validateContactPayload({
      name: 'Omar',
      email: 'omar@example.com',
      description: 'short',
    });
    expect(invalid.success).toBe(false);
  });

  it('strips unexpected fields from project inquiry payload (no mass assignment)', () => {
    const payloadWithExtraFields = {
      projectTypes: ['Website & Web Platform'],
      businessName: 'Delta Ventures',
      name: 'Sara Ali',
      email: 'sara@delta.io',
      isAdmin: true,
      role: 'superadmin',
      internalDiscount: 100,
    };

    const result = validateProjectInquiryPayload(payloadWithExtraFields);
    expect(result.success).toBe(true);
    if (result.success) {
      expect('isAdmin' in result.data).toBe(false);
      expect('role' in result.data).toBe(false);
      expect('internalDiscount' in result.data).toBe(false);
      expect(result.data.businessName).toBe('Delta Ventures');
    }
  });

  it('enforces CV extension, 15MB cap, public URLs, and consent in career applications', () => {
    const baseValid = {
      fullName: 'Youssef Nabil',
      email: 'youssef@dev.io',
      phone: '+201001234567',
      linkedinUrl: 'https://linkedin.com/in/youssefnabil',
      githubUrl: 'https://github.com/youssefnabil',
      primaryStack: 'TypeScript, Next.js, PostgreSQL',
      architectureChallenge: 'Designed zero-downtime blue/green deployments using edge caching.',
      testingMethodology: 'Automated unit tests, contract API checks, and end-to-end smoke flows.',
      cvFileName: 'Youssef_Nabil_CV.pdf',
      cvFileSizeBytes: 2 * 1024 * 1024,
      termsAgreed: true,
    };

    expect(validateCareerApplicationPayload(baseValid).success).toBe(true);

    expect(
      validateCareerApplicationPayload({ ...baseValid, cvFileName: 'payload.exe' }).success
    ).toBe(false);

    expect(
      validateCareerApplicationPayload({ ...baseValid, cvFileSizeBytes: 20 * 1024 * 1024 }).success
    ).toBe(false);

    expect(
      validateCareerApplicationPayload({ ...baseValid, linkedinUrl: 'http://127.0.0.1/profile' }).success
    ).toBe(false);

    expect(
      validateCareerApplicationPayload({ ...baseValid, termsAgreed: false }).success
    ).toBe(false);
  });
});

describe('Security Helpers & Rate Limiter', () => {
  beforeEach(() => {
    clearRateLimitStore();
  });

  it('masks email addresses safely for structured logs', () => {
    expect(maskEmail('engineering@sondev.digital')).toBe('en***@sondev.digital');
    expect(maskEmail('invalid')).toBe('***');
  });

  it('enforces sliding-window request limits per bucket key', () => {
    const first = checkRateLimit('test:1.2.3.4', 2, 60_000);
    const second = checkRateLimit('test:1.2.3.4', 2, 60_000);
    const third = checkRateLimit('test:1.2.3.4', 2, 60_000);

    expect(first.allowed).toBe(true);
    expect(first.remaining).toBe(1);
    expect(second.allowed).toBe(true);
    expect(second.remaining).toBe(0);
    expect(third.allowed).toBe(false);
    expect(third.retryAfterSeconds).toBeGreaterThanOrEqual(1);
  });
});
