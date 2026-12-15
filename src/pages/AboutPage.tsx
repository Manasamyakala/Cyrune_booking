import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal, TactileMotion } from '../components/MotionPrimitives';
import { AmbientBackdrop } from '../components/AmbientBackdrop';
import { PageFlowBand } from '../components/PageFlowBand';
import { BRAND, FOUNDERS } from '../data/cyruneData';

export const AboutPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="About — Cyrune"
        description="Learn about Cyrune's mission and founders John Kothapalli and Prudvini Naidu."
        path="/about"
      />

      {/* Mission Hero */}
      <section className="relative overflow-hidden abyss-section text-[#F7F4EE] py-12 sm:py-16 border-b border-[#F7F4EE]/10">
        <AmbientBackdrop variant="dark" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-5">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
              About Cyrune
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-[1.08] text-balance text-white">
              Giving busy business owners their <span className="font-serif-italic text-[#E9CF9F]">evenings</span> back.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg sm:text-xl text-[#C5D3EE] leading-relaxed max-w-3xl">
              Great local businesses rarely lose customers because of quality—they lose them because a reply arrived too late. Our mission is to make sure every enquiry gets a warm, accurate response within a minute, while the owner stays completely in control from their phone.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Founders — No photos, names listed one after another */}
      <section className="relative overflow-hidden warm-canvas-section text-[#F7F4EE] py-12 sm:py-16">
        <AmbientBackdrop variant="dark" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-8">
          <div className="space-y-2.5">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
                Leadership
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                The founders behind <span className="font-serif-italic text-[#E9CF9F]">Cyrune</span>
              </h2>
            </Reveal>
          </div>

          {/* Names listed cleanly one after the other without photos */}
          <div className="navy-card rounded-3xl divide-y divide-[#F7F4EE]/12 overflow-hidden">
            {FOUNDERS.map((founder, idx) => (
              <Reveal key={founder.name} delay={idx * 0.08}>
                <div className="px-7 py-6 sm:px-10 sm:py-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                    {founder.name}
                  </h3>
                  <span className="text-sm sm:text-base font-medium text-[#C5D3EE]">
                    {founder.role}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          {/* What we stand for — eliminates sparse vertical feel while keeping About crisp */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <TactileMotion>
              <div className="navy-card rounded-2xl p-6 space-y-2 h-full">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2FD4BD]">
                  Control first
                </p>
                <h3 className="text-lg font-semibold text-white">You hold the final tap</h3>
                <p className="text-sm text-[#C5D3EE] leading-relaxed">
                  Your Cookies draft replies and handle routine slots, while sensitive promises wait for your Telegram tap.
                </p>
              </div>
            </TactileMotion>
            <TactileMotion>
              <div className="navy-card rounded-2xl p-6 space-y-2 h-full">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2FD4BD]">
                  Done for you
                </p>
                <h3 className="text-lg font-semibold text-white">Zero software headaches</h3>
                <p className="text-sm text-[#C5D3EE] leading-relaxed">
                  We set up your assistants, connect your calendar, and tune every reply to match how you talk to customers.
                </p>
              </div>
            </TactileMotion>
            <TactileMotion>
              <div className="navy-card rounded-2xl p-6 space-y-2 h-full">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2FD4BD]">
                  Calm reliability
                </p>
                <h3 className="text-lg font-semibold text-white">Ready day and night</h3>
                <p className="text-sm text-[#C5D3EE] leading-relaxed">
                  Late-night enquiries and busy afternoon rushes are answered promptly so leads stay warm until morning.
                </p>
              </div>
            </TactileMotion>
          </div>
        </div>
      </section>

      <PageFlowBand currentPath="/about" />

      {/* CTA */}
      <section className="relative overflow-hidden warm-canvas-section text-[#F7F4EE] py-14 sm:py-16 border-t border-[#F7F4EE]/10">
        <AmbientBackdrop variant="dark" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-5">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            Want to see Cyrune working on your own enquiries?
          </h2>
          <Link
            to="/book-demo"
            className="inline-flex items-center gap-2 rounded-full bg-[#E9CF9F] px-8 py-4 text-base font-semibold text-[#101B36] hover:bg-[#F2DFB9] transition-colors"
          >
            Book a demo
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <div className="pt-8 border-t border-[#F7F4EE]/12 space-y-2 text-sm text-[#C5D3EE]">
            <p>
              Contact:{' '}
              <a href={BRAND.phoneHref} className="text-[#E9CF9F] hover:underline font-medium">
                {BRAND.phone}
              </a>{' '}
              ·{' '}
              <a href={`mailto:${BRAND.email}`} className="text-[#E9CF9F] hover:underline font-medium">
                {BRAND.email}
              </a>
            </p>
            <p className="text-xs text-[#C5D3EE]/80">
              © {Math.max(2026, new Date().getFullYear())} {BRAND.legalName}. All rights reserved.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
