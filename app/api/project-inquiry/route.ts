import { NextRequest, NextResponse } from 'next/server';
import { validateProjectInquiryPayload } from '@/lib/validation';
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
    const rateLimit = checkRateLimit(`project-inquiry:${clientIp}`, 6, 60_000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: 'Too many submissions. Please wait a minute before trying again.' },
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

    const validation = validateProjectInquiryPayload(rawBody);
    if (!validation.success) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const { data } = validation;
    const inquiryId = createReferenceId('SON-PRJ');

    logSafeApiEvent('project_intake_received', {
      inquiryId,
      categoriesCount: data.projectTypes.length,
      budgetRange: data.budgetRange,
      emailMasked: maskEmail(data.email),
    });

    return NextResponse.json(
      {
        success: true,
        inquiryId,
        message:
          'Project intake submitted successfully. An architect will prepare an itemized proposal.',
      },
      { status: 201 }
    );
  } catch (error) {
    logSafeApiEvent('project_intake_error', {
      reason: error instanceof Error ? error.name : 'UnknownError',
    });
    return NextResponse.json(
      { error: 'Failed to process questionnaire submission.' },
      { status: 500 }
    );
  }
}
