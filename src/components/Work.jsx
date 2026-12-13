import { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { PROJECTS, FILTERS } from '../data/content.js';
import Schematic from './schematics/Schematic.jsx';
import NotesDrawer from './NotesDrawer.jsx';

function ProjectCard({ p, onOpen }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.article layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)} onBlur={() => setHovered(false)}
      className={`overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:bg-hover ${p.featured ? 'md:col-span-2' : ''}`}>
      <div className={`relative border-b border-line ${p.featured ? 'h-64' : 'h-56'}`}>
        <Schematic type={p.schematic} hovered={hovered} />
        <span className="meta absolute bottom-3 left-4">{p.caption}</span>
      </div>
      <div className="p-6">
        <p className="meta">0{p.id} / {p.category}</p>
        <h3 className="mt-2 text-2xl font-bold">{p.title}</h3>
        <p className="mt-2 text-muted">{p.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {p.stack.map((s) => <span key={s} className="meta rounded-full border border-line px-3 py-1">{s}</span>)}
        </div>
        <button onClick={() => onOpen(p)} className="pill-outline meta mt-6">Project notes ↗</button>
      </div>
    </motion.article>
  );
}

export default function Work() {
  const [active, setActive] = useState('All work');
  const [open, setOpen] = useState(null);
  const list = PROJECTS.filter((p) => active === 'All work' || p.category === active);
  return (
    <section id="work" className="mx-auto max-w-7xl px-6 py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="meta">01 / Selected work</p>
          <h2 className="mt-3 text-4xl font-bold md:text-5xl">Ideas, made real.</h2>
        </div>
        <div className="max-w-xs">
          <p className="meta">From idea to interaction</p>
          <p className="mt-1 text-sm text-muted">A few things I've built. Each one, a different kind of problem.</p>
        </div>
      </div>
      <LayoutGroup>
        <div className="mt-10 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setActive(f)} className="relative rounded-full px-4 py-2 text-sm">
              {active === f && <motion.span layoutId="tab" className="absolute inset-0 rounded-full border border-line bg-hover" />}
              <span className="relative">{f === 'All work' ? `All work (0${PROJECTS.length})` : f}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p) => <ProjectCard key={p.id} p={p} onOpen={setOpen} />)}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
      <NotesDrawer project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
