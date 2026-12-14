import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal, TactileMotion } from '../components/MotionPrimitives';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { CookieOrb } from '../components/CookieOrb';
import { CookieConstellation } from '../components/CookieConstellation';
import { COOKIES } from '../data/cyruneData';

export const CookiesPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="The Cookies — Meet Nila, Ori, Milo, Luma & Tavi | Cyrune"
        description="Explore all five Cyrune AI assistants—Nila, Ori, Milo, Luma, and Tavi—and see example customer conversations for each."
        path="/cookies"
      />

      {/* Hero (Dark) */}
      <section className="relative overflow-hidden abyss-section text-[#F7F4EE] py-12 sm:py-16">
        <AmbientBackdrop variant="dark" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-4">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F7F4EE]/15 bg-[#172548] px-4 py-1.5 text-xs font-medium text-[#E9CF9F]">
              Five AI assistants
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-[1.08] text-balance">
              Meet the <span className="font-serif-italic text-[#E9CF9F]">Cookies.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg text-[#F7F4EE]/80 max-w-2xl mx-auto leading-relaxed">
              Cookies is our name for your five dedicated AI assistants. Each one owns a specific part of customer communication and reports straight to you.
            </p>
          </Reveal>

          {/* Quick jump pills */}
          <Reveal delay={0.15}>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-3">
              {COOKIES.map((c) => (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  className="inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-semibold text-[#F7F4EE] transition-all hover:-translate-y-0.5"
                  style={{
                    backgroundColor: c.onDarkTint,
                    border: `1px solid ${c.color}55`,
                    boxShadow: `0 6px 20px -10px ${c.color}88`,
                  }}
                >
                  <CookieOrb color={c.color} size="xs" pulse={false} />
                  <span>{c.name}</span>
                  <span className="text-[11px] font-medium opacity-75">· {c.job}</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Black-Velvet Constellation Explanation (Dala-inspired) */}
      <CookieConstellation />

      {/* One alternating section per Cookie */}
      {COOKIES.map((cookie, idx) => {
        const isLight = idx % 2 === 0;
        return (
          <section
            key={cookie.id}
            id={cookie.id}
            className={`relative overflow-hidden py-14 sm:py-16 scroll-mt-20 ${
              isLight
                ? 'warm-canvas-section text-[#F7F4EE]'
                : 'abyss-section text-[#F7F4EE]'
            }`}
          >
            <AmbientBackdrop variant={isLight ? 'light' : 'dark'} />
            <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                {/* Description side */}
                <div className={`lg:col-span-6 space-y-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <Reveal>
                    <div className="inline-flex items-center gap-3.5">
                      <span
                        className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border"
                        style={{
                          backgroundColor: cookie.onDarkTint,
                          borderColor: `${cookie.color}55`,
                          boxShadow: `0 10px 26px -12px ${cookie.color}70`,
                        }}
                      >
                        <CookieOrb color={cookie.color} size="md" />
                      </span>
                      <span
                        className="rounded-full px-3.5 py-1 text-xs font-semibold border"
                        style={{
                          backgroundColor: cookie.onDarkTint,
                          borderColor: `${cookie.color}55`,
                          color: cookie.color,
                        }}
                      >
                        {cookie.job}
                      </span>
                    </div>
                  </Reveal>

                  <Reveal delay={0.05}>
                    <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] text-white">
                      {cookie.name}
                    </h2>
                  </Reveal>

                  <Reveal delay={0.1}>
                    <p className="text-lg sm:text-xl font-medium leading-snug text-[#F7F4EE]">
                      {cookie.oneLine}
                    </p>
                  </Reveal>

                  <Reveal delay={0.14}>
                    <p className="text-base leading-relaxed text-[#BDBDBD]">
                      {cookie.detailLine}
                    </p>
                  </Reveal>
                </div>

                {/* Example conversation card */}
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <Reveal delay={0.12}>
                    <TactileMotion>
                      <div
                        className={`relative overflow-hidden rounded-3xl p-6 sm:p-8 space-y-4 ${
                          isLight ? 'light-card' : 'navy-card'
                        }`}
                        style={{
                          borderColor: `${cookie.color}48`,
                          boxShadow: `0 20px 46px -26px ${cookie.color}60`,
                        }}
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-1"
                          style={{ backgroundColor: cookie.color }}
                        />
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[#BDBDBD]">
                            {cookie.conversation.channel}
                          </span>
                          <span className="text-[#9A9A9A]">
                            {cookie.conversation.time}
                          </span>
                        </div>

                        {/* Incoming */}
                        <div className="rounded-2xl p-4 text-sm leading-relaxed bg-[#0E152B] text-[#F7F4EE] border border-[#F7F4EE]/10">
                          <p className="text-xs font-semibold mb-1 text-[#9A9A9A]">
                            {cookie.conversation.customerName}
                          </p>
                          {cookie.conversation.customerMessage}
                        </div>

                        {/* Cookie Response */}
                        <div
                          className="rounded-2xl p-4 text-sm leading-relaxed border"
                          style={{
                            borderColor: `${cookie.color}55`,
                            backgroundColor: cookie.onDarkTint,
                          }}
                        >
                          <div className="flex items-center gap-2 mb-1.5">
                            <CookieOrb color={cookie.color} size="xs" pulse={false} />
                            <span
                              className="text-xs font-semibold"
                              style={{ color: cookie.color }}
                            >
                              {cookie.name}
                            </span>
                          </div>
                          <p className="text-[#F7F4EE]">
                            {cookie.conversation.assistantDraft}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 pt-1 text-xs font-medium text-[#BDBDBD]">
                          <CheckCircle2
                            className="w-4 h-4 shrink-0"
                            style={{ color: cookie.color }}
                            aria-hidden="true"
                          />
                          <span>{cookie.conversation.ownerApprovalNote}</span>
                        </div>
                      </div>
                    </TactileMotion>
                  </Reveal>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Final CTA (Dark) */}
      <section className="relative overflow-hidden abyss-section text-[#F7F4EE] py-14 sm:py-16 border-t border-[#F7F4EE]/10">
        <AmbientBackdrop variant="dark" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            Put all five Cookies to work for your <span className="font-serif-italic text-[#E9CF9F]">business.</span>
          </h2>
          <Link
            to="/book-demo"
            className="inline-flex items-center gap-2 rounded-full bg-[#E9CF9F] px-8 py-4 text-base font-semibold text-[#101B36] hover:bg-[#F2DFB9] transition-colors"
          >
            Book a demo
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
};
