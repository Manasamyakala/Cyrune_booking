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
        background: `radial-gradient(circle at 32% 28%, #FFFFFF 0%, ${color} 48%, ${color}CC 100%)`,
        boxShadow: `0 0 ${Math.round(px * 0.7)}px ${color}66`,
      }}
    />
  );
};
