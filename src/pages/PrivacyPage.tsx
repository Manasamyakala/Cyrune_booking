import React from 'react';
import { PageMeta } from '../components/PageMeta';
import { BRAND } from '../data/cyruneData';

export const PrivacyPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Privacy Policy — Cyrune"
        description="How Cyrune handles business enquiry data and how to request deletion under India's Digital Personal Data Protection Act."
        path="/privacy"
      />

      <section className="bg-[#101B36] text-[#F7F4EE] py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
            Legal (Draft placeholder — awaiting final review)
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight">Privacy Policy</h1>
        </div>
      </section>

      <section className="bg-[#F7F4EE] text-[#101B36] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8 text-base text-[#4A556D] leading-relaxed">
          <div className="rounded-2xl border border-[#101B36]/15 bg-white p-5 text-sm text-[#101B36]">
            <strong>Draft Notice:</strong> This placeholder policy explains our data practices in line with India&apos;s Digital Personal Data Protection (DPDP) Act and will be replaced with final approved text before public launch.
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-[#101B36]">1. What we collect</h2>
            <p>
              When you book a demo or submit a contact enquiry, we collect only the details you provide: your name, business name, industry, phone or WhatsApp number, email address, and your message.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-[#101B36]">2. Why we collect it</h2>
            <p>
              We use this information solely to schedule your demo, respond to your enquiry, and set up Cyrune if you choose to work with us. We do not sell or rent your contact details to third parties.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-[#101B36]">3. Your rights &amp; deletion requests (DPDP Act)</h2>
            <p>
              Under India&apos;s Digital Personal Data Protection Act, you may request access to, correction of, or deletion of your personal details at any time by emailing{' '}
              <a href={`mailto:${BRAND.email}`} className="font-semibold text-[#101B36] underline">
                {BRAND.email}
              </a>
              . We will remove your enquiry records promptly upon verification.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
