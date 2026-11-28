import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/MotionPrimitives';
import { CookieOrb } from '../components/CookieOrb';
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
      <section className="bg-[#101B36] text-[#F7F4EE] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-5">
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
                  className="inline-flex items-center gap-2 rounded-full border border-[#F7F4EE]/15 bg-[#172548]/70 px-4 py-1.5 text-sm font-medium text-[#F7F4EE] hover:border-[#F7F4EE]/40 transition-colors"
                >
                  <CookieOrb color={c.color} size="xs" pulse={false} />
                  {c.name}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* One alternating section per Cookie */}
      {COOKIES.map((cookie, idx) => {
        const isLight = idx % 2 === 0;
        return (
          <section
            key={cookie.id}
            id={cookie.id}
            className={`py-20 sm:py-24 scroll-mt-20 ${
              isLight ? 'bg-[#F7F4EE] text-[#101B36]' : 'bg-[#101B36] text-[#F7F4EE]'
            }`}
          >
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                {/* Description side */}
                <div className={`lg:col-span-6 space-y-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <Reveal>
                    <div className="inline-flex items-center gap-3">
                      <CookieOrb color={cookie.color} size="md" />
                      <span
                        className="rounded-full px-3 py-1 text-xs font-semibold"
                        style={{
                          backgroundColor: isLight ? `${cookie.color}26` : cookie.onDarkTint,
                          color: isLight ? cookie.onLightText : cookie.color,
                        }}
                      >
                        {cookie.job}
                      </span>
                    </div>
                  </Reveal>

                  <Reveal delay={0.05}>
                    <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em]">
                      {cookie.name}
                    </h2>
                  </Reveal>

                  <Reveal delay={0.1}>
                    <p
                      className={`text-lg sm:text-xl font-medium leading-snug ${
                        isLight ? 'text-[#101B36]' : 'text-[#F7F4EE]'
                      }`}
                    >
                      {cookie.oneLine}
                    </p>
                  </Reveal>

                  <Reveal delay={0.14}>
                    <p
                      className={`text-base leading-relaxed ${
                        isLight ? 'text-[#4A556D]' : 'text-[#F7F4EE]/75'
                      }`}
                    >
                      {cookie.detailLine}
                    </p>
                  </Reveal>
                </div>

                {/* Example conversation card */}
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <Reveal delay={0.12}>
                    <div
                      className={`rounded-3xl p-6 sm:p-8 space-y-4 ${
                        isLight ? 'light-card' : 'navy-card'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span
                          className={`font-semibold ${
                            isLight ? 'text-[#4A556D]' : 'text-[#F7F4EE]/65'
                          }`}
                        >
                          {cookie.conversation.channel}
                        </span>
                        <span
                          className={isLight ? 'text-[#4A556D]' : 'text-[#F7F4EE]/55'}
                        >
                          {cookie.conversation.time}
                        </span>
                      </div>

                      {/* Incoming */}
                      <div
                        className={`rounded-2xl p-4 text-sm leading-relaxed ${
                          isLight
                            ? 'bg-[#F7F4EE] text-[#101B36]'
                            : 'bg-[#1A2A52] text-[#F7F4EE]'
                        }`}
                      >
                        <p
                          className={`text-xs font-semibold mb-1 ${
                            isLight ? 'text-[#4A556D]' : 'text-[#F7F4EE]/60'
                          }`}
                        >
                          {cookie.conversation.customerName}
                        </p>
                        {cookie.conversation.customerMessage}
                      </div>

                      {/* Cookie Response */}
                      <div
                        className="rounded-2xl p-4 text-sm leading-relaxed border"
                        style={{
                          borderColor: `${cookie.color}55`,
                          backgroundColor: isLight ? `${cookie.color}14` : cookie.onDarkTint,
                        }}
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <CookieOrb color={cookie.color} size="xs" pulse={false} />
                          <span
                            className="text-xs font-semibold"
                            style={{ color: isLight ? cookie.onLightText : cookie.color }}
                          >
                            {cookie.name}
                          </span>
                        </div>
                        <p className={isLight ? 'text-[#101B36]' : 'text-[#F7F4EE]'}>
                          {cookie.conversation.assistantDraft}
                        </p>
                      </div>

                      <div
                        className={`flex items-center gap-2 pt-1 text-xs font-medium ${
                          isLight ? 'text-[#4A556D]' : 'text-[#F7F4EE]/70'
                        }`}
                      >
                        <CheckCircle2
                          className="w-4 h-4 shrink-0"
                          style={{ color: isLight ? cookie.onLightText : cookie.color }}
                          aria-hidden="true"
                        />
                        <span>{cookie.conversation.ownerApprovalNote}</span>
                      </div>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Final CTA (Dark) */}
      <section className="bg-[#101B36] text-[#F7F4EE] py-20 sm:py-24 border-t border-[#F7F4EE]/10">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-6">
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
