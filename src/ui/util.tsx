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

interface ScrollProps {
  children: React.ReactNode;
  /** Where the block starts from before it settles into place. */
  from?: { x?: number; y?: number; scale?: number; rotate?: number };
  as?: 'div' | 'li';
  className?: string;
  /** Scroll position at which the block has fully arrived, as "<element edge> <viewport edge>". */
  end?: `${'start' | 'end'} ${number}%` | 'end end';
}

/** Moves a block into place in step with the scroll position, and back out on the way up. */
export const Scroll: React.FC<ScrollProps> = ({ children, from = { y: 60 }, as = 'div', className = '', end = 'start 72%' }) => {
  const ref = useRef<any>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', end] });
  const x = useTransform(scrollYProgress, [0, 1], [from.x ?? 0, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [from.y ?? 0, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [from.scale ?? 1, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [from.rotate ?? 0, 0]);
  const Tag = as === 'li' ? motion.li : motion.div;

  return (
    <Tag ref={ref} className={`scroll ${className}`} style={{ x, y, scale, rotate, opacity: scrollYProgress }}>
      {children}
    </Tag>
  );
};

export const Head: React.FC<{ path: string; title: string }> = ({ path, title }) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 35%'] });
  const x = useTransform(scrollYProgress, [0, 1], [-90, 0]);

  return (
    <header className="head" ref={ref}>
      <p className="path">{path}</p>
      <motion.h2 className="scroll" style={{ x }}><Scramble text={title} /></motion.h2>
      <motion.i style={{ scaleX: scrollYProgress }} />
    </header>
  );
};
