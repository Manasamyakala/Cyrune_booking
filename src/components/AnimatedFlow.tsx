import React, { useEffect, useState } from 'react';
import { MessageSquare, Sparkles, Smartphone, Send } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const STEPS = [
  {
    step: '01',
    title: 'Customer messages',
    description: 'An enquiry arrives on your business number at any hour.',
    accent: '#F7F4EE',
    icon: MessageSquare,
  },
  {
    step: '02',
    title: 'Cookie drafts',
    description: 'Nila or Ori reads the request and prepares the right reply in seconds.',
    accent: '#2FD4BD',
    icon: Sparkles,
  },
  {
    step: '03',
    title: 'Owner approves on Telegram',
    description: 'You check the draft on your phone and tap Approve, Edit, or Take over.',
    accent: '#E9CF9F',
    icon: Smartphone,
  },
  {
    step: '04',
    title: 'Reply sent',
    description: 'Your customer gets a fast, polite answer within about a minute.',
    accent: '#62B6EA',
    icon: Send,
  },
];

interface AnimatedFlowProps {
  theme?: 'dark' | 'light';
}

export const AnimatedFlow: React.FC<AnimatedFlowProps> = ({ theme = 'dark' }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STEPS.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const isDark = theme === 'dark' || theme === 'light';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-5 relative">
        {STEPS.map((item, idx) => {
          const Icon = item.icon;
          const isActive = idx === activeIndex;
          return (
            <motion.button
              key={item.step}
              type="button"
              onClick={() => setActiveIndex(idx)}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className={`relative text-left rounded-2xl p-6 transition-colors duration-300 border ${
                isDark
                  ? isActive
                    ? 'bg-[#172548] border-[#E9CF9F]/60 shadow-[0_14px_40px_-16px_rgba(233,207,159,0.28)]'
                    : 'bg-[#132040]/70 border-[#F7F4EE]/10 hover:border-[#F7F4EE]/25'
                  : isActive
                    ? 'bg-white border-[#101B36]/35 shadow-lg'
                    : 'bg-white/85 border-[#101B36]/10 hover:border-[#101B36]/25'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <motion.span
                  animate={isActive && !prefersReducedMotion ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                  transition={{ duration: 0.45 }}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${
                    isDark ? 'bg-[#101B36]' : 'bg-[#F7F4EE]'
                  }`}
                >
                  <Icon
                    className="w-5 h-5"
                    style={{ color: isDark ? item.accent : '#101B36' }}
                    aria-hidden="true"
                  />
                </motion.span>
                <span
                  className={`text-xs font-semibold tracking-wider ${
                    isActive
                      ? isDark
                        ? 'text-[#E9CF9F]'
                        : 'text-[#101B36]'
                      : isDark
                        ? 'text-[#F7F4EE]/45'
                        : 'text-[#101B36]/45'
                  }`}
                >
                  STEP {item.step}
                </span>
              </div>

              <h3
                className={`text-lg font-semibold mb-2 ${
                  isDark ? 'text-[#F7F4EE]' : 'text-[#101B36]'
                }`}
              >
                {item.title}
              </h3>
              <p
                className={`text-sm leading-relaxed ${
                  isDark ? 'text-[#F7F4EE]/75' : 'text-[#4A556D]'
                }`}
              >
                {item.description}
              </p>

              {/* Progress bar */}
              <div
                className={`mt-5 h-1 w-full rounded-full overflow-hidden ${
                  isDark ? 'bg-[#F7F4EE]/10' : 'bg-[#101B36]/10'
                }`}
              >
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: isActive ? '100%' : idx < activeIndex ? '100%' : '0%',
                    backgroundColor: isDark ? item.accent : '#101B36',
                    opacity: isActive ? 1 : 0.35,
                  }}
                />
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
