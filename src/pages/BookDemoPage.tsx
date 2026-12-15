import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  Send,
  Mail,
  FileCheck2,
  ArrowRight,
  Phone,
  Sparkles,
  MessageSquare,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/MotionPrimitives';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { CookieOrb } from '../components/CookieOrb';
import { CookieOrbitCard } from '../components/CookieOrbitCard';
import { PageFlowBand } from '../components/PageFlowBand';
import {
  DEMO_HOURS_SLOTS_24,
  DateTimePicker,
  formatSlotLabel,
  formatTime12,
  formatYmdDisplay,
  getNowInIst,
  isTimeInPastForDate,
} from '../components/DateTimePicker';
import { BRAND, COOKIES, INDUSTRY_DROPDOWN_OPTIONS } from '../data/cyruneData';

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

  const currentSlotString = formatSlotLabel(selectedDateYmd, selectedTime24);
  const isCurrentSlotBooked = bookedSlots.includes(currentSlotString);
  const isSelectedTimePast = isTimeInPastForDate(selectedDateYmd, selectedTime24);

  const submitDemo = async (e: React.FormEvent) => {
    e.preventDefault();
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
        }),
      });
      const data = (await response.json()) as Partial<BookingReceipt> & { error?: string };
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
      setDemoStatus('rejected');
      setDemoError(`Booking rejected due to a connection error. Please try again or email ${BRAND.email}.`);
    }
  };

  const submitContact = async (e: React.FormEvent) => {
    e.preventDefault();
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
        }),
      });
      const data = (await response.json()) as Partial<BookingReceipt> & { error?: string };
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

      {/* Hero */}
      <section className="relative overflow-hidden abyss-section text-[#F7F4EE] py-8 sm:py-11 border-b border-[#F7F4EE]/10">
        <AmbientBackdrop variant="dark" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-8 text-center space-y-3">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F7F4EE]/15 bg-[#172957] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
              <span className="flex items-center gap-1" aria-hidden="true">
                {COOKIES.map((c) => (
                  <span key={c.id} className="h-2 w-2 rounded-full" style={{ backgroundColor: c.color }} />
                ))}
              </span>
              Book a demo
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-balance text-white">
              See your five Cookies <span className="font-serif-italic text-[#E9CF9F]">in 30 minutes.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-base sm:text-lg text-[#C5D3EE] max-w-2xl mx-auto">
              Pick a demo time below, or leave your details if you prefer a call back from our team.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Booking + Backup Contact Form (Complete Royal Blue) */}
      <section className="relative overflow-hidden booking-vivid-bg text-[#F7F4EE] py-8 sm:py-12">
        {/* Animated colourful aurora blobs & subtle rings filling left/right edges */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="animate-aurora absolute -top-20 -left-24 h-[380px] w-[380px] rounded-full opacity-35 blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(233, 207, 159, 0.25) 0%, rgba(229, 155, 230, 0.16) 55%, transparent 75%)',
            }}
          />
          <div
            className="animate-aurora-reverse absolute top-1/3 -right-24 h-[420px] w-[420px] rounded-full opacity-35 blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(47, 212, 189, 0.28) 0%, rgba(98, 182, 234, 0.22) 52%, transparent 75%)',
            }}
          />
          <div
            className="animate-aurora absolute -bottom-24 left-1/3 h-[340px] w-[340px] rounded-full opacity-25 blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(157, 144, 242, 0.26) 0%, rgba(98, 182, 234, 0.18) 55%, transparent 75%)',
            }}
          />
          {/* Subtle decorative rings near outer desktop edges */}
          <div className="hidden xl:block orbit-spin absolute top-24 -left-28 h-72 w-72 rounded-full border border-dashed border-[#F7F4EE]/12" />
          <div className="hidden xl:block orbit-counter-spin absolute bottom-20 -right-28 h-80 w-80 rounded-full border border-dashed border-[#2FD4BD]/18" />
        </div>

        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* 1. BOOK A DEMO (MAIN ACTION) */}
          <Reveal className="lg:col-span-7">
            <div className="relative overflow-hidden navy-card rounded-3xl p-6 sm:p-8 space-y-6">
              <span aria-hidden="true" className="cookie-spectrum-bar absolute inset-x-0 top-0 h-1.5" />
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F7F4EE]/12">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2FD4BD]">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  1. Pick a demo time
                </span>
                <h2 className="text-2xl font-semibold tracking-tight text-white">
                  30-minute live demo
                </h2>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0E1C3D] border border-[#F7F4EE]/15 px-3.5 py-1.5 text-xs font-medium text-[#F7F4EE]">
                <span className="h-2 w-2 rounded-full bg-[#2FD4BD] animate-pulse" aria-hidden="true" />
                <Clock className="w-3.5 h-3.5 text-[#E9CF9F]" aria-hidden="true" />
                India time (IST)
              </span>
            </div>

            {calEmbedUrl ? (
              <div className="rounded-2xl overflow-hidden border border-[#F7F4EE]/14 bg-[#0E1C3D]">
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
                  <div className="flex items-center gap-2.5 text-[#2FD4BD] font-semibold text-base">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    <span>Booking Confirmed — Demo Call Scheduled</span>
                  </div>
                  <span className="rounded-full bg-[#0E1C3D] border border-[#E9CF9F]/30 px-3 py-1 text-xs font-semibold text-[#E9CF9F]">
                    Ref: {demoReceipt.bookingRef}
                  </span>
                </div>

                <p className="text-sm text-[#F7F4EE] leading-relaxed">
                  {demoReceipt.message}
                </p>

                {/* Proof Details Box */}
                <div className="rounded-xl bg-[#0E1C3D] border border-[#F7F4EE]/14 p-4 space-y-2.5 text-xs text-[#F7F4EE]">
                  <div className="flex items-center gap-2 font-semibold text-white pb-1 border-b border-[#F7F4EE]/10">
                    <FileCheck2 className="w-4 h-4 text-[#2FD4BD]" aria-hidden="true" />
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
                      <Mail className="w-3.5 h-3.5 text-[#2FD4BD]" aria-hidden="true" />
                      <span>
                        Confirmation email to <strong>{demoReceipt.visitorEmail}</strong>:{' '}
                        <strong className={demoReceipt.visitorEmailSent ? 'text-[#2FD4BD]' : 'text-amber-300'}>
                          {demoReceipt.visitorEmailSent ? 'Sent successfully' : 'Pending mail server'}
                        </strong>
                      </span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#2FD4BD]" aria-hidden="true" />
                      <span>
                        Form details sent to <strong>{demoReceipt.notifiedInbox}</strong>:{' '}
                        <strong className={demoReceipt.teamEmailSent ? 'text-[#2FD4BD]' : 'text-amber-300'}>
                          {demoReceipt.teamEmailSent ? 'Delivered' : 'Logged in team system'}
                        </strong>
                      </span>
                    </p>
                    {demoReceipt.emailError && (
                      <p className="text-[11px] text-amber-200 bg-amber-950/60 border border-amber-400/40 rounded-lg p-2 mt-1">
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
                  className="text-xs font-semibold text-[#E9CF9F] underline underline-offset-4"
                >
                  Book another time
                </button>

                {/* Post-booking engaging guide so no dead space remains */}
                <div className="pt-4 border-t border-[#F7F4EE]/12 space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E9CF9F]">
                      <Sparkles className="w-3.5 h-3.5 text-[#2FD4BD]" aria-hidden="true" />
                      <span>What happens on your 30-minute demo</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="rounded-xl bg-[#0E1C3D] border border-[#F7F4EE]/12 p-3.5 space-y-1">
                        <span className="text-[11px] font-semibold text-[#2FD4BD]">1. Live fit check</span>
                        <p className="text-xs text-white font-medium">Tailored to {demoReceipt.industry}</p>
                        <p className="text-[11px] text-[#C5D3EE] leading-relaxed">
                          See how your enquiries and bookings look inside {demoReceipt.businessName}.
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#0E1C3D] border border-[#F7F4EE]/12 p-3.5 space-y-1">
                        <span className="text-[11px] font-semibold text-[#2FD4BD]">2. Telegram control</span>
                        <p className="text-xs text-white font-medium">Approve, Edit, Take over</p>
                        <p className="text-[11px] text-[#C5D3EE] leading-relaxed">
                          Test tapping through real customer message drafts straight from your phone.
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#0E1C3D] border border-[#F7F4EE]/12 p-3.5 space-y-1">
                        <span className="text-[11px] font-semibold text-[#2FD4BD]">3. Founding setup</span>
                        <p className="text-xs text-white font-medium">Zero setup cost</p>
                        <p className="text-[11px] text-[#C5D3EE] leading-relaxed">
                          Our team connects your channels and calendar so you launch smoothly.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#0E1C3D] border border-[#F7F4EE]/14 text-[#F7F4EE] p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-semibold text-[#E9CF9F]">
                        Meet your five Cookies before the call
                      </span>
                      <Link
                        to="/cookies"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F7F4EE] hover:text-[#E9CF9F] transition-colors"
                      >
                        Explore all five
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {COOKIES.map((cookie) => (
                        <Link
                          key={cookie.name}
                          to={`/cookies#${cookie.id}`}
                          className="rounded-xl px-2.5 py-2 flex items-center gap-2 border transition-transform hover:-translate-y-0.5"
                          style={{
                            backgroundColor: cookie.onDarkTint,
                            borderColor: `${cookie.color}4A`,
                          }}
                        >
                          <CookieOrb color={cookie.color} size="xs" pulse={false} />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-white truncate">{cookie.name}</p>
                            <p className="text-[10px] truncate font-medium" style={{ color: cookie.color }}>
                              {cookie.job}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#C5D3EE] pt-1">
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#E9CF9F]" aria-hidden="true" />
                      Need to reschedule? Call{' '}
                      <a href={BRAND.phoneHref} className="font-semibold text-[#E9CF9F] hover:underline">
                        {BRAND.phone}
                      </a>
                    </span>
                    <Link
                      to="/how-it-works"
                      className="inline-flex items-center gap-1 font-semibold text-[#E9CF9F] hover:underline"
                    >
                      See how replies are approved
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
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
                    <label htmlFor="demo-name" className="block text-xs font-semibold text-[#F7F4EE] mb-1.5">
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
                      className="w-full rounded-xl border border-[#F7F4EE]/18 bg-[#0E1C3D] px-3.5 py-2.5 text-sm text-white placeholder-[#C5D3EE]/50 focus:border-[#E9CF9F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="demo-business" className="block text-xs font-semibold text-[#F7F4EE] mb-1.5">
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
                      className="w-full rounded-xl border border-[#F7F4EE]/18 bg-[#0E1C3D] px-3.5 py-2.5 text-sm text-white placeholder-[#C5D3EE]/50 focus:border-[#E9CF9F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="demo-industry" className="block text-xs font-semibold text-[#F7F4EE] mb-1.5">
                      Industry *
                    </label>
                    <select
                      id="demo-industry"
                      value={demoForm.industry}
                      onChange={(e) => setDemoForm({ ...demoForm, industry: e.target.value })}
                      className="w-full rounded-xl border border-[#F7F4EE]/18 bg-[#0E1C3D] px-3.5 py-2.5 text-sm text-white [color-scheme:dark] focus:border-[#E9CF9F] focus:outline-none"
                    >
                      {INDUSTRY_DROPDOWN_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="demo-phone" className="block text-xs font-semibold text-[#F7F4EE] mb-1.5">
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
                      className="w-full rounded-xl border border-[#F7F4EE]/18 bg-[#0E1C3D] px-3.5 py-2.5 text-sm text-white placeholder-[#C5D3EE]/50 focus:border-[#E9CF9F] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="demo-email" className="block text-xs font-semibold text-[#F7F4EE] mb-1.5">
                      Email *
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      required
                      maxLength={160}
                      value={demoForm.email}
                      onChange={(e) => setDemoForm({ ...demoForm, email: e.target.value })}
                      placeholder="you@yourbusiness.com"
                      className="w-full rounded-xl border border-[#F7F4EE]/18 bg-[#0E1C3D] px-3.5 py-2.5 text-sm text-white placeholder-[#C5D3EE]/50 focus:border-[#E9CF9F] focus:outline-none"
                    />
                  </div>
                </div>

                {demoStatus === 'rejected' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl bg-red-950/60 border border-red-400/40 p-3.5 text-xs text-red-200"
                  >
                    <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Booking Rejected</p>
                      <p>{demoError}</p>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={demoStatus === 'submitting' || isCurrentSlotBooked || isSelectedTimePast}
                  className="cta-shimmer w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E9CF9F] px-6 py-3.5 text-sm font-semibold text-[#101B36] hover:bg-[#F2DFB9] disabled:opacity-60 transition-colors"
                >
                  {demoStatus === 'submitting'
                    ? 'Confirming booking & sending email...'
                    : isSelectedTimePast
                      ? 'Choose an upcoming time'
                      : isCurrentSlotBooked
                        ? 'Slot already booked — pick another time'
                        : `Confirm ${formatYmdDisplay(selectedDateYmd)}, ${formatTime12(selectedTime24)} IST`}
                </button>
                <p className="text-xs text-[#C5D3EE] text-center">
                  Your details go to <strong className="text-white">{BRAND.email}</strong> and a confirmation email is sent straight to your inbox.
                </p>

                {/* Compact walkthrough highlights at bottom of demo card to balance right column */}
                <div className="pt-4 border-t border-[#F7F4EE]/12 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="rounded-xl bg-[#0E1C3D] border border-[#F7F4EE]/12 px-3 py-2.5">
                    <p className="font-semibold text-white">Live walkthrough</p>
                    <p className="text-[11px] text-[#C5D3EE]">Tailored to your business messages</p>
                  </div>
                  <div className="rounded-xl bg-[#0E1C3D] border border-[#F7F4EE]/12 px-3 py-2.5">
                    <p className="font-semibold text-white">Telegram preview</p>
                    <p className="text-[11px] text-[#C5D3EE]">Try Approve, Edit &amp; Take over</p>
                  </div>
                  <div className="rounded-xl bg-[#0E1C3D] border border-[#F7F4EE]/12 px-3 py-2.5">
                    <p className="font-semibold text-white">Free founding setup</p>
                    <p className="text-[11px] text-[#C5D3EE]">Calendar &amp; channels connected for you</p>
                  </div>
                </div>
              </form>
            )}
            </div>
          </Reveal>

          {/* 2. RIGHT COLUMN: CONTACT FORM + ROTATING COOKIE ORBIT */}
          <Reveal delay={0.08} className="lg:col-span-5 space-y-6">
            <div className="relative overflow-hidden navy-card rounded-3xl p-6 sm:p-7 space-y-5">
              <span aria-hidden="true" className="cookie-spectrum-bar absolute inset-x-0 top-0 h-1.5" />
            <div className="space-y-1 pb-4 border-b border-[#F7F4EE]/12">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#E9CF9F]">
                2. Prefer a call back?
              </span>
              <h2 className="text-2xl font-semibold tracking-tight text-white">Leave your details</h2>
              <p className="text-sm text-[#C5D3EE]">
                Not ready to pick a time? Send an enquiry and we will email confirmation and call you back.
              </p>
            </div>

            {contactStatus === 'success' && contactReceipt ? (
              <div
                role="status"
                className="rounded-2xl bg-[#2FD4BD]/10 border border-[#2FD4BD]/45 p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 text-[#2FD4BD] font-semibold">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    <span>Enquiry Confirmed</span>
                  </div>
                  <span className="rounded-full bg-[#0E1C3D] border border-[#E9CF9F]/30 px-2.5 py-0.5 text-[11px] font-semibold text-[#E9CF9F]">
                    Ref: {contactReceipt.bookingRef}
                  </span>
                </div>
                <p className="text-sm text-[#F7F4EE] leading-relaxed">{contactReceipt.message}</p>
                <div className="rounded-xl bg-[#0E1C3D] border border-[#F7F4EE]/14 p-3.5 space-y-1.5 text-xs text-[#F7F4EE]">
                  <p>
                    Confirmation email to <strong>{contactReceipt.visitorEmail}</strong>:{' '}
                    <strong className={contactReceipt.visitorEmailSent ? 'text-[#2FD4BD]' : 'text-amber-300'}>
                      {contactReceipt.visitorEmailSent ? 'Sent successfully' : 'Pending mail server'}
                    </strong>
                  </p>
                  <p>
                    Details forwarded to <strong>{contactReceipt.notifiedInbox}</strong>:{' '}
                    <strong className={contactReceipt.teamEmailSent ? 'text-[#2FD4BD]' : 'text-amber-300'}>
                      {contactReceipt.teamEmailSent ? 'Delivered' : 'Logged in team system'}
                    </strong>
                  </p>
                  {contactReceipt.emailError && (
                    <p className="text-[11px] text-amber-200 bg-amber-950/60 border border-amber-400/40 rounded-lg p-2 mt-1">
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
                  className="text-xs font-semibold text-[#E9CF9F] underline underline-offset-4"
                >
                  Send another message
                </button>

                {/* Post-enquiry next steps so no dead space remains */}
                <div className="pt-4 border-t border-[#F7F4EE]/12 space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E9CF9F]">
                      <MessageSquare className="w-3.5 h-3.5 text-[#2FD4BD]" aria-hidden="true" />
                      <span>Before we call you back</span>
                    </div>
                    <ul className="space-y-2 text-xs text-[#F7F4EE]">
                      <li className="rounded-xl bg-[#0E1C3D] border border-[#F7F4EE]/12 px-3.5 py-2.5 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2FD4BD] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>Our team reviews what enquiries {contactReceipt.businessName} handles daily.</span>
                      </li>
                      <li className="rounded-xl bg-[#0E1C3D] border border-[#F7F4EE]/12 px-3.5 py-2.5 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2FD4BD] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>We reach out on <strong>{contactReceipt.phone}</strong> within one working day.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-xl bg-[#0E1C3D] border border-[#F7F4EE]/14 text-[#F7F4EE] p-4 space-y-2.5">
                    <p className="text-xs font-semibold text-[#E9CF9F]">Helpful pages while you wait</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <Link
                        to="/cookies"
                        className="inline-flex items-center justify-between rounded-lg bg-[#152854] border border-[#F7F4EE]/12 px-3 py-2 hover:border-[#E9CF9F]/40 transition-colors"
                      >
                        <span>Meet the 5 Cookies</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#E9CF9F]" aria-hidden="true" />
                      </Link>
                      <Link
                        to="/how-it-works"
                        className="inline-flex items-center justify-between rounded-lg bg-[#152854] border border-[#F7F4EE]/12 px-3 py-2 hover:border-[#E9CF9F]/40 transition-colors"
                      >
                        <span>How approval works</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#E9CF9F]" aria-hidden="true" />
                      </Link>
                    </div>
                    <p className="text-[11px] text-[#C5D3EE] pt-1 flex items-center gap-1.5">
                      <Phone className="w-3 h-3 text-[#E9CF9F]" aria-hidden="true" />
                      Prefer calling now? Reach{' '}
                      <a href={BRAND.phoneHref} className="font-semibold text-[#E9CF9F] hover:underline">
                        {BRAND.phone}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={submitContact} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#F7F4EE] mb-1.5">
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
                    className="w-full rounded-xl border border-[#F7F4EE]/18 bg-[#0E1C3D] px-3.5 py-2.5 text-sm text-white placeholder-[#C5D3EE]/50 focus:border-[#E9CF9F] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-business" className="block text-xs font-semibold text-[#F7F4EE] mb-1.5">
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
                    className="w-full rounded-xl border border-[#F7F4EE]/18 bg-[#0E1C3D] px-3.5 py-2.5 text-sm text-white placeholder-[#C5D3EE]/50 focus:border-[#E9CF9F] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-industry" className="block text-xs font-semibold text-[#F7F4EE] mb-1.5">
                    Industry *
                  </label>
                  <select
                    id="contact-industry"
                    value={contactForm.industry}
                    onChange={(e) => setContactForm({ ...contactForm, industry: e.target.value })}
                    className="w-full rounded-xl border border-[#F7F4EE]/18 bg-[#0E1C3D] px-3.5 py-2.5 text-sm text-white [color-scheme:dark] focus:border-[#E9CF9F] focus:outline-none"
                  >
                    {INDUSTRY_DROPDOWN_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#F7F4EE] mb-1.5">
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
                    className="w-full rounded-xl border border-[#F7F4EE]/18 bg-[#0E1C3D] px-3.5 py-2.5 text-sm text-white placeholder-[#C5D3EE]/50 focus:border-[#E9CF9F] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#F7F4EE] mb-1.5">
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
                    className="w-full rounded-xl border border-[#F7F4EE]/18 bg-[#0E1C3D] px-3.5 py-2.5 text-sm text-white placeholder-[#C5D3EE]/50 focus:border-[#E9CF9F] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[#F7F4EE] mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    maxLength={2000}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Tell us briefly what kind of enquiries you receive..."
                    className="w-full rounded-xl border border-[#F7F4EE]/18 bg-[#0E1C3D] px-3.5 py-2.5 text-sm text-white placeholder-[#C5D3EE]/50 focus:border-[#E9CF9F] focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#C5D3EE] cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={contactForm.consent}
                    onChange={(e) => setContactForm({ ...contactForm, consent: e.target.checked })}
                    className="mt-0.5 h-4 w-4 rounded border-[#F7F4EE]/30 accent-[#E9CF9F]"
                  />
                  <span>I agree to be contacted by Cyrune about my enquiry.</span>
                </label>

                {contactStatus === 'rejected' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl bg-red-950/60 border border-red-400/40 p-3.5 text-xs text-red-200"
                  >
                    <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Enquiry Rejected</p>
                      <p>{contactError}</p>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={contactStatus === 'submitting'}
                  className="cta-shimmer w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E9CF9F] px-6 py-3.5 text-sm font-semibold text-[#101B36] hover:bg-[#F2DFB9] disabled:opacity-60 transition-colors"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  {contactStatus === 'submitting' ? 'Sending...' : 'Request a call back'}
                </button>
              </form>
            )}
            </div>

            <CookieOrbitCard />
          </Reveal>
        </div>
      </section>

      <PageFlowBand currentPath="/book-demo" />
    </>
  );
};
