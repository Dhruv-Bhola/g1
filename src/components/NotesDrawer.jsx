import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

// Headline numbers per project id, taken from the project notes.
const METRICS = {
  1: [['192', 'image tiles'], ['Dhok', 'Rajasthan site'], ['2', 'benchmark layers']],
  2: [['45.84%', 'Macro F1 (UPerNet)'], ['32.70%', 'mIoU'], ['67.55%', 'cross-region pixel acc.'], ['2,433', 'PASTIS sequences']],
  3: [['SIH 2026', 'institute nominee'], ['SCRB', 'Bhopal field input']],
  4: [['2', 'deploy targets'], ['JWT', 'auth'], ['Flask', 'ML microservice']],
  5: [['0.61', 'R² (linear reg.)'], ['₹2,356', 'MAE'], ['11K+', 'transactions'], ['0.65', 'precision, 2 classes']],
};

/** Right-hand slide-over. `project` = null closes it. */
export default function NotesDrawer({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[60]">
          <motion.div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside role="dialog" aria-modal="true" aria-label={`${project.title} notes`}
            className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-line bg-surface p-8"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}>
            <div className="flex items-start justify-between gap-4">
              <p className="meta">0{project.id} / {project.category}</p>
              <button ref={closeRef} onClick={onClose} aria-label="Close project notes"
                className="rounded-full border border-line p-2 transition hover:bg-hover"><X size={16} /></button>
            </div>
            <h3 className="mt-4 text-3xl font-bold">{project.title}</h3>
            <p className="mt-3 text-muted">{project.summary}</p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {(METRICS[project.id] || []).map(([v, l]) => (
                <div key={l} className="rounded-xl border border-line bg-bg p-4">
                  <div className="text-2xl font-bold text-sage">{v}</div>
                  <div className="meta mt-1">{l}</div>
                </div>
              ))}
            </div>

            <p className="meta mt-8">Technical breakdown</p>
            <ul className="mt-3 space-y-4">
              {project.notes.map((n, i) => (
                <li key={i} className="border-l border-moss pl-4 text-sm leading-relaxed">{n}</li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.stack.map((s) => <span key={s} className="meta rounded-full border border-line px-3 py-1">{s}</span>)}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
