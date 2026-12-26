import React from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowDown, FileText } from 'lucide-react';
import { Network } from './Network';
import { Scramble } from './util';
import { Typewriter } from '../components/Typewriter';
import { personalInfo } from '../data/portfolioData';

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] as const } },
};

export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const drop = useTransform(scrollY, [0, 700], [0, 90]);
  const x = useMotionValue(0), y = useMotionValue(0);
  const rx = useSpring(y, { stiffness: 90, damping: 18 }), ry = useSpring(x, { stiffness: 90, damping: 18 });

  const tilt = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    x.set((e.clientX / window.innerWidth - 0.5) * 12);
    y.set(-(e.clientY / window.innerHeight - 0.5) * 8);
  };

  return (
    <section id="top" className="hero" onPointerMove={tilt}>
      <Network />
      <motion.div className="hero-text" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.11 } } }}>
        <motion.p variants={rise} className="status"><i /> Open to software engineering internships</motion.p>
        <motion.h1 variants={rise}>
          <Scramble text="Om Rajendra" delay={200} /> <Scramble text="Bharambe" delay={500} />
        </motion.h1>
        <motion.p variants={rise} className="typed">
          <span aria-hidden="true">om@dev:~$</span>
          <Typewriter words={['building backends', 'wiring sensor meshes', 'training vision models', 'shipping mobile apps', 'contributing upstream']} />
        </motion.p>
        <motion.p variants={rise} className="lead">B.Tech IT student at PCCOE Pune. I build from the sensor to the screen.</motion.p>
        <motion.div variants={rise} className="actions">
          <a className="btn solid" href="#work">See my work <ArrowDown size={16} /></a>
          <a className="btn" href="./Om-Bharambe-Resume.pdf" target="_blank" rel="noreferrer"><FileText size={16} /> Résumé</a>
        </motion.div>
      </motion.div>

      <motion.div className="figure" style={{ y: drop }} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2 }}>
        <motion.div className="frame" style={{ rotateX: rx, rotateY: ry }}>
          <div className="orbit"><i /></div>
          <div className="orbit inner"><i /></div>
          <b /><b /><b /><b />
          <img src="./om-portrait.webp" alt={personalInfo.name} width={800} height={800} />
          <span className="tag t1">1st · Alphabyte 3.0</span>
          <span className="tag t2">11 PRs · OpenTelemetry</span>
        </motion.div>
      </motion.div>
    </section>
  );
};
