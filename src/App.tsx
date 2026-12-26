import React, { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import { Chrome } from './ui/Chrome';
import { Hero } from './ui/Hero';
import { Band } from './ui/Band';
import { Work } from './ui/Work';
import { About, Awards, Certificates, Contact, OpenSource, Skills } from './ui/Sections';

export const App: React.FC = () => {
  const [dark, setDark] = useState(true);
  useEffect(() => setDark(document.documentElement.classList.contains('dark')), []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -60 } });
    return () => lenis.destroy();
  }, []);

  // New theme wipes out from the button that was pressed, where the browser supports it.
  const toggle = useCallback((x = window.innerWidth - 80, y = 40) => {
    const next = !document.documentElement.classList.contains('dark');
    const apply = () => {
      document.documentElement.classList.toggle('dark', next);
      localStorage.setItem('portfolio_theme', next ? 'dark' : 'light');
      flushSync(() => setDark(next));
    };
    document.documentElement.style.setProperty('--x', `${x}px`);
    document.documentElement.style.setProperty('--y', `${y}px`);
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) apply();
    else document.startViewTransition(apply);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#work">Skip to content</a>
      <Chrome dark={dark} toggle={toggle} />
      <main>
        <Hero />
        <Band />
        <Work />
        <OpenSource />
        <Skills />
        <Awards />
        <Certificates />
        <About />
      </main>
      <Contact />
    </MotionConfig>
  );
};

export default App;
