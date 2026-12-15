import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { CookieOrb } from '../components/CookieOrb';
import { PageFlowBand } from '../components/PageFlowBand';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Page not found — Cyrune"
        description="The page you are looking for could not be found."
        path="/404"
      />

      <section className="abyss-section text-[#F7F4EE] py-20 sm:py-28">
        <div className="mx-auto max-w-2xl px-5 sm:px-8 text-center space-y-6">
          <div className="flex items-center justify-center gap-3">
            <CookieOrb color="#2FD4BD" size="xs" />
            <CookieOrb color="#62B6EA" size="xs" />
            <CookieOrb color="#E9C88F" size="xs" />
            <CookieOrb color="#E59BE6" size="xs" />
            <CookieOrb color="#9D90F2" size="xs" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E9CF9F]">
            404 — Page not found
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">
            We couldn&apos;t find that <span className="font-serif-italic text-[#E9CF9F]">page.</span>
          </h1>
          <p className="text-base text-[#C5D3EE]">
            The link may have moved, or you can head straight back home or book a demo with our team.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#E9CF9F] px-7 py-3.5 text-sm font-semibold text-[#101B36] hover:bg-[#F2DFB9] transition-colors"
            >
              Back to home
            </Link>
            <Link
              to="/book-demo"
              className="inline-flex items-center gap-2 rounded-full border border-[#F7F4EE]/22 px-6 py-3.5 text-sm font-medium text-white hover:bg-[#172957] transition-colors"
            >
              Book a demo
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <PageFlowBand currentPath="/404" />
    </>
  );
};
