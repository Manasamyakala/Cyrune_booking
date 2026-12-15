import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal, TactileMotion } from '../components/MotionPrimitives';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { CookieOrb } from '../components/CookieOrb';
import { PageFlowBand } from '../components/PageFlowBand';
import { COOKIES } from '../data/cyruneData';

export const PricingPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Pricing — Cyrune"
        description="Simple monthly plans based on the Cookies you use, with full setup handled by our team and free setup for founding customers."
        path="/pricing"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-white text-[#101B36] py-12 sm:py-16 border-b border-[#101B36]/8">
        <AmbientBackdrop variant="light" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-4">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D7A6B]">
              Pricing
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-[1.08] text-balance text-[#101B36]">
              Pay only for the <span className="font-serif-italic text-[#0D7A6B]">Cookies</span> your business uses.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg text-[#4A556D] max-w-2xl mx-auto leading-relaxed">
              Every business runs differently. Start with the assistants you need today, and add more whenever you are ready.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Plan Explanation — No prices or numbers */}
      <section className="relative overflow-hidden bg-white text-[#101B36] py-12 sm:py-16">
        <AmbientBackdrop variant="light" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-8">
          <Reveal>
            <div className="light-card rounded-3xl p-7 sm:p-10 space-y-8 bg-white">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#2FD4BD]/14 px-3.5 py-1.5 text-xs font-semibold text-[#0D7A6B]">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    Founding customers
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
                    A simple monthly plan, tailored on your demo call.
                  </h2>
                  <p className="text-base text-[#4A556D] leading-relaxed">
                    Your monthly plan is based on the Cookies you use—whether you start with Nila for instant enquiry replies or bring the full team of five on board.
                  </p>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-[#F8FAFC] p-6 border border-[#101B36]/10 space-y-4">
                  <p className="text-sm font-semibold text-[#101B36]">
                    Included with every plan:
                  </p>
                  <ul className="space-y-3 text-sm text-[#4A556D]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0D7A6B] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Monthly plan based on the Cookies you use</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0D7A6B] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Complete setup done by our team</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0D7A6B] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Free setup for founding customers</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0D7A6B] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Owner approval control from Telegram</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Pick-your-Cookies visual preview */}
              <div className="pt-6 border-t border-[#101B36]/10 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4A556D]">
                  Available Cookies
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {COOKIES.map((cookie) => (
                    <TactileMotion key={cookie.id} className="h-full">
                      <Link
                        to={`/cookies#${cookie.id}`}
                        className="group relative overflow-hidden rounded-2xl bg-[#F8FAFC] p-4 space-y-2 h-full block"
                        style={{
                          border: `1px solid ${cookie.color}55`,
                          boxShadow: `0 10px 26px -18px ${cookie.color}55`,
                        }}
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-1"
                          style={{ backgroundColor: cookie.color }}
                        />
                        <div className="flex items-center gap-2.5 pt-0.5">
                          <span
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg"
                            style={{ backgroundColor: `${cookie.color}24` }}
                          >
                            <CookieOrb color={cookie.color} size="xs" pulse={false} />
                          </span>
                          <span className="font-semibold text-sm text-[#101B36]">{cookie.name}</span>
                        </div>
                        <p
                          className="text-xs font-semibold"
                          style={{ color: cookie.onLightText }}
                        >
                          {cookie.job}
                        </p>
                      </Link>
                    </TactileMotion>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-[#4A556D]">
                  We share a clear quote after understanding your daily message volume on the call.
                </p>
                <Link
                  to="/book-demo"
                  className="cta-shimmer inline-flex items-center justify-center gap-2 rounded-full bg-[#101B36] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#1A2A52] transition-colors shrink-0"
                >
                  Book a demo to get a quote
                  <ArrowRight className="w-4 h-4 text-[#E9CF9F]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* 3-step getting started strip — adds clarity with zero prices/numbers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <TactileMotion>
              <div className="light-card rounded-2xl p-6 space-y-2 h-full bg-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0D7A6B]">
                  Step 1 · Demo call
                </p>
                <h3 className="text-lg font-semibold text-[#101B36]">Pick the Cookies you need</h3>
                <p className="text-sm text-[#4A556D] leading-relaxed">
                  Start small with Nila and Ori or activate all five assistants based on how customers reach you today.
                </p>
              </div>
            </TactileMotion>
            <TactileMotion>
              <div className="light-card rounded-2xl p-6 space-y-2 h-full bg-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0D7A6B]">
                  Step 2 · Done-for-you setup
                </p>
                <h3 className="text-lg font-semibold text-[#101B36]">Zero technical effort</h3>
                <p className="text-sm text-[#4A556D] leading-relaxed">
                  Our team configures your calendar hours, business rules, and reply style—free setup for founding customers.
                </p>
              </div>
            </TactileMotion>
            <TactileMotion>
              <div className="light-card rounded-2xl p-6 space-y-2 h-full bg-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0D7A6B]">
                  Step 3 · Telegram control
                </p>
                <h3 className="text-lg font-semibold text-[#101B36]">Pause or expand anytime</h3>
                <p className="text-sm text-[#4A556D] leading-relaxed">
                  Add or pause Cookies as your business volume changes, while staying one tap away on Telegram.
                </p>
              </div>
            </TactileMotion>
          </div>
        </div>
      </section>

      <PageFlowBand currentPath="/pricing" />
    </>
  );
};
