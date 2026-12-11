export interface ValidationSuccess<T> {
  success: true;
  data: T;
}

export interface ValidationFailure {
  success: false;
  error: string;
}

export type ValidationResult<T> = ValidationSuccess<T> | ValidationFailure;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(CONTROL_CHARS_REGEX, '').trim().slice(0, maxLength);
}

export function isValidEmail(value: string): boolean {
  return value.length >= 5 && value.length <= 254 && EMAIL_REGEX.test(value);
}

const PRIVATE_OR_LOCAL_IPV4 =
  /^(127\.|10\.|192\.168\.|169\.254\.|0\.|100\.(6[4-9]|[7-9]\d|1[0-1]\d|12[0-7])\.|172\.(1[6-9]|2\d|3[0-1])\.)/;

export function validatePublicHttpUrl(rawInput: unknown, requireProtocol = false): ValidationResult<string> {
  if (typeof rawInput !== 'string') {
    return { success: false, error: 'A valid URL string is required.' };
  }

  const trimmed = rawInput.trim();
  if (!trimmed || trimmed.length > 2048) {
    return { success: false, error: 'URL length must be between 1 and 2048 characters.' };
  }

  if (/^(javascript|data|vbscript|file):/i.test(trimmed)) {
    return { success: false, error: 'Unsupported URL scheme.' };
  }

  const normalized = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : requireProtocol
    ? ''
    : `https://${trimmed}`;

  if (!normalized) {
    return { success: false, error: 'URL must start with http:// or https://.' };
  }

  let parsed: URL;
  try {
    parsed = new URL(normalized);
  } catch {
    return { success: false, error: 'Please provide a valid URL.' };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { success: false, error: 'Only HTTP and HTTPS protocols are permitted.' };
  }

  const hostname = parsed.hostname.toLowerCase();
  if (
    !hostname ||
    !hostname.includes('.') ||
    hostname === 'localhost' ||
    hostname.endsWith('.localhost') ||
    hostname.endsWith('.local') ||
    hostname.endsWith('.internal') ||
    hostname === '::1' ||
    hostname === '[::1]' ||
    hostname.startsWith('[fe80:') ||
    hostname.startsWith('[fc') ||
    hostname.startsWith('[fd') ||
    PRIVATE_OR_LOCAL_IPV4.test(hostname)
  ) {
    return { success: false, error: 'URL must target a valid public domain.' };
  }

  return { success: true, data: parsed.toString() };
}

export interface ContactPayload {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  timeline: string;
  description: string;
}

export function validateContactPayload(body: unknown): ValidationResult<ContactPayload> {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { success: false, error: 'Invalid JSON request payload.' };
  }
  const input = body as Record<string, unknown>;

  const name = sanitizeText(input.name, 120);
  if (name.length < 2) {
    return { success: false, error: 'Name must be at least 2 characters.' };
  }

  const email = sanitizeText(input.email, 254).toLowerCase();
  if (!isValidEmail(email)) {
    return { success: false, error: 'A valid email address is required.' };
  }

  const description = sanitizeText(input.description, 5000);
  if (description.length < 10) {
    return { success: false, error: 'Project description must be at least 10 characters.' };
  }

  return {
    success: true,
    data: {
      name,
      email,
      company: sanitizeText(input.company, 160) || 'Not specified',
      projectType: sanitizeText(input.projectType, 100) || 'General Inquiry',
      budget: sanitizeText(input.budget, 80) || 'Undisclosed',
      timeline: sanitizeText(input.timeline, 80) || 'Flexible',
      description,
    },
  };
}

export interface ProjectInquiryPayload {
  projectTypes: string[];
  businessName: string;
  industry: string;
  primaryGoal: string;
  pageVolume: string;
  features: string[];
  budgetRange: string;
  timelineTarget: string;
  name: string;
  email: string;
  phoneOrTelegram: string;
  additionalNotes: string;
}

export function validateProjectInquiryPayload(body: unknown): ValidationResult<ProjectInquiryPayload> {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { success: false, error: 'Invalid JSON request payload.' };
  }
  const input = body as Record<string, unknown>;

  const name = sanitizeText(input.name, 120);
  if (name.length < 2) {
    return { success: false, error: 'Name must be at least 2 characters.' };
  }

  const email = sanitizeText(input.email, 254).toLowerCase();
  if (!isValidEmail(email)) {
    return { success: false, error: 'A valid email address is required.' };
  }

  const businessName = sanitizeText(input.businessName, 160);
  if (businessName.length < 2) {
    return { success: false, error: 'Business or project name is required.' };
  }

  const projectTypes = Array.isArray(input.projectTypes)
    ? input.projectTypes
        .slice(0, 12)
        .map((item) => sanitizeText(item, 80))
        .filter(Boolean)
    : [];

  if (projectTypes.length === 0) {
    return { success: false, error: 'At least one project category must be selected.' };
  }

  const features = Array.isArray(input.features)
    ? input.features
        .slice(0, 15)
        .map((item) => sanitizeText(item, 100))
        .filter(Boolean)
    : [];

  return {
    success: true,
    data: {
      projectTypes,
      businessName,
      industry: sanitizeText(input.industry, 100) || 'Technology / SaaS',
      primaryGoal: sanitizeText(input.primaryGoal, 300),
      pageVolume: sanitizeText(input.pageVolume, 80) || '5 - 10 Pages',
      features,
      budgetRange: sanitizeText(input.budgetRange, 80) || 'Undisclosed',
      timelineTarget: sanitizeText(input.timelineTarget, 80) || 'Flexible',
      name,
      email,
      phoneOrTelegram: sanitizeText(input.phoneOrTelegram, 80),
      additionalNotes: sanitizeText(input.additionalNotes, 4000),
    },
  };
}

export interface CareerApplicationPayload {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedinUrl: string;
  githubUrl: string;
  selectedRole: string;
  experienceYears: string;
  primaryStack: string;
  currentStatus: string;
  architectureChallenge: string;
  testingMethodology: string;
  englishProficiency: string;
  expectedSalary: string;
  cvFileName: string;
  cvFileSizeBytes: number;
  coverNote: string;
  termsAgreed: boolean;
}

const ALLOWED_CV_EXTENSIONS = ['.pdf', '.doc', '.docx'];
const MAX_CV_BYTES = 15 * 1024 * 1024;

export function validateCareerApplicationPayload(
  body: unknown
): ValidationResult<CareerApplicationPayload> {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { success: false, error: 'Invalid JSON request payload.' };
  }
  const input = body as Record<string, unknown>;

  const fullName = sanitizeText(input.fullName, 120);
  if (fullName.length < 2) {
    return { success: false, error: 'Full name must be at least 2 characters.' };
  }

  const email = sanitizeText(input.email, 254).toLowerCase();
  if (!isValidEmail(email)) {
    return { success: false, error: 'A valid email address is required.' };
  }

  const phone = sanitizeText(input.phone, 40);
  if (phone.length < 6) {
    return { success: false, error: 'A valid phone or WhatsApp number is required.' };
  }

  const linkedinResult = validatePublicHttpUrl(input.linkedinUrl, true);
  if (!linkedinResult.success) {
    return { success: false, error: 'A valid public LinkedIn URL starting with https:// is required.' };
  }

  const githubResult = validatePublicHttpUrl(input.githubUrl, true);
  if (!githubResult.success) {
    return { success: false, error: 'A valid GitHub or Portfolio URL starting with https:// is required.' };
  }

  const primaryStack = sanitizeText(input.primaryStack, 500);
  if (primaryStack.length < 2) {
    return { success: false, error: 'Please specify your core engineering stack.' };
  }

  const architectureChallenge = sanitizeText(input.architectureChallenge, 4000);
  const testingMethodology = sanitizeText(input.testingMethodology, 4000);
  if (architectureChallenge.length < 10 || testingMethodology.length < 10) {
    return {
      success: false,
      error: 'Please complete the technical screening questions (10+ characters each).',
    };
  }

  const cvFileName = sanitizeText(input.cvFileName, 180).replace(/[/\\]/g, '_');
  if (cvFileName) {
    const lower = cvFileName.toLowerCase();
    const hasAllowedExt = ALLOWED_CV_EXTENSIONS.some((ext) => lower.endsWith(ext));
    if (!hasAllowedExt) {
      return { success: false, error: 'Resume file must be PDF, DOC, or DOCX.' };
    }
  }

  const rawBytes = Number(input.cvFileSizeBytes || 0);
  if (!Number.isFinite(rawBytes) || rawBytes < 0 || rawBytes > MAX_CV_BYTES) {
    return { success: false, error: 'Resume file size must not exceed 15 MB.' };
  }

  if (input.termsAgreed !== true) {
    return { success: false, error: 'You must confirm accuracy and consent to review.' };
  }

  return {
    success: true,
    data: {
      fullName,
      email,
      phone,
      location: sanitizeText(input.location, 120) || 'Remote',
      linkedinUrl: linkedinResult.data,
      githubUrl: githubResult.data,
      selectedRole: sanitizeText(input.selectedRole, 160) || 'General Senior Software Engineer',
      experienceYears: sanitizeText(input.experienceYears, 40) || '5-7',
      primaryStack,
      currentStatus: sanitizeText(input.currentStatus, 60) || 'employed_seeking',
      architectureChallenge,
      testingMethodology,
      englishProficiency: sanitizeText(input.englishProficiency, 60) || 'fluent',
      expectedSalary: sanitizeText(input.expectedSalary, 60) || 'Negotiable',
      cvFileName: cvFileName || 'Candidate_Resume.pdf',
      cvFileSizeBytes: Math.round(rawBytes),
      coverNote: sanitizeText(input.coverNote, 3000),
      termsAgreed: true,
    },
  };
}
