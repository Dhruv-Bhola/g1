import { useEffect, useRef } from 'react';
import { useMotionPref } from '../context/MotionContext.jsx';

/**
 * Renders `word` as a grid of sage dots on a canvas. Dots assemble on load, scatter away from the
 * pointer and spring back. With Motion off it renders plain bold text instead.
 */
export default function DotMatrixWord({ word = 'meaningful.', step = 5 }) {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const mouse = useRef({ x: -9999, y: -9999 });
  const { motionOn } = useMotionPref();

  useEffect(() => {
    if (!motionOn) return;
    const el = wrap.current, cv = canvas.current, ctx = cv.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, token = 0, lastW = 0, visible = true, dead = false, parts = [];

    const build = async () => {
      const t = ++token;
      try { await document.fonts.load('800 100px "Plus Jakarta Sans"'); } catch { /* fall back to Inter */ }
      if (dead || t !== token) return;
      w = Math.max(220, Math.floor(el.getBoundingClientRect().width));
      let fs = Math.min(w / 5.9, 150);
      const off = document.createElement('canvas');
      const o = off.getContext('2d', { willReadFrequently: true });
      const font = (s) => `800 ${s}px "Plus Jakarta Sans", Inter, sans-serif`;
      o.font = font(fs);
      fs *= Math.min(1, (w - 4) / o.measureText(word).width); // never overflow the container
      h = Math.ceil(fs * 1.3);
      off.width = w; off.height = h;
      o.font = font(fs); o.fillStyle = '#fff'; o.textBaseline = 'alphabetic';
      o.fillText(word, 0, fs * 0.95);
      const data = o.getImageData(0, 0, w, h).data;

      cv.width = w * dpr; cv.height = h * dpr; cv.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      parts = [];
      for (let y = Math.floor(step / 2); y < h; y += step)
        for (let x = Math.floor(step / 2); x < w; x += step)
          if (data[(y * w + x) * 4 + 3] > 140)
            parts.push({ hx: x, hy: y, x: Math.random() * w, y: Math.random() * h, vx: 0, vy: 0 });
    };

    const R = 80, R2 = R * R, r = step * 0.36;
    const tick = () => {
      if (visible && parts.length) {
        const m = mouse.current;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D4E4C8';
        ctx.beginPath();
        for (const p of parts) {
          const dx = p.x - m.x, dy = p.y - m.y, d2 = dx * dx + dy * dy;
          if (d2 < R2 && d2 > 0.01) {
            const d = Math.sqrt(d2), f = (1 - d / R) * 6;
            p.vx += (dx / d) * f; p.vy += (dy / d) * f; // push away from the pointer
          }
          p.vx += (p.hx - p.x) * 0.06; p.vy += (p.hy - p.y) * 0.06; // spring home
          p.vx *= 0.84; p.vy *= 0.84;
          p.x += p.vx; p.y += p.vy;
          ctx.moveTo(p.x + r, p.y); ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(() => {
      const nw = Math.round(el.getBoundingClientRect().width);
      if (nw !== lastW) { lastW = nw; build(); }
    });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(cv);
    raf = requestAnimationFrame(tick);
    return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [motionOn, word, step]);

  const move = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    mouse.current = { x: e.clientX - b.left, y: e.clientY - b.top };
  };
  const leave = () => { mouse.current = { x: -9999, y: -9999 }; };

  return (
    <span ref={wrap} className="block w-full max-w-[920px]">
      <span className="sr-only">{word}</span>
      {motionOn ? (
        <canvas ref={canvas} aria-hidden className="block w-full" style={{ height: 120 }}
          onPointerMove={move} onPointerLeave={leave} />
      ) : (
        <span aria-hidden className="block text-5xl font-extrabold text-sage md:text-8xl">{word}</span>
      )}
    </span>
  );
}
