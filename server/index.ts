import dotenv from 'dotenv';
dotenv.config({ override: true });
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import nodemailer, { type Transporter } from 'nodemailer';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 8787);
const IS_PROD = process.env.NODE_ENV === 'production';
const CYRUNE_NOTIFY_EMAIL = process.env.CYRUNE_NOTIFY_EMAIL?.trim() || 'cyrunesupportt@gmail.com';
const SMTP_FROM = process.env.SMTP_FROM?.trim() || `Cyrune <${CYRUNE_NOTIFY_EMAIL}>`;

app.set('trust proxy', 1);

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: [
          "'self'",
          "'unsafe-inline'",
          'https://challenges.cloudflare.com',
          'https://app.cal.com',
          'https://cal.com',
        ],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
        imgSrc: ["'self'", 'data:', 'https:'],
        frameSrc: [
          "'self'",
          'https://challenges.cloudflare.com',
          'https://app.cal.com',
          'https://cal.com',
          'https://calendar.google.com',
        ],
        childSrc: ["'self'", 'https://challenges.cloudflare.com', 'blob:'],
        workerSrc: ["'self'", 'blob:'],
        connectSrc: ["'self'", 'https://challenges.cloudflare.com'],
      },
    },
    frameguard: { action: 'sameorigin' },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  })
);

app.use(
  cors({
    origin: process.env.PUBLIC_SITE_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
  })
);

app.use(express.json({ limit: '32kb' }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 12,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 'rejected',
    error: 'Too many requests from this connection. Please wait a few minutes and try again.',
  },
});

let supabaseClient: SupabaseClient | null = null;
function getSupabaseClient(): SupabaseClient | null {
  let url = process.env.SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_KEY?.trim();
  if (!url || !serviceKey || serviceKey === 'your-supabase-service-role-key-here') {
    return null;
  }
  // When running outside Docker (`npm run dev`), rewrite internal Docker hostname to localhost:8000
  if (!IS_PROD && url.includes('cyrune-supabase-gateway')) {
    url = url.replace('cyrune-supabase-gateway', '127.0.0.1');
  }
  if (!supabaseClient) {
    supabaseClient = createClient(url, serviceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });
  }
  return supabaseClient;
}

const LOCAL_LEADS_PATH = path.resolve(__dirname, '../local-leads.json');

interface LocalLeadRecord {
  booking_ref: string;
  lead_type: 'contact' | 'demo';
  name: string;
  business_name: string;
  industry: string;
  phone: string;
  email: string;
  message: string;
  preferred_slot_ist: string | null;
  consent: boolean;
  email_status: string;
  source_page: string;
  created_at: string;
}

function readLocalLeads(): LocalLeadRecord[] {
  try {
    if (!fs.existsSync(LOCAL_LEADS_PATH)) return [];
    const raw = fs.readFileSync(LOCAL_LEADS_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as LocalLeadRecord[]) : [];
  } catch {
    return [];
  }
}

function writeLocalLead(lead: LocalLeadRecord): void {
  const existing = readLocalLeads();
  existing.push(lead);
  fs.writeFileSync(LOCAL_LEADS_PATH, JSON.stringify(existing, null, 2));
}

function updateLocalLeadEmailStatus(bookingRef: string, emailStatus: string): void {
  const existing = readLocalLeads();
  const idx = existing.findIndex((item) => item.booking_ref === bookingRef);
  if (idx >= 0) {
    existing[idx].email_status = emailStatus;
    fs.writeFileSync(LOCAL_LEADS_PATH, JSON.stringify(existing, null, 2));
  }
}

function getMailTransporter(): Transporter | null {
  const host = process.env.SMTP_HOST?.trim();
  if (!host) return null;
  const port = Number(process.env.SMTP_PORT || 1025);
  const secure = process.env.SMTP_SECURE === 'true';
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();

  return nodemailer.createTransport({
    host,
    port,
    secure,
    ...(user && pass ? { auth: { user, pass } } : {}),
  });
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

interface ContactPayload {
  leadType?: unknown;
  name?: unknown;
  businessName?: unknown;
  industry?: unknown;
  phone?: unknown;
  email?: unknown;
  message?: unknown;
  preferredSlotIst?: unknown;
  consent?: unknown;
  turnstileToken?: unknown;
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

function generateBookingRef(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randPart = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `CYR-${datePart}-${randPart}`;
}

async function verifyTurnstile(
  token: string,
  remoteIp?: string
): Promise<{ ok: boolean; reason?: string }> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    return { ok: true };
  }
  if (!token) {
    return {
      ok: false,
      reason: 'Security check did not complete. Complete the verification widget above and try again.',
    };
  }
  const formData = new URLSearchParams();
  formData.append('secret', secret);
  formData.append('response', token);
  const isLoopback =
    !remoteIp ||
    remoteIp === '::1' ||
    remoteIp === '127.0.0.1' ||
    remoteIp === '::ffff:127.0.0.1';
  if (!isLoopback) {
    formData.append('remoteip', remoteIp);
  }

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

async function sendTelegramAlert(lead: {
  bookingRef: string;
  leadType: 'contact' | 'demo';
  name: string;
  businessName: string;
  industry: string;
  phone: string;
  email: string;
  preferredSlotIst?: string;
}): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) {
    console.info('[Cyrune Lead Alert]', lead);
    return;
  }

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

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: lines.join('\n'),
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    console.error('[Telegram Alert Error]', response.status, errText);
  }
}

async function sendBookingEmails(lead: {
  bookingRef: string;
  leadType: 'contact' | 'demo';
  name: string;
  businessName: string;
  industry: string;
  phone: string;
  email: string;
  message: string;
  preferredSlotIst?: string;
}): Promise<{ teamEmailSent: boolean; visitorEmailSent: boolean; emailError?: string }> {
  const transporter = getMailTransporter();
  if (!transporter) {
    console.info('[Mail Dev] SMTP_HOST not set; skipping email dispatch.');
    return { teamEmailSent: false, visitorEmailSent: false, emailError: 'SMTP not configured' };
  }

  const isDemo = lead.leadType === 'demo';
  const submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST';

  // 1. Send form details to Cyrune team inbox (cyrunesupportt@gmail.com)
  let teamEmailSent = false;
  let visitorEmailSent = false;
  const errors: string[] = [];

  try {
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

    await transporter.sendMail({
      from: SMTP_FROM,
      to: CYRUNE_NOTIFY_EMAIL,
      replyTo: lead.email,
      subject: teamSubject,
      text: teamText,
      html: `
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
      `,
    });
    teamEmailSent = true;
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Team email failed';
    console.error('[SMTP Team Mail Error]', msg);
    errors.push(msg);
  }

  // 2. Send booking/enquiry confirmation proof email to the visitor's form email
  try {
    const visitorSubject = isDemo
      ? `Cyrune Demo Call Confirmed — ${lead.preferredSlotIst} (${lead.bookingRef})`
      : `Cyrune Enquiry Received — Reference ${lead.bookingRef}`;

    const visitorText = [
      `Dear ${lead.name},`,
      '',
      'Greetings from Cyrune.',
      '',
      isDemo
        ? `Your 30-minute Cyrune demo call has been booked successfully.`
        : `Your enquiry has been received successfully. Our team will contact you within one working day.`,
      '',
      `Booking Reference: ${lead.bookingRef}`,
      `Status: CONFIRMED`,
      ...(lead.preferredSlotIst ? [`Scheduled Time: ${lead.preferredSlotIst}`] : []),
      `Business Name: ${lead.businessName}`,
      `Industry: ${lead.industry}`,
      `Phone / WhatsApp: ${lead.phone}`,
      '',
      `Your details have also been forwarded to ${CYRUNE_NOTIFY_EMAIL}. If you need to reschedule or add details, simply reply to this email.`,
      '',
      '--',
      'Cyrune Team',
      CYRUNE_NOTIFY_EMAIL,
    ].join('\n');

    await transporter.sendMail({
      from: SMTP_FROM,
      to: lead.email,
      replyTo: CYRUNE_NOTIFY_EMAIL,
      subject: visitorSubject,
      text: visitorText,
      html: `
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
            A copy of your booking details has been sent to <strong>${escapeHtml(CYRUNE_NOTIFY_EMAIL)}</strong>.
            If you need to change your time slot, just reply to this email.
          </p>
          <p style="margin-top: 24px;">--<br/><strong>Cyrune Team</strong><br/>${escapeHtml(CYRUNE_NOTIFY_EMAIL)}</p>
        </div>
      `,
    });
    visitorEmailSent = true;
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Visitor confirmation email failed';
    console.error('[SMTP Visitor Mail Error]', msg);
    errors.push(msg);
  }

  return {
    teamEmailSent,
    visitorEmailSent,
    emailError: errors.length > 0 ? errors.join('; ') : undefined,
  };
}

async function sendRejectionEmail(toEmail: string, name: string, slotIst: string, reason: string): Promise<void> {
  const transporter = getMailTransporter();
  if (!transporter || !isValidEmail(toEmail)) return;
  try {
    await transporter.sendMail({
      from: SMTP_FROM,
      to: toEmail,
      replyTo: CYRUNE_NOTIFY_EMAIL,
      subject: `Cyrune Demo Booking Not Confirmed — ${slotIst}`,
      text: [
        `Dear ${name || 'there'},`,
        '',
        'Greetings from Cyrune.',
        '',
        `We could not confirm your demo booking for "${slotIst}".`,
        `Reason: ${reason}`,
        '',
        'Please pick another available 30-minute time slot on our Book a demo page, or reply to this email for help.',
        '',
        '--',
        'Cyrune Team',
        CYRUNE_NOTIFY_EMAIL,
      ].join('\n'),
    });
  } catch (err) {
    console.error('[SMTP Rejection Mail Error]', err);
  }
}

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

function isAllowedDemoSlot(slotIst: string): boolean {
  const match = slotIst.match(/(\d{1,2}:\d{2}\s+(?:am|pm))\s+IST/i);
  if (!match) return false;
  return VALID_DEMO_TIMES_12.has(match[1].toLowerCase().replace(/\s+/g, ' '));
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    ok: true,
    supabaseConfigured: Boolean(getSupabaseClient()),
    smtpConfigured: Boolean(getMailTransporter()),
    turnstileConfigured: Boolean(process.env.TURNSTILE_SECRET_KEY?.trim()),
    turnstileSiteKey: process.env.VITE_TURNSTILE_SITE_KEY?.trim() || process.env.TURNSTILE_SITE_KEY?.trim() || '',
    notifyEmail: CYRUNE_NOTIFY_EMAIL,
  });
});

// Return already-booked demo slots so visitors cannot double-book the same slot
app.get('/api/demo-slots', async (_req: Request, res: Response) => {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from('website_leads')
      .select('preferred_slot_ist')
      .eq('lead_type', 'demo')
      .not('preferred_slot_ist', 'is', null);

    if (!error) {
      const bookedSlots = Array.from(
        new Set(
          (data || [])
            .map((row: { preferred_slot_ist: string | null }) => row.preferred_slot_ist)
            .filter((s): s is string => Boolean(s))
        )
      );
      res.json({ bookedSlots });
      return;
    }
    console.error('[Booked Slots Lookup Error]', error.message);
  }

  if (!IS_PROD) {
    const localSlots = Array.from(
      new Set(
        readLocalLeads()
          .filter((r) => r.lead_type === 'demo' && r.preferred_slot_ist)
          .map((r) => r.preferred_slot_ist as string)
      )
    );
    res.json({ bookedSlots: localSlots });
    return;
  }

  res.json({ bookedSlots: [] });
});

app.post('/api/contact', contactLimiter, async (req: Request, res: Response) => {
  try {
    const body = (req.body || {}) as ContactPayload;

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
      res.status(400).json({ status: 'rejected', error: 'Booking rejected: please enter your full name.' });
      return;
    }
    if (businessName.length < 2) {
      res.status(400).json({ status: 'rejected', error: 'Booking rejected: please enter your business name.' });
      return;
    }
    if (!VALID_INDUSTRIES.has(industry)) {
      res.status(400).json({ status: 'rejected', error: 'Booking rejected: please select a valid industry.' });
      return;
    }
    if (!isValidPhone(phone)) {
      res.status(400).json({ status: 'rejected', error: 'Booking rejected: please enter a valid phone or WhatsApp number.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ status: 'rejected', error: 'Booking rejected: please enter a valid email address.' });
      return;
    }
    if (leadType === 'contact' && !consent) {
      res.status(400).json({ status: 'rejected', error: 'Enquiry rejected: please confirm your consent so our team can contact you.' });
      return;
    }
    if (leadType === 'demo' && (preferredSlotIst.length < 4 || !isAllowedDemoSlot(preferredSlotIst))) {
      res.status(400).json({
        status: 'rejected',
        error: 'Demo calls are only available between 10:00 am and 7:00 pm IST in 30-minute slots.',
      });
      return;
    }

    if (turnstileToken) {
      const turnstileCheck = await verifyTurnstile(turnstileToken, req.ip);
      if (!turnstileCheck.ok) {
        res.status(400).json({
          status: 'rejected',
          error: `Booking rejected: ${turnstileCheck.reason || 'verification failed. Please complete the check and try again.'}`,
        });
        return;
      }
    }

    const supabase = getSupabaseClient();
    let useLocalFallback = false;

    // Prevent double-booking the exact same 30-min demo slot
    if (supabase && leadType === 'demo') {
      const { data: existing, error: lookupError } = await supabase
        .from('website_leads')
        .select('id')
        .eq('lead_type', 'demo')
        .eq('preferred_slot_ist', preferredSlotIst)
        .limit(1);

      if (lookupError && !IS_PROD) {
        useLocalFallback = true;
      } else if (existing && existing.length > 0) {
        const reason = `The slot "${preferredSlotIst}" is already booked. Please choose another time.`;
        await sendRejectionEmail(email, name, preferredSlotIst, reason);
        res.status(409).json({
          status: 'rejected',
          rejectionEmailSent: Boolean(getMailTransporter()),
          error: reason,
        });
        return;
      }
    }

    if ((!supabase || useLocalFallback) && !IS_PROD && leadType === 'demo') {
      const takenLocally = readLocalLeads().some(
        (r) => r.lead_type === 'demo' && r.preferred_slot_ist === preferredSlotIst
      );
      if (takenLocally) {
        const reason = `The slot "${preferredSlotIst}" is already booked. Please choose another time.`;
        await sendRejectionEmail(email, name, preferredSlotIst, reason);
        res.status(409).json({
          status: 'rejected',
          rejectionEmailSent: Boolean(getMailTransporter()),
          error: reason,
        });
        return;
      }
    }

    const bookingRef = generateBookingRef();
    const leadRecord: LocalLeadRecord = {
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
      created_at: new Date().toISOString(),
    };

    if (supabase && !useLocalFallback) {
      const { error: dbError } = await supabase.from('website_leads').insert({
        booking_ref: leadRecord.booking_ref,
        lead_type: leadRecord.lead_type,
        name: leadRecord.name,
        business_name: leadRecord.business_name,
        industry: leadRecord.industry,
        phone: leadRecord.phone,
        email: leadRecord.email,
        message: leadRecord.message,
        preferred_slot_ist: leadRecord.preferred_slot_ist,
        consent: leadRecord.consent,
        email_status: leadRecord.email_status,
        source_page: leadRecord.source_page,
      });

      if (dbError) {
        console.error('[Supabase Insert Error]', dbError.message);
        if (!IS_PROD) {
          console.warn('[Dev Mode] Supabase unreachable; saving lead to local-leads.json instead.');
          useLocalFallback = true;
          writeLocalLead(leadRecord);
        } else {
          res.status(500).json({
            status: 'rejected',
            error: `Could not save your booking right now. Please email ${CYRUNE_NOTIFY_EMAIL}.`,
          });
          return;
        }
      }
    } else if (IS_PROD) {
      res.status(503).json({
        status: 'rejected',
        error: `Lead storage is temporarily unavailable. Please email ${CYRUNE_NOTIFY_EMAIL}.`,
      });
      return;
    } else {
      useLocalFallback = true;
      writeLocalLead(leadRecord);
    }

    // Send confirmation email to visitor AND full form details to cyrunesupportt@gmail.com
    const mailResult = await sendBookingEmails({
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

    if (supabase && !useLocalFallback) {
      await supabase
        .from('website_leads')
        .update({ email_status: emailStatusLabel })
        .eq('booking_ref', bookingRef);
    } else if (!IS_PROD) {
      updateLocalLeadEmailStatus(bookingRef, emailStatusLabel);
    }

    await sendTelegramAlert({
      bookingRef,
      leadType,
      name,
      businessName,
      industry,
      phone,
      email,
      preferredSlotIst: preferredSlotIst || undefined,
    }).catch((err) => {
      console.error('[Telegram Dispatch Failure]', err);
    });

    res.status(201).json({
      ok: true,
      status: 'confirmed',
      bookingRef,
      leadType,
      visitorEmail: email,
      notifiedInbox: CYRUNE_NOTIFY_EMAIL,
      slotIst: preferredSlotIst || null,
      teamEmailSent: mailResult.teamEmailSent,
      visitorEmailSent: mailResult.visitorEmailSent,
      message:
        leadType === 'demo'
          ? `Your demo call (${preferredSlotIst}) is booked successfully!`
          : 'Thanks! Our team will contact you within one working day.',
    });
  } catch (err) {
    console.error('[Contact Route Error]', err);
    res.status(500).json({
      status: 'rejected',
      error: 'Something went wrong while confirming your booking. Please try again shortly.',
    });
  }
});

if (IS_PROD) {
  const distDir = path.resolve(__dirname, '../dist');
  app.use(express.static(distDir, { maxAge: '7d', index: false }));
  app.get('*', (_req: Request, res: Response, next: NextFunction) => {
    if (_req.path.startsWith('/api/')) {
      next();
      return;
    }
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Cyrune API server listening on http://localhost:${PORT}`);
});
