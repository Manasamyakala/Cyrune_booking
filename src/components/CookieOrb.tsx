import React from 'react';

interface CookieOrbProps {
  color: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  pulse?: boolean;
  className?: string;
}

/**
 * Signature glowing orb representing each Cookie assistant in its exact colour.
 */
export const CookieOrb: React.FC<CookieOrbProps> = ({
  color,
  size = 'md',
  pulse = true,
  className = '',
}) => {
  const px = {
    xs: 10,
    sm: 14,
    md: 24,
    lg: 42,
  }[size];

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center rounded-full shrink-0 ${
        pulse ? 'orb-glow' : ''
      } ${className}`}
      style={{
        width: px,
        height: px,
        background: `radial-gradient(circle at 30% 28%, #FFFFFF 0%, ${color} 52%, ${color}D9 100%)`,
        boxShadow: `0 0 ${Math.round(px * 0.85)}px ${color}80, 0 0 0 ${
          px >= 24 ? 3 : 2
        }px ${color}24`,
        border: '1px solid rgba(255,255,255,0.55)',
      }}
    >
      <span
        className="pointer-events-none absolute rounded-full bg-white/85"
        style={{
          width: Math.max(3, Math.round(px * 0.24)),
          height: Math.max(3, Math.round(px * 0.24)),
          top: '18%',
          left: '22%',
          filter: 'blur(0.4px)',
        }}
      />
    </span>
  );
};
