import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { LINKS, NAV, SITE } from '../data/content';
import { Moon, Roll, Sun } from './ui';
import { vars } from '../lib/dom';

type Theme = 'light' | 'dark';

function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'));
  const next: Theme = theme === 'dark' ? 'light' : 'dark';
  const label = `Switch to ${next} mode`;
  const toggle = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* private mode */
    }
    setTheme(next);
  };
  return (
    <button type="button" className="mag ico" onClick={toggle} aria-label={label} title={label}>
      {theme === 'dark' ? <Sun /> : <Moon />}
    </button>
  );
}

const Download = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 4v11" />
    <path d="m7 10 5 5 5-5" />
    <path d="M5 20h14" />
  </svg>
);

const NAV_IDS = new Set<string>(NAV.map((n) => n.id));

/** Id of the nav section crossing the middle of the screen, or null (hero, or a section with no nav link). */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  // after a nav click, hold the clicked section until the scroll settles,
  // so the highlight goes straight there instead of stepping through every section on the way
  const lockUntil = useRef(0);
  const jump = (id: string) => {
    setActive(id);
    lockUntil.current = performance.now() + 500;
  };
  useEffect(() => {
    const pick = (id: string) => {
      if (performance.now() < lockUntil.current) return;
      setActive(NAV_IDS.has(id) ? id : null);
    };
    const io = new IntersectionObserver(
      (ents) => ents.forEach((en) => en.isIntersecting && pick((en.target as HTMLElement).id)),
      { rootMargin: '-45% 0px -54% 0px', threshold: 0 },
    );
    document.querySelectorAll('main section[id]').forEach((s) => io.observe(s));
    // the last section may never reach the middle of the screen
    const atEnd = () => {
      const now = performance.now();
      if (now < lockUntil.current) lockUntil.current = Math.max(lockUntil.current, now + 160);
      const d = document.documentElement;
      if (window.scrollY + window.innerHeight >= d.scrollHeight - 4) pick(NAV[NAV.length - 1].id);
    };
    window.addEventListener('scroll', atEnd, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', atEnd);
    };
  }, []);
  return [active, jump] as const;
}

export function Header() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, jump] = useActiveSection();
  const capRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ x: 0, w: 0 });

  // move the highlight pill under the active link
  useLayoutEffect(() => {
    const cap = capRef.current;
    if (!cap || !active) return;
    const place = () => {
      const a = cap.querySelector<HTMLElement>(`[data-nav="${active}"]`);
      if (a) setPill({ x: a.offsetLeft, w: a.offsetWidth });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(cap);
    return () => ro.disconnect();
  }, [active]);

  // solid bar once the page has scrolled
  useEffect(() => {
    let last = false;
    const check = () => {
      const s = window.scrollY > 8;
      if (s !== last) setStuck((last = s));
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);

  // menu closes on Escape or when the screen grows past the menu breakpoint
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const mq = window.matchMedia('(min-width: 1180px)');
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`topbar${stuck || open ? ' stuck' : ''}${open ? ' menu-open' : ''}`}>
      <nav className="wrap topbar-in" aria-label="Main">
        <a href="#top" className="brand" onClick={close}>
          <span className="mono brand-mark" aria-hidden="true">
            {SITE.monogram}
          </span>
          <Roll>{SITE.fullName}</Roll>
        </a>
        <div className="topbar-right">
          <div className="navlinks" ref={capRef}>
            <span className={`nav-pill${active ? ' shown' : ''}`} style={{ translate: `${pill.x}px 0`, width: pill.w }} aria-hidden="true" />
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} data-nav={n.id} className={active === n.id ? 'on' : undefined} aria-current={active === n.id ? 'location' : undefined} onClick={() => jump(n.id)}>
                <Roll>{n.label}</Roll>
              </a>
            ))}
          </div>
          <div className="topbar-actions">
            <ThemeToggle />
            <a href={LINKS.resume} download className="mag btn btn-p btn-sm bar-cv">
              <Roll>Résumé</Roll>
              <Download />
            </a>
            <button type="button" className="mag ico burger" aria-expanded={open} aria-controls="mnav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>
      <div className="prog" />
      <div className="mscrim" onClick={close} aria-hidden="true" />
      <div id="mnav" className="mnav" inert={!open}>
        <div className="wrap">
          {NAV.map((n, i) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'mlink on' : 'mlink'} aria-current={active === n.id ? 'location' : undefined} style={vars({ '--i': i })} onClick={() => { jump(n.id); close(); }}>
              <span className="mono mlink-n">{n.num}</span>
              {n.label}
            </a>
          ))}
          <a href={LINKS.resume} download className="btn btn-p mcv" style={vars({ '--i': NAV.length })} onClick={close}>
            Download résumé
            <Download />
          </a>
        </div>
      </div>
    </header>
  );
}
