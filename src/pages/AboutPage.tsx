import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/MotionPrimitives';
import { BRAND, FOUNDERS } from '../data/cyruneData';

export const AboutPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="About — Cyrune"
        description="Learn about Cyrune's mission and founders John Kothapalli and Prudvini Naidu."
        path="/about"
      />

      {/* Mission Hero (Dark) */}
      <section className="bg-[#101B36] text-[#F7F4EE] py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-5">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
              About Cyrune
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-[1.08] text-balance">
              Giving busy business owners their <span className="font-serif-italic text-[#E9CF9F]">evenings</span> back.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg sm:text-xl text-[#F7F4EE]/80 leading-relaxed max-w-3xl">
              Great local businesses rarely lose customers because of quality—they lose them because a reply arrived too late. Our mission is to make sure every enquiry gets a warm, accurate response within a minute, while the owner stays completely in control from their phone.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Founders — No photos, names listed one after another (Light) */}
      <section className="bg-[#F7F4EE] text-[#101B36] py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-8">
          <div className="space-y-2.5">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4A556D]">
                Leadership
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                The founders behind <span className="font-serif-italic">Cyrune</span>
              </h2>
            </Reveal>
          </div>

          {/* Names listed cleanly one after the other without photos */}
          <div className="light-card rounded-3xl divide-y divide-[#101B36]/10 overflow-hidden">
            {FOUNDERS.map((founder, idx) => (
              <Reveal key={founder.name} delay={idx * 0.08}>
                <div className="px-7 py-6 sm:px-10 sm:py-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#101B36]">
                    {founder.name}
                  </h3>
                  <span className="text-sm sm:text-base font-medium text-[#4A556D]">
                    {founder.role}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          {/* What we stand for — eliminates sparse vertical feel while keeping About crisp */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="light-card rounded-2xl p-6 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0D7A6B]">
                Control first
              </p>
              <h3 className="text-lg font-semibold text-[#101B36]">You hold the final tap</h3>
              <p className="text-sm text-[#4A556D] leading-relaxed">
                Your Cookies draft replies and handle routine slots, while sensitive promises wait for your Telegram tap.
              </p>
            </div>
            <div className="light-card rounded-2xl p-6 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0D7A6B]">
                Done for you
              </p>
              <h3 className="text-lg font-semibold text-[#101B36]">Zero software headaches</h3>
              <p className="text-sm text-[#4A556D] leading-relaxed">
                We set up your assistants, connect your calendar, and tune every reply to match how you talk to customers.
              </p>
            </div>
            <div className="light-card rounded-2xl p-6 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0D7A6B]">
                Calm reliability
              </p>
              <h3 className="text-lg font-semibold text-[#101B36]">Ready day and night</h3>
              <p className="text-sm text-[#4A556D] leading-relaxed">
                Late-night enquiries and busy afternoon rushes are answered promptly so leads stay warm until morning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA (Dark) */}
      <section className="bg-[#101B36] text-[#F7F4EE] py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-5">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            Want to see Cyrune working on your own enquiries?
          </h2>
          <Link
            to="/book-demo"
            className="inline-flex items-center gap-2 rounded-full bg-[#E9CF9F] px-8 py-4 text-base font-semibold text-[#101B36] hover:bg-[#F2DFB9] transition-colors"
          >
            Book a demo
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <div className="pt-8 border-t border-[#F7F4EE]/10 space-y-2 text-sm text-[#F7F4EE]/75">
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
            <p className="text-xs text-[#F7F4EE]/60">
              © {Math.max(2026, new Date().getFullYear())} {BRAND.legalName}. All rights reserved.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
