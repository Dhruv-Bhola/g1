import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TIMELINE } from '../data/content.js';
import { useMotionPref } from '../context/MotionContext.jsx';

const EDUCATION = [
  { tag: 'MCA • 2025 – 2028', title: 'Master of Computer Applications', org: 'IIIT Bhopal',
    lines: ['CGPA 9.84', 'AIR 979 in NIMCET 2025 (Score: 337, 1st Attempt)', "Institute Delegate at Version'26 (NIT Trichy)"] },
  { tag: 'BCA • 2022 – 2025', title: 'Bachelor of Computer Applications', org: 'Gold Medalist',
    lines: ['CGPA 9.78'] },
  { tag: 'Campus leadership', title: 'Community roles', org: null,
    lines: ['MCA Class Representative (IIIT Bhopal)', 'Google Gemini Campus Ambassador (GID: 6023)'] },
];

/** Slowly rotating 8-point asterisk = four lines through a shared centre. */
function Asterisk({ size = 56 }) {
  const { motionOn } = useMotionPref();
  return (
    <motion.svg viewBox="0 0 64 64" width={size} height={size} aria-hidden
      animate={{ rotate: motionOn ? 360 : 0 }}
      transition={motionOn ? { duration: 40, repeat: Infinity, ease: 'linear' } : { duration: 0.3 }}>
      {[0, 45, 90, 135].map((a) => (
        <line key={a} x1="32" y1="6" x2="32" y2="58" stroke="#D4E4C8" strokeWidth="3" strokeLinecap="round"
          transform={`rotate(${a} 32 32)`} />
      ))}
      <circle cx="32" cy="32" r="3.5" fill="#0B0E0C" />
    </motion.svg>
  );
}

function Entry({ e, i, n, progress, motionOn }) {
  // Dot lights up once the illuminated line reaches this chapter.
  const t = (i + 0.3) / n;
  const lit = useTransform(progress, [t - 0.05, t], ['#222A25', '#D4E4C8']);
  return (
    <li className="relative pb-16 pl-10 last:pb-0">
      <motion.span aria-hidden className="absolute left-[5px] top-2 h-3 w-3 rounded-full border border-moss"
        style={{ backgroundColor: motionOn ? lit : '#D4E4C8' }} />
      <p className="meta flex items-center gap-3">
        {e.when}
        {e.now && (
          <span className="flex items-center gap-1.5 rounded-full border border-moss px-2 py-0.5 text-sage">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sage" />Now
          </span>
        )}
      </p>
      <h3 className="mt-3 text-2xl font-bold">{e.role}</h3>
      <p className="mt-1 text-sm text-sage">{e.org}</p>
      <p className="mt-3 max-w-xl leading-relaxed text-muted">{e.text}</p>
    </li>
  );
}

/** Vertical timeline; the sage fill grows with scroll (static + full when Motion is off). */
function Timeline() {
  const ref = useRef(null);
  const { motionOn } = useMotionPref();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 55%'] });
  const fill = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  return (
    <div ref={ref} className="relative">
      <div className="absolute bottom-2 left-[11px] top-2 w-px bg-line">
        <motion.div className="w-full bg-sage shadow-[0_0_12px_#D4E4C8]" style={{ height: motionOn ? fill : '100%' }} />
      </div>
      <ol>
        {TIMELINE.map((e, i) => (
          <Entry key={e.role} e={e} i={i} n={TIMELINE.length} progress={scrollYProgress} motionOn={motionOn} />
        ))}
      </ol>
    </div>
  );
}

export default function Journey() {
  return (
    <section id="journey" className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid gap-16 lg:grid-cols-[2fr_3fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Asterisk />
          <p className="meta mt-6">03 / The journey</p>
          <h2 className="mt-3 text-4xl font-bold md:text-5xl">Not a straight line. My kind of path.</h2>
          <p className="mt-4 max-w-md text-muted">
            Laboratories, classrooms, and code. Different environments. The same curiosity.
          </p>
          <div className="mt-10 rounded-2xl border border-line bg-surface p-6">
            <p className="meta">Learning, continued</p>
            <div className="mt-5 space-y-6">
              {EDUCATION.map((ed) => (
                <div key={ed.title} className="border-l border-moss pl-4">
                  <p className="meta">{ed.tag}</p>
                  <p className="mt-1 font-semibold">
                    {ed.title}{ed.org && <span className="font-normal text-sage"> — {ed.org}</span>}
                  </p>
                  <ul className="mt-1 space-y-0.5 text-sm text-muted">
                    {ed.lines.map((l) => <li key={l}>{l}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Timeline />
      </div>
    </section>
  );
}
