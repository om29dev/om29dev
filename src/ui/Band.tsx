import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const rows = [
  ['Python', 'FastAPI', 'Java', 'Spring Boot', 'Kotlin', 'Go', 'PostgreSQL', 'Docker', 'AWS'],
  ['Flutter', 'React', 'TypeScript', 'ESP32', 'MQTT', 'PyTorch', 'YOLO', 'OpenTelemetry', 'Linux'],
];

/** The tech stack, sliding sideways as the page scrolls; the two rows run opposite ways. */
export const Band: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const left = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const right = useTransform(scrollYProgress, [0, 1], ['-30%', '0%']);

  return (
    <div ref={ref} className="band" aria-hidden="true">
      {rows.map((words, i) => (
        <motion.p key={words[0]} style={{ x: i ? right : left }}>
          {[...words, ...words].map((w, n) => <span key={n}>{w}</span>)}
        </motion.p>
      ))}
    </div>
  );
};
