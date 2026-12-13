import { useState } from 'react';
import { motion } from 'framer-motion';
import { PORTRAIT_PHOTO_URL, LINKS, TOOLKIT } from '../data/content.js';
import { useMotionPref } from '../context/MotionContext.jsx';

// Dot-mask used for the halftone layer (dot size = backgroundSize below).
const DOTS = 'radial-gradient(circle, #000 38%, transparent 42%)';

/** Portrait that sits behind a dot-matrix mask and dissolves to full clarity on hover/focus/tap. */
function HalftonePortrait() {
  const [clear, setClear] = useState(false);
  const fill = 'absolute inset-0 h-full w-full object-cover';
  return (
    <div
      tabIndex={0}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setClear(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setClear(false)}
      onClick={(e) => e.nativeEvent.pointerType !== 'mouse' && setClear((c) => !c)} // touch / keyboard toggle
      onFocus={() => setClear(true)}
      onBlur={() => setClear(false)}
      className="relative aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-2xl border border-line bg-surface outline-none focus-visible:ring-1 focus-visible:ring-sage"
    >
      {/* halftone layer */}
      <img src={PORTRAIT_PHOTO_URL} alt="" aria-hidden className={fill}
        style={{ filter: 'grayscale(1) contrast(1.5) brightness(1.1)', WebkitMaskImage: DOTS, maskImage: DOTS,
                 WebkitMaskSize: '7px 7px', maskSize: '7px 7px' }} />
      {/* crisp layer fades in on top */}
      <motion.img src={PORTRAIT_PHOTO_URL} alt="Portrait of Dhruv Bhola" className={fill} initial={false}
        animate={{ opacity: clear ? 1 : 0, filter: clear ? 'grayscale(0.2) blur(0px)' : 'grayscale(1) blur(3px)' }}
        transition={{ duration: 0.7, ease: 'easeOut' }} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg/90 to-transparent" />
      <span className="meta absolute bottom-4 left-4">Hover to look a little closer ↗</span>
    </div>
  );
}

/** "Research × Engineering": hovered word stays sharp, the other softly blurs (Motion on only). */
function KineticHeadline() {
  const { motionOn } = useMotionPref();
  const [hot, setHot] = useState(null);
  const word = (id, text) => {
    const dim = motionOn && hot && hot !== id;
    return (
      <motion.span tabIndex={0} className="inline-block cursor-default outline-none"
        onMouseEnter={() => setHot(id)} onMouseLeave={() => setHot(null)}
        onFocus={() => setHot(id)} onBlur={() => setHot(null)}
        animate={{ filter: dim ? 'blur(5px)' : 'blur(0px)', opacity: dim ? 0.45 : 1 }}
        transition={{ duration: 0.35 }}>
        {text}
      </motion.span>
    );
  };
  return (
    <h3 className="flex flex-wrap items-baseline gap-x-4 text-4xl font-bold md:text-6xl">
      {word('r', 'Research')}
      <span aria-hidden className="text-sage"
        style={!motionOn ? { textShadow: '0 0 18px rgba(212,228,200,.75)' } : undefined}>×</span>
      {word('e', 'Engineering')}
    </h3>
  );
}

function Pillar({ n, title, text }) {
  return (
    <div className="border-t border-line pt-5">
      <p className="meta">{n} / {title}</p>
      <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
    </div>
  );
}

/** Infinite ticker when Motion is on; plain wrapped pill grid when off. */
function Toolkit() {
  const { motionOn } = useMotionPref();
  const doubled = [...TOOLKIT, ...TOOLKIT]; // -50% translate loops seamlessly
  return (
    <div className="mt-24 border-y border-line py-8">
      <p className="meta mx-auto mb-5 max-w-7xl px-6">The toolkit — I turn ideas into systems with</p>
      {motionOn ? (
        <div className="overflow-hidden">
          <div className="marquee-track gap-8 font-mono text-sm tracking-meta text-ink">
            {doubled.map((t, i) => (
              <span key={i} aria-hidden={i >= TOOLKIT.length} className="whitespace-nowrap">
                {t}&nbsp;&nbsp;<span className="text-sage">✦</span>
              </span>
            ))}
          </div>
        </div>
      ) : (
        <ul className="mx-auto flex max-w-7xl flex-wrap gap-2 px-6">
          {TOOLKIT.map((t) => (
            <li key={t} className="meta rounded-full border border-line px-3 py-1.5 text-ink">{t}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="meta">02 / A different perspective</p>
        <h2 className="mt-3 max-w-3xl text-4xl font-bold md:text-5xl">Engineer. Observer. Lifelong student.</h2>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[2fr_3fr]">
          <HalftonePortrait />
          <div>
            <KineticHeadline />
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
              From fine-tuning 300M-parameter Earth observation models at ISRO centers to shipping full-stack web
              systems and leading tech communities at IIIT Bhopal, my path has taught me to look beyond the model.
              I care about where data comes from, how pipelines behave under real-world spatial drift, and the
              people who rely on them.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <Pillar n="01" title="Research rigor"
                text="Reproducible satellite inference pipelines, cross-regional error analysis, and manuscript-grade ML evaluations at NRSC and IIST." />
              <Pillar n="02" title="Engineering execution"
                text="Strong algorithmic foundation (C++, Python, AIR 979 NIMCET) paired with full-stack architecture and agentic AI coding workflows." />
            </div>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer"
              className="group mt-10 inline-flex items-center gap-2 border-b border-moss pb-1 text-sage">
              More of my story on LinkedIn
              <span className="inline-block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            </a>
          </div>
        </div>
      </div>
      <Toolkit />
    </section>
  );
}
