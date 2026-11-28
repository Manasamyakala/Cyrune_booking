import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

/**
 * Official Cyrune logo mark: sculpted champagne-gold "C" with the five Cookie orbs
 * and the "Cyrune" wordmark (with teal highlight on the 'e' crossbar).
 */
export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  size = 'md',
  showWordmark = true,
  className = '',
}) => {
  const dimensions = {
    sm: { icon: 30, text: 'text-xl' },
    md: { icon: 36, text: 'text-[23px]' },
    lg: { icon: 44, text: 'text-[28px]' },
  }[size];

  const wordmarkColor = variant === 'dark' ? '#F7F4EE' : '#101B36';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none shrink-0 ${className}`}>
      <svg
        width={dimensions.icon}
        height={dimensions.icon}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="cyruneGoldOuter" x1="10" y1="10" x2="48" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBF2DF" />
            <stop offset="40%" stopColor="#E9CF9F" />
            <stop offset="78%" stopColor="#C8A464" />
            <stop offset="100%" stopColor="#947139" />
          </linearGradient>
          <linearGradient id="cyruneGoldShadow" x1="16" y1="18" x2="44" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#826434" />
            <stop offset="60%" stopColor="#4F3B1B" />
            <stop offset="100%" stopColor="#B89456" />
          </linearGradient>
          <radialGradient id="orbNila" cx="0.35" cy="0.3" r="0.7">
            <stop offset="0%" stopColor="#8DF5E5" />
            <stop offset="65%" stopColor="#2FD4BD" />
            <stop offset="100%" stopColor="#128F7D" />
          </radialGradient>
          <radialGradient id="orbOri" cx="0.35" cy="0.3" r="0.7">
            <stop offset="0%" stopColor="#B3E2FF" />
            <stop offset="65%" stopColor="#62B6EA" />
            <stop offset="100%" stopColor="#2A7BB2" />
          </radialGradient>
          <radialGradient id="orbTavi" cx="0.35" cy="0.3" r="0.7">
            <stop offset="0%" stopColor="#CFC8FF" />
            <stop offset="65%" stopColor="#9D90F2" />
            <stop offset="100%" stopColor="#5D4FC2" />
          </radialGradient>
          <radialGradient id="orbLuma" cx="0.35" cy="0.3" r="0.7">
            <stop offset="0%" stopColor="#FAD6FA" />
            <stop offset="65%" stopColor="#E59BE6" />
            <stop offset="100%" stopColor="#A855A9" />
          </radialGradient>
          <radialGradient id="orbMilo" cx="0.35" cy="0.3" r="0.7">
            <stop offset="0%" stopColor="#FFF0D4" />
            <stop offset="65%" stopColor="#E9C88F" />
            <stop offset="100%" stopColor="#AD8745" />
          </radialGradient>
        </defs>

        {/* Sculpted outer champagne-gold C ribbon */}
        <path
          d="M49.2 17.5C44.1 12.2 36.7 9.6 29.1 10.6C16.7 12.2 8.2 22.8 8.6 34.7C9 47 18.8 55.6 31.6 55.6C39.2 55.6 46 52.3 50.8 46.9C46.9 48.2 42.1 48.2 37.6 46.8C26.4 43.3 20.5 32.9 23.4 22.9C25.3 16.3 32.6 13.4 40.3 16.7L49.2 17.5Z"
          fill="url(#cyruneGoldOuter)"
        />
        {/* Inner crescent fold for 3D sculpted depth */}
        <path
          d="M22.2 23.8C19.1 32.4 23.1 42.7 33.4 47.2C37.7 49 42.9 49.5 47.4 48.2C41.2 51.3 33.6 51.8 27.1 48.5C18.1 43.9 14.5 32.6 19.1 23.4C20 21.6 21.1 20.2 22.7 19C22.2 20.5 22 22.1 22.2 23.8Z"
          fill="url(#cyruneGoldShadow)"
        />
        {/* Secondary gold inner sweep */}
        <path
          d="M26.8 39.2C31.5 44.8 39.5 47.3 47.5 45.6C49.2 45.2 50.6 44.3 51.4 43.3C44.8 44.6 37.6 42.9 32.5 38.4C29.8 36 28.1 33.1 27.3 30C25.9 33.1 25.5 36.5 26.8 39.2Z"
          fill="url(#cyruneGoldOuter)"
          opacity="0.92"
        />

        {/* Five Cookie Orbs nestled inside the C */}
        <circle cx="29.4" cy="23.6" r="3.8" fill="url(#orbNila)" />
        <circle cx="35.1" cy="29.1" r="3.3" fill="url(#orbOri)" />
        <circle cx="40.9" cy="33.1" r="2.9" fill="url(#orbTavi)" />
        <circle cx="46.4" cy="36.0" r="2.6" fill="url(#orbLuma)" />
        <circle cx="51.4" cy="37.8" r="2.1" fill="url(#orbMilo)" />
      </svg>

      {showWordmark && (
        <span
          className={`${dimensions.text} font-bold tracking-[-0.03em] leading-none inline-flex items-baseline`}
          style={{ color: wordmarkColor }}
        >
          <span>Cyrun</span>
          <span className="relative inline-block">
            e
            <span
              aria-hidden="true"
              className="absolute left-[18%] right-[12%] top-[47%] h-[2.5px] rounded-full"
              style={{
                background: 'linear-gradient(90deg, #2FD4BD 0%, #9AF2E5 100%)',
              }}
            />
          </span>
        </span>
      )}
    </span>
  );
};
