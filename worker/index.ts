/**
 * Cloudflare Worker backend for Cyrune Website.
 * Handles /api/health, /api/demo-slots, and /api/contact (validation, Turnstile check,
 * demo hours enforcement, Supabase REST persistence, confirmation/team emails, Telegram alerts)
 * and serves static assets via env.ASSETS.
 */

interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  ASSETS: AssetsBinding;
  PUBLIC_SITE_URL?: string;
  CYRUNE_NOTIFY_EMAIL?: string;
  EMAIL_FROM?: string;
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_KEY?: string;
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  EMAIL_API_KEY?: string;
  BREVO_API_KEY?: string;
  GMAIL_WEBHOOK_URL?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
}

const VALID_INDUSTRIES = new Set([
  'Clinics',
  'Salons',
  'Coaching institutes',
  'Real estate',
  'Travel',
  'Showrooms',
  'Home services',
  'Other',
]);

const VALID_DEMO_TIMES_12 = new Set([
  '10:00 am',
  '10:30 am',
  '11:00 am',
  '11:30 am',
  '12:00 pm',
  '12:30 pm',
  '1:00 pm',
  '1:30 pm',
  '2:00 pm',
  '2:30 pm',
  '3:00 pm',
  '3:30 pm',
  '4:00 pm',
  '4:30 pm',
  '5:00 pm',
  '5:30 pm',
  '6:00 pm',
  '6:30 pm',
  '7:00 pm',
]);

const SECURITY_HEADERS: Record<string, string> = {
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Content-Type-Options': 'nosniff',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://app.cal.com https://cal.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; frame-src 'self' https://challenges.cloudflare.com https://app.cal.com https://cal.com https://calendar.google.com; connect-src 'self' https://challenges.cloudflare.com https://cloudflareinsights.com;",
};

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...SECURITY_HEADERS,
    },
  });
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 160;
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[^\d]/g, '');
  return digits.length >= 7 && digits.length <= 16 && phone.length <= 40;
}

function isAllowedDemoSlot(slotIst: string): boolean {
  // Expected format: "Sat, 28 Nov, 2026, 10:30 am IST (30 min)" or "... 10:30 am IST (30 min)"
  const match = slotIst.match(/(\d{1,2}:\d{2}\s+(?:am|pm))\s+IST/i);
  if (!match) return false;
  return VALID_DEMO_TIMES_12.has(match[1].toLowerCase().replace(/\s+/g, ' '));
}

function generateBookingRef(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randPart = crypto.randomUUID().slice(0, 4).toUpperCase();
  return `CYR-${datePart}-${randPart}`;
}

async function verifyTurnstile(
  secret: string | undefined,
  token: string,
  remoteIp: string | null
): Promise<{ ok: boolean; reason?: string }> {
  const trimmedSecret = secret?.trim();
  if (!trimmedSecret) {
    return { ok: true };
  }
  if (!token) {
    return {
      ok: false,
      reason: 'Security check did not complete. Complete the verification widget above and try again.',
    };
  }
  const formData = new URLSearchParams();
  formData.append('secret', trimmedSecret);
  formData.append('response', token);
  if (remoteIp) formData.append('remoteip', remoteIp);

  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: formData,
  });
  if (!response.ok) {
    console.error('[Turnstile HTTP Error]', response.status);
    return { ok: false, reason: 'Could not reach verification service. Please try again.' };
  }
  const result = (await response.json()) as { success?: boolean; 'error-codes'?: string[] };
  if (!result.success) {
    const codes = result['error-codes'] || [];
    console.error('[Turnstile Verify Failed]', JSON.stringify(codes));
    if (codes.includes('timeout-or-duplicate')) {
      return { ok: false, reason: 'Verification expired or was already used. Please re-verify and try again.' };
    }
    if (codes.includes('invalid-input-secret')) {
      return { ok: false, reason: 'Verification secret key configuration is invalid.' };
    }
    return { ok: false, reason: 'Verification failed. Please complete the check and try again.' };
  }
  return { ok: true };
}

async function supabaseRequest(
  env: Env,
  path: string,
  init: RequestInit = {}
): Promise<Response | null> {
  const url = env.SUPABASE_URL?.trim()?.replace(/\/$/, '');
  const key = env.SUPABASE_SERVICE_KEY?.trim();
  if (!url || !key) return null;

  const headers = new Headers(init.headers);
  headers.set('apikey', key);
  headers.set('Authorization', `Bearer ${key}`);
  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  return fetch(`${url}/rest/v1/${path}`, {
    ...init,
    headers,
  });
}

async function sendResendEmail(
  apiKey: string,
  payload: {
    from: string;
    to: string[];
    reply_to?: string;
    subject: string;
    text: string;
    html: string;
  }
): Promise<{ ok: boolean; error?: string }> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const errText = await res.text();
    console.error('[Resend Error]', res.status, errText);
    return { ok: false, error: errText };
  }
  return { ok: true };
}

async function sendBrevoEmail(
  apiKey: string,
  payload: {
    senderEmail: string;
    senderName: string;
    toEmail: string;
    replyTo: string;
    subject: string;
    text: string;
    html: string;
  }
): Promise<boolean> {
  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sender: { name: payload.senderName, email: payload.senderEmail },
      to: [{ email: payload.toEmail }],
      replyTo: { email: payload.replyTo },
      subject: payload.subject,
      textContent: payload.text,
      htmlContent: payload.html,
    }),
  });
  if (!res.ok) {
    console.error('[Brevo Error]', res.status, await res.text());
    return false;
  }
  return true;
}

async function sendGmailWebhookEmail(
  webhookUrl: string,
  payload: {
    name?: string;
    to: string;
    replyTo: string;
    subject: string;
    text: string;
    html: string;
  }
): Promise<{ ok: boolean; error?: string }> {
  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: payload.name || 'Cyrune', ...payload }),
  });
  const bodyText = (await res.text()).trim();
  if (!res.ok || bodyText !== 'ok') {
    const snippet = bodyText.slice(0, 200);
    console.error('[Gmail Webhook Error]', res.status, snippet);
    return { ok: false, error: `Gmail webhook returned HTTP ${res.status}: ${snippet}` };
  }
  return { ok: true };
}

async function sendBookingEmails(
  env: Env,
  lead: {
    bookingRef: string;
    leadType: 'contact' | 'demo';
    name: string;
    businessName: string;
    industry: string;
    phone: string;
    email: string;
    message: string;
    preferredSlotIst?: string;
  }
): Promise<{ teamEmailSent: boolean; visitorEmailSent: boolean; emailError?: string }> {
  const resendKey = (env.RESEND_API_KEY || env.EMAIL_API_KEY)?.trim();
  const brevoKey = env.BREVO_API_KEY?.trim();
  const gmailWebhook = env.GMAIL_WEBHOOK_URL?.trim();

  if (!resendKey && !brevoKey && !gmailWebhook) {
    console.info('[Worker Email] No email provider key (RESEND_API_KEY / BREVO_API_KEY / GMAIL_WEBHOOK_URL) set.');
    return { teamEmailSent: false, visitorEmailSent: false };
  }

  const notifyEmail = env.CYRUNE_NOTIFY_EMAIL?.trim() || 'cyrunesupportt@gmail.com';
  const rawFrom = env.EMAIL_FROM?.trim() || `Cyrune <${notifyEmail}>`;
  // Resend rejects unverified @gmail.com sender domains; use onboarding@resend.dev fallback if needed
  const resendFrom = /@gmail\.com>?$/i.test(rawFrom) ? 'Cyrune <onboarding@resend.dev>' : rawFrom;
  const senderAddressMatch = rawFrom.match(/<([^>]+)>/);
  const senderAddress = senderAddressMatch ? senderAddressMatch[1] : notifyEmail;
  const isDemo = lead.leadType === 'demo';
  const submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST';

  const teamSubject = isDemo
    ? `[Demo Booked] ${lead.businessName} — ${lead.preferredSlotIst} (${lead.bookingRef})`
    : `[Website Enquiry] ${lead.businessName} — ${lead.name} (${lead.bookingRef})`;

  const teamText = [
    isDemo ? 'New Demo Call Booking' : 'New Contact Form Enquiry',
    `Reference ID: ${lead.bookingRef}`,
    `Name: ${lead.name}`,
    `Business Name: ${lead.businessName}`,
    `Industry: ${lead.industry}`,
    `Phone / WhatsApp: ${lead.phone}`,
    `Visitor Email: ${lead.email}`,
    ...(lead.preferredSlotIst ? [`Demo Slot: ${lead.preferredSlotIst}`] : []),
    ...(lead.message ? [`Message: ${lead.message}`] : []),
    `Submitted At: ${submittedAt}`,
  ].join('\n');

  const teamHtml = `
    <div style="font-family: Arial, sans-serif; color: #101B36; max-width: 600px; line-height: 1.6;">
      <h2 style="margin: 0 0 12px;">${isDemo ? 'New Cyrune Demo Booking' : 'New Cyrune Website Enquiry'}</h2>
      <p style="margin: 0 0 16px; color: #4A556D;">Reference: <strong>${escapeHtml(lead.bookingRef)}</strong></p>
      <table style="border-collapse: collapse; width: 100%; background: #F7F4EE; border-radius: 8px;">
        <tr><td style="padding: 8px 12px; font-weight: bold;">Name</td><td style="padding: 8px 12px;">${escapeHtml(lead.name)}</td></tr>
        <tr><td style="padding: 8px 12px; font-weight: bold;">Business</td><td style="padding: 8px 12px;">${escapeHtml(lead.businessName)}</td></tr>
        <tr><td style="padding: 8px 12px; font-weight: bold;">Industry</td><td style="padding: 8px 12px;">${escapeHtml(lead.industry)}</td></tr>
        <tr><td style="padding: 8px 12px; font-weight: bold;">Phone / WhatsApp</td><td style="padding: 8px 12px;">${escapeHtml(lead.phone)}</td></tr>
        <tr><td style="padding: 8px 12px; font-weight: bold;">Email</td><td style="padding: 8px 12px;">${escapeHtml(lead.email)}</td></tr>
        ${lead.preferredSlotIst ? `<tr><td style="padding: 8px 12px; font-weight: bold;">Demo Slot</td><td style="padding: 8px 12px;">${escapeHtml(lead.preferredSlotIst)}</td></tr>` : ''}
        ${lead.message ? `<tr><td style="padding: 8px 12px; font-weight: bold;">Message</td><td style="padding: 8px 12px;">${escapeHtml(lead.message)}</td></tr>` : ''}
        <tr><td style="padding: 8px 12px; font-weight: bold;">Submitted</td><td style="padding: 8px 12px;">${escapeHtml(submittedAt)}</td></tr>
      </table>
    </div>
  `;

  const visitorSubject = isDemo
    ? `Cyrune Demo Call Confirmed — ${lead.preferredSlotIst} (${lead.bookingRef})`
    : `Cyrune Enquiry Received — Reference ${lead.bookingRef}`;

  const visitorText = [
    `Dear ${lead.name},`,
    '',
    'Greetings from Cyrune.',
    '',
    isDemo
      ? 'Your 30-minute Cyrune demo call has been booked successfully.'
      : 'Your enquiry has been received successfully. Our team will contact you within one working day.',
    '',
    `Booking Reference: ${lead.bookingRef}`,
    'Status: CONFIRMED',
    ...(lead.preferredSlotIst ? [`Scheduled Time: ${lead.preferredSlotIst}`] : []),
    `Business Name: ${lead.businessName}`,
    `Industry: ${lead.industry}`,
    `Phone / WhatsApp: ${lead.phone}`,
    '',
    `Your details have also been forwarded to ${notifyEmail}. If you need to reschedule or add details, simply reply to this email.`,
    '',
    '--',
    'Cyrune Team',
    notifyEmail,
  ].join('\n');

  const visitorHtml = `
    <div style="font-family: Arial, sans-serif; color: #101B36; max-width: 600px; line-height: 1.6;">
      <p>Dear ${escapeHtml(lead.name)},</p>
      <p>Greetings from <strong>Cyrune</strong>.</p>
      <p>
        ${
          isDemo
            ? 'Your 30-minute Cyrune demo call has been <strong>booked successfully</strong>.'
            : 'Your enquiry has been <strong>received successfully</strong>. Our team will contact you within one working day.'
        }
      </p>
      <div style="background: #F7F4EE; border-left: 4px solid #2FD4BD; padding: 14px 16px; border-radius: 6px; margin: 16px 0;">
        <p style="margin: 0 0 6px;"><strong>Status:</strong> CONFIRMED</p>
        <p style="margin: 0 0 6px;"><strong>Reference ID:</strong> ${escapeHtml(lead.bookingRef)}</p>
        ${lead.preferredSlotIst ? `<p style="margin: 0 0 6px;"><strong>Demo Slot:</strong> ${escapeHtml(lead.preferredSlotIst)}</p>` : ''}
        <p style="margin: 0 0 6px;"><strong>Business:</strong> ${escapeHtml(lead.businessName)} (${escapeHtml(lead.industry)})</p>
        <p style="margin: 0;"><strong>Phone / WhatsApp:</strong> ${escapeHtml(lead.phone)}</p>
      </div>
      <p style="color: #4A556D; font-size: 14px;">
        A copy of your booking details has been sent to <strong>${escapeHtml(notifyEmail)}</strong>.
        If you need to change your time slot, just reply to this email.
      </p>
      <p style="margin-top: 24px;">--<br/><strong>Cyrune Team</strong><br/>${escapeHtml(notifyEmail)}</p>
    </div>
  `;

  if (brevoKey) {
    const [teamEmailSent, visitorEmailSent] = await Promise.all([
      sendBrevoEmail(brevoKey, {
        senderEmail: senderAddress,
        senderName: 'Cyrune',
        toEmail: notifyEmail,
        replyTo: lead.email,
        subject: teamSubject,
        text: teamText,
        html: teamHtml,
      }),
      sendBrevoEmail(brevoKey, {
        senderEmail: senderAddress,
        senderName: 'Cyrune',
        toEmail: lead.email,
        replyTo: notifyEmail,
        subject: visitorSubject,
        text: visitorText,
        html: visitorHtml,
      }),
    ]);
    return { teamEmailSent, visitorEmailSent };
  }

  if (gmailWebhook) {
    const [teamRes, visitorRes] = await Promise.all([
      sendGmailWebhookEmail(gmailWebhook, {
        to: notifyEmail,
        replyTo: lead.email,
        subject: teamSubject,
        text: teamText,
        html: teamHtml,
      }),
      sendGmailWebhookEmail(gmailWebhook, {
        to: lead.email,
        replyTo: notifyEmail,
        subject: visitorSubject,
        text: visitorText,
        html: visitorHtml,
      }),
    ]);
    const errors = [teamRes.error, visitorRes.error].filter(Boolean);
    return {
      teamEmailSent: teamRes.ok,
      visitorEmailSent: visitorRes.ok,
      ...(errors.length > 0 ? { emailError: errors.join(' | ') } : {}),
    };
  }

  const [teamRes, visitorRes] = await Promise.all([
    sendResendEmail(resendKey!, {
      from: resendFrom,
      to: [notifyEmail],
      reply_to: lead.email,
      subject: teamSubject,
      text: teamText,
      html: teamHtml,
    }),
    sendResendEmail(resendKey!, {
      from: resendFrom,
      to: [lead.email],
      reply_to: notifyEmail,
      subject: visitorSubject,
      text: visitorText,
      html: visitorHtml,
    }),
  ]);

  const errors = [teamRes.error, visitorRes.error].filter(Boolean);
  return {
    teamEmailSent: teamRes.ok,
    visitorEmailSent: visitorRes.ok,
    ...(errors.length > 0 ? { emailError: errors.join(' | ') } : {}),
  };
}

async function sendTelegramAlert(
  env: Env,
  lead: {
    bookingRef: string;
    leadType: 'contact' | 'demo';
    name: string;
    businessName: string;
    industry: string;
    phone: string;
    email: string;
    preferredSlotIst?: string;
  }
): Promise<void> {
  const token = env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) return;

  const header =
    lead.leadType === 'demo'
      ? `📅 New Cyrune Demo Booked (${lead.bookingRef})`
      : `📩 New Cyrune Website Enquiry (${lead.bookingRef})`;
  const lines = [
    header,
    `Name: ${lead.name}`,
    `Business: ${lead.businessName}`,
    `Industry: ${lead.industry}`,
    `Phone/WhatsApp: ${lead.phone}`,
    `Email: ${lead.email}`,
    ...(lead.preferredSlotIst ? [`Slot (IST): ${lead.preferredSlotIst}`] : []),
  ];

  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: lines.join('\n'),
    }),
  }).catch((err) => {
    console.error('[Telegram Dispatch Failure]', err);
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const notifyEmail = env.CYRUNE_NOTIFY_EMAIL?.trim() || 'cyrunesupportt@gmail.com';

    if (url.pathname === '/api/health' && request.method === 'GET') {
      return jsonResponse({
        ok: true,
        supabaseConfigured: Boolean(env.SUPABASE_URL && env.SUPABASE_SERVICE_KEY),
        emailConfigured: Boolean(
          env.RESEND_API_KEY || env.EMAIL_API_KEY || env.BREVO_API_KEY || env.GMAIL_WEBHOOK_URL
        ),
        turnstileConfigured: Boolean(env.TURNSTILE_SECRET_KEY),
        turnstileSiteKey: env.TURNSTILE_SITE_KEY?.trim() || '',
        notifyEmail,
      });
    }

    if (url.pathname === '/api/demo-slots' && request.method === 'GET') {
      const res = await supabaseRequest(
        env,
        'website_leads?select=preferred_slot_ist&lead_type=eq.demo&preferred_slot_ist=not.is.null'
      );
      if (!res || !res.ok) {
        return jsonResponse({ bookedSlots: [] });
      }
      const rows = (await res.json()) as Array<{ preferred_slot_ist: string | null }>;
      const bookedSlots = Array.from(
        new Set(rows.map((r) => r.preferred_slot_ist).filter((s): s is string => Boolean(s)))
      );
      return jsonResponse({ bookedSlots });
    }

    if (url.pathname === '/api/contact' && request.method === 'POST') {
      try {
        const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
        const leadType = body.leadType === 'demo' ? 'demo' : 'contact';
        const name = cleanString(body.name, 120);
        const businessName = cleanString(body.businessName, 160);
        const industry = cleanString(body.industry, 80);
        const phone = cleanString(body.phone, 40);
        const email = cleanString(body.email, 160).toLowerCase();
        const message = cleanString(body.message, 2000);
        const preferredSlotIst = cleanString(body.preferredSlotIst, 120);
        const consent = body.consent === true;
        const turnstileToken = cleanString(body.turnstileToken, 2048);

        if (name.length < 2) {
          return jsonResponse({ status: 'rejected', error: 'Booking rejected: please enter your full name.' }, 400);
        }
        if (businessName.length < 2) {
          return jsonResponse({ status: 'rejected', error: 'Booking rejected: please enter your business name.' }, 400);
        }
        if (!VALID_INDUSTRIES.has(industry)) {
          return jsonResponse({ status: 'rejected', error: 'Booking rejected: please select a valid industry.' }, 400);
        }
        if (!isValidPhone(phone)) {
          return jsonResponse(
            { status: 'rejected', error: 'Booking rejected: please enter a valid phone or WhatsApp number.' },
            400
          );
        }
        if (!isValidEmail(email)) {
          return jsonResponse({ status: 'rejected', error: 'Booking rejected: please enter a valid email address.' }, 400);
        }
        if (leadType === 'contact' && !consent) {
          return jsonResponse(
            { status: 'rejected', error: 'Enquiry rejected: please confirm your consent so our team can contact you.' },
            400
          );
        }
        if (leadType === 'demo') {
          if (preferredSlotIst.length < 4 || !isAllowedDemoSlot(preferredSlotIst)) {
            return jsonResponse(
              {
                status: 'rejected',
                error: 'Demo calls are only available between 10:00 am and 7:00 pm IST in 30-minute slots.',
              },
              400
            );
          }
        }

        const remoteIp = request.headers.get('CF-Connecting-IP');
        if (turnstileToken) {
          const turnstileCheck = await verifyTurnstile(env.TURNSTILE_SECRET_KEY, turnstileToken, remoteIp);
          if (!turnstileCheck.ok) {
            return jsonResponse(
              {
                status: 'rejected',
                error: `Booking rejected: ${turnstileCheck.reason || 'verification failed. Please complete the check and try again.'}`,
              },
              400
            );
          }
        }

        // Prevent double-booking the exact same 30-min demo slot
        if (leadType === 'demo' && env.SUPABASE_URL && env.SUPABASE_SERVICE_KEY) {
          const dupCheck = await supabaseRequest(
            env,
            `website_leads?select=id&lead_type=eq.demo&preferred_slot_ist=eq.${encodeURIComponent(
              preferredSlotIst
            )}&limit=1`
          );
          if (dupCheck && dupCheck.ok) {
            const existing = (await dupCheck.json()) as Array<{ id: string }>;
            if (existing.length > 0) {
              return jsonResponse(
                {
                  status: 'rejected',
                  error: `The slot "${preferredSlotIst}" is already booked. Please choose another time.`,
                },
                409
              );
            }
          }
        }

        const bookingRef = generateBookingRef();

        // Save to Supabase first
        if (env.SUPABASE_URL && env.SUPABASE_SERVICE_KEY) {
          const insertRes = await supabaseRequest(env, 'website_leads', {
            method: 'POST',
            headers: { Prefer: 'return=minimal' },
            body: JSON.stringify({
              booking_ref: bookingRef,
              lead_type: leadType,
              name,
              business_name: businessName,
              industry,
              phone,
              email,
              message,
              preferred_slot_ist: preferredSlotIst || null,
              consent: leadType === 'demo' ? true : consent,
              email_status: 'pending',
              source_page: '/book-demo',
            }),
          });

          if (!insertRes || !insertRes.ok) {
            const errText = insertRes ? await insertRes.text() : 'Missing response';
            console.error('[Supabase Insert Error]', errText);
            return jsonResponse(
              {
                status: 'rejected',
                error: `Could not save your booking right now. Please email ${notifyEmail}.`,
              },
              500
            );
          }
        }

        const mailResult = await sendBookingEmails(env, {
          bookingRef,
          leadType,
          name,
          businessName,
          industry,
          phone,
          email,
          message,
          preferredSlotIst: preferredSlotIst || undefined,
        });

        const emailStatusLabel =
          mailResult.teamEmailSent && mailResult.visitorEmailSent
            ? 'sent_both'
            : mailResult.teamEmailSent || mailResult.visitorEmailSent
              ? 'sent_partial'
              : 'not_sent';

        if (env.SUPABASE_URL && env.SUPABASE_SERVICE_KEY) {
          await supabaseRequest(env, `website_leads?booking_ref=eq.${encodeURIComponent(bookingRef)}`, {
            method: 'PATCH',
            body: JSON.stringify({ email_status: emailStatusLabel }),
          });
        }

        await sendTelegramAlert(env, {
          bookingRef,
          leadType,
          name,
          businessName,
          industry,
          phone,
          email,
          preferredSlotIst: preferredSlotIst || undefined,
        });

        return jsonResponse(
          {
            ok: true,
            status: 'confirmed',
            bookingRef,
            leadType,
            visitorEmail: email,
            notifiedInbox: notifyEmail,
            slotIst: preferredSlotIst || null,
            teamEmailSent: mailResult.teamEmailSent,
            visitorEmailSent: mailResult.visitorEmailSent,
            ...(mailResult.emailError ? { emailError: mailResult.emailError } : {}),
            message:
              leadType === 'demo'
                ? `Your demo call (${preferredSlotIst}) is booked successfully!`
                : 'Thanks! Our team will contact you within one working day.',
          },
          201
        );
      } catch (err) {
        console.error('[Worker Contact Error]', err);
        return jsonResponse(
          {
            status: 'rejected',
            error: 'Something went wrong while confirming your booking. Please try again shortly.',
          },
          500
        );
      }
    }

    if (url.pathname.startsWith('/api/')) {
      return jsonResponse({ status: 'rejected', error: 'API route not found.' }, 404);
    }

    // Fallback to static assets (SPA handling serves index.html for routes)
    return env.ASSETS.fetch(request);
  },
};

