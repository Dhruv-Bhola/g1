import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { HERO_AVATAR_URL } from '../data/content.js';
import RotatingBadge from './RotatingBadge.jsx';
import { useMotionPref } from '../context/MotionContext.jsx';

const HIGHLIGHTS = [
  '2x ISRO Research Intern (NRSC & IIST)',
  'AIR 979 in NIMCET 2025 (1st Attempt)',
  'BCA Gold Medalist (9.78 CGPA)',
  'Google Gemini Ambassador (GID: 6023)',
];

/** Hanging ID badge: ambient sway + mouse tilt + glare + 180° flip. */
export default function LanyardCard() {
  const { motionOn } = useMotionPref();
  const [flipped, setFlipped] = useState(false);
  const ref = useRef(null);
  const mx = useMotionValue(0); // -0.5..0.5
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 150, damping: 15 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 150, damping: 15 });
  const glare = useTransform([mx, my], ([x, y]) =>
    `linear-gradient(${115 + x * 60}deg, transparent ${40 + y * 20}%, rgba(212,228,200,.14) 50%, transparent ${60 + y * 20}%)`);

  const onMove = (e) => {
    if (!motionOn) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };

  const face = 'absolute inset-0 rounded-2xl border border-line bg-surface p-6 [backface-visibility:hidden]';

  return (
    <div className="flex flex-col items-center">
      {/* strap + clasp */}
      <div className="h-24 w-4 bg-gradient-to-b from-moss/40 to-moss/80" />
      <div className="-mt-1 h-3 w-8 rounded-b bg-muted" />
      <motion.div
        className="relative"
        style={{ transformOrigin: 'top center' }}
        animate={motionOn ? { rotate: [-2.5, 2.5, -2.5] } : { rotate: 0 }}
        transition={motionOn ? { duration: 6, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}
      >
        <RotatingBadge />
        <motion.div
          ref={ref} onMouseMove={onMove} onMouseLeave={reset} onClick={() => setFlipped((f) => !f)}
          className="relative h-[440px] w-[320px] cursor-pointer [perspective:1000px]"
          style={{ rotateX: motionOn ? rotX : 0, rotateY: motionOn ? rotY : 0, transformStyle: 'preserve-3d' }}
        >
          <motion.div className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}
            animate={{ rotateY: flipped ? 180 : 0 }} transition={{ type: 'spring', stiffness: 90, damping: 16 }}>
            {/* FRONT */}
            <div className={face}>
              <div className="meta flex justify-between"><span>Identity // 01</span><span>Hyderabad / Bhopal, IN</span></div>
              <img src={HERO_AVATAR_URL} alt="Dhruv Bhola" className="mx-auto mt-6 h-48 w-48 rounded-xl border border-line object-cover grayscale" />
              <h3 className="mt-6 text-2xl font-bold">Dhruv Bhola</h3>
              <p className="mt-1 text-sm text-muted">MCA '28 • IIIT Bhopal (9.84 CGPA)</p>
              <button className="pill-outline meta absolute bottom-6 left-6">Flip the card ↻</button>
              {motionOn && <motion.div className="pointer-events-none absolute inset-0 rounded-2xl" style={{ background: glare }} />}
            </div>
            {/* BACK */}
            <div className={`${face} [transform:rotateY(180deg)]`}>
              <p className="meta">01 Curious by nature</p>
              <h3 className="mt-5 text-xl font-bold">AI/ML Project Intern</h3>
              <p className="text-sm text-muted">National Remote Sensing Centre (NRSC), ISRO</p>
              <ul className="mt-6 space-y-3 text-sm">
                {HIGHLIGHTS.map((h) => <li key={h} className="border-l border-moss pl-3">{h}</li>)}
              </ul>
              <p className="meta absolute bottom-6 left-6">Click to flip back ↻</p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
