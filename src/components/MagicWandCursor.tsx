import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

const SPARK_COLORS = ['#2FD4BD', '#62B6EA', '#E9C88F', '#E59BE6', '#9D90F2', '#FFB829'];

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  rotation: number;
  vr: number;
}

/**
 * Custom magic-wand cursor (🪄) with animated Cookie-colored fairy-dust sparkles
 * for fine-pointer desktop screens. Leaves touch devices untouched.
 */
export const MagicWandCursor: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [tiltDeg, setTiltDeg] = useState(-12);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const smoothX = useSpring(mouseX, { stiffness: 750, damping: 38, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 750, damping: 38, mass: 0.35 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;

    setEnabled(true);
    document.documentElement.classList.add('magic-wand-active');

    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9998';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: SparkParticle[] = [];
    let lastX = -100;
    let lastY = -100;
    let rafId = 0;

    const spawn = (x: number, y: number, count: number, speed = 1.6) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const mag = (0.3 + Math.random() * 0.9) * speed;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * mag,
          vy: Math.sin(angle) * mag - 0.35,
          size: 2.2 + Math.random() * 3.4,
          color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
          alpha: 0.95,
          decay: 0.024 + Math.random() * 0.02,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.16,
        });
      }
      if (particles.length > 140) {
        particles.splice(0, particles.length - 140);
      }
    };

    const drawStar = (c: CanvasRenderingContext2D, p: SparkParticle) => {
      c.save();
      c.globalAlpha = Math.max(0, p.alpha);
      c.translate(p.x, p.y);
      c.rotate(p.rotation);
      c.fillStyle = p.color;
      c.shadowBlur = 8;
      c.shadowColor = p.color;
      c.beginPath();
      // 4-point magic sparkle star
      const s = p.size;
      c.moveTo(0, -s);
      c.quadraticCurveTo(0, 0, s, 0);
      c.quadraticCurveTo(0, 0, 0, s);
      c.quadraticCurveTo(0, 0, -s, 0);
      c.quadraticCurveTo(0, 0, 0, -s);
      c.closePath();
      c.fill();
      c.restore();
    };

    const tick = () => {
      if (ctx) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.025;
          p.rotation += p.vr;
          p.alpha -= p.decay;
          if (p.alpha <= 0) {
            particles.splice(i, 1);
          } else {
            drawStar(ctx, p);
          }
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      const dx = e.clientX - lastX;
      if (Math.hypot(dx, e.clientY - lastY) > 6) {
        spawn(e.clientX, e.clientY, 2, 1.3);
        setTiltDeg(Math.max(-28, Math.min(12, -12 + dx * 0.45)));
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    const onDown = (e: MouseEvent) => {
      setClicking(true);
      spawn(e.clientX, e.clientY, 12, 2.8);
    };
    const onUp = () => setClicking(false);
    const onLeave = () => setVisible(false);

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.documentElement.classList.remove('magic-wand-active');
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      canvas.remove();
    };
  }, [prefersReducedMotion, mouseX, mouseY]);

  if (!enabled || !visible || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] select-none"
      style={{
        x: smoothX,
        y: smoothY,
      }}
    >
      <motion.div
        animate={{
          rotate: clicking ? tiltDeg - 18 : tiltDeg,
          scale: clicking ? 0.88 : 1,
        }}
        transition={{ type: 'spring', stiffness: 450, damping: 20 }}
        className="-translate-x-1 -translate-y-1 flex items-center justify-center drop-shadow-[0_4px_12px_rgba(233,207,159,0.55)]"
      >
        <span className="text-[26px] leading-none block">🪄</span>
      </motion.div>
    </motion.div>
  );
};
