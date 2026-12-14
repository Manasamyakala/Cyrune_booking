import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { COOKIES } from '../data/cyruneData';
import { CookieOrb } from './CookieOrb';

interface LogoIntroOverlayProps {
  visible: boolean;
  onComplete: () => void;
}

/**
 * Full-screen velvet splash intro that opens with the Cyrune Logo,
 * then reveals all five Cookies by name before smoothly uncovering the site.
 */
export const LogoIntroOverlay: React.FC<LogoIntroOverlayProps> = ({ visible, onComplete }) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      onComplete();
    }, 2350);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onComplete();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible, prefersReducedMotion, onComplete]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cyrune-logo-intro"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            y: '-100%',
            opacity: 0.9,
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[9990] flex flex-col items-center justify-center bg-[#040711] text-[#F7F4EE] px-6 overflow-hidden"
        >
          {/* Ambient drifting velvet aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(47,212,189,0.16) 0%, rgba(128,82,255,0.12) 38%, rgba(4,7,17,0.98) 74%)',
            }}
          />

          {/* Expanding energy orbit rings */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.55, opacity: 0 }}
            animate={{ scale: 1.15, opacity: [0, 0.45, 0.2] }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
            className="pointer-events-none absolute h-[320px] w-[320px] sm:h-[440px] sm:w-[440px] rounded-full border border-dashed border-[#E9CF9F]/25"
          />

          <div className="relative z-10 flex flex-col items-center text-center max-w-2xl space-y-8">
            {/* Step 1: Cyrune Logo enters first */}
            <motion.div
              initial={{ opacity: 0, scale: 0.72, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center"
            >
              <div className="relative p-5 rounded-3xl bg-[#0B1328]/70 border border-[#E9CF9F]/25 shadow-[0_0_70px_-15px_rgba(233,207,159,0.45)]">
                <img
                  src="/logo-dark.png"
                  alt="Cyrune"
                  className="h-14 sm:h-20 w-auto object-contain select-none"
                />
              </div>
              <motion.p
                initial={{ opacity: 0, letterSpacing: '0.32em' }}
                animate={{ opacity: 0.8, letterSpacing: '0.2em' }}
                transition={{ delay: 0.25, duration: 0.6 }}
                className="mt-4 text-[11px] sm:text-xs font-semibold uppercase text-[#E9CF9F]"
              >
                Meet your five Cookies
              </motion.p>
            </motion.div>

            {/* Step 2: Cookie names & orbs spring in sequentially */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
              {COOKIES.map((cookie, idx) => (
                <motion.div
                  key={cookie.id}
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: 0.48 + idx * 0.12,
                    type: 'spring',
                    stiffness: 320,
                    damping: 20,
                  }}
                  className="inline-flex items-center gap-2.5 rounded-full px-4 py-2 border backdrop-blur-sm"
                  style={{
                    backgroundColor: cookie.onDarkTint,
                    borderColor: `${cookie.color}66`,
                    boxShadow: `0 0 22px -8px ${cookie.color}`,
                  }}
                >
                  <CookieOrb color={cookie.color} size="sm" pulse={false} />
                  <div className="text-left leading-tight">
                    <span className="block text-sm font-semibold text-[#F7F4EE]">
                      {cookie.name}
                    </span>
                    <span
                      className="block text-[10px] font-medium"
                      style={{ color: cookie.color }}
                    >
                      {cookie.job}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onComplete}
            className="relative z-10 mt-10 inline-flex items-center gap-1.5 rounded-full border border-[#F7F4EE]/18 bg-[#F7F4EE]/6 px-4 py-2 text-xs font-medium text-[#F7F4EE]/75 hover:text-[#F7F4EE] hover:border-[#E9CF9F]/45 transition-colors"
          >
            Enter site
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
