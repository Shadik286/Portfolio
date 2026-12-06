import { WORK, num } from '../data/content';
import type { Project } from '../data/content';
import { ArrowUpRight, SectionHead } from './ui';
import { ext, vars } from '../lib/dom';

/** The drawn card a project shows instead of a screenshot */
function Art({ p }: { p: Project }) {
  if (p.visual === 'metrics' && p.metrics)
    return (
      <div className="art art-shop">
        <span className="mono artcap">{p.metrics.caption}</span>
        {p.metrics.rows.map((r) => (
          <div key={r.label} className="art-row">
            <span className="art-key">{r.label}</span>
            <span className="art-val">
              <s>{r.before}</s> <span className="acc">{r.after}</span>
            </span>
          </div>
        ))}
        <span className="mono artcap">{p.metrics.footnote}</span>
      </div>
    );
  const t = p.terminal ?? { method: '', path: '', note: '', items: [] };
  return (
    <div className="art art-bot mono">
      <span>
        <span className="acc">{t.method}</span> {t.path}
      </span>
      <span style={{ color: 'var(--muted)' }}>{t.note}</span>
      <div className="bot-grid">
        {t.items.map((s) => (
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
              {p.visual === 'image' && p.image ? <img className="shot" src={p.image} alt={`${p.name} screenshot`} width={1200} height={750} loading="lazy" decoding="async" /> : <Art p={p} />}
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
        <p className="card-desc">{p.description}</p>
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
        <SectionHead num={num('work')} label={WORK.label} title={WORK.title} />
        <a {...ext(WORK.linkHref)} className="ul tx sec-link">
          {WORK.linkLabel} ↗
        </a>
      </div>
      <div className="cards">
        {WORK.projects.map((p, n) => (
          <ProjectCard key={p.name} p={p} n={n} />
        ))}
      </div>
    </section>
  );
}
