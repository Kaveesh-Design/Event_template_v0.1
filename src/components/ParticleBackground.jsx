import React, { useEffect, useRef } from 'react';

export default function ParticleBackground({
  mode = 'dust',
  className = '',
  burstTrigger = 0,
  density = 1,
}) {
  const canvasRef = useRef(null);
  const burstParticlesRef = useRef([]);

  useEffect(() => {
    if (burstTrigger === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cx = canvas.clientWidth / 2;
    const cy = canvas.clientHeight / 2;
    const count = window.innerWidth < 640 ? 48 : 96;

    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = 1.6 + Math.random() * 6.5;
      burstParticlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 1.2,
        radius: 1.2 + Math.random() * 3.4,
        alpha: 0.95,
        decay: 0.008 + Math.random() * 0.014,
        color: Math.random() > 0.35 ? '226, 200, 134' : '255, 250, 232',
      });
    }
  }, [burstTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = null;

    const resize = () => {
      const parent = canvas.parentElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = mode === 'section' && parent ? parent.clientWidth : window.innerWidth;
      height = mode === 'section' && parent ? parent.clientHeight : window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const isMobile = window.innerWidth < 640;
    const baseCount = isMobile ? 22 : 48;
    const count = Math.round(baseCount * density);

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * (mode === 'green' ? 2.4 : 2.1),
      vx: (Math.random() - 0.5) * 0.28 + (mode === 'dust' ? 0.14 : 0),
      vy: -0.1 - Math.random() * 0.28,
      baseAlpha: 0.18 + Math.random() * 0.48,
      phase: Math.random() * Math.PI * 2,
      color:
        mode === 'green'
          ? Math.random() > 0.42
            ? '168, 185, 165'
            : '197, 164, 93'
          : Math.random() > 0.35
            ? '226, 200, 134'
            : '247, 247, 240',
    }));

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x > width + 12) p.x = -12;
          if (p.x < -12) p.x = width + 12;
        }

        const twinkle = 0.65 + 0.35 * Math.sin(time * 0.0014 + p.phase);
        const alpha = p.baseAlpha * twinkle;

        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.2);
        g.addColorStop(0, `rgba(${p.color}, ${alpha})`);
        g.addColorStop(1, `rgba(${p.color}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render opening burst particles if active
      if (burstParticlesRef.current.length > 0) {
        const nextBurst = [];
        for (const bp of burstParticlesRef.current) {
          bp.x += bp.vx;
          bp.y += bp.vy;
          bp.vx *= 0.985;
          bp.vy *= 0.985;
          bp.alpha -= bp.decay;
          if (bp.alpha > 0.01) {
            const g = ctx.createRadialGradient(bp.x, bp.y, 0, bp.x, bp.y, bp.radius * 3.8);
            g.addColorStop(0, `rgba(${bp.color}, ${bp.alpha})`);
            g.addColorStop(1, `rgba(${bp.color}, 0)`);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(bp.x, bp.y, bp.radius * 3.8, 0, Math.PI * 2);
            ctx.fill();
            nextBurst.push(bp);
          }
        }
        burstParticlesRef.current = nextBurst;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [mode, density]);

  return (
    <canvas
      ref={canvasRef}
      className={`particle-canvas ${mode === 'section' ? 'particle-canvas--section' : ''} ${className}`}
      aria-hidden="true"
    />
  );
}
