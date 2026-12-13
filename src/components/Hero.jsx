import { motion } from 'framer-motion';
import LanyardCard from './LanyardCard.jsx';
import { useMotionPref } from '../context/MotionContext.jsx';

export default function Hero() {
  const { motionOn } = useMotionPref();
  const name = 'Dhruv Bhola.'.split('');
  return (
    <section id="top" className="relative mx-auto max-w-7xl px-6 pt-16">
      <div className="grid items-start gap-12 lg:grid-cols-[3fr_2fr]">
        <div className="pt-12">
          <p className="meta mb-6">AI Engineer. Research first.</p>
          <h1 className="text-5xl font-bold md:text-7xl" aria-label="Dhruv Bhola.">
            {name.map((c, i) => (
              <motion.span key={i} aria-hidden className="inline-block"
                initial={motionOn ? { opacity: 0, y: 24 } : false}
                animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04, duration: 0.5 }}>
                {c === ' ' ? '\u00A0' : c}
              </motion.span>
            ))}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            I build scalable AI systems and geospatial intelligence pipelines. Bringing together deep learning,
            satellite Earth observation, and full-stack software engineering.
          </p>
          <a href="#work" className="pill-sage mt-8 inline-block">Explore my work ↓</a>
        </div>
        <LanyardCard />
      </div>
      <div className="mt-16 flex items-center justify-between border-t border-line py-5">
        <span className="meta flex items-center gap-3">
          <span className="h-2 w-2 animate-pulse rounded-full bg-sage" />
          Currently: AI/ML Project Intern at NRSC, ISRO
        </span>
        <span className="meta hidden sm:block">Scroll to discover ↓</span>
      </div>
    </section>
  );
}
