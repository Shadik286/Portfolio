import { useEffect, useRef, useState } from 'react';
import { ABOUT_TEXT, CP_PROFILES, EXPERIENCE, FACTS, FULL_NAME, LINKS, NAME, RESEARCH, RESULTS, SKILLS, STATEMENT } from '../data/content';
import type { Entry } from '../data/content';
import { ArrowUpRight, Label, Letters, Roll, SectionHead } from './ui';
import { ext, vars } from '../lib/dom';

const YEAR = new Date().getFullYear();

function Row({ e }: { e: Entry }) {
  return (
    <div className="row">
      <span className="mono tx row-when">{e.when}</span>
      <div className="tx row-main" style={vars({ '--i': 1 })}>
        <h3>{e.title}</h3>
        <p>{e.text}</p>
      </div>
    </div>
  );
}

/** Compact row: role · org · dates. The description slides open on hover or keyboard focus. */
function XpRow({ e, i }: { e: Entry; i: number }) {
  const [role, org = ''] = e.title.split(' · ');
  return (
    <div className="xrow tx" tabIndex={e.text ? 0 : undefined} style={vars({ '--i': i % 2 })}>
      <div className="xrow-head">
        <span className="x-role">{role}</span>
        <span className="x-org">
          {e.href ? (
            <a {...ext(e.href)} className="ul">
              {org} ↗
            </a>
          ) : (
            org
          )}
        </span>
        <span className="mono x-when">{e.when}</span>
        {e.text ? (
          <svg className="x-chev" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <span aria-hidden="true" />
        )}
      </div>
      {e.text && (
        <div className="xrow-more">
          <div>
            <p>{e.text}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="wrap sec split sec-split">
      <SectionHead num="02" label="Experience" title="Where I've *worked.*">
        <p className="lead tx head-lead">Software engineer at DoddleSoft and co-founder of Doddle 3D, while mentoring developers at bdApps.</p>
      </SectionHead>
      <div className="list">
        {EXPERIENCE.map((g) => (
          <div key={g.group}>
            <div className="grp eyebrow tx">{g.group}</div>
            {g.items.map((e, i) => (
              <XpRow key={e.title} e={e} i={i} />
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
      <SectionHead num="03" label="Research" title="Catching *deepfakes.*">
        <p className="lead tx head-lead">Two papers on detecting synthetic and manipulated video: one accepted at IEEE ICCIT 2026, one under review.</p>
      </SectionHead>
      <div className="list">
        {RESEARCH.map((e) => (
          <Row key={e.title} e={e} />
        ))}
      </div>
    </section>
  );
}

export function Contests() {
  return (
    <section id="contests" className="wrap sec sec-col">
      <SectionHead num="04" label="Competitive programming" title="Contests and *rankings.*" />
      <div className="cp-grid">
        {CP_PROFILES.map((c, i) => (
          <a key={c.site} {...ext(c.href)} className="cpt tx" style={vars({ '--i': i })}>
            <div className="cp-top">
              <span className="cp-site">{c.site}</span>
              <ArrowUpRight size={16} />
            </div>
            <div className="cp-big">
              <span className="cp-num">{c.big}</span>
              <span className="cp-sub">{c.sub}</span>
            </div>
            <dl className="cp-rows">
              {c.rows.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <span className="mono cp-handle">{c.handle}</span>
          </a>
        ))}
      </div>
      <div className="results">
        {RESULTS.map(([contest, rank, field], i) => (
          <div key={contest} className={i === 0 ? 'res tx res-top' : 'res tx'} style={vars({ '--i': i % 2 })}>
            <span>{contest}</span>
            <span className="res-right">
              <span className="mono res-field">{field}</span>
              <span className="res-rank">{rank}</span>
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
      <SectionHead num="05" label="Skills" title="Tools I *work with.*" />
      <div className="skills">
        {SKILLS.map(([h, items], i) => (
          <div key={h} className="skill">
            <span className="tx skill-h" style={vars({ '--i': i % 3 })}>
              {h}
            </span>
            <ul className="tx" style={vars({ '--i': (i % 3) + 1 })}>
              {items.map((x) => (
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
      <SectionHead num="06" label="About" title="A bit *about me.*" />
      <div className="about">
        <p className="fill vel">
          {STATEMENT.split(' ').map((w, i) => (
            <span key={i}>
              <span className="fw" style={vars({ '--i': i })}>
                {w}
              </span>{' '}
            </span>
          ))}
        </p>
        <p className="lead tx" style={{ margin: 0 }}>
          {ABOUT_TEXT}
        </p>
        <dl className="facts">
          {FACTS.map(([k, v], i) => (
            <div key={k} className="tx" style={vars({ '--i': i })}>
              <dt className="mono">{k}</dt>
              <dd>{v}</dd>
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
  const profiles: [string, string][] = [
    ['Codeforces', LINKS.codeforces],
    ['AtCoder', LINKS.atcoder],
    ['CodeChef', LINKS.codechef],
    ['LeetCode', LINKS.leetcode],
    ['HackerRank', LINKS.hackerrank],
  ];
  return (
    <section id="contact" className="wrap sec contact">
      <Label>07 — Contact</Label>
      <h2 className="csg vel contact-h">
        <Letters text="Let's work together." cls="cs" />
      </h2>
      <p className="lead tx contact-lead">Open to software engineering and AI engineering roles. Send a message and I'll get back to you.</p>
      <div className="tx contact-btns" style={vars({ '--i': 1 })}>
        <CopyEmail />
        <a href={`tel:${LINKS.tel}`} className="mag btn btn-o btn-mono">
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
        {profiles.map(([t, h]) => (
          <a key={t} {...ext(h)} className="ul">
            {t} ↗
          </a>
        ))}
      </div>
      <div aria-hidden="true" className="csg vel wordmark">
        <Letters text={NAME} cls="cs" />
      </div>
      <footer className="foot">
        <span className="mono">© {YEAR} {FULL_NAME}</span>
        <a href="#top">
          <Roll>Back to top ↑</Roll>
        </a>
      </footer>
    </section>
  );
}
