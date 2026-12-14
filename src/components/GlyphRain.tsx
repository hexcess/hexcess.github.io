import { useEffect, useRef } from 'react';

const GLYPHS = '01<>$#ABCDEF';

/** Dim rain of hex glyphs behind the content. Off with reduced motion,
 *  paused while the tab is hidden. */
export default function GlyphRain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, cols = 0;
    let drops: number[] = [];
    let speeds: number[] = [];
    const CELL = 18;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      cols = Math.ceil(w / CELL);
      drops = Array.from({ length: cols }, () =>
        Math.floor((Math.random() * h) / CELL)
      );
      speeds = Array.from({ length: cols }, () => 0.4 + Math.random() * 0.8);
      ctx.fillStyle = '#0B0C0E';
      ctx.fillRect(0, 0, w, h);
    };
    resize();
    window.addEventListener('resize', resize);

    let timer: ReturnType<typeof setInterval>;
    const draw = () => {
      ctx.fillStyle = 'rgba(11, 12, 14, 0.14)';
      ctx.fillRect(0, 0, w, h);
      ctx.font = '13px "Fira Code", monospace';
      for (let i = 0; i < cols; i++) {
        const ch = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        const red = Math.random() < 0.06;
        ctx.fillStyle = red ? 'rgba(225, 37, 27, 0.28)' : 'rgba(120, 126, 134, 0.14)';
        ctx.fillText(ch, i * CELL, drops[i] * CELL);
        drops[i] += speeds[i];
        if (drops[i] * CELL > h && Math.random() > 0.985) drops[i] = 0;
      }
    };
    timer = setInterval(draw, 66);

    const onVis = () => {
      clearInterval(timer);
      if (!document.hidden) timer = setInterval(draw, 66);
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      clearInterval(timer);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={ref} className="bg" aria-hidden="true" />;
}
