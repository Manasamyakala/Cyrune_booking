import React from 'react';
import { PageMeta } from '../components/PageMeta';
import { PageFlowBand } from '../components/PageFlowBand';
import { BRAND } from '../data/cyruneData';

export const PrivacyPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Privacy Policy — Cyrune Creative"
        description="How Cyrune Creative collects and protects enquiry data and how to request deletion under India's Digital Personal Data Protection Act."
        path="/privacy"
      />

      <section className="bg-white text-[#101B36] py-12 sm:py-16 border-b border-[#101B36]/8">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D7A6B]">
            {BRAND.legalName}
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#101B36]">Privacy Policy</h1>
          <p className="text-sm text-[#4A556D]">
            How we handle information submitted through our website under India&apos;s Digital Personal Data Protection (DPDP) Act.
          </p>
        </div>
      </section>

      <section className="bg-white text-[#101B36] py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8 text-base text-[#4A556D] leading-relaxed">
          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-[#101B36]">1. What we collect</h2>
            <p>
              When you book a demo or submit a contact enquiry form, we collect only the details you enter: your name, business name, industry, phone or WhatsApp number, email address, and any message you include.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-[#101B36]">2. Why we collect it</h2>
            <p>
              We use these details solely to book your demo call, call you back, respond to your enquiry, and set up {BRAND.name} if you decide to work with us. We do not sell, rent, or share your contact details with third-party marketers.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-[#101B36]">3. Deletion &amp; your rights (DPDP Act)</h2>
            <p>
              In accordance with India&apos;s Digital Personal Data Protection (DPDP) Act, you can ask to view, update, or delete your personal details at any time. Email{' '}
              <a href={`mailto:${BRAND.email}`} className="font-semibold text-[#101B36] underline">
                {BRAND.email}
              </a>{' '}
              or call{' '}
              <a href={BRAND.phoneHref} className="font-semibold text-[#101B36] underline">
                {BRAND.phone}
              </a>
              , and we will delete your records promptly.
            </p>
          </div>
        </div>
      </section>

      <PageFlowBand currentPath="/privacy" showMessageFlow={false} />
    </>
  );
};
