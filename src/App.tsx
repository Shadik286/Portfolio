import { useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { Hero, Stats } from './components/Hero';
import { Work } from './components/Work';
import { About, Contact, Contests, Experience, Research, Skills } from './components/Sections';
import { Rule } from './components/ui';
import { HERO } from './data/content';
import { countVisits } from './lib/visits';
import { startMotion } from './motion/startMotion';

export default function App() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let stop = startMotion(el, HERO.typedWords);
    // dev only: after a hot update, re-bind motion so newly rendered elements are revealed
    const hot = import.meta.hot;
    const restart = () => {
      stop();
      stop = startMotion(el, HERO.typedWords);
    };
    hot?.on('vite:afterUpdate', restart);
    countVisits();
    return () => {
      hot?.off('vite:afterUpdate', restart);
      stop();
    };
  }, []);

  return (
    <div ref={root} className="pg live">
      <a className="skip" href="#work">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Work />
        <Rule />
        <Experience />
        <Rule />
        <Research />
        <Rule />
        <Contests />
        <Rule />
        <Skills />
        <Rule />
        <About />
        <Rule />
        <Contact />
      </main>
    </div>
  );
}
