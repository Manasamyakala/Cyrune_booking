import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COOKIES } from '../data/cyruneData';
import { CookieOrb } from './CookieOrb';

const ORBIT_ANGLES_DEG = [-90, -18, 54, 126, 198];

/**
 * Interactive rotating orbital showcase for the five Cyrune Cookies.
 * Fills the right column beneath the call-back form on BookDemoPage.
 */
export const CookieOrbitCard: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCookie = COOKIES[activeIndex] || COOKIES[0];

  return (
    <div className="relative overflow-hidden rounded-3xl bg-[#101B36] text-[#F7F4EE] p-6 sm:p-7 border border-[#F7F4EE]/12 shadow-[0_24px_60px_-24px_rgba(16,27,54,0.55)] space-y-5">
      {/* Subtle top glow keyed to the active Cookie */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 h-40 w-64 rounded-full opacity-20 blur-3xl transition-colors duration-500"
        style={{ backgroundColor: activeCookie.color }}
      />

      <div className="relative flex items-center justify-between gap-2">
        <div className="space-y-0.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E9CF9F]">
            Your 5-Cookie team
          </p>
          <h3 className="text-lg font-semibold tracking-tight text-[#F7F4EE]">
            Always on, circling every enquiry
          </h3>
        </div>
        <Link
          to="/cookies"
          className="inline-flex items-center gap-1 rounded-full border border-[#F7F4EE]/15 bg-[#172548]/80 px-3 py-1.5 text-[11px] font-semibold text-[#E9CF9F] hover:border-[#E9CF9F]/50 transition-colors shrink-0"
        >
          View all
          <ArrowRight className="w-3 h-3" aria-hidden="true" />
        </Link>
      </div>

      {/* Rotating circular Cookie ring */}
      <div className="group/orbit relative mx-auto w-[256px] h-[256px] sm:w-[276px] sm:h-[276px] flex items-center justify-center select-none">
        {/* Concentric decorative rings */}
        <div
          aria-hidden="true"
          className="absolute inset-3 rounded-full border border-dashed border-[#F7F4EE]/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-8 rounded-full border border-[#E9CF9F]/15"
          style={{
            boxShadow: `inset 0 0 36px -14px ${activeCookie.color}40`,
          }}
        />

        {/* Center active Cookie core */}
        <div
          className="relative z-10 w-[104px] h-[104px] rounded-full bg-[#0B1328]/95 border flex flex-col items-center justify-center text-center px-2 transition-all duration-300"
          style={{
            borderColor: `${activeCookie.color}66`,
            boxShadow: `0 0 28px -8px ${activeCookie.color}80`,
          }}
        >
          <CookieOrb color={activeCookie.color} size="md" className="mb-1.5" />
          <span className="text-xs font-semibold text-[#F7F4EE] leading-tight">
            {activeCookie.name}
          </span>
          <span
            className="text-[10px] font-medium leading-tight mt-0.5"
            style={{ color: activeCookie.color }}
          >
            {activeCookie.job}
          </span>
        </div>

        {/* Smoothly revolving ring of the 5 Cookie pills */}
        <div className="orbit-spin group-hover/orbit:[animation-play-state:paused] absolute inset-0">
          {COOKIES.map((cookie, idx) => {
            const angleRad = (ORBIT_ANGLES_DEG[idx] * Math.PI) / 180;
            const leftPct = 50 + 39 * Math.cos(angleRad);
            const topPct = 50 + 39 * Math.sin(angleRad);
            const isSelected = idx === activeIndex;

            return (
              <div
                key={cookie.id}
                className="absolute"
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="orbit-counter-spin group-hover/orbit:[animation-play-state:paused] inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold transition-shadow cursor-pointer"
                  style={{
                    backgroundColor: isSelected ? '#172548' : 'rgba(11, 19, 40, 0.92)',
                    color: '#F7F4EE',
                    border: `1.5px solid ${isSelected ? cookie.color : `${cookie.color}60`}`,
                    boxShadow: isSelected
                      ? `0 0 18px -4px ${cookie.color}`
                      : `0 6px 14px -8px rgba(0, 0, 0, 0.7)`,
                  }}
                >
                  <CookieOrb color={cookie.color} size="xs" pulse={false} />
                  <span>{cookie.name}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Cookie spotlight description */}
      <div
        className="relative rounded-2xl p-4 border transition-colors duration-300 space-y-1.5"
        style={{
          backgroundColor: activeCookie.onDarkTint,
          borderColor: `${activeCookie.color}45`,
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#F7F4EE]">
            <CookieOrb color={activeCookie.color} size="xs" pulse={false} />
            {activeCookie.name} · {activeCookie.job}
          </span>
          <Link
            to={`/cookies#${activeCookie.id}`}
            className="text-[11px] font-semibold hover:underline"
            style={{ color: activeCookie.color }}
          >
            See example →
          </Link>
        </div>
        <p className="text-xs text-[#F7F4EE]/80 leading-relaxed">{activeCookie.oneLine}</p>
      </div>
    </div>
  );
};
