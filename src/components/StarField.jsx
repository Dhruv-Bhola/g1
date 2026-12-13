import { useEffect, useRef } from 'react';
import { useMotionPref } from '../context/MotionContext.jsx';

/** Drifting micro-dot canvas. Motion off => one static, crisp frame. Pauses when offscreen. */
export default function StarField({ count = 90 }) {
  const ref = useRef(null);
  const { motionOn } = useMotionPref();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, visible = true, stars = [];

    const seed = () => {
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.2 + 0.3,
        vx: (Math.random() - 0.5) * 0.14, vy: -Math.random() * 0.12 - 0.02,
        p: Math.random() * Math.PI * 2, tw: Math.random() * 0.03 + 0.008,
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const a = 0.2 + 0.5 * (0.5 + 0.5 * Math.sin(s.p));
        ctx.fillStyle = `rgba(212,228,200,${a})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      }
    };
    const tick = () => {
      if (visible) {
        for (const s of stars) {
          s.x += s.vx; s.y += s.vy; s.p += s.tw;
          if (s.x < -2) s.x = w + 2; if (s.x > w + 2) s.x = -2;
          if (s.y < -2) s.y = h + 2;
        }
        draw();
      }
      raf = requestAnimationFrame(tick);
    };
    const resize = () => {
      const b = canvas.parentElement.getBoundingClientRect();
      w = b.width; h = b.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed(); draw();
    };

    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas.parentElement);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(canvas);
    if (motionOn) raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [motionOn, count]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
