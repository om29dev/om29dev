import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Lock } from 'lucide-react';
import { projects } from '../data/portfolioData';
import { Project } from '../types';
import { visuals } from './Visuals';
import { Head, Scroll } from './util';

const flagshipIds = ['niriksha', 'semantic-intel', 'weedsight', 'nivora'];
const facts: Record<string, { what: string; result: string; stack: string[] }> = {
  niriksha: { what: 'Sensor mesh that warns of floods, leaks, gas, fire and pole tilt.', result: 'SIH 2026 national finalist', stack: ['ESP32', 'FastAPI', 'React', 'PostgreSQL'] },
  'semantic-intel': { what: '3D map of a codebase, with AI that explains it.', result: '1st place, Alphabyte 3.0 (team)', stack: ['Next.js', 'Tree-sitter', 'Three.js', 'Ollama'] },
  weedsight: { what: 'Detects 15 kinds of weed in field images, on edge devices.', result: '7 model variants benchmarked', stack: ['PyTorch', 'YOLO26', 'OpenCV', 'ONNX'] },
  nivora: { what: 'Code, run, debug and ask AI, all on an Android phone.', result: 'v1.0.0 released, Oct 2026 (team)', stack: ['Flutter', 'Riverpod', 'Gemini', 'On-device AI'] },
};

const Source: React.FC<{ project: Project }> = ({ project }) =>
  project.githubUrl ? (
    <a className="link" href={project.githubUrl} target="_blank" rel="noreferrer">
      Source <span className="sr">for {project.title}</span> <ArrowUpRight size={15} />
    </a>
  ) : (
    <span className="muted small"><Lock size={13} /> Private source</span>
  );

const Panel: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 90px', 'end 90px'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, index === flagshipIds.length - 1 ? 1 : 0.93]);
  const Visual = visuals[project.id];
  // Text and visual close in from opposite sides as the panel arrives.
  const { scrollYProgress: arrive } = useScroll({ target: ref, offset: ['start end', 'start 45%'] });
  const textX = useTransform(arrive, [0, 1], [-120, 0]);
  const visualX = useTransform(arrive, [0, 1], [120, 0]);

  return (
    <div ref={ref} className="slot">
      <motion.article className="panel" style={{ scale, top: `${90 + index * 14}px` }}>
        <motion.div className="panel-text scroll" style={{ x: textX, opacity: arrive }}>
          <p className="path">~/work/{project.id}</p>
          <h3>{project.title.split(' - ')[0]}</h3>
          <dl className="facts">
            <dt>What</dt><dd>{facts[project.id].what}</dd>
            <dt>Result</dt><dd className="good">{facts[project.id].result}</dd>
            <dt>Stack</dt><dd><ul className="chips">{facts[project.id].stack.map((t) => <li key={t}>{t}</li>)}</ul></dd>
          </dl>
          <Source project={project} />
        </motion.div>
        <motion.div className="panel-visual scroll" style={{ x: visualX, opacity: arrive }}><Visual /></motion.div>
      </motion.article>
    </div>
  );
};

const filters = [
  ['all', 'All'], ['backend', 'Backend & Full-Stack'], ['systems', 'Systems & Cloud'],
  ['ai', 'AI & Machine Learning'], ['mobile', 'Mobile Development'],
] as const;

const inGroup = (p: Project, group: string) =>
  group === 'all' || p.category === group || (p.alsoIn?.includes(group as Project['category']) ?? false);

export const Work: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const [open, setOpen] = useState<string | null>(null);
  const flagships = flagshipIds.map((id) => projects.find((p) => p.id === id)!);
  const [all, setAll] = useState(false);
  const listed = projects.filter((p) => inGroup(p, filter));

  return (
    <section id="work" className="wrap">
      <Head path="01 / work" title="Things I have built" />
      {flagships.map((p, i) => <Panel key={p.id} project={p} index={i} />)}

      <Scroll>
        <div className="row-head">
          <h3>All projects</h3>
          <div className="pills" role="group" aria-label="Filter projects">
            {filters.map(([value, label]) => (
              <button key={value} type="button" aria-pressed={filter === value} onClick={() => { setFilter(value); setAll(false); }}>{label} ({projects.filter((p) => inGroup(p, value)).length})</button>
            ))}
          </div>
        </div>
      </Scroll>
        <ul className="index">
          <AnimatePresence initial={false} mode="popLayout">
            {(all ? listed : listed.slice(0, 5)).map((p) => (
              <motion.li key={p.id} layout initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
                <Scroll from={{ x: -80 }} end="end 92%">
                <button type="button" aria-expanded={open === p.id} onClick={() => setOpen(open === p.id ? null : p.id)}>
                  <strong>{p.title}</strong>
                  <span>{p.tags.slice(0, 3).join(' · ')}</span>
                  <i aria-hidden="true">{open === p.id ? '−' : '+'}</i>
                </button>
                <AnimatePresence initial={false}>
                  {open === p.id && (
                    <motion.div className="more" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}>
                      <p className="muted small">{p.subtitle}</p>
                      <p>{p.description.split(/(?<=\.)\s/)[0]}</p>
                      <p className="more-links">
                        <Source project={p} />
                        {p.liveUrl && <a className="link" href={p.liveUrl} target="_blank" rel="noreferrer">Live <ArrowUpRight size={15} /></a>}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
                </Scroll>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {listed.length > 5 && (
          <button type="button" className="btn more-btn" aria-expanded={all} onClick={() => setAll(!all)}>
            {all ? 'Show fewer' : `Show all ${listed.length} projects`}
          </button>
        )}
    </section>
  );
};
