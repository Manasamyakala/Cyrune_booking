import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Calendar, Clock, CheckCircle2, XCircle, Send, Mail, FileCheck2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/MotionPrimitives';
import { TurnstileWidget } from '../components/TurnstileWidget';
import {
  DEMO_HOURS_SLOTS_24,
  DateTimePicker,
  formatSlotLabel,
  formatTime12,
  formatYmdDisplay,
  getNowInIst,
  isTimeInPastForDate,
} from '../components/DateTimePicker';
import { BRAND, INDUSTRY_DROPDOWN_OPTIONS } from '../data/cyruneData';

function getInitialDateAndTime(): { dateYmd: string; time24: string } {
  const now = getNowInIst();
  for (const slot of DEMO_HOURS_SLOTS_24) {
    if (!isTimeInPastForDate(now.ymd, slot)) {
      return { dateYmd: now.ymd, time24: slot };
    }
  }
  const [y, m, d] = now.ymd.split('-').map(Number);
  const next = new Date(Date.UTC(y, m - 1, d + 1, 12, 0, 0));
  const tomorrowYmd = next.toISOString().slice(0, 10);
  return { dateYmd: tomorrowYmd, time24: '10:00' };
}

interface BookingReceipt {
  status: 'confirmed';
  bookingRef: string;
  leadType: 'demo' | 'contact';
  visitorEmail: string;
  notifiedInbox: string;
  slotIst: string | null;
  teamEmailSent: boolean;
  visitorEmailSent: boolean;
  emailError?: string;
  message: string;
  name: string;
  businessName: string;
  industry: string;
  phone: string;
}

export const BookDemoPage: React.FC = () => {
  const calEmbedUrl = (import.meta.env.VITE_CAL_EMBED_URL as string | undefined)?.trim();
  const initialDateTime = useMemo(() => getInitialDateAndTime(), []);

  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [selectedDateYmd, setSelectedDateYmd] = useState(initialDateTime.dateYmd);
  const [selectedTime24, setSelectedTime24] = useState(initialDateTime.time24);
  const [demoForm, setDemoForm] = useState({
    name: '',
    businessName: '',
    industry: 'Clinics',
    phone: '',
    email: '',
  });
  const [demoTurnstile, setDemoTurnstile] = useState('');
  const [demoResetSignal, setDemoResetSignal] = useState(0);
  const [demoStatus, setDemoStatus] = useState<'idle' | 'submitting' | 'success' | 'rejected'>('idle');
  const [demoError, setDemoError] = useState('');
  const [demoReceipt, setDemoReceipt] = useState<BookingReceipt | null>(null);

  // Backup Action: Contact Form
  const [contactForm, setContactForm] = useState({
    name: '',
    businessName: '',
    industry: 'Clinics',
    phone: '',
    email: '',
    message: '',
    consent: false,
  });
  const [contactTurnstile, setContactTurnstile] = useState('');
  const [contactResetSignal, setContactResetSignal] = useState(0);
  const [contactStatus, setContactStatus] = useState<'idle' | 'submitting' | 'success' | 'rejected'>('idle');
  const [contactError, setContactError] = useState('');
  const [contactReceipt, setContactReceipt] = useState<BookingReceipt | null>(null);

  const loadBookedSlots = useCallback(async () => {
    try {
      const res = await fetch('/api/demo-slots');
      if (!res.ok) return;
      const data = (await res.json()) as { bookedSlots?: string[] };
      if (Array.isArray(data.bookedSlots)) {
        setBookedSlots(data.bookedSlots);
      }
    } catch {
      // Non-blocking
    }
  }, []);

  useEffect(() => {
    loadBookedSlots();
  }, [loadBookedSlots]);

  // If the currently selected slot is already booked or in the past, jump to the next free slot on that day
  useEffect(() => {
    const currentLabel = formatSlotLabel(selectedDateYmd, selectedTime24);
    if (!bookedSlots.includes(currentLabel) && !isTimeInPastForDate(selectedDateYmd, selectedTime24)) {
      return;
    }
    const nextAvailable = DEMO_HOURS_SLOTS_24.find(
      (slot) =>
        !bookedSlots.includes(formatSlotLabel(selectedDateYmd, slot)) &&
        !isTimeInPastForDate(selectedDateYmd, slot)
    );
    if (nextAvailable) {
      setSelectedTime24(nextAvailable);
    }
  }, [bookedSlots, selectedDateYmd, selectedTime24]);

  const handleDemoToken = useCallback((token: string) => setDemoTurnstile(token), []);
  const handleContactToken = useCallback((token: string) => setContactTurnstile(token), []);

  const currentSlotString = formatSlotLabel(selectedDateYmd, selectedTime24);
  const isCurrentSlotBooked = bookedSlots.includes(currentSlotString);
  const isSelectedTimePast = isTimeInPastForDate(selectedDateYmd, selectedTime24);

  const submitDemo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoTurnstile) {
      setDemoStatus('rejected');
      setDemoError('Security verification has not completed. Please finish the check above (or verify allowed hostnames in Cloudflare Turnstile).');
      return;
    }
    setDemoError('');
    setDemoStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadType: 'demo',
          name: demoForm.name,
          businessName: demoForm.businessName,
          industry: demoForm.industry,
          phone: demoForm.phone,
          email: demoForm.email,
          preferredSlotIst: currentSlotString,
          consent: true,
          turnstileToken: demoTurnstile,
        }),
      });
      const data = (await response.json()) as Partial<BookingReceipt> & { error?: string };
      setDemoResetSignal((n) => n + 1);
      if (!response.ok) {
        setDemoStatus('rejected');
        setDemoError(data.error || 'Booking rejected. Please check your details and try again.');
        loadBookedSlots();
        return;
      }

      setDemoReceipt({
        status: 'confirmed',
        bookingRef: data.bookingRef || 'CYR-CONFIRMED',
        leadType: 'demo',
        visitorEmail: data.visitorEmail || demoForm.email,
        notifiedInbox: data.notifiedInbox || BRAND.email,
        slotIst: data.slotIst || currentSlotString,
        teamEmailSent: Boolean(data.teamEmailSent),
        visitorEmailSent: Boolean(data.visitorEmailSent),
        emailError: data.emailError,
        message: data.message || 'Your demo call is booked successfully!',
        name: demoForm.name,
        businessName: demoForm.businessName,
        industry: demoForm.industry,
        phone: demoForm.phone,
      });
      setDemoStatus('success');
      setDemoForm({ name: '', businessName: '', industry: 'Clinics', phone: '', email: '' });
      loadBookedSlots();
    } catch {
      setDemoResetSignal((n) => n + 1);
      setDemoStatus('rejected');
      setDemoError(`Booking rejected due to a connection error. Please try again or email ${BRAND.email}.`);
    }
  };

  const submitContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactTurnstile) {
      setContactStatus('rejected');
      setContactError('Security verification has not completed. Please finish the check above (or verify allowed hostnames in Cloudflare Turnstile).');
      return;
    }
    setContactError('');
    setContactStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadType: 'contact',
          name: contactForm.name,
          businessName: contactForm.businessName,
          industry: contactForm.industry,
          phone: contactForm.phone,
          email: contactForm.email,
          message: contactForm.message,
          consent: contactForm.consent,
          turnstileToken: contactTurnstile,
        }),
      });
      const data = (await response.json()) as Partial<BookingReceipt> & { error?: string };
      setContactResetSignal((n) => n + 1);
      if (!response.ok) {
        setContactStatus('rejected');
        setContactError(data.error || 'Enquiry rejected. Please check your details and try again.');
        return;
      }

      setContactReceipt({
        status: 'confirmed',
        bookingRef: data.bookingRef || 'CYR-CONFIRMED',
        leadType: 'contact',
        visitorEmail: data.visitorEmail || contactForm.email,
        notifiedInbox: data.notifiedInbox || BRAND.email,
        slotIst: null,
        teamEmailSent: Boolean(data.teamEmailSent),
        visitorEmailSent: Boolean(data.visitorEmailSent),
        emailError: data.emailError,
        message: data.message || 'Thanks! Our team will contact you within one working day.',
        name: contactForm.name,
        businessName: contactForm.businessName,
        industry: contactForm.industry,
        phone: contactForm.phone,
      });
      setContactStatus('success');
      setContactForm({
        name: '',
        businessName: '',
        industry: 'Clinics',
        phone: '',
        email: '',
        message: '',
        consent: false,
      });
    } catch {
      setContactResetSignal((n) => n + 1);
      setContactStatus('rejected');
      setContactError(`Enquiry rejected due to a connection error. Please try again or email ${BRAND.email}.`);
    }
  };

  return (
    <>
      <PageMeta
        title="Book a demo — Cyrune"
        description="Pick a 30-minute demo slot (India time) or leave your details for a call back from the Cyrune team."
        path="/book-demo"
      />

      {/* Hero (Dark) */}
      <section className="bg-[#101B36] text-[#F7F4EE] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-4">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
              Book a demo
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.1] text-balance">
              See your five Cookies <span className="font-serif-italic text-[#E9CF9F]">in 30 minutes.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-base sm:text-lg text-[#F7F4EE]/80 max-w-2xl mx-auto">
              Pick a demo time below, or leave your details if you prefer a call back from our team.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Booking + Backup Contact Form (Light) */}
      <section className="bg-[#F7F4EE] text-[#101B36] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* 1. BOOK A DEMO (MAIN ACTION) */}
          <div className="lg:col-span-7 light-card rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#101B36]/10">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0D7A6B]">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  1. Pick a demo time
                </span>
                <h2 className="text-2xl font-semibold tracking-tight">
                  30-minute live demo
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F4EE] border border-[#101B36]/12 px-3 py-1 text-xs font-medium text-[#4A556D]">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                India time (IST)
              </span>
            </div>

            {calEmbedUrl ? (
              <div className="rounded-2xl overflow-hidden border border-[#101B36]/10 bg-white">
                <iframe
                  src={calEmbedUrl}
                  title="Book a 30-minute Cyrune demo call"
                  className="w-full min-h-[600px] border-0"
                  loading="lazy"
                />
              </div>
            ) : demoStatus === 'success' && demoReceipt ? (
              <div
                role="status"
                className="rounded-2xl bg-[#2FD4BD]/10 border border-[#2FD4BD]/45 p-6 space-y-5"
              >
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2.5 text-[#0D7A6B] font-semibold text-base">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    <span>Booking Confirmed — Demo Call Scheduled</span>
                  </div>
                  <span className="rounded-full bg-[#101B36] px-3 py-1 text-xs font-semibold text-[#E9CF9F]">
                    Ref: {demoReceipt.bookingRef}
                  </span>
                </div>

                <p className="text-sm text-[#101B36] leading-relaxed">
                  {demoReceipt.message}
                </p>

                {/* Proof Details Box */}
                <div className="rounded-xl bg-white border border-[#101B36]/10 p-4 space-y-2.5 text-xs text-[#101B36]">
                  <div className="flex items-center gap-2 font-semibold text-[#101B36] pb-1 border-b border-[#101B36]/8">
                    <FileCheck2 className="w-4 h-4 text-[#0D7A6B]" aria-hidden="true" />
                    <span>Booking Proof &amp; Email Dispatch</span>
                  </div>
                  <p>
                    <strong>Scheduled slot:</strong> {demoReceipt.slotIst}
                  </p>
                  <p>
                    <strong>Name &amp; Business:</strong> {demoReceipt.name} — {demoReceipt.businessName} ({demoReceipt.industry})
                  </p>
                  <p>
                    <strong>Phone / WhatsApp:</strong> {demoReceipt.phone}
                  </p>
                  <div className="pt-1 space-y-1">
                    <p className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#0D7A6B]" aria-hidden="true" />
                      <span>
                        Confirmation email to <strong>{demoReceipt.visitorEmail}</strong>:{' '}
                        <strong className={demoReceipt.visitorEmailSent ? 'text-[#0D7A6B]' : 'text-amber-700'}>
                          {demoReceipt.visitorEmailSent ? 'Sent successfully' : 'Pending mail server'}
                        </strong>
                      </span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#0D7A6B]" aria-hidden="true" />
                      <span>
                        Form details sent to <strong>{demoReceipt.notifiedInbox}</strong>:{' '}
                        <strong className={demoReceipt.teamEmailSent ? 'text-[#0D7A6B]' : 'text-amber-700'}>
                          {demoReceipt.teamEmailSent ? 'Delivered' : 'Logged in team system'}
                        </strong>
                      </span>
                    </p>
                    {demoReceipt.emailError && (
                      <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-2 mt-1">
                        Mail server notice: {demoReceipt.emailError}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setDemoStatus('idle');
                    setDemoReceipt(null);
                  }}
                  className="text-xs font-semibold text-[#101B36] underline underline-offset-4"
                >
                  Book another time
                </button>
              </div>
            ) : (
              <form onSubmit={submitDemo} className="space-y-5">
                {/* Interactive Calendar + Flexible Clock Time Picker */}
                <DateTimePicker
                  selectedDateYmd={selectedDateYmd}
                  selectedTime24={selectedTime24}
                  bookedSlots={bookedSlots}
                  onChangeDate={setSelectedDateYmd}
                  onChangeTime={setSelectedTime24}
                />

                {/* Booking fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label htmlFor="demo-name" className="block text-xs font-semibold text-[#101B36] mb-1.5">
                      Your name *
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      required
                      maxLength={120}
                      value={demoForm.name}
                      onChange={(e) => setDemoForm({ ...demoForm, name: e.target.value })}
                      placeholder="e.g. Dr. Kavita Sharma"
                      className="w-full rounded-xl border border-[#101B36]/18 bg-[#F7F4EE]/60 px-3.5 py-2.5 text-sm text-[#101B36] focus:border-[#101B36] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="demo-business" className="block text-xs font-semibold text-[#101B36] mb-1.5">
                      Business name *
                    </label>
                    <input
                      id="demo-business"
                      type="text"
                      required
                      maxLength={160}
                      value={demoForm.businessName}
                      onChange={(e) => setDemoForm({ ...demoForm, businessName: e.target.value })}
                      placeholder="e.g. SmileCare Dental Clinic"
                      className="w-full rounded-xl border border-[#101B36]/18 bg-[#F7F4EE]/60 px-3.5 py-2.5 text-sm text-[#101B36] focus:border-[#101B36] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="demo-industry" className="block text-xs font-semibold text-[#101B36] mb-1.5">
                      Industry *
                    </label>
                    <select
                      id="demo-industry"
                      value={demoForm.industry}
                      onChange={(e) => setDemoForm({ ...demoForm, industry: e.target.value })}
                      className="w-full rounded-xl border border-[#101B36]/18 bg-[#F7F4EE]/60 px-3.5 py-2.5 text-sm text-[#101B36] focus:border-[#101B36] focus:outline-none"
                    >
                      {INDUSTRY_DROPDOWN_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="demo-phone" className="block text-xs font-semibold text-[#101B36] mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="demo-phone"
                      type="tel"
                      required
                      maxLength={40}
                      value={demoForm.phone}
                      onChange={(e) => setDemoForm({ ...demoForm, phone: e.target.value })}
                      placeholder="+91 98..."
                      className="w-full rounded-xl border border-[#101B36]/18 bg-[#F7F4EE]/60 px-3.5 py-2.5 text-sm text-[#101B36] focus:border-[#101B36] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="demo-email" className="block text-xs font-semibold text-[#101B36] mb-1.5">
                      Email (for booking confirmation proof) *
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      required
                      maxLength={160}
                      value={demoForm.email}
                      onChange={(e) => setDemoForm({ ...demoForm, email: e.target.value })}
                      placeholder="you@yourbusiness.com"
                      className="w-full rounded-xl border border-[#101B36]/18 bg-[#F7F4EE]/60 px-3.5 py-2.5 text-sm text-[#101B36] focus:border-[#101B36] focus:outline-none"
                    />
                  </div>
                </div>

                <TurnstileWidget onToken={handleDemoToken} resetSignal={demoResetSignal} />

                {demoStatus === 'rejected' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 p-3.5 text-xs text-red-900"
                  >
                    <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Booking Rejected</p>
                      <p>{demoError}</p>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={demoStatus === 'submitting' || isCurrentSlotBooked || isSelectedTimePast}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#101B36] px-6 py-3.5 text-sm font-semibold text-[#F7F4EE] hover:bg-[#1A2A52] disabled:opacity-60 transition-colors"
                >
                  {demoStatus === 'submitting'
                    ? 'Confirming booking & sending email...'
                    : isSelectedTimePast
                      ? 'Choose an upcoming time'
                      : isCurrentSlotBooked
                        ? 'Slot already booked — pick another time'
                        : `Confirm ${formatYmdDisplay(selectedDateYmd)}, ${formatTime12(selectedTime24)} IST`}
                </button>
                <p className="text-xs text-[#4A556D] text-center">
                  Your details go to <strong>{BRAND.email}</strong> and a confirmation email is sent straight to your inbox.
                </p>
              </form>
            )}
          </div>

          {/* 2. CONTACT FORM (BACKUP) */}
          <div className="lg:col-span-5 light-card rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1 pb-4 border-b border-[#101B36]/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4A556D]">
                2. Prefer a call back?
              </span>
              <h2 className="text-2xl font-semibold tracking-tight">Leave your details</h2>
              <p className="text-sm text-[#4A556D]">
                Not ready to pick a time? Send an enquiry and we will email confirmation and call you back.
              </p>
            </div>

            {contactStatus === 'success' && contactReceipt ? (
              <div
                role="status"
                className="rounded-2xl bg-[#2FD4BD]/10 border border-[#2FD4BD]/45 p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 text-[#0D7A6B] font-semibold">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    <span>Enquiry Confirmed</span>
                  </div>
                  <span className="rounded-full bg-[#101B36] px-2.5 py-0.5 text-[11px] font-semibold text-[#E9CF9F]">
                    Ref: {contactReceipt.bookingRef}
                  </span>
                </div>
                <p className="text-sm text-[#101B36] leading-relaxed">{contactReceipt.message}</p>
                <div className="rounded-xl bg-white border border-[#101B36]/10 p-3.5 space-y-1.5 text-xs text-[#101B36]">
                  <p>
                    Confirmation email to <strong>{contactReceipt.visitorEmail}</strong>:{' '}
                    <strong className={contactReceipt.visitorEmailSent ? 'text-[#0D7A6B]' : 'text-amber-700'}>
                      {contactReceipt.visitorEmailSent ? 'Sent successfully' : 'Pending mail server'}
                    </strong>
                  </p>
                  <p>
                    Details forwarded to <strong>{contactReceipt.notifiedInbox}</strong>:{' '}
                    <strong className={contactReceipt.teamEmailSent ? 'text-[#0D7A6B]' : 'text-amber-700'}>
                      {contactReceipt.teamEmailSent ? 'Delivered' : 'Logged in team system'}
                    </strong>
                  </p>
                  {contactReceipt.emailError && (
                    <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-2 mt-1">
                      Mail server notice: {contactReceipt.emailError}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setContactStatus('idle');
                    setContactReceipt(null);
                  }}
                  className="text-xs font-semibold text-[#101B36] underline underline-offset-4"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={submitContact} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#101B36] mb-1.5">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={120}
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#101B36]/18 bg-[#F7F4EE]/60 px-3.5 py-2.5 text-sm text-[#101B36] focus:border-[#101B36] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-business" className="block text-xs font-semibold text-[#101B36] mb-1.5">
                    Business name *
                  </label>
                  <input
                    id="contact-business"
                    type="text"
                    required
                    maxLength={160}
                    value={contactForm.businessName}
                    onChange={(e) => setContactForm({ ...contactForm, businessName: e.target.value })}
                    placeholder="Your business name"
                    className="w-full rounded-xl border border-[#101B36]/18 bg-[#F7F4EE]/60 px-3.5 py-2.5 text-sm text-[#101B36] focus:border-[#101B36] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-industry" className="block text-xs font-semibold text-[#101B36] mb-1.5">
                    Industry *
                  </label>
                  <select
                    id="contact-industry"
                    value={contactForm.industry}
                    onChange={(e) => setContactForm({ ...contactForm, industry: e.target.value })}
                    className="w-full rounded-xl border border-[#101B36]/18 bg-[#F7F4EE]/60 px-3.5 py-2.5 text-sm text-[#101B36] focus:border-[#101B36] focus:outline-none"
                  >
                    {INDUSTRY_DROPDOWN_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#101B36] mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    maxLength={40}
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    placeholder="+91 98..."
                    className="w-full rounded-xl border border-[#101B36]/18 bg-[#F7F4EE]/60 px-3.5 py-2.5 text-sm text-[#101B36] focus:border-[#101B36] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#101B36] mb-1.5">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={160}
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="you@yourbusiness.com"
                    className="w-full rounded-xl border border-[#101B36]/18 bg-[#F7F4EE]/60 px-3.5 py-2.5 text-sm text-[#101B36] focus:border-[#101B36] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[#101B36] mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    maxLength={2000}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Tell us briefly what kind of enquiries you receive..."
                    className="w-full rounded-xl border border-[#101B36]/18 bg-[#F7F4EE]/60 px-3.5 py-2.5 text-sm text-[#101B36] focus:border-[#101B36] focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#4A556D] cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={contactForm.consent}
                    onChange={(e) => setContactForm({ ...contactForm, consent: e.target.checked })}
                    className="mt-0.5 h-4 w-4 rounded border-[#101B36]/30 text-[#101B36]"
                  />
                  <span>I agree to be contacted by Cyrune about my enquiry.</span>
                </label>

                <TurnstileWidget onToken={handleContactToken} resetSignal={contactResetSignal} />

                {contactStatus === 'rejected' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 p-3.5 text-xs text-red-900"
                  >
                    <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Enquiry Rejected</p>
                      <p>{contactError}</p>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={contactStatus === 'submitting'}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E9CF9F] px-6 py-3.5 text-sm font-semibold text-[#101B36] hover:bg-[#F2DFB9] disabled:opacity-60 transition-colors"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  {contactStatus === 'submitting' ? 'Sending...' : 'Request a call back'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
