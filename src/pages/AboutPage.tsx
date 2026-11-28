import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/MotionPrimitives';
import { FOUNDERS } from '../data/cyruneData';

export const AboutPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="About — Cyrune"
        description="Learn about Cyrune's mission and founders John Kothapalli and Prudvini Naidu."
        path="/about"
      />

      {/* Mission Hero (Dark) */}
      <section className="bg-[#101B36] text-[#F7F4EE] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-6">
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
      <section className="bg-[#F7F4EE] text-[#101B36] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-10">
          <div className="space-y-3">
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
                <div className="px-7 py-7 sm:px-10 sm:py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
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
        </div>
      </section>

      {/* CTA (Dark) */}
      <section className="bg-[#101B36] text-[#F7F4EE] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-6">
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
        </div>
      </section>
    </>
  );
};
