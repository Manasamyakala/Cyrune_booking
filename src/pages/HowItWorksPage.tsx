import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/MotionPrimitives';
import { AnimatedFlow } from '../components/AnimatedFlow';
import { ControlMockup } from '../components/ControlMockup';
import { HOW_IT_WORKS_FAQ } from '../data/cyruneData';

export const HowItWorksPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <PageMeta
        title="How it works — Cyrune"
        description="See the full Cyrune message journey in plain words: from customer enquiry to Cookie draft, owner Telegram approval, and instant reply."
        path="/how-it-works"
      />

      {/* Hero (Dark) */}
      <section className="bg-[#101B36] text-[#F7F4EE] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-5">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
              How it works
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-[1.08] text-balance">
              Simple for you, <span className="font-serif-italic text-[#E9CF9F]">instant</span> for your customers.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg text-[#F7F4EE]/80 max-w-2xl mx-auto leading-relaxed">
              Every customer enquiry follows one calm, predictable path—so replies go out in about a minute without you losing control.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Full Message Journey (Light) */}
      <section className="bg-[#F7F4EE] text-[#101B36] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <Reveal>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                The full message <span className="font-serif-italic">journey</span>
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="text-base text-[#4A556D] leading-relaxed">
                Click any step below to see how an enquiry moves from your customer&apos;s phone to a confirmed booking.
              </p>
            </Reveal>
          </div>
          <AnimatedFlow theme="light" />
        </div>
      </section>

      {/* Approval Loop (Dark) */}
      <section className="bg-[#101B36] text-[#F7F4EE] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
                  The approval loop
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.1]">
                  You stay in charge <span className="font-serif-italic text-[#E9CF9F]">on Telegram.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-base sm:text-lg text-[#F7F4EE]/75 leading-relaxed">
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
                <ControlMockup />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Short FAQ (Light) */}
      <section className="bg-[#F7F4EE] text-[#101B36] py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-10">
          <div className="text-center space-y-3">
            <Reveal>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                Common <span className="font-serif-italic">questions</span>
              </h2>
            </Reveal>
          </div>

          <div className="space-y-3">
            {HOW_IT_WORKS_FAQ.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="light-card rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-lg font-semibold text-[#101B36]">{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#4A556D] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-base text-[#4A556D] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-4 text-center">
            <Link
              to="/book-demo"
              className="inline-flex items-center gap-2 rounded-full bg-[#101B36] px-7 py-3.5 text-sm font-semibold text-[#F7F4EE] hover:bg-[#1A2A52] transition-colors"
            >
              Book a demo
              <ArrowRight className="w-4 h-4 text-[#E9CF9F]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
