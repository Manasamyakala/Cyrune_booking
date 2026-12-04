import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

/**
 * Official Cyrune logo rendered from transparent PNG assets derived directly
 * from the brand artwork (champagne-gold "C" with five Cookie orbs + "Cyrune").
 */
export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  size = 'md',
  showWordmark = true,
  className = '',
}) => {
  const heightClass = {
    sm: 'h-7 sm:h-8',
    md: 'h-9 sm:h-10',
    lg: 'h-11 sm:h-12',
  }[size];

  if (!showWordmark) {
    return (
      <img
        src="/favicon.png"
        alt="Cyrune"
        className={`${heightClass} w-auto object-contain select-none shrink-0 ${className}`}
      />
    );
  }

  return (
    <img
      src={variant === 'dark' ? '/logo-dark.png' : '/logo-light.png'}
      alt="Cyrune"
      className={`${heightClass} w-auto object-contain select-none shrink-0 ${className}`}
    />
  );
};
