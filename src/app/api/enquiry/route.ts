import { NextResponse } from 'next/server';
import { enquirySchema } from '@/lib/validation/enquiry-schema';

/**
 * PLACEHOLDER endpoint for the general enquiry form (Home + Contact pages).
 * This is deliberately separate from SPW's own `rs_detail_inquiry_form`,
 * which posts directly to SPW's backend and needs no route here.
 *
 * TODO before going live:
 *  - Wire up a transactional email provider (Resend / SendGrid / Postmark)
 *  - Send to the real recipient inbox (see SITE.email / lockedFilters TODOs)
 *  - Add real spam protection (this only has an empty honeypot field —
 *    consider hCaptcha/Turnstile if spam becomes a problem)
 *  - Persist submissions somewhere if the client wants a CRM record
 */
export async function POST(request: Request) {
  const body = await request.json();
  const parsed = enquirySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  if (parsed.data.company) {
    // Honeypot tripped — pretend success so bots don't learn anything.
    return NextResponse.json({ ok: true });
  }

  // TODO: replace with a real email send.
  console.log('[enquiry] new submission (placeholder handler):', {
    fullName: parsed.data.fullName,
    email: parsed.data.email,
    phone: parsed.data.phone,
    message: parsed.data.message,
  });

  return NextResponse.json({ ok: true });
}
