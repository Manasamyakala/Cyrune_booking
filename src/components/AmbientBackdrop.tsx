import React from 'react';

interface AmbientBackdropProps {
  variant?: 'dark' | 'light';
}

/**
 * Atmospheric drifting backdrop inspired by bioluminescent orb terminals (dark)
 * and warm tactile showroom canvases (light).
 */
export const AmbientBackdrop: React.FC<AmbientBackdropProps> = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Subtle blueprint grid on deep Cyrune blue */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(191,219,254,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(191,219,254,0.35) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 82%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 82%)',
        }}
      />

      {/* Soft bioluminescent blue & Cookie aura washes */}
      <div
        className="animate-aurora absolute -top-32 right-[6%] h-[420px] w-[420px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(98, 182, 234, 0.28) 0%, rgba(47, 212, 189, 0.16) 45%, transparent 72%)',
        }}
      />
      <div
        className="animate-aurora-reverse absolute -bottom-36 left-[4%] h-[400px] w-[400px] rounded-full opacity-30 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(157, 144, 242, 0.24) 0%, rgba(233, 207, 159, 0.14) 50%, transparent 74%)',
        }}
      />
    </div>
  );
};
