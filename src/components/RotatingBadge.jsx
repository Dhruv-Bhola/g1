import { motion } from 'framer-motion';
import { useMotionPref } from '../context/MotionContext.jsx';

/** Circular text badge with a central 8-point star. Spins only when Motion is on. */
export default function RotatingBadge({ size = 120 }) {
  const { motionOn } = useMotionPref();
  const text = 'MADE OF CURIOSITY • NRSC ISRO • ';
  // 8-point star: alternating outer/inner radii
  const star = Array.from({ length: 16 }, (_, i) => {
    const r = i % 2 === 0 ? 13 : 5;
    const a = (Math.PI / 8) * i - Math.PI / 2;
    return `${(60 + r * Math.cos(a)).toFixed(2)},${(60 + r * Math.sin(a)).toFixed(2)}`;
  }).join(' ');

  return (
    <div className="pointer-events-none absolute -bottom-8 -left-14 z-10 rounded-full border border-line bg-bg/90 backdrop-blur"
         style={{ width: size, height: size }} aria-hidden>
      <motion.svg viewBox="0 0 120 120" width={size} height={size}
        animate={motionOn ? { rotate: 360 } : { rotate: 0 }}
        transition={motionOn ? { duration: 22, repeat: Infinity, ease: 'linear' } : { duration: 0.4 }}>
        <defs><path id="badge-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
        <text fill="#8C9A91" fontSize="9.5" fontFamily="JetBrains Mono, monospace" letterSpacing="2.2">
          <textPath href="#badge-circle" textLength="270" lengthAdjust="spacing">{text}</textPath>
        </text>
      </motion.svg>
      {/* star stays upright while the ring spins */}
      <svg viewBox="0 0 120 120" width={size} height={size} className="absolute inset-0">
        <polygon points={star} fill="#D4E4C8" />
        <circle cx="60" cy="60" r="2" fill="#0B0E0C" />
      </svg>
    </div>
  );
}
