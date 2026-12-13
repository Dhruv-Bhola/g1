import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';
import { NAV } from '../data/content.js';
import { useMotionPref } from '../context/MotionContext.jsx';

export default function Navbar() {
  const { motionOn, setMotionOn } = useMotionPref();
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-bold">
          <Flame size={18} className="text-sage" /> dhruv.
        </a>
        <div className="hidden gap-8 text-sm text-muted md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="transition hover:text-ink">{n.label}</a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button
            role="switch" aria-checked={motionOn} onClick={() => setMotionOn(!motionOn)}
            className="meta flex items-center gap-2 rounded-full border border-line px-3 py-1.5"
          >
            <span className={`relative h-4 w-7 rounded-full ${motionOn ? 'bg-moss' : 'bg-line'}`}>
              <motion.span layout className="absolute top-0.5 h-3 w-3 rounded-full bg-ink"
                style={{ left: motionOn ? 14 : 2 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
            </span>
            Motion {motionOn ? 'on' : 'off'}
          </button>
          <a href="#contact" className="pill-outline">Let's talk</a>
        </div>
      </nav>
    </header>
  );
}
