import React from 'react';
import { PageMeta } from '../components/PageMeta';
import { PageFlowBand } from '../components/PageFlowBand';
import { BRAND } from '../data/cyruneData';

export const TermsPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Terms of Service — Cyrune Creative"
        description="Website-use terms for Cyrune Creative."
        path="/terms"
      />

      <section className="bg-white text-[#101B36] py-12 sm:py-16 border-b border-[#101B36]/8">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D7A6B]">
            {BRAND.legalName}
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#101B36]">Terms of Service</h1>
          <p className="text-sm text-[#4A556D]">
            Basic terms for using the {BRAND.legalName} website.
          </p>
        </div>
      </section>

      <section className="bg-white text-[#101B36] py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8 text-base text-[#4A556D] leading-relaxed">
          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-[#101B36]">1. Using this website</h2>
            <p>
              This website is operated by {BRAND.legalName} to explain how our AI assistants work and to let business owners book a demo or request a call back. You agree to submit accurate contact details and not misuse our forms or automated protection checks.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-[#101B36]">2. Brand &amp; content</h2>
            <p>
              The {BRAND.name} name, logo, colours, Cookie names (Nila, Ori, Milo, Luma, and Tavi), and website copy belong to {BRAND.legalName} and may not be copied or reused without permission.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-[#101B36]">3. Service agreements &amp; contact</h2>
            <p>
              Active business deployments are covered by separate onboarding terms agreed with each business. For questions, email{' '}
              <a href={`mailto:${BRAND.email}`} className="font-semibold text-[#101B36] underline">
                {BRAND.email}
              </a>{' '}
              or call{' '}
              <a href={BRAND.phoneHref} className="font-semibold text-[#101B36] underline">
                {BRAND.phone}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <PageFlowBand currentPath="/terms" showMessageFlow={false} />
    </>
  );
};
