import { motion } from 'framer-motion';
import { useMotionPref } from '../../context/MotionContext.jsx';

const SAGE = '#D4E4C8', MOSS = '#7FA88A', LINE = '#2a352e';
const mono = { fontFamily: 'JetBrains Mono, monospace' };

/* ---------- 1. Canopy: topo contours + bounding polygon + radar ---------- */
function Canopy({ hovered, on }) {
  const trees = [[160,95],[178,120],[222,88],[240,118],[196,142],[150,126],[250,98],[212,108]];
  return (
    <g>
      {Array.from({ length: 7 }, (_, i) => (
        <ellipse key={i} cx="200" cy="112" rx={34 + i * 26} ry={16 + i * 13}
          transform={`rotate(${-12 + i * 3} 200 112)`} fill="none" stroke={LINE} strokeWidth="1" />
      ))}
      {trees.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.2" fill={MOSS} opacity=".7" />)}
      <motion.polygon points="148,78 238,68 266,132 192,162 138,126" fill="rgba(127,168,138,.08)"
        stroke={SAGE} strokeWidth="1.4" strokeDasharray="6 4"
        animate={on ? { strokeDashoffset: [0, -40] } : {}} transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }} />
      {/* radar */}
      <motion.g animate={{ scale: hovered && on ? 1.25 : 1 }} style={{ transformOrigin: '205px 112px' }}
        transition={{ type: 'spring', stiffness: 160, damping: 14 }}>
        <line x1="175" y1="112" x2="235" y2="112" stroke={SAGE} strokeWidth="1" />
        <line x1="205" y1="82" x2="205" y2="142" stroke={SAGE} strokeWidth="1" />
        <circle cx="205" cy="112" r="22" fill="none" stroke={MOSS} strokeWidth="1" />
        {on && <motion.circle cx="205" cy="112" r="8" fill="none" stroke={SAGE}
          animate={{ r: [8, 30], opacity: [0.9, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }} />}
        <motion.line x1="205" y1="112" x2="205" y2="86" stroke={SAGE} strokeWidth="1.4"
          style={{ transformOrigin: '205px 112px' }}
          animate={on ? { rotate: 360 } : {}} transition={{ duration: 4, repeat: Infinity, ease: 'linear' }} />
        <circle cx="205" cy="112" r="2.5" fill={SAGE} />
      </motion.g>
    </g>
  );
}

/* ---------- 2. Spectral: 6 band sine waves ---------- */
function Spectral({ hovered, on }) {
  const bands = ['B2', 'B3', 'B4', 'B8', 'B11', 'B12'];
  const wave = (y, L, amp, ph) => {
    let d = '';
    for (let x = 0; x <= 620; x += 6) d += `${x ? 'L' : 'M'}${x} ${(y + amp * Math.sin((2 * Math.PI * x) / L + ph)).toFixed(1)}`;
    return d;
  };
  return (
    <g>
      <clipPath id="spec-clip"><rect x="46" y="14" width="340" height="196" /></clipPath>
      {bands.map((b, i) => {
        const y = 36 + i * 30, L = 80 + i * 22;
        return (
          <g key={b}>
            <text x="14" y={y + 3} fontSize="8" fill="#8C9A91" style={mono}>{b}</text>
            <line x1="46" x2="386" y1={y} y2={y} stroke={LINE} strokeDasharray="2 4" />
            <g clipPath="url(#spec-clip)">
              <motion.path d={wave(y, L, 9 + (i % 3) * 2, i)} fill="none" stroke={i % 2 ? MOSS : SAGE} strokeWidth="1.4"
                animate={on ? { x: [0, -L] } : {}}
                transition={{ duration: (L / (hovered ? 45 : 18)), repeat: Infinity, ease: 'linear' }} />
            </g>
          </g>
        );
      })}
    </g>
  );
}

/* ---------- 3. Chain: hash nodes + verification beam ---------- */
function Chain({ hovered, on }) {
  const N = [[56,64,'a3f9'],[132,138,'7c1e'],[208,56,'e04b'],[284,128,'19d2'],[340,70,'5fa8'],[212,176,'b7c0']];
  const E = [[0,1],[1,2],[2,3],[3,4],[1,5],[5,3]];
  return (
    <g>
      {E.map(([a, b], i) => <line key={i} x1={N[a][0]} y1={N[a][1]} x2={N[b][0]} y2={N[b][1]} stroke={LINE} strokeWidth="1.2" />)}
      {N.map(([x, y, h], i) => (
        <g key={i}>
          {on && <motion.circle cx={x} cy={y} r="12" fill="none" stroke={SAGE}
            animate={{ r: [12, 22], opacity: [0.6, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: (x / 400) * 3, ease: 'easeOut' }} />}
          <rect x={x - 17} y={y - 10} width="34" height="20" rx="4" fill="#121714" stroke={hovered ? SAGE : MOSS} strokeWidth="1.2" />
          <text x={x} y={y + 3} textAnchor="middle" fontSize="8" fill={SAGE} style={mono}>{h}</text>
        </g>
      ))}
      <motion.rect y="10" width="2.5" height="204" fill={SAGE} opacity=".7"
        initial={{ x: 20 }} animate={on ? { x: [20, 380] } : { x: 200 }}
        transition={{ duration: hovered ? 1.6 : 3.6, repeat: Infinity, ease: 'linear' }} />
    </g>
  );
}

/* ---------- 4. Telemetry: weather bars + signal waveform ---------- */
function Telemetry({ hovered, on }) {
  const bars = Array.from({ length: 12 }, (_, i) => 22 + 62 * Math.abs(Math.sin(i * 0.85 + 0.4)));
  let d = '';
  for (let x = 0; x <= 400; x += 4) {
    const y = 112 + 30 * Math.sin(x / 11) * Math.sin(x / 47) + 8 * Math.sin(x / 4.3);
    d += `${x ? 'L' : 'M'}${x} ${y.toFixed(1)}`;
  }
  return (
    <g>
      <line x1="20" x2="190" y1="190" y2="190" stroke={LINE} />
      {bars.map((h, i) => (
        <motion.rect key={i} x={26 + i * 14} y={190 - h} width="8" height={h} rx="1.5"
          fill={i % 3 === 0 ? SAGE : MOSS} opacity=".85"
          style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
          animate={on ? { scaleY: hovered ? [1, 0.6, 1.1, 1] : [1, 0.8, 1] } : {}}
          transition={{ duration: 2.4 + (i % 4) * 0.4, repeat: Infinity, delay: i * 0.12, ease: 'easeInOut' }} />
      ))}
      <text x="26" y="34" fontSize="8" fill="#8C9A91" style={mono}>TEMP / HUMIDITY / WIND</text>
      <line x1="208" x2="208" y1="24" y2="200" stroke={LINE} strokeDasharray="3 4" />
      <clipPath id="tele-clip"><rect x="214" y="24" width="172" height="176" /></clipPath>
      <g clipPath="url(#tele-clip)">
        <motion.path d={d} transform="translate(214 0)" fill="none" stroke={SAGE} strokeWidth="1.3"
          animate={on ? { x: [0, -100] } : {}} transition={{ duration: hovered ? 2.5 : 6, repeat: Infinity, ease: 'linear' }} />
      </g>
    </g>
  );
}

/* ---------- 5. Dual: vision reticle | regression curve ---------- */
function Dual({ hovered, on }) {
  const pts = [[232,172],[246,158],[258,160],[272,140],[286,142],[300,120],[314,126],[330,100],[344,96],[358,78],[372,82]];
  return (
    <g>
      <line x1="200" x2="200" y1="16" y2="208" stroke={LINE} strokeDasharray="3 4" />
      {/* vision half */}
      <g>
        {[[44,48],[156,48],[44,176],[156,176]].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y + (y < 100 ? 14 : -14)} V${y} H${x + (x < 100 ? 14 : -14)}`} fill="none" stroke={MOSS} strokeWidth="1.4" />
        ))}
        <motion.rect x="76" y="76" width="56" height="64" rx="2" fill="rgba(212,228,200,.06)" stroke={SAGE} strokeWidth="1.4"
          animate={{ scale: hovered && on ? 1.1 : 1 }} style={{ transformOrigin: '104px 108px' }} />
        <text x="76" y="70" fontSize="8" fill={SAGE} style={mono}>THRIPS 0.65</text>
        <line x1="104" x2="104" y1="92" y2="124" stroke={SAGE} strokeWidth=".8" />
        <line x1="88" x2="120" y1="108" y2="108" stroke={SAGE} strokeWidth=".8" />
        <motion.line x1="50" x2="150" stroke={MOSS} strokeWidth="1" opacity=".6"
          animate={on ? { y1: [52, 172, 52], y2: [52, 172, 52] } : { y1: 112, y2: 112 }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} />
      </g>
      {/* regression half */}
      <g>
        <path d="M222 28 V184 H384" fill="none" stroke={LINE} />
        {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.8" fill={MOSS} />)}
        <motion.line x1="226" y1="176" x2="380" y2="72" stroke={SAGE} strokeWidth="1.6"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} key={on ? 'on' : 'off'}
          transition={{ duration: on ? 1.6 : 0, ease: 'easeOut', repeat: on ? Infinity : 0, repeatDelay: 2.5 }} />
        <text x="228" y="40" fontSize="9" fill={SAGE} style={mono}>R² 0.61</text>
      </g>
    </g>
  );
}

const MAP = { canopy: Canopy, spectral: Spectral, chain: Chain, telemetry: Telemetry, dual: Dual };

/** Grid-backed schematic canvas. `type` comes from PROJECTS[].schematic. */
export default function Schematic({ type, hovered = false }) {
  const { motionOn } = useMotionPref();
  const Art = MAP[type];
  return (
    <div className="relative h-full w-full"
      style={{ backgroundImage: 'linear-gradient(#18201B 1px,transparent 1px),linear-gradient(90deg,#18201B 1px,transparent 1px)', backgroundSize: '28px 28px' }}>
      <svg viewBox="0 0 400 224" className="h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label={`${type} schematic`}>
        {Art && <Art hovered={hovered} on={motionOn} />}
      </svg>
    </div>
  );
}
