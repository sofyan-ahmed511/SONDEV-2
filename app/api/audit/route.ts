import { NextRequest, NextResponse } from 'next/server';
import { validatePublicHttpUrl } from '@/lib/validation';
import {
  checkRateLimit,
  createReferenceId,
  getClientIdentifier,
  logSafeApiEvent,
} from '@/lib/security';

export async function POST(req: NextRequest) {
  try {
    const clientIp = getClientIdentifier(req);
    const rateLimit = checkRateLimit(`audit:${clientIp}`, 5, 60_000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: 'Audit rate limit reached. Please try again in a minute.' },
        {
          status: 429,
          headers: { 'Retry-After': String(rateLimit.retryAfterSeconds) },
        }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await req.json();
    } catch {
      return NextResponse.json(
        { error: 'Malformed JSON request body.' },
        { status: 400 }
      );
    }

    const urlInput =
      rawBody && typeof rawBody === 'object' && !Array.isArray(rawBody)
        ? (rawBody as Record<string, unknown>).url
        : '';

    const urlCheck = validatePublicHttpUrl(urlInput, false);
    if (!urlCheck.success) {
      return NextResponse.json({ error: urlCheck.error }, { status: 400 });
    }

    const auditId = createReferenceId('SON-AUD');
    const hostname = new URL(urlCheck.data).hostname;

    logSafeApiEvent('website_audit_requested', {
      auditId,
      domain: hostname,
    });

    return NextResponse.json(
      {
        success: true,
        auditId,
        domain: hostname,
        message: 'Audit scheduled! Our diagnostic engine is analyzing your public site.',
      },
      { status: 201 }
    );
  } catch (error) {
    logSafeApiEvent('website_audit_error', {
      reason: error instanceof Error ? error.name : 'UnknownError',
    });
    return NextResponse.json(
      { error: 'Unable to schedule audit right now. Please try again.' },
      { status: 500 }
    );
  }
}
