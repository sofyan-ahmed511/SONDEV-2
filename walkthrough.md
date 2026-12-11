# Security Summary

**Reviewed Files**: 42
**Issues Resolved**: 5

### Issues Resolved
| Area | File | Line | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|---|
| Unfiltered Request Fields | `app/api/project-inquiry/route.ts` | 14 | Request body fields were spread directly into the response/logging handler without strict field filtering or validation. | Medium | Fixed | Replaced raw object spreading with `validateProjectInquiryPayload` using explicit field allowlists, length limits, and sanitization. |
| Missing Server Validation & Abuse Controls | `app/api/contact/route.ts` | 11 | Form submissions lacked server-side rate limiting, strict email/field validation, and PII masking in server logs. | Medium | Fixed | Added per-IP sliding-window rate limiting (`checkRateLimit`), strict payload validation (`validateContactPayload`), cryptographic reference IDs, and masked email logging (`maskEmail`). |
| Unvalidated URL & Unsafe Scheme Risk | `components/layout/footer.tsx` | 88 | Website audit input accepted arbitrary strings client-side without validating public HTTP(S) destinations on the backend. | Medium | Fixed | Added `/api/audit` using `validatePublicHttpUrl` to require valid public domains while blocking localhost, loopback, link-local metadata addresses, private networks, and `javascript:` / `data:` / `file:` schemes. |
| Simulated Upload Without Server Checks | `components/careers/careers-portal-client.tsx` | 212 | Job applications previously resolved via a client-side timer without enforcing CV file type, size bounds, or consent on the server. | Low | Fixed | Wired the portal to `POST /api/careers` and enforced `.pdf`/`.doc`/`.docx` extension checks, a 15 MB cap, public portfolio/LinkedIn URL validation, and mandatory consent verification. |
| Missing Browser Security Headers | `next.config.ts` | 19 | Responses exposed default `X-Powered-By` headers and lacked CSP and strict browser hardening headers. | Medium | Fixed | Disabled `poweredByHeader` and added `Content-Security-Policy` (supporting preview iframe embedding), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `Strict-Transport-Security`. |

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| Input Sanitization & Schema Bounds | `lib/validation.ts` | Strips ASCII control characters, bounds string and array lengths, validates emails, and restricts URLs to public HTTP/HTTPS hosts. |
| Rate Limiting & Reference IDs | `lib/security.ts` | Enforces bounded in-memory sliding-window throttling (`MAX_TRACKED_KEYS = 2000`), generates random UUID reference IDs, and masks email addresses in logs. |
| Safe Rendering | `components/**` | Uses standard React JSX text binding with no raw HTML injection sinks (`dangerouslySetInnerHTML`) or unsafe dynamic execution. |

---

## PoC Verification

### 1. Private Network & Metadata URL Blocking on `/api/audit`

#### Summary
| Field | Value |
|---|---|
| Issue Type | Internal / Private Network URL Acceptance |
| Impact | Medium |
| Affected File | `lib/validation.ts:29` |
| Test Scenario | `POST /api/audit` with `{"url": "http://169.254.169.254/latest/meta-data/"}` and `{"url": "javascript:alert(1)"}` |

#### How It Was Fixed
`POST /api/audit` routes every submitted URL through `validatePublicHttpUrl` before creating an audit reference or logging a hostname.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Payload arrives at `POST` in `app/api/audit/route.ts:10` | Rate limit checked (`5 req / 60s`), JSON parsed |
| 2 | `validatePublicHttpUrl(urlInput, false)` runs at `lib/validation.ts:29` | `javascript:` blocked at line 39; `169.254.*` matched by `PRIVATE_OR_LOCAL_IPV4` at line 77 |
| 3 | Handler returns `NextResponse.json({ error }, { status: 400 })` at `app/api/audit/route.ts:41` | **Handled Safely** |

#### Conclusion
**Fix Verified** - Local, loopback, private IPv4/IPv6 ranges, metadata endpoints, and non-HTTP schemes are rejected with HTTP `400` before reaching downstream audit logic.

---

### 2. Extra Field Stripping on `/api/project-inquiry`

#### Summary
| Field | Value |
|---|---|
| Issue Type | Unfiltered Request Payload Spreading |
| Impact | Medium |
| Affected File | `lib/validation.ts:145` |
| Test Scenario | `POST /api/project-inquiry` containing extra unexpected keys (`isAdmin: true`, `role: "superadmin"`) |

#### How It Was Fixed
Removed arbitrary object spreading and replaced it with `validateProjectInquiryPayload`, which constructs a clean object containing only allowlisted, bounded fields.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | JSON payload enters `POST` in `app/api/project-inquiry/route.ts:11` | Rate limit checked (`6 req / 60s`) |
| 2 | `validateProjectInquiryPayload(rawBody)` constructs validated object at `lib/validation.ts:184-200` | Unexpected keys (`isAdmin`, `role`) are never copied |
| 3 | Only `categoriesCount`, `budgetRange`, and `maskEmail(email)` are logged | **Handled Safely** |

#### Conclusion
**Fix Verified** - Unlisted request properties are discarded during validation and cannot propagate into server logic or structured logs.
