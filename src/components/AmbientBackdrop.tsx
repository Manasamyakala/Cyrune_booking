import React from 'react';

interface AmbientBackdropProps {
  variant?: 'dark' | 'light';
}

/**
 * Atmospheric drifting backdrop inspired by bioluminescent orb terminals (dark)
 * and warm tactile showroom canvases (light).
 */
export const AmbientBackdrop: React.FC<AmbientBackdropProps> = ({ variant = 'dark' }) => {
  if (variant === 'light') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="animate-aurora absolute -top-28 -right-24 h-[380px] w-[380px] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(128, 82, 255, 0.34) 0%, rgba(47, 212, 189, 0.18) 55%, transparent 75%)',
          }}
        />
        <div
          className="animate-aurora-reverse absolute -bottom-28 -left-24 h-[360px] w-[360px] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 184, 41, 0.24) 0%, rgba(98, 182, 234, 0.2) 55%, transparent 75%)',
          }}
        />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Subtle architectural dot/grid hairlines */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(247,244,238,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(247,244,238,0.45) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 80%)',
        }}
      />

      {/* Bioluminescent drifting orbs */}
      <div
        className="animate-aurora absolute -top-32 right-[6%] h-[420px] w-[420px] rounded-full opacity-30 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(47, 212, 189, 0.38) 0%, rgba(98, 182, 234, 0.22) 45%, transparent 72%)',
        }}
      />
      <div
        className="animate-aurora-reverse absolute -bottom-36 left-[4%] h-[400px] w-[400px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(157, 144, 242, 0.34) 0%, rgba(233, 207, 159, 0.2) 50%, transparent 74%)',
        }}
      />
    </div>
  );
};
