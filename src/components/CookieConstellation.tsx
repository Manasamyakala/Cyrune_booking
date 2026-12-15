import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { COOKIES } from '../data/cyruneData';
import { CookieOrb } from './CookieOrb';

interface StarNode {
  xPct: number;
  yPct: number;
}

const COOKIE_NODE_POSITIONS: StarNode[] = [
  { xPct: 50, yPct: 16 }, // Nila (top center)
  { xPct: 83, yPct: 38 }, // Ori (upper right)
  { xPct: 72, yPct: 79 }, // Milo (lower right)
  { xPct: 28, yPct: 79 }, // Luma (lower left)
  { xPct: 17, yPct: 38 }, // Tavi (upper left)
];

const CONSTELLATION_EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 0],
  [0, 2],
  [1, 3],
  [4, 2],
];

const PARTICLE_COLORS = ['#0D7A6B', '#1A71A8', '#8052FF', '#A17118', '#863B88', '#101B36'];

interface CookieConstellationProps {
  compact?: boolean;
}

/**
 * Interactive black-velvet constellation explanation of the 5 Cookies,
 * inspired by the "Your workplace has the answer." (Dala) constellation design.
 */
export const CookieConstellation: React.FC<CookieConstellationProps> = ({ compact = false }) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });

  // Auto-cycle smoothly across the 5 Cookies unless hovered/selected manually
  useEffect(() => {
    if (prefersReducedMotion || paused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % COOKIES.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion, paused]);

  // Constellation twinkling triangular particle field on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles = Array.from({ length: 85 }, (_, i) => {
      const angle = (i / 85) * Math.PI * 2 + Math.random() * 0.4;
      const radius = 0.14 + Math.random() * 0.34;
      return {
        baseX: 0.5 + Math.cos(angle) * radius * 1.05,
        baseY: 0.5 + Math.sin(angle) * radius * 0.95,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.012,
        size: 2.2 + Math.random() * 3.4,
        rot: Math.random() * Math.PI * 2,
        color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
        alphaBase: 0.38 + Math.random() * 0.52,
      };
    });

    let rafId = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, rect.width * dpr);
      canvas.height = Math.max(1, rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let t = 0;
    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);
      t += prefersReducedMotion ? 0 : 1;

      const px = pointerRef.current.x * w;
      const py = pointerRef.current.y * h;

      for (const p of particles) {
        const driftX = prefersReducedMotion ? 0 : Math.sin(t * p.speed + p.phase) * 9;
        const driftY = prefersReducedMotion ? 0 : Math.cos(t * p.speed * 0.9 + p.phase) * 9;
        let x = p.baseX * w + driftX;
        let y = p.baseY * h + driftY;

        if (pointerRef.current.active && !prefersReducedMotion) {
          const dx = px - x;
          const dy = py - y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130 && dist > 1) {
            const pull = ((130 - dist) / 130) * 14;
            x += (dx / dist) * pull;
            y += (dy / dist) * pull;
          }
        }

        const twinkle = prefersReducedMotion
          ? p.alphaBase
          : p.alphaBase * (0.65 + 0.35 * Math.sin(t * 0.03 + p.phase));

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(p.rot + (prefersReducedMotion ? 0 : t * 0.005));
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        // Crisp triangular spark inspired by the Dala constellation aesthetic
        ctx.moveTo(0, -p.size);
        ctx.lineTo(p.size * 0.86, p.size * 0.72);
        ctx.lineTo(-p.size * 0.86, p.size * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    window.addEventListener('resize', resize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReducedMotion]);

  const activeCookie = COOKIES[activeIdx] || COOKIES[0];

  return (
    <section
      className={`relative overflow-hidden bg-white text-[#101B36] border-t border-[#101B36]/10 ${
        compact ? 'py-14 sm:py-18' : 'py-14 sm:py-20'
      }`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Subtle pastel Cookie aura on pure white */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[8%] h-[420px] w-[420px] rounded-full opacity-20 blur-3xl animate-aurora"
        style={{
          background: `radial-gradient(circle, ${activeCookie.color}44 0%, rgba(98,182,234,0.16) 48%, transparent 74%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-[4%] h-[360px] w-[360px] rounded-full opacity-15 blur-3xl animate-aurora-reverse"
        style={{
          background:
            'radial-gradient(circle, rgba(21,132,110,0.28) 0%, rgba(233,207,159,0.22) 55%, transparent 75%)',
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: Clean explanation on white */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A556D] mr-2">
                <Sparkles className="w-3.5 h-3.5 text-[#101B36]" aria-hidden="true" />
                Cookie constellation
              </span>
              {COOKIES.map((cookie, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={cookie.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all"
                    style={{
                      backgroundColor: isSelected ? '#101B36' : '#F8FAFC',
                      color: isSelected ? '#FFFFFF' : '#4A556D',
                      border: `1px solid ${isSelected ? '#101B36' : 'rgba(16,27,54,0.15)'}`,
                    }}
                  >
                    <CookieOrb color={cookie.color} size="xs" pulse={false} />
                    {cookie.name}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCookie.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <div className="space-y-2">
                  <p
                    className="text-xs font-semibold uppercase tracking-[0.16em]"
                    style={{ color: activeCookie.onLightText }}
                  >
                    {activeCookie.job}
                  </p>
                  <h2 className="text-4xl sm:text-6xl font-normal tracking-[-0.04em] leading-[1.03] text-[#101B36]">
                    {activeCookie.name}{' '}
                    <span className="font-serif-italic" style={{ color: activeCookie.onLightText }}>
                      answers.
                    </span>
                  </h2>
                </div>

                <p className="text-lg sm:text-xl font-normal text-[#101B36] leading-relaxed">
                  {activeCookie.oneLine}.{' '}
                  <span className="text-[#4A556D]">{activeCookie.detailLine}</span>
                </p>

                {/* Minimalist whisper conversation line on white */}
                <div
                  className="border-l-2 pl-4 py-1 space-y-1.5"
                  style={{ borderColor: activeCookie.color }}
                >
                  <p className="text-xs text-[#4A556D]">
                    {activeCookie.conversation.customerName}: &ldquo;
                    {activeCookie.conversation.customerMessage}&rdquo;
                  </p>
                  <p className="text-sm text-[#101B36]">
                    <span className="font-semibold" style={{ color: activeCookie.onLightText }}>
                      {activeCookie.name}:
                    </span>{' '}
                    &ldquo;{activeCookie.conversation.assistantDraft}&rdquo;
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                to={compact ? `/cookies#${activeCookie.id}` : '/book-demo'}
                className="group inline-flex items-center gap-2 rounded-full bg-[#101B36] hover:bg-[#1A2A52] px-6 py-3 text-sm font-semibold text-white transition-all shadow-sm"
              >
                {compact ? `See ${activeCookie.name} live` : 'Book a 30-min demo'}
                <ArrowRight className="w-4 h-4 text-[#E9CF9F] transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              {!compact && (
                <a
                  href={`#${activeCookie.id}`}
                  className="text-sm font-semibold text-[#101B36] hover:underline transition-colors"
                >
                  Jump to {activeCookie.name}&apos;s conversation ↓
                </a>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Constellation Network on White */}
          <div
            className="lg:col-span-6 relative mx-auto w-full max-w-[480px] aspect-square select-none"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              pointerRef.current = {
                x: (e.clientX - rect.left) / rect.width,
                y: (e.clientY - rect.top) / rect.height,
                active: true,
              };
            }}
            onMouseLeave={() => {
              pointerRef.current.active = false;
            }}
          >
            {/* Particle canvas forming organic constellation cloud */}
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="absolute inset-0 h-full w-full pointer-events-none"
            />

            {/* Animated SVG constellation lines */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full pointer-events-none"
            >
              {CONSTELLATION_EDGES.map(([a, b], i) => {
                const pA = COOKIE_NODE_POSITIONS[a];
                const pB = COOKIE_NODE_POSITIONS[b];
                const touchesActive = a === activeIdx || b === activeIdx;
                return (
                  <motion.line
                    key={`${a}-${b}-${i}`}
                    x1={pA.xPct}
                    y1={pA.yPct}
                    x2={pB.xPct}
                    y2={pB.yPct}
                    stroke={touchesActive ? activeCookie.color : 'rgba(16,27,54,0.16)'}
                    strokeWidth={touchesActive ? 0.6 : 0.3}
                    strokeDasharray="1.8 1.4"
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { strokeDashoffset: [0, -6.4] }
                    }
                    transition={{
                      duration: touchesActive ? 2.4 : 6,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />
                );
              })}
            </svg>

            {/* Central Constellation Core */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { scale: [1, 1.08, 1] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-1/2 top-[51%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center text-center pointer-events-none"
            >
              <div
                className="h-20 w-20 rounded-full flex flex-col items-center justify-center border bg-white transition-colors duration-300"
                style={{
                  borderColor: `${activeCookie.color}99`,
                  boxShadow: `0 10px 28px -8px ${activeCookie.color}66`,
                }}
              >
                <CookieOrb color={activeCookie.color} size="md" />
                <span className="mt-1 text-[10px] font-semibold tracking-wider uppercase text-[#101B36]">
                  {activeCookie.name}
                </span>
              </div>
            </motion.div>

            {/* 5 Interactive Cookie Constellation Stars */}
            {COOKIES.map((cookie, idx) => {
              const pos = COOKIE_NODE_POSITIONS[idx];
              const isSelected = idx === activeIdx;
              return (
                <motion.button
                  key={cookie.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: [0, idx % 2 === 0 ? -6 : 6, 0],
                        }
                  }
                  transition={{
                    duration: 3.2 + idx * 0.35,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.12 }}
                  style={{
                    left: `${pos.xPct}%`,
                    top: `${pos.yPct}%`,
                    borderColor: isSelected ? cookie.color : `${cookie.color}75`,
                    backgroundColor: '#FFFFFF',
                    boxShadow: isSelected
                      ? `0 8px 24px -6px ${cookie.color}99`
                      : '0 8px 18px -10px rgba(16,27,54,0.2)',
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 cursor-pointer transition-colors"
                >
                  <CookieOrb color={cookie.color} size="sm" pulse={isSelected} />
                  <span className="text-xs font-semibold text-[#101B36]">{cookie.name}</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
