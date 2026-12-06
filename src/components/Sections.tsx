import { useEffect, useRef, useState } from 'react';
import { ABOUT, CONTACT, CONTESTS, EXPERIENCE, LINKS, RESEARCH, SITE, SKILLS, TEL, num } from '../data/content';
import type { Paper, XpItem } from '../data/content';
import { ArrowUpRight, Label, Letters, Roll, SectionHead } from './ui';
import { ext, vars } from '../lib/dom';

const YEAR = new Date().getFullYear();

function Row({ e }: { e: Paper }) {
  return (
    <div className="row">
      <span className="mono tx row-when">{e.status}</span>
      <div className="tx row-main" style={vars({ '--i': 1 })}>
        <h3>{e.title}</h3>
        <p>{e.description}</p>
      </div>
    </div>
  );
}

/** Compact row: role · org · dates. The description slides open on hover or keyboard focus. */
function XpRow({ e, i }: { e: XpItem; i: number }) {
  return (
    <div className="xrow tx" tabIndex={e.description ? 0 : undefined} style={vars({ '--i': i % 2 })}>
      <div className="xrow-head">
        <span className="x-role">{e.role}</span>
        <span className="x-org">
          {e.href ? (
            <a {...ext(e.href)} className="ul">
              {e.org} ↗
            </a>
          ) : (
            e.org
          )}
        </span>
        <span className="mono x-when">{e.dates}</span>
        {e.description ? (
          <svg className="x-chev" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <span aria-hidden="true" />
        )}
      </div>
      {e.description && (
        <div className="xrow-more">
          <div>
            <p>{e.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="wrap sec split sec-split">
      <SectionHead num={num('experience')} label={EXPERIENCE.label} title={EXPERIENCE.title}>
        {EXPERIENCE.lead ? <p className="lead tx head-lead">{EXPERIENCE.lead}</p> : null}
      </SectionHead>
      <div className="list">
        {EXPERIENCE.groups.map((g) => (
          <div key={g.name}>
            <div className="grp eyebrow tx">{g.name}</div>
            {g.items.map((e, i) => (
              <XpRow key={`${e.role}·${e.org}`} e={e} i={i} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export function Research() {
  return (
    <section id="research" className="wrap sec split sec-split">
      <SectionHead num={num('research')} label={RESEARCH.label} title={RESEARCH.title}>
        {RESEARCH.lead ? <p className="lead tx head-lead">{RESEARCH.lead}</p> : null}
      </SectionHead>
      <div className="list">
        {RESEARCH.papers.map((e) => (
          <Row key={e.title} e={e} />
        ))}
      </div>
    </section>
  );
}

export function Contests() {
  return (
    <section id="contests" className="wrap sec sec-col">
      <SectionHead num={num('contests')} label={CONTESTS.label} title={CONTESTS.title} />
      <div className="cp-grid">
        {CONTESTS.profiles.map((c, i) => (
          <a key={c.site} {...ext(c.href)} className="cpt tx" style={vars({ '--i': i })}>
            <div className="cp-top">
              <span className="cp-site">{c.site}</span>
              <ArrowUpRight size={16} />
            </div>
            <div className="cp-big">
              <span className="cp-num">{c.value}</span>
              <span className="cp-sub">{c.caption}</span>
            </div>
            <dl className="cp-rows">
              {c.rows.map((r) => (
                <div key={r.label}>
                  <dt>{r.label}</dt>
                  <dd>{r.value}</dd>
                </div>
              ))}
            </dl>
            <span className="mono cp-handle">{c.handle}</span>
          </a>
        ))}
      </div>
      <div className="results">
        {CONTESTS.results.map((r, i) => (
          <div key={r.contest} className={i === 0 ? 'res tx res-top' : 'res tx'} style={vars({ '--i': i % 2 })}>
            <span>{r.contest}</span>
            <span className="res-right">
              <span className="mono res-field">{r.field}</span>
              <span className="res-rank">{r.rank}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="wrap sec sec-col">
      <SectionHead num={num('skills')} label={SKILLS.label} title={SKILLS.title} />
      <div className="skills">
        {SKILLS.groups.map((g, i) => (
          <div key={g.name} className="skill">
            <span className="tx skill-h" style={vars({ '--i': i % 3 })}>
              {g.name}
            </span>
            <ul className="tx" style={vars({ '--i': (i % 3) + 1 })}>
              {g.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="wrap sec split sec-split">
      <SectionHead num={num('about')} label={ABOUT.label} title={ABOUT.title} />
      <div className="about">
        <p className="fill vel">
          {ABOUT.statement.split(' ').map((w, i) => (
            <span key={i}>
              <span className="fw" style={vars({ '--i': i })}>
                {w}
              </span>{' '}
            </span>
          ))}
        </p>
        <p className="lead tx" style={{ margin: 0 }}>
          {ABOUT.text}
        </p>
        <dl className="facts">
          {ABOUT.facts.map((f, i) => (
            <div key={f.label} className="tx" style={vars({ '--i': i })}>
              <dt className="mono">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const t = useRef(0);
  useEffect(() => () => clearTimeout(t.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      clearTimeout(t.current);
      t.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${LINKS.email}`;
    }
  };
  return (
    <button type="button" className="mag btn btn-p btn-mono" onClick={copy} aria-label={`Copy email address ${LINKS.email}`}>
      {LINKS.email}
      <span className="copy-label" aria-live="polite">
        {copied ? 'Copied' : 'Copy'}
      </span>
    </button>
  );
}

export function Contact() {
  return (
    <section id="contact" className="wrap sec contact">
      <Label>{`${num('contact')} — ${CONTACT.label}`}</Label>
      <h2 className="csg vel contact-h">
        <Letters text={CONTACT.heading} cls="cs" />
      </h2>
      <p className="lead tx contact-lead">{CONTACT.lead}</p>
      <div className="tx contact-btns" style={vars({ '--i': 1 })}>
        <CopyEmail />
        <a href={`tel:${TEL}`} className="mag btn btn-o btn-mono">
          {LINKS.phone}
        </a>
        <a {...ext(LINKS.linkedin)} className="mag btn btn-o">
          <Roll>LinkedIn ↗</Roll>
        </a>
        <a {...ext(LINKS.github)} className="mag btn btn-o">
          <Roll>GitHub ↗</Roll>
        </a>
      </div>
      <div className="tx mono profiles" style={vars({ '--i': 2 })}>
        {CONTACT.profiles.map((p) => (
          <a key={p.label} {...ext(p.href)} className="ul">
            {p.label} ↗
          </a>
        ))}
      </div>
      <div aria-hidden="true" className="csg vel wordmark">
        <Letters text={SITE.name} cls="cs" />
      </div>
      <footer className="foot">
        <span className="mono">© {YEAR} {SITE.fullName}</span>
        <a href="#top">
          <Roll>Back to top ↑</Roll>
        </a>
      </footer>
    </section>
  );
}
