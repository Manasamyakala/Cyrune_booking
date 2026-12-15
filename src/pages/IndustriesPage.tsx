import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal, TactileMotion } from '../components/MotionPrimitives';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { CookieOrb } from '../components/CookieOrb';
import { PageFlowBand } from '../components/PageFlowBand';
import { COOKIES, INDUSTRIES } from '../data/cyruneData';

export const IndustriesPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Industries — Cyrune"
        description="See how Cyrune helps clinics, salons, coaching institutes, real estate, travel, showrooms, and home service businesses reply faster and book more customers."
        path="/industries"
      />

      {/* Hero */}
      <section className="relative overflow-hidden abyss-section text-[#F7F4EE] py-12 sm:py-16 border-b border-[#F7F4EE]/10">
        <AmbientBackdrop variant="dark" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-4">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
              Industries
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-[1.08] text-balance text-white">
              Works for any <span className="font-serif-italic text-[#E9CF9F]">enquiry-led</span> business.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg text-[#C5D3EE] max-w-2xl mx-auto leading-relaxed">
              Small and growing businesses lose bookings when messages wait. See how Cyrune handles enquiries across seven everyday industries.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Industry Cards */}
      <section className="relative overflow-hidden warm-canvas-section text-[#F7F4EE] py-14 sm:py-16">
        <AmbientBackdrop variant="dark" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((industry, idx) => {
              const cookie = COOKIES.find((c) => c.id === industry.leadCookie) || COOKIES[0];
              return (
                <Reveal key={industry.id} delay={idx * 0.04} className="h-full">
                  <TactileMotion className="h-full">
                    <article className="navy-card rounded-3xl p-7 h-full flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <h2 className="text-2xl font-semibold tracking-tight text-white">
                            {industry.name}
                          </h2>
                          <span
                            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border"
                            style={{
                              backgroundColor: cookie.onDarkTint,
                              borderColor: `${cookie.color}45`,
                              color: cookie.color,
                            }}
                          >
                            <CookieOrb color={cookie.color} size="xs" pulse={false} />
                            {cookie.name}
                          </span>
                        </div>

                        <div className="rounded-2xl bg-[#0E1C3D] p-4 border border-[#F7F4EE]/10">
                          <p className="text-sm font-medium text-[#F7F4EE] leading-relaxed">
                            {industry.example}
                          </p>
                        </div>

                        <p className="text-sm text-[#C5D3EE] leading-relaxed">{industry.summary}</p>
                      </div>

                      <Link
                        to="/book-demo"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E9CF9F] hover:text-white"
                      >
                        Book a demo for {industry.name.toLowerCase()}
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </article>
                  </TactileMotion>
                </Reveal>
              );
            })}

            {/* Fill remaining 2 desktop columns on row 3 so the grid ends cleanly */}
            <Reveal delay={0.28} className="md:col-span-2 lg:col-span-2">
              <div className="navy-card h-full rounded-3xl text-[#F7F4EE] p-7 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <span className="inline-flex items-center rounded-full bg-[#E9CF9F]/15 px-3 py-1 text-xs font-semibold text-[#E9CF9F]">
                    Custom workflow
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                    Your business too.
                  </h2>
                  <p className="text-sm sm:text-base text-[#C5D3EE] leading-relaxed max-w-xl">
                    If customers message you before buying—whether you run a dental clinic, coaching centre, bridal studio, repair service, or boutique firm—our team configures your Cookies around the exact questions your customers ask.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#F7F4EE]/12">
                  <span className="text-xs font-medium text-[#C5D3EE]">
                    Free onboarding setup for founding businesses
                  </span>
                  <Link
                    to="/book-demo"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E9CF9F] px-6 py-2.5 text-sm font-semibold text-[#101B36] hover:bg-[#F2DFB9] transition-colors"
                  >
                    See your industry live
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <PageFlowBand currentPath="/industries" />

      {/* CTA */}
      <section className="relative overflow-hidden warm-canvas-section text-[#F7F4EE] py-14 sm:py-16 border-t border-[#F7F4EE]/10">
        <AmbientBackdrop variant="dark" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            Don&apos;t see your industry listed? <span className="font-serif-italic text-[#E9CF9F]">Let&apos;s talk.</span>
          </h2>
          <p className="text-base text-[#C5D3EE] max-w-xl mx-auto">
            If customers message you to ask questions or book appointments, we configure the Cookies around your exact workflow.
          </p>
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
