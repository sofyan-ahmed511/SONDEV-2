import { NextRequest, NextResponse } from 'next/server';
import { validateContactPayload } from '@/lib/validation';
import {
  checkRateLimit,
  createReferenceId,
  getClientIdentifier,
  logSafeApiEvent,
  maskEmail,
} from '@/lib/security';

export async function POST(req: NextRequest) {
  try {
    const clientIp = getClientIdentifier(req);
    const rateLimit = checkRateLimit(`contact:${clientIp}`, 8, 60_000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a moment and try again.' },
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

    const validation = validateContactPayload(rawBody);
    if (!validation.success) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const { data } = validation;
    const inquiryId = createReferenceId('SON-INQ');

    logSafeApiEvent('contact_inquiry_received', {
      inquiryId,
      projectType: data.projectType,
      budget: data.budget,
      emailMasked: maskEmail(data.email),
    });

    return NextResponse.json(
      {
        success: true,
        message:
          'Inquiry received successfully. Our engineering team will review and reply within 24 hours.',
        inquiryId,
      },
      { status: 201 }
    );
  } catch (error) {
    logSafeApiEvent('contact_inquiry_error', {
      reason: error instanceof Error ? error.name : 'UnknownError',
    });
    return NextResponse.json(
      { error: 'An unexpected server error occurred. Please try again.' },
      { status: 500 }
    );
  }
}
