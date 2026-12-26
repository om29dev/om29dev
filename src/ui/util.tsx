import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';

const glyphs = '!<>-_\\/[]{}=+*^?#01';

/** Text that decodes itself the first time it scrolls into view. */
export const Scramble: React.FC<{ text: string; delay?: number }> = ({ text, delay = 0 }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const still = useReducedMotion();
  const [out, setOut] = useState(text);

  useEffect(() => {
    if (!seen || still) return;
    let frame = 0;
    let timer: number;
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        frame += 1;
        const done = frame / 2;
        setOut([...text].map((c, i) => (i < done || c === ' ' ? c : glyphs[(Math.random() * glyphs.length) | 0])).join(''));
        if (done >= text.length) window.clearInterval(timer);
      }, 30);
    }, delay);
    return () => { window.clearTimeout(start); window.clearInterval(timer); };
  }, [seen, still, text, delay]);

  // The invisible copy reserves the final size so scrambling never shifts the layout.
  return (
    <span ref={ref} className="scramble">
      <span className="scramble-size">{text}</span>
      <span className="scramble-live" aria-hidden="true">{out}</span>
    </span>
  );
};

export const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}
  >
    {children}
  </motion.div>
);

export const Head: React.FC<{ path: string; title: string }> = ({ path, title }) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 35%'] });
  const x = useTransform(scrollYProgress, [0, 1], [-90, 0]);
  const still = useReducedMotion();

  return (
    <header className="head" ref={ref}>
      <p className="path">{path}</p>
      <motion.h2 style={still ? undefined : { x }}><Scramble text={title} /></motion.h2>
      <motion.i style={{ scaleX: scrollYProgress }} />
    </header>
  );
};
