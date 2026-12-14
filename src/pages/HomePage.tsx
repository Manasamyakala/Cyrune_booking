import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal, FloatContainer, TactileMotion } from '../components/MotionPrimitives';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { PhoneMockup } from '../components/PhoneMockup';
import { CookieOrb } from '../components/CookieOrb';
import { CookieConstellation } from '../components/CookieConstellation';
import { AnimatedFlow } from '../components/AnimatedFlow';
import { ControlMockup } from '../components/ControlMockup';
import { BRAND, COOKIES, INDUSTRIES } from '../data/cyruneData';

export const HomePage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Cyrune — AI assistants that never miss a customer"
        description="A team of five AI assistants that reply to every customer enquiry within about a minute, book appointments and follow up, while you stay in control from your phone."
        path="/"
        includeOrgSchema
      />

      {/* 1. HERO (Dark Navy Abyss) */}
      <section className="relative overflow-hidden abyss-section text-[#F7F4EE] pt-10 pb-14 sm:pt-14 sm:pb-20">
        <AmbientBackdrop variant="dark" />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#F7F4EE]/15 bg-[#172548]/80 px-4 py-1.5 text-xs font-medium text-[#E9CF9F]">
                  <span className="flex items-center gap-1.5" aria-hidden="true">
                    {COOKIES.map((c) => (
                      <span
                        key={c.id}
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: c.color }}
                      />
                    ))}
                  </span>
                  Five AI assistants, always on
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-semibold tracking-[-0.03em] leading-[1.06] text-balance">
                  Never miss <span className="font-serif-italic text-[#E9CF9F]">another</span> customer.
                </h1>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="text-lg sm:text-xl text-[#F7F4EE]/80 leading-relaxed max-w-xl">
                  Five AI assistants reply to every enquiry within about a minute, book appointments and follow up—while you stay in control from your phone.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                  <Link
                    to="/book-demo"
                    className="group cta-shimmer inline-flex items-center justify-center gap-2 rounded-full bg-[#E9CF9F] px-7 py-3.5 text-base font-semibold text-[#101B36] hover:bg-[#F2DFB9] transition-all hover:-translate-y-0.5 shadow-sm"
                  >
                    Book a demo
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/how-it-works"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F7F4EE]/20 bg-[#172548]/40 px-6 py-3.5 text-base font-medium text-[#F7F4EE] hover:bg-[#F7F4EE]/10 hover:border-[#F7F4EE]/35 transition-all"
                  >
                    See how it works
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.12}>
                <FloatContainer>
                  <PhoneMockup />
                </FloatContainer>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM (Black Velvet) */}
      <section className="relative overflow-hidden warm-canvas-section text-[#F7F4EE] py-14 sm:py-18">
        <AmbientBackdrop variant="light" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
                  Why fast replies matter
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.1] text-balance text-white">
                  Customers buy from whoever <span className="font-serif-italic text-[#E9CF9F]">replies first.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-lg text-[#BDBDBD] leading-relaxed max-w-xl">
                  When you are with a patient, on a site visit, or closed for the night, messages wait. By morning, that customer has already booked somewhere else.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div className="rounded-2xl bg-[#0B1020]/90 border border-[#F7F4EE]/12 p-4 space-y-1">
                    <p className="text-xs font-semibold text-[#2FD4BD]">About 1 minute</p>
                    <p className="text-xs text-[#BDBDBD] leading-relaxed">Warm replies go out day and night without delay.</p>
                  </div>
                  <div className="rounded-2xl bg-[#0B1020]/90 border border-[#F7F4EE]/12 p-4 space-y-1">
                    <p className="text-xs font-semibold text-[#2FD4BD]">Zero guesswork</p>
                    <p className="text-xs text-[#BDBDBD] leading-relaxed">Important replies wait for your one-tap Telegram approval.</p>
                  </div>
                  <div className="rounded-2xl bg-[#0B1020]/90 border border-[#F7F4EE]/12 p-4 space-y-1">
                    <p className="text-xs font-semibold text-[#2FD4BD]">Every channel</p>
                    <p className="text-xs text-[#BDBDBD] leading-relaxed">Bookings, follow-ups, and reminders stay in one calm flow.</p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.12}>
                <div className="light-card rounded-3xl p-8 space-y-4">
                  <p className="text-lg text-[#F7F4EE] font-medium leading-relaxed">
                    {BRAND.hbrStat.text}
                  </p>
                  <p className="text-xs font-medium text-[#E9CF9F]/85">
                    Harvard Business Review (2011)
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MEET THE COOKIES (Dark Navy Abyss) */}
      <section className="relative overflow-hidden abyss-section text-[#F7F4EE] py-14 sm:py-18">
        <AmbientBackdrop variant="dark" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8 space-y-9">
          <div className="max-w-2xl space-y-4">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
                Meet the Cookies
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.1] text-balance">
                Five focused assistants, <span className="font-serif-italic text-[#E9CF9F]">one calm team.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base sm:text-lg text-[#F7F4EE]/75 leading-relaxed">
                Each Cookie handles one clear job for your business—from the first reply to daily owner summaries.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {COOKIES.map((cookie, idx) => (
              <Reveal key={cookie.id} delay={idx * 0.05} className="h-full">
                <TactileMotion className="h-full">
                  <Link
                    to={`/cookies#${cookie.id}`}
                    className="group relative overflow-hidden navy-card flex flex-col justify-between h-full rounded-2xl p-6 transition-all duration-300"
                  style={{
                    borderColor: `${cookie.color}42`,
                    boxShadow: `0 18px 40px -24px ${cookie.color}66`,
                  }}
                >
                  {/* Signature Cookie top strip & ambient radial glow */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1"
                    style={{ background: `linear-gradient(90deg, ${cookie.color}, ${cookie.color}40)` }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-40"
                    style={{ backgroundColor: cookie.color }}
                  />

                  <div className="relative space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border"
                        style={{
                          backgroundColor: cookie.onDarkTint,
                          borderColor: `${cookie.color}45`,
                        }}
                      >
                        <CookieOrb color={cookie.color} size="md" />
                      </span>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold border"
                        style={{
                          backgroundColor: cookie.onDarkTint,
                          borderColor: `${cookie.color}40`,
                          color: cookie.color,
                        }}
                      >
                        {cookie.job}
                      </span>
                    </div>
                    <h3 className="text-2xl font-semibold tracking-tight text-[#F7F4EE]">
                      {cookie.name}
                    </h3>
                    <p className="text-sm text-[#F7F4EE]/78 leading-relaxed">{cookie.oneLine}</p>
                  </div>

                  <span
                    className="relative mt-6 inline-flex items-center gap-1.5 text-xs font-semibold transition-transform group-hover:translate-x-1"
                    style={{ color: cookie.color }}
                  >
                    See {cookie.name} in action
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
                </TactileMotion>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Constellation Explanation Band (Dala-inspired) */}
      <CookieConstellation compact />

      {/* 4. HOW IT WORKS (Black Velvet) */}
      <section className="relative overflow-hidden warm-canvas-section text-[#F7F4EE] py-14 sm:py-18">
        <AmbientBackdrop variant="light" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8 space-y-9">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-4">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
                  How it works
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.1] text-balance text-white">
                  Message in, <span className="font-serif-italic text-[#E9CF9F]">one tap</span> out.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#E9CF9F] hover:text-[#F2DFB9]"
              >
                Explore the full message journey
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <AnimatedFlow theme="dark" />
          </Reveal>
        </div>
      </section>

      {/* 5. OWNER STAYS IN CONTROL (Dark Navy Abyss) */}
      <section className="relative overflow-hidden abyss-section text-[#F7F4EE] py-14 sm:py-18">
        <AmbientBackdrop variant="dark" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
                  Owner stays in control
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.1] text-balance">
                  Nothing risky leaves without <span className="font-serif-italic text-[#E9CF9F]">your tap.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-base sm:text-lg text-[#F7F4EE]/75 leading-relaxed">
                  Your Cookies do the heavy lifting, and you hold the final say right from Telegram on your phone.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <ul className="space-y-3 pt-2 text-sm sm:text-base text-[#F7F4EE]/90">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#2FD4BD] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold">Approve</strong> — send the drafted reply in one tap.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#E9CF9F] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold">Edit</strong> — adjust a detail or price before it goes out.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#9D90F2] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold">Take over</strong> — step into the chat yourself anytime.
                    </span>
                  </li>
                </ul>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.12}>
                <ControlMockup />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INDUSTRIES (Black Velvet) */}
      <section className="relative overflow-hidden warm-canvas-section text-[#F7F4EE] py-14 sm:py-18">
        <AmbientBackdrop variant="light" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-4">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
                  Industries
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.1] text-balance text-white">
                  Built for <span className="font-serif-italic text-[#E9CF9F]">growing</span> local businesses.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <Link
                to="/industries"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#E9CF9F] hover:text-[#F2DFB9]"
              >
                See examples by industry
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INDUSTRIES.map((industry, idx) => {
              const cookie = COOKIES.find((c) => c.id === industry.leadCookie) || COOKIES[0];
              return (
                <Reveal key={industry.id} delay={idx * 0.04} className="h-full">
                  <TactileMotion className="h-full">
                    <div className="light-card rounded-2xl p-6 h-full flex flex-col justify-between space-y-4">
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-semibold text-[#F7F4EE]">{industry.name}</h3>
                          <CookieOrb color={cookie.color} size="xs" pulse={false} />
                        </div>
                        <p className="text-sm text-[#BDBDBD] leading-relaxed">{industry.example}</p>
                      </div>
                    </div>
                  </TactileMotion>
                </Reveal>
              );
            })}
            <Reveal delay={0.28} className="h-full">
              <TactileMotion className="h-full">
                <Link
                  to="/book-demo"
                  className="rounded-2xl border border-dashed border-[#E9CF9F]/35 bg-[#080D1C]/80 p-6 h-full flex flex-col justify-between hover:border-[#E9CF9F]/70 transition-colors"
                >
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-[#F7F4EE]">Your business too</h3>
                    <p className="text-sm text-[#BDBDBD]">
                      If customers message you before buying, Cyrune fits right in.
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E9CF9F]">
                    Book a demo
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </Link>
              </TactileMotion>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. FOUNDING CUSTOMERS (Dark Navy Abyss) */}
      <section className="relative overflow-hidden bg-[#03050C] text-[#F7F4EE] py-14 sm:py-18">
        <AmbientBackdrop variant="dark" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="rounded-3xl border border-[#F7F4EE]/12 bg-[#080D1C] p-8 sm:p-11 lg:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.75)]">
              <div className="space-y-5 max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E9CF9F]/15 px-4 py-1.5 text-xs font-semibold text-[#E9CF9F]">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  Founding customers
                </span>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.1]">
                  Free setup for our <span className="font-serif-italic text-[#E9CF9F]">first businesses.</span>
                </h2>
                <p className="text-base sm:text-lg text-[#F7F4EE]/80 leading-relaxed">
                  Our team configures your Cookies, connects your calendar, and walks you through your first week—at zero setup cost for founding customers.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E9CF9F]/60 bg-[#03050C]/70 px-7 py-4 text-base font-semibold text-[#E9CF9F] hover:bg-[#E9CF9F] hover:text-[#101B36] transition-colors"
                >
                  See how plans work
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. FINAL CALL TO ACTION (Black Velvet) */}
      <section className="relative overflow-hidden warm-canvas-section text-[#F7F4EE] py-14 sm:py-18">
        <AmbientBackdrop variant="light" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-6">
          <Reveal>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.12] text-balance text-white">
              Every missed message is a customer who buys <span className="font-serif-italic text-[#E9CF9F]">somewhere else.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-base sm:text-lg text-[#BDBDBD] max-w-xl mx-auto">
              Book a 30-minute demo with our team and see your five Cookies answer live enquiries in about a minute.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="pt-2">
              <Link
                to="/book-demo"
                className="cta-shimmer inline-flex items-center gap-2 rounded-full bg-[#E9CF9F] px-8 py-4 text-base font-semibold text-[#101B36] hover:bg-[#F2DFB9] transition-colors shadow-sm"
              >
                Book a demo
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
