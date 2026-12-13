import { useState } from 'react';
import { motion } from 'framer-motion';
import { EMAIL, LINKS } from '../data/content.js';
import { useToast } from '../hooks/useToast.js';
import { useMotionPref } from '../context/MotionContext.jsx';
import DotMatrixWord from './DotMatrixWord.jsx';

/** Glowing micro-particles that stream out of the button's underside while hovered. */
function Thruster() {
  return (
    <span aria-hidden className="pointer-events-none absolute left-4 right-4 top-full">
      {Array.from({ length: 9 }, (_, i) => (
        <motion.span key={i} className="absolute h-1.5 w-1.5 rounded-full bg-sage"
          style={{ left: `${(i / 8) * 100}%`, boxShadow: '0 0 8px #D4E4C8' }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: [2, 26 + (i % 3) * 10], opacity: [0.9, 0], scale: [1, 0.3] }}
          transition={{ duration: 0.8 + (i % 3) * 0.15, repeat: Infinity, delay: i * 0.08, ease: 'easeOut' }} />
      ))}
    </span>
  );
}

function Social({ href, label, sub }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="group block">
      <span className="font-semibold">
        {label}{' '}
        <span className="inline-block text-sage transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1">↗</span>
      </span>
      <span className="meta mt-1 block">{sub}</span>
    </a>
  );
}

export default function Footer() {
  const [toast, show] = useToast();
  const { motionOn } = useMotionPref();
  const [hover, setHover] = useState(false);

  const connect = async () => {
    try { await navigator.clipboard.writeText(EMAIL); } catch { /* clipboard may be blocked; still open mail */ }
    show(`Email copied: ${EMAIL}`);
    window.location.href = `mailto:${EMAIL}`;
  };

  return (
    <footer id="contact" className="border-t border-line">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <p className="meta">05 / Start a conversation — something on your mind?</p>
        <h2 className="mt-4 text-4xl font-bold md:text-6xl">
          Let's build something <DotMatrixWord word="meaningful." />
        </h2>
        <p className="mt-6 max-w-xl text-muted">
          Interesting problems. Thoughtful teams. Technology that makes a difference.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
          <button onClick={connect} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
            onFocus={() => setHover(true)} onBlur={() => setHover(false)} className="pill-sage relative">
            Let's connect ↗
            {hover && motionOn && <Thruster />}
          </button>
          <Social href={LINKS.github} label="GitHub" sub="Explore code" />
          <Social href={LINKS.linkedin} label="LinkedIn" sub="Find me on LinkedIn" />
        </div>
      </div>
      <div className="meta mx-auto flex max-w-7xl flex-wrap justify-between gap-3 border-t border-line px-6 py-5">
        <span>dhruv. • © 2026 Dhruv Bhola</span>
        <span>Built with curiosity & a little light</span>
        <span>Bhopal / Hyderabad, India • <a href="#top" className="hover:text-ink">Back to top ↑</a></span>
      </div>
      {toast && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} role="status"
          className="fixed bottom-6 right-6 z-50 rounded-lg border border-line bg-surface px-4 py-3 text-sm shadow-lg">
          {toast}
        </motion.div>
      )}
    </footer>
  );
}
