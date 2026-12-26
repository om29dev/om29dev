import React from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowDown, FileText } from 'lucide-react';
import { Network } from './Network';
import { Scramble } from './util';
import { Typewriter } from '../components/Typewriter';
import { personalInfo } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const drop = useTransform(scrollY, [0, 700], [0, 90]);
  const lift = useTransform(scrollY, [0, 600], [0, -70]);
  const fade = useTransform(scrollY, [200, 650], [1, 0.15]);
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
      <motion.div className="hero-text" style={{ y: lift, opacity: fade }}>
        <p className="status rise"><i /> Open to software engineering internships</p>
        <h1 className="rise">
          <Scramble text="Om Rajendra"  /> <Scramble text="Bharambe" />
        </h1>
        <p className="typed rise">
          <span aria-hidden="true">om@dev:~$</span>
          <Typewriter words={['building backends', 'wiring sensor meshes', 'training vision models', 'shipping mobile apps', 'contributing upstream']} />
        </p>
        <p className="lead rise">B.Tech IT, PCCOE Pune · 2024 to 2028</p>
        <div className="actions rise">
          <a className="btn solid" href="#work">See my work <ArrowDown size={16} /></a>
          <a className="btn" href="./Om-Bharambe-Resume.pdf" target="_blank" rel="noreferrer"><FileText size={16} /> Résumé</a>
        </div>
      </motion.div>

      <motion.div className="figure" style={{ y: drop }}>
        <motion.div className="frame" style={{ rotateX: rx, rotateY: ry }}>
          <div className="orbits">
          <div className="orbit"><i /></div>
            <div className="orbit inner"><i /></div>
          </div>
          <b /><b /><b /><b />
          <img src="./om-portrait.webp" alt={personalInfo.name} width={800} height={800} fetchPriority="high" />
          <span className="tag t1">🥇 1st · Alphabyte 3.0</span>
          <span className="tag t2">🏁 SIH 2026 Finalist</span>
          <span className="tag t3">💡 AUD 750 Grant</span>
          <span className="tag t4">🥉 3rd · IEEE InvEnt</span>
        </motion.div>
      </motion.div>
    </section>
  );
};
