import React from 'react';
import { PageMeta } from '../components/PageMeta';
import { BRAND } from '../data/cyruneData';

export const TermsPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Terms of Service — Cyrune"
        description="Terms governing the use of the Cyrune website and demo requests."
        path="/terms"
      />

      <section className="bg-[#101B36] text-[#F7F4EE] py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
            Legal (Draft placeholder — awaiting final review)
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight">Terms of Service</h1>
        </div>
      </section>

      <section className="bg-[#F7F4EE] text-[#101B36] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8 text-base text-[#4A556D] leading-relaxed">
          <div className="rounded-2xl border border-[#101B36]/15 bg-white p-5 text-sm text-[#101B36]">
            <strong>Draft Notice:</strong> This placeholder terms document will be finalized and approved before public launch.
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-[#101B36]">1. Website use</h2>
            <p>
              This website provides information about Cyrune&apos;s AI assistants for businesses and allows business owners to request a demo or contact our team.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-[#101B36]">2. Service agreements</h2>
            <p>
              Active business deployments of Cyrune are governed by a separate written onboarding agreement shared with each customer prior to activation.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-[#101B36]">3. Contact</h2>
            <p>
              For questions about these terms, contact us at{' '}
              <a href={`mailto:${BRAND.email}`} className="font-semibold text-[#101B36] underline">
                {BRAND.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
