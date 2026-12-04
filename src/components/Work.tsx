import { LINKS, PROJECTS } from '../data/content';
import type { Project, ProjectArt } from '../data/content';
import { ArrowUpRight, SectionHead } from './ui';
import { ext, vars } from '../lib/dom';

function Art({ kind }: { kind: ProjectArt }) {
  if (kind === 'shop')
    return (
      <div className="art art-shop">
        <span className="mono artcap">load test · full data pull, before → after</span>
        {[
          ['Payload', '10 MB', '0.35 MB'],
          ['Database time', '3–4 s', '90 ms'],
          ['Worker CPU', '165–225 ms', '10–28 ms'],
        ].map(([k, a, b]) => (
          <div key={k} className="art-row">
            <span className="art-key">{k}</span>
            <span className="art-val">
              <s>{a}</s> <span className="acc">{b}</span>
            </span>
          </div>
        ))}
        <span className="mono artcap">simulated day: 300 bills · 0 mismatches</span>
      </div>
    );
  return (
    <div className="art art-bot mono">
      <span>
        <span className="acc">GET</span> /search?q=deepfake+detection
      </span>
      <span style={{ color: 'var(--muted)' }}>→ querying 9 sources in parallel</span>
      <div className="bot-grid">
        {['arXiv', 'Semantic Scholar', 'OpenAlex', 'Crossref', 'PubMed Central', 'Europe PMC', 'CORE', 'DOAJ', 'DataCite'].map((s) => (
          <span key={s}>
            <span className="ok">✓</span> {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ p, n }: { p: Project; n: number }) {
  const inner = (
    <>
      <div className="shotarea">
        <div className="mockwrap">
          <div className="mock">
            <div className="mock-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span className="mono mock-url">{p.url}</span>
            </div>
            <div className="mock-body">
              {p.img ? <img className="shot" src={p.img} alt={`${p.name} screenshot`} width={1200} height={750} loading="lazy" decoding="async" /> : <Art kind={p.art!} />}
            </div>
          </div>
        </div>
      </div>
      <div className="tx card-body" style={vars({ '--i': (n + 1) % 2 })}>
        <div className="card-top">
          <div className="card-name">
            <h3>{p.name}</h3>
            <span className="badge">{p.badge}</span>
          </div>
          {p.href ? <ArrowUpRight /> : null}
        </div>
        <p className="card-desc">{p.desc}</p>
        <div className="tags">
          {p.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </>
  );
  const style = vars({ '--i': n % 2 });
  return p.href ? (
    <a {...ext(p.href)} className="card" style={style}>
      {inner}
    </a>
  ) : (
    <article className="card" style={style}>
      {inner}
    </article>
  );
}

export function Work() {
  return (
    <section id="work" className="wrap sec sec-col">
      <div className="sec-top">
        <SectionHead num="01" label="Selected work" title="Things I've *built.*" />
        <a {...ext(LINKS.github)} className="ul tx sec-link">
          All projects on GitHub ↗
        </a>
      </div>
      <div className="cards">
        {PROJECTS.map((p, n) => (
          <ProjectCard key={p.name} p={p} n={n} />
        ))}
      </div>
    </section>
  );
}
