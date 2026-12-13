import { motion } from 'framer-motion';
import { useMotionPref } from '../context/MotionContext.jsx';

/** Minimal line-art diya with a soft radial glow and a gently flickering flame. */
export default function Diya({ size = 180 }) {
  const { motionOn } = useMotionPref();
  const flicker = motionOn
    ? { animate: { scaleY: [1, 1.07, 0.95, 1.04, 1], scaleX: [1, 0.96, 1.03, 0.98, 1] },
        transition: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' } }
    : {};
  const glow = motionOn
    ? { animate: { opacity: [0.55, 0.9, 0.6, 0.85, 0.55] }, transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' } }
    : { style: { opacity: 0.7 } };

  return (
    <svg viewBox="0 0 200 200" width={size} height={size} role="img" aria-label="A glowing diya flame">
      <defs>
        <radialGradient id="diya-glow" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#D4E4C8" stopOpacity="0.55" />
          <stop offset="45%" stopColor="#7FA88A" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#7FA88A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <motion.circle cx="100" cy="86" r="96" fill="url(#diya-glow)" {...glow} />
      {/* bowl */}
      <g fill="none" stroke="#D4E4C8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M44 124 Q100 196 156 124 Z" />
        <path d="M44 124 Q36 118 30 112 M156 124 Q164 118 170 112" />
        <path d="M70 168 L130 168" opacity=".5" />
        <path d="M100 124 L100 108" />
        {/* outer flame */}
        <motion.g style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }} {...flicker}>
          <path d="M100 36 C119 66 126 88 100 110 C74 88 81 66 100 36 Z" fill="#D4E4C8" fillOpacity=".12" />
          <path d="M100 66 C108 80 110 92 100 104 C90 92 92 80 100 66 Z" stroke="#7FA88A" />
        </motion.g>
      </g>
    </svg>
  );
}
