import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal, FloatContainer } from '../components/MotionPrimitives';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { AnimatedFlow } from '../components/AnimatedFlow';
import { ControlMockup } from '../components/ControlMockup';
import { CookieOrb } from '../components/CookieOrb';
import { PageFlowBand } from '../components/PageFlowBand';
import { COOKIES, HOW_IT_WORKS_FAQ } from '../data/cyruneData';

function renderHighlightedFaqAnswer(answer: string): React.ReactNode {
  const parts = answer.split(/\b(Nila|Ori|Milo|Luma|Tavi)\b/g);
  return parts.map((part, i) => {
    const cookie = COOKIES.find((c) => c.name === part);
    if (!cookie) return <React.Fragment key={i}>{part}</React.Fragment>;
    return (
      <Link
        key={`${part}-${i}`}
        to={`/cookies#${cookie.id}`}
        className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 mx-0.5 text-xs font-semibold align-baseline transition-transform hover:scale-105"
        style={{
          backgroundColor: cookie.onDarkTint,
          color: cookie.color,
          border: `1px solid ${cookie.color}55`,
        }}
      >
        <CookieOrb color={cookie.color} size="xs" pulse={false} />
        {cookie.name}
      </Link>
    );
  });
}

export const HowItWorksPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <PageMeta
        title="How it works — Cyrune"
        description="See the full Cyrune message journey in plain words: from customer enquiry to Cookie draft, owner Telegram approval, and instant reply."
        path="/how-it-works"
      />

      {/* Hero (Blue) */}
      <section className="relative overflow-hidden abyss-section text-[#F7F4EE] py-12 sm:py-16">
        <AmbientBackdrop variant="dark" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-4">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
              How it works
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-[1.08] text-balance text-white">
              Simple for you, <span className="font-serif-italic text-[#E9CF9F]">instant</span> for your customers.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg text-[#C5D3EE] max-w-2xl mx-auto leading-relaxed">
              Every customer enquiry follows one calm, predictable path—so replies go out in about a minute without you losing control.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Full Message Journey (Blue) */}
      <section className="relative overflow-hidden warm-canvas-section text-[#F7F4EE] border-t border-[#F7F4EE]/10 py-14 sm:py-18">
        <AmbientBackdrop variant="dark" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-8">
          <div className="max-w-2xl space-y-2.5">
            <Reveal>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                The full message <span className="font-serif-italic text-[#E9CF9F]">journey</span>
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="text-base text-[#C5D3EE] leading-relaxed">
                Click any step below to see how an enquiry moves from your customer&apos;s phone to a confirmed booking.
              </p>
            </Reveal>
          </div>
          <AnimatedFlow theme="dark" />
        </div>
      </section>

      {/* Approval Loop (Blue) */}
      <section className="relative overflow-hidden abyss-section text-[#F7F4EE] border-t border-[#F7F4EE]/10 py-14 sm:py-18">
        <AmbientBackdrop variant="dark" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
                  The approval loop
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.1] text-white">
                  You stay in charge <span className="font-serif-italic text-[#E9CF9F]">on Telegram.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-base sm:text-lg text-[#C5D3EE] leading-relaxed">
                  Before anything important or sensitive goes out, your Cookie sends you the draft on Telegram. Tap Approve to send, Edit to tweak, or Take over to reply directly.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <Link
                  to="/book-demo"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E9CF9F] px-7 py-3.5 text-sm font-semibold text-[#101B36] hover:bg-[#F2DFB9] transition-colors"
                >
                  Book a demo
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <FloatContainer>
                  <ControlMockup />
                </FloatContainer>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Short FAQ (Blue) */}
      <section className="relative overflow-hidden warm-canvas-section text-[#F7F4EE] border-t border-[#F7F4EE]/10 py-14 sm:py-18">
        <AmbientBackdrop variant="dark" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-4 space-y-5">
              <div className="space-y-2.5">
                <Reveal>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
                    FAQ
                  </p>
                </Reveal>
                <Reveal delay={0.05}>
                  <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                    Common <span className="font-serif-italic text-[#E9CF9F]">questions</span>
                  </h2>
                </Reveal>
                <Reveal delay={0.1}>
                  <p className="text-sm sm:text-base text-[#C5D3EE] leading-relaxed">
                    Everything business owners ask before putting Nila, Ori, Milo, Luma, and Tavi to work.
                  </p>
                </Reveal>
              </div>

              <div className="rounded-3xl bg-[#152854] text-[#F7F4EE] p-6 space-y-4 border border-[#F7F4EE]/14">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E9CF9F]">
                    Highlighted Cookies
                  </p>
                  <p className="text-xs text-[#C5D3EE] leading-relaxed">
                    Five specialised assistants working together inside your flow:
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {COOKIES.map((cookie) => (
                    <Link
                      key={cookie.id}
                      to={`/cookies#${cookie.id}`}
                      className="group flex items-center justify-between gap-3 rounded-xl bg-[#0E1C3D] px-3 py-2 border transition-all hover:-translate-y-0.5"
                      style={{
                        borderColor: `${cookie.color}55`,
                      }}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <CookieOrb color={cookie.color} size="sm" pulse={false} />
                        <span className="text-sm font-semibold text-white">{cookie.name}</span>
                      </div>
                      <span
                        className="text-[11px] font-semibold truncate"
                        style={{ color: cookie.color }}
                      >
                        {cookie.job}
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="pt-1 flex flex-col gap-2">
                  <Link
                    to="/book-demo"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E9CF9F] px-6 py-3 text-sm font-semibold text-[#101B36] hover:bg-[#F2DFB9] transition-colors"
                  >
                    Book a demo
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {HOW_IT_WORKS_FAQ.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question} className="navy-card rounded-2xl overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
                    >
                      <span className="text-base sm:text-lg font-semibold text-white">{item.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#E9CF9F] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm sm:text-base text-[#C5D3EE] leading-relaxed border-t border-[#F7F4EE]/10 pt-3.5">
                        {renderHighlightedFaqAnswer(item.answer)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <PageFlowBand currentPath="/how-it-works" showMessageFlow={false} />
    </>
  );
};
