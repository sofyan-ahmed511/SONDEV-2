import { NextRequest, NextResponse } from 'next/server';
import { validateCareerApplicationPayload } from '@/lib/validation';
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
    const rateLimit = checkRateLimit(`careers:${clientIp}`, 5, 60_000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: 'Too many application attempts. Please wait before retrying.' },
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

    const validation = validateCareerApplicationPayload(rawBody);
    if (!validation.success) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const { data } = validation;
    const applicationId = createReferenceId('SON-APP');

    logSafeApiEvent('career_application_received', {
      applicationId,
      role: data.selectedRole,
      experienceYears: data.experienceYears,
      emailMasked: maskEmail(data.email),
    });

    return NextResponse.json(
      {
        success: true,
        applicationId,
        message: 'Application submitted successfully. Our engineering leads will review within 48 hours.',
      },
      { status: 201 }
    );
  } catch (error) {
    logSafeApiEvent('career_application_error', {
      reason: error instanceof Error ? error.name : 'UnknownError',
    });
    return NextResponse.json(
      { error: 'Failed to submit application. Please try again.' },
      { status: 500 }
    );
  }
}
