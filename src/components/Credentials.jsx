import { CREDENTIALS, ENDORSEMENTS } from '../data/content.js';

function Row({ n, issuer, title, badge }) {
  return (
    <li tabIndex={0} className="group relative overflow-hidden border-b border-line outline-none first:border-t">
      {/* sage tint slides in from the left */}
      <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-hover transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100" />
      <div className="relative grid items-center gap-x-6 gap-y-1 px-3 py-6 md:grid-cols-[3rem_15rem_1fr_auto_1.5rem]">
        <span className="meta">{String(n).padStart(2, '0')}</span>
        <span className="meta text-moss">{issuer}</span>
        <h3 className="text-lg font-semibold transition-transform duration-300 group-hover:translate-x-2 group-focus-visible:translate-x-2">{title}</h3>
        <span className="meta mt-2 w-fit rounded-full border border-line px-3 py-1 md:mt-0">{badge}</span>
        <span aria-hidden className="hidden text-sage transition-transform duration-300 group-hover:rotate-45 group-focus-visible:rotate-45 md:inline-block">↗</span>
      </div>
    </li>
  );
}

export default function Credentials() {
  return (
    <section id="credentials" className="mx-auto max-w-7xl px-6 py-24">
      <p className="meta">04 / Credentials</p>
      <h2 className="mt-3 text-4xl font-bold md:text-5xl">Learning, with intent.</h2>
      <p className="mt-3 text-muted">Foundations across geospatial science, cloud, and AI.</p>

      <ul className="mt-12">
        {CREDENTIALS.map(([issuer, title, badge], i) => (
          <Row key={title} n={i + 1} issuer={issuer} title={title} badge={badge} />
        ))}
      </ul>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {ENDORSEMENTS.map((e) => (
          <figure key={e.name} className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-8">
            <blockquote className="leading-relaxed text-ink/90">
              <span aria-hidden className="mr-1 text-3xl text-moss">“</span>{e.quote}<span aria-hidden className="ml-1 text-moss">”</span>
            </blockquote>
            <figcaption className="mt-6 border-t border-line pt-4">
              <p className="font-semibold">{e.name}</p>
              <p className="meta mt-1 normal-case">{e.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
