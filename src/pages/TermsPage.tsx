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

      <section className="abyss-section text-[#F7F4EE] py-12 sm:py-16 border-b border-[#F7F4EE]/10">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
            {BRAND.legalName}
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">Terms of Service</h1>
          <p className="text-sm text-[#C5D3EE]">
            Basic terms for using the {BRAND.legalName} website.
          </p>
        </div>
      </section>

      <section className="warm-canvas-section text-[#F7F4EE] py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8 text-base text-[#C5D3EE] leading-relaxed">
          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-white">1. Using this website</h2>
            <p>
              This website is operated by {BRAND.legalName} to explain how our AI assistants work and to let business owners book a demo or request a call back. You agree to submit accurate contact details and not misuse our forms or automated protection checks.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-white">2. Brand &amp; content</h2>
            <p>
              The {BRAND.name} name, logo, colours, Cookie names (Nila, Ori, Milo, Luma, and Tavi), and website copy belong to {BRAND.legalName} and may not be copied or reused without permission.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-white">3. Service agreements &amp; contact</h2>
            <p>
              Active business deployments are covered by separate onboarding terms agreed with each business. For questions, email{' '}
              <a href={`mailto:${BRAND.email}`} className="font-semibold text-[#E9CF9F] underline">
                {BRAND.email}
              </a>{' '}
              or call{' '}
              <a href={BRAND.phoneHref} className="font-semibold text-[#E9CF9F] underline">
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
