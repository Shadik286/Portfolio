/**
 * Motion engine. It only touches the elements that change and never re-renders React.
 * - typed headline
 * - reveal classes (.in / .up) when elements enter or leave the viewport
 * - smooth wheel scrolling with a slight skew on headings (.vel)
 * - cursor depth in the hero, magnetic buttons
 */
const REVEAL = '.tx,.type,.card,.rule,.cnt,.h2,.csg';

export function startMotion(root: HTMLElement, words: string[]): () => void {
  const timers: number[] = [];
  const cleanups: (() => void)[] = [];
  let raf = 0;
  const on = <K extends keyof HTMLElementEventMap>(
    el: HTMLElement | Window,
    ev: K | string,
    fn: (e: HTMLElementEventMap[K]) => void,
    opt?: AddEventListenerOptions,
  ) => {
    el.addEventListener(ev, fn as EventListener, opt);
    cleanups.push(() => el.removeEventListener(ev, fn as EventListener, opt));
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout);
    cleanups.forEach((f) => f());
  };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // typed headline: writes straight into one text node
  const typed = root.querySelector<HTMLElement>('.typed');
  if (typed && words.length && !reduce) {
    let wi = 0;
    let ci = words[0].length;
    let del = true;
    const tick = () => {
      if (del) {
        ci--;
        if (ci <= 0) {
          del = false;
          wi = (wi + 1) % words.length;
        }
      } else ci++;
      const w = words[wi];
      typed.textContent = w.slice(0, Math.max(0, ci));
      let n = del ? 38 : 75;
      if (!del && ci >= w.length) {
        del = true;
        n = 2200;
      }
      timers.push(window.setTimeout(tick, n));
    };
    timers.push(window.setTimeout(tick, 2600));
  }

  // ripple through the name every 7 s, only while the hero is on screen and the tab is visible
  const rip = root.querySelector<HTMLElement>('.hero-title > .hl');
  if (rip && !reduce) {
    let heroOn = true;
    // also pause the hero's ambient animations (glow, photo, frame) when it is off screen
    const heroWrap = root.querySelector<HTMLElement>('.herowrap');
    const rio = new IntersectionObserver((ents) =>
      ents.forEach((en) => {
        if (en.target === rip) heroOn = en.isIntersecting;
        else heroWrap?.classList.toggle('idle-off', !en.isIntersecting);
      }),
    );
    rio.observe(rip);
    if (heroWrap) rio.observe(heroWrap);
    cleanups.push(() => rio.disconnect());
    const ripple = () => {
      if (heroOn && !document.hidden) {
        rip.classList.add('rip');
        timers.push(window.setTimeout(() => rip.classList.remove('rip'), 1700));
      }
      timers.push(window.setTimeout(ripple, 7000));
    };
    timers.push(window.setTimeout(ripple, 3200));
  }

  const els = Array.from(root.querySelectorAll<HTMLElement>(REVEAL));
  if (reduce) {
    els.forEach((e) => e.classList.add('in'));
    return stop;
  }
  const sc = document.scrollingElement as HTMLElement;

  // reveals: play on arrival, exit under the menu, replay on the way back
  const io = new IntersectionObserver(
    (ents) => {
      ents.forEach((en) => {
        const el = en.target;
        if (en.isIntersecting) {
          el.classList.add('in');
          el.classList.remove('up');
        } else if (en.boundingClientRect.top < (en.rootBounds ? en.rootBounds.top : 0)) el.classList.add('up');
        else el.classList.remove('in', 'up');
      });
    },
    { rootMargin: '-9% 0px -10% 0px', threshold: 0 },
  );
  els.forEach((e) => io.observe(e));
  cleanups.push(() => io.disconnect());

  // scroll lean: only on headings that are on screen
  const visible = new Set<HTMLElement>();
  const vio = new IntersectionObserver((ents) => {
    ents.forEach((en) => {
      const t = en.target as HTMLElement;
      if (en.isIntersecting) visible.add(t);
      else {
        visible.delete(t);
        t.style.transform = '';
      }
    });
  });
  root.querySelectorAll('.vel').forEach((v) => vio.observe(v));
  cleanups.push(() => vio.disconnect());

  // smooth scroll: responsive glide that sleeps when idle
  let target = sc.scrollTop;
  let cur = target;
  let last = cur;
  let sk = 0;
  let running = false;
  const max = () => sc.scrollHeight - window.innerHeight;
  const loop = () => {
    cur += (target - cur) * 0.16;
    if (Math.abs(target - cur) < 0.5) cur = target;
    if (Math.round(cur) !== Math.round(sc.scrollTop)) sc.scrollTop = cur;
    const v = cur - last;
    last = cur;
    sk += (Math.max(-5, Math.min(5, v * 0.09)) - sk) * 0.2;
    if (Math.abs(sk) < 0.02) sk = 0;
    const t = sk ? `skewY(${sk.toFixed(2)}deg)` : '';
    visible.forEach((el) => {
      if (el.style.transform !== t) el.style.transform = t;
    });
    if (cur === target && sk === 0) {
      running = false;
      return;
    }
    raf = requestAnimationFrame(loop);
  };
  const wake = () => {
    if (!running) {
      running = true;
      last = cur;
      raf = requestAnimationFrame(loop);
    }
  };
  on(
    window,
    'wheel',
    (e: WheelEvent) => {
      if (e.ctrlKey) return;
      e.preventDefault();
      target = Math.max(0, Math.min(max(), target + e.deltaY * (e.deltaMode === 1 ? 40 : 1)));
      wake();
    },
    { passive: false },
  );
  on(
    window,
    'scroll',
    () => {
      if (!running && Math.abs(sc.scrollTop - cur) > 2) target = cur = last = sc.scrollTop;
    },
    { passive: true },
  );
  on(root, 'click', (e: MouseEvent) => {
    const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href')!.slice(1);
    const t = id === 'top' ? root : root.querySelector('#' + CSS.escape(id));
    if (!t) return;
    e.preventDefault();
    const top = id === 'top' ? 0 : t.getBoundingClientRect().top + sc.scrollTop - 64;
    target = Math.max(0, Math.min(max(), top));
    wake();
  });

  // cursor depth on the hero: one rAF per frame, variables set on the hero only
  const hw = root.querySelector<HTMLElement>('.herowrap');
  const glow = root.querySelector<HTMLElement>('.glow');
  let mraf = 0;
  let mx = 0;
  let my = 0;
  if (hw)
    on(hw, 'mousemove', (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (mraf) return;
      mraf = requestAnimationFrame(() => {
        mraf = 0;
        const r = hw.getBoundingClientRect();
        const x = mx - r.left;
        const y = my - r.top;
        hw.style.setProperty('--px', (x / r.width - 0.5).toFixed(3));
        hw.style.setProperty('--py', (y / r.height - 0.5).toFixed(3));
        if (glow) glow.style.transform = `translate3d(${(x - 310).toFixed(0)}px,${(y - 310).toFixed(0)}px,0)`;
      });
    });

  if (hw)
    on(hw, 'mouseleave', () => {
      cancelAnimationFrame(mraf);
      mraf = 0;
      hw.style.setProperty('--px', '0');
      hw.style.setProperty('--py', '0');
    });

  // magnetic buttons
  root.querySelectorAll<HTMLElement>('.btn,.ico').forEach((m) => {
    m.classList.add('mag');
    on(m, 'mousemove', (e: MouseEvent) => {
      const r = m.getBoundingClientRect();
      m.style.translate = `${((e.clientX - r.left - r.width / 2) * 0.28).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * 0.38).toFixed(1)}px`;
    });
    on(m, 'mouseleave', () => {
      m.style.translate = '0px 0px';
    });
  });

  return stop;
}
