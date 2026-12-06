/*
 * Visit counting for the admin panel's dashboard. No cookies and nothing that follows a visitor
 * between visits: a random id lives only as long as the browser tab, and the admin panel stores the
 * country/city Vercel derives from the request, never the IP address. Everything is sent with
 * sendBeacon after the page is idle, so it never competes with the motion.
 *
 * Open the site once with ?notrack=1 to stop counting your own visits in that browser (?notrack=0 undoes it).
 */

const ENDPOINT: string = import.meta.env.VITE_STATS_URL || 'https://portfolio-admin-five-mauve.vercel.app/api/v';
const IDLE_MS = 120_000; // no input for this long and the visit stops counting as engaged time
const BEAT_MS = 60_000; // while someone is reading, refresh "online now" this often
const PROFILE = /(^|\.)(github\.com|linkedin\.com|facebook\.com|x\.com|twitter\.com|codeforces\.com|leetcode\.com|codechef\.com|atcoder\.jp|vjudge\.net|kaggle\.com|orcid\.org|researchgate\.net)$/;

type Click = { kind: 'resume' | 'email' | 'phone' | 'profile' | 'project' | 'link'; label: string; href: string };
type View = { path: string; ref?: string; utm?: Record<string, string>; lang?: string; screen?: string; tz?: string; touch?: boolean };

let started = false;

export function countVisits(): void {
  if (started || typeof window === 'undefined') return;
  started = true;

  const params = new URLSearchParams(location.search);
  const flag = params.get('notrack');
  if (flag !== null) {
    try {
      if (flag === '0') localStorage.removeItem('notrack');
      else localStorage.setItem('notrack', '1');
    } catch {
      /* storage blocked: nothing to remember */
    }
    params.delete('notrack');
    const q = params.toString();
    history.replaceState(history.state, '', location.pathname + (q ? `?${q}` : '') + location.hash);
  }
  try {
    if (localStorage.getItem('notrack') === '1') return;
  } catch {
    /* storage blocked: count as usual */
  }
  if (navigator.webdriver) return;
  // local builds only count when pointed at a test endpoint on purpose
  if (!import.meta.env.VITE_STATS_URL && (!import.meta.env.PROD || /^(localhost|127\.|\[::1\])/.test(location.hostname))) return;

  const idle = (fn: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 3000 }) : setTimeout(fn, 1200));
  idle(() => start(params));
}

function start(params: URLSearchParams) {
  let sid = '';
  try {
    sid = sessionStorage.getItem('vsid') ?? '';
    if (!sid) {
      sid = randomId();
      sessionStorage.setItem('vsid', sid);
    }
  } catch {
    sid = randomId();
  }

  const utm: Record<string, string> = {};
  for (const k of ['source', 'medium', 'campaign']) {
    const v = params.get(`utm_${k}`);
    if (v) utm[k] = v.slice(0, 100);
  }
  const view: View = {
    path: location.pathname.slice(0, 300),
    ref: document.referrer ? document.referrer.slice(0, 1000) : undefined,
    utm: Object.keys(utm).length ? utm : undefined,
    lang: navigator.language?.slice(0, 35),
    screen: `${screen.width}x${screen.height}`,
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone?.slice(0, 64),
    touch: navigator.maxTouchPoints > 1,
  };

  let queue: { view?: View; sections: string[]; clicks: Click[] } = { view, sections: [], clicks: [] };
  let timer = 0;

  // engaged time: the tab is visible and someone touched it in the last two minutes
  let active = 0;
  let since = document.visibilityState === 'visible' ? performance.now() : 0;
  let lastInput = performance.now();
  const settle = () => {
    if (!since) return;
    const now = performance.now();
    const end = Math.min(now, lastInput + IDLE_MS);
    if (end > since) active += end - since;
    since = now <= lastInput + IDLE_MS ? now : 0;
  };
  const onInput = () => {
    const now = performance.now();
    if (now - lastInput < 1000 && since) return;
    settle();
    lastInput = now;
    if (!since && document.visibilityState === 'visible') since = now;
  };

  const send = () => {
    clearTimeout(timer);
    timer = 0;
    settle();
    const body: Record<string, unknown> = { sid, ms: Math.round(active) };
    if (queue.view) body.view = queue.view;
    if (queue.sections.length) body.sections = queue.sections;
    if (queue.clicks.length) body.clicks = queue.clicks;
    queue = { sections: [], clicks: [] };
    const data = JSON.stringify(body);
    try {
      if (navigator.sendBeacon?.(ENDPOINT, new Blob([data], { type: 'text/plain' }))) return;
    } catch {
      /* fall through to fetch */
    }
    fetch(ENDPOINT, { method: 'POST', body: data, keepalive: true, mode: 'no-cors', headers: { 'content-type': 'text/plain' } }).catch(() => {});
  };
  const soon = () => {
    if (!timer) timer = window.setTimeout(send, 2000);
  };

  // which sections were actually read: each counts once, when it crosses the middle of the screen
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        queue.sections.push(e.target.id);
        soon();
      }
    },
    { rootMargin: '-35% 0px -35% 0px' },
  );
  document.querySelectorAll<HTMLElement>('main section[id]').forEach((s) => io.observe(s));

  document.addEventListener(
    'click',
    (e) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute('href') ?? '';
      if (href.startsWith('#')) return;
      const kind: Click['kind'] | null = /\.pdf$/i.test(a.pathname)
        ? 'resume'
        : href.startsWith('mailto:')
          ? 'email'
          : href.startsWith('tel:')
            ? 'phone'
            : a.closest('#work')
              ? 'project'
              : PROFILE.test(a.hostname)
                ? 'profile'
                : a.origin !== location.origin
                  ? 'link'
                  : null;
      if (!kind) return;
      const text = a.getAttribute('aria-label') || a.querySelector('h2, h3, h4')?.textContent || a.textContent || a.hostname;
      const label = text.replace(/[↗↘→←↓↑]/g, '').replace(/\s+/g, ' ').trim().slice(0, 80);
      queue.clicks.push({ kind, label: label || a.hostname, href: a.href.slice(0, 300) });
      send();
    },
    { capture: true, passive: true },
  );

  for (const ev of ['scroll', 'pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart'] as const) addEventListener(ev, onInput, { passive: true, capture: true });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      settle();
      since = 0;
      send();
    } else {
      since = lastInput = performance.now();
    }
  });
  addEventListener('pagehide', send);
  setInterval(() => {
    if (document.visibilityState === 'visible' && performance.now() - lastInput < IDLE_MS) send();
  }, BEAT_MS);

  soon();
}

function randomId(): string {
  if (crypto.randomUUID) return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
}
