import { LINKS, PHOTO, STATS, WORDS } from '../data/content';
import { ArrowRight, Letters, Roll } from './ui';
import { ext, vars } from '../lib/dom';

export function Hero() {
  return (
    <div className="herowrap" style={vars({ '--px': 0, '--py': 0 })}>
      <div className="herobg" />
      <div className="glow" />
      <section id="top" className="wrap hero">
        <div className="herotext">
          <div className="hl" style={vars({ '--d': 20 })}>
            <span className="loadf hero-status">
              <span className="dot" />
              Open to software &amp; AI engineering roles · Sylhet, Bangladesh
            </span>
          </div>
          <h1 className="hero-title">
            <span className="hl" style={vars({ '--d': 40 })}>
              <Letters text="Hi, I'm Shadik." cls="ch" />
            </span>
            <span className="hl muted" style={vars({ '--d': 90 })}>
              <span className="wl" style={vars({ '--i': 0 })}>I</span>{' '}
              <span className="wl" style={vars({ '--i': 1 })}>build</span>{' '}
              <span className="tline">
                <span className="typed">{WORDS[0]}</span>
                <span className="caret" />
              </span>
            </span>
          </h1>
          <div className="hl" style={vars({ '--d': 170 })}>
            <p className="lead loadf hero-lead">
              AI / software engineer and Computer Science graduate. I build complete applications end to end, from <b>Flutter</b> and <b>React</b> screens to{' '}
              <b>REST APIs</b>, <b>PostgreSQL</b> and <b>LLM features</b>.
            </p>
          </div>
          <div className="hl" style={vars({ '--d': 185 })}>
            <div className="loadf creds">
              <a {...ext(LINKS.codeforces)} className="cred">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m12 3 2.6 5.6 6.1.6-4.6 4.1 1.3 6L12 16.3 6.6 19.3l1.3-6L3.3 9.2l6.1-.6Z" />
                </svg>
                Codeforces Specialist
              </a>
              <a href="#contests" className="cred">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0Z" />
                  <path d="M17 6h3v2a3 3 0 0 1-3 3M7 6H4v2a3 3 0 0 0 3 3" />
                </svg>
                ICPC Dhaka Regionalist 2025
              </a>
            </div>
          </div>
          <div className="hl" style={vars({ '--d': 200 })}>
            <div className="loadf hero-actions">
              <a href="#work" className="mag btn btn-p">
                <Roll>See my work</Roll> <ArrowRight />
              </a>
              <a href="#contact" className="mag btn btn-o">
                <Roll>Get in touch</Roll>
              </a>
            </div>
          </div>
          <div className="hl" style={vars({ '--d': 220 })}>
            <div className="loadf mono hero-links">
              {[
                ['GitHub', LINKS.github],
                ['LinkedIn', LINKS.linkedin],
              ].map(([t, h]) => (
                <a key={t} {...ext(h)} className="ul">
                  {t} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="photo photobox">
          <div className="pframe" />
          <figure className="photo-in">
            <div className="pinner">
              <img src={PHOTO} alt="Shadik Rahman at the ICPC Asia Dhaka Regional 2025" width={640} height={800} fetchPriority="high" />
            </div>
            <figcaption className="mono photo-cap">ICPC Asia Dhaka Regional 2025</figcaption>
          </figure>
        </div>
        <a href="#work" className="loadf mono scrollcue" aria-label="Scroll to work">
          Scroll
          <i />
        </a>
      </section>
    </div>
  );
}

export function Stats() {
  return (
    <section className="wrap stats" aria-label="Highlights">
      {STATS.map((s, i) => (
        <div key={s.label} className="tx stat" style={vars({ '--i': i })}>
          <span className="sr">{`${s.prefix ?? ''}${s.to}${s.suffix ?? ''}`}</span>
          <span className="stat-num" aria-hidden="true">
            {s.prefix}
            <span className="cnt" style={vars({ '--to': s.to })} />
            {s.suffix ? <span className="stat-suf">{s.suffix}</span> : null}
          </span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </section>
  );
}
