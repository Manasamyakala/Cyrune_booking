import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatedFlow } from './AnimatedFlow';
import { Reveal } from './MotionPrimitives';

const PAGE_STEPS = [
  { label: 'Home', to: '/' },
  { label: 'How it works', to: '/how-it-works' },
  { label: 'The Cookies', to: '/cookies' },
  { label: 'Industries', to: '/industries' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/about' },
  { label: 'Book a demo', to: '/book-demo' },
];

interface PageFlowBandProps {
  currentPath: string;
  showMessageFlow?: boolean;
}

/**
 * Reusable pure-white workflow & site-journey flow band ensuring every page
 * connects smoothly into the next step of the Cyrune experience.
 */
export const PageFlowBand: React.FC<PageFlowBandProps> = ({
  currentPath,
  showMessageFlow = true,
}) => {
  const currentIndex = PAGE_STEPS.findIndex((s) => s.to === currentPath);
  const nextStep =
    currentIndex >= 0 && currentIndex < PAGE_STEPS.length - 1
      ? PAGE_STEPS[currentIndex + 1]
      : PAGE_STEPS[PAGE_STEPS.length - 1];

  return (
    <section className="relative overflow-hidden bg-white text-[#101B36] border-t border-[#101B36]/10 py-12 sm:py-14">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-8">
        {showMessageFlow && (
          <div className="space-y-4">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4A556D]">
                    How the flow works
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#101B36]">
                    From first message to <span className="font-serif-italic">confirmed booking.</span>
                  </h2>
                </div>
                <Link
                  to="/how-it-works"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101B36] hover:underline"
                >
                  Full walkthrough
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
            <AnimatedFlow theme="light" />
          </div>
        )}

        {/* Connected horizontal website page flow */}
        <div className="rounded-2xl border border-[#101B36]/10 bg-[#F8FAFC] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <nav aria-label="Site flow" className="flex flex-wrap items-center gap-2">
            {PAGE_STEPS.map((step, idx) => {
              const isCurrent = step.to === currentPath;
              return (
                <React.Fragment key={step.to}>
                  <Link
                    to={step.to}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isCurrent
                        ? 'bg-[#101B36] text-white shadow-sm'
                        : 'bg-white text-[#4A556D] border border-[#101B36]/12 hover:border-[#101B36]/35 hover:text-[#101B36]'
                    }`}
                  >
                    {idx + 1}. {step.label}
                  </Link>
                  {idx < PAGE_STEPS.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-[#4A556D]/50 hidden sm:inline" aria-hidden="true" />
                  )}
                </React.Fragment>
              );
            })}
          </nav>

          {nextStep && nextStep.to !== currentPath && (
            <Link
              to={nextStep.to}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#101B36] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1A2A52] transition-colors shrink-0"
            >
              Next: {nextStep.label}
              <ArrowRight className="w-3.5 h-3.5 text-[#E9CF9F]" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};
