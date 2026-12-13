import StarField from './StarField.jsx';
import Diya from './Diya.jsx';
import { DIVIDER_MARQUEE } from '../data/content.js';

export default function Divider() {
  // Duplicate once so the -50% translate loops seamlessly.
  const items = [...DIVIDER_MARQUEE, ...DIVIDER_MARQUEE];
  return (
    <section aria-label="A little light" className="relative overflow-hidden">
      <div className="relative py-24 text-center">
        <StarField />
        <div className="relative flex flex-col items-center px-6">
          <Diya />
          <p className="meta mt-6">A little light</p>
          <h2 className="mt-4 text-4xl font-bold md:text-6xl">Curiosity keeps the light on.</h2>
          <p className="mt-3 text-muted">A familiar flame. A different perspective.</p>
        </div>
      </div>
      <div className="overflow-hidden border-y border-line py-4">
        <div className="marquee-track gap-10 text-sm text-muted">
          {items.map((t, i) => (
            <span key={i} className={`whitespace-nowrap ${i >= DIVIDER_MARQUEE.length ? 'marquee-dup' : ''}`} aria-hidden={i >= DIVIDER_MARQUEE.length}>
              {t}&nbsp;&nbsp;<span className="text-sage">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
