import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Download, Github, Linkedin, Mail, Send, X } from './icons';
import generated from '../data/generatedContributions.json';
import { certifications, educationList, personalInfo, skillGroups } from '../data/portfolioData';
import { Head, Scramble, Scroll } from './util';
import { Certification } from '../types';

const Count: React.FC<{ to: number }> = ({ to }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const still = useReducedMotion();
  useEffect(() => {
    if (!seen || still) return;
    const controls = animate(0, to, { duration: 1.4, onUpdate: (v) => { ref.current!.textContent = String(Math.round(v)); } });
    return () => controls.stop();
  }, [seen, still, to]);
  return <span ref={ref}>{to}</span>;
};

const pulls = generated.pullRequests;
const orgs = [...new Set(pulls.map((p) => p.organization))]
  .sort((a, b) => pulls.filter((p) => p.organization === b).length - pulls.filter((p) => p.organization === a).length);

export const OpenSource: React.FC = () => {
  const [org, setOrg] = useState(orgs[0]);
  const [all, setAll] = useState(false);
  const list = pulls.filter((p) => p.organization === org);

  return (
    <section id="open-source" className="wrap">
      <Head path="02 / open-source" title="Merged upstream" />
      <div className="split">
        <Scroll from={{ x: -120, scale: 0.85 }}>
          <p className="big"><Count to={pulls.filter((p) => p.organization === 'open-telemetry').length} /></p>
          <p className="lead">pull requests merged into OpenTelemetry Kotlin.</p>
          <div className="pills" role="group" aria-label="Organisation">
            {orgs.map((o) => (
              <button key={o} type="button" aria-pressed={org === o} onClick={() => { setOrg(o); setAll(false); }}>{o}</button>
            ))}
          </div>
        </Scroll>
        <div>
          <ol className="log">
            {(all ? list : list.slice(0, 4)).map((p) => (
              <Scroll as="li" key={p.url} from={{ x: 140 }} end="end 85%">
                <a href={p.url} target="_blank" rel="noreferrer">
                  <code>#{p.number}</code>
                  <span>{p.title.replace(/^\w+(\([\w-]+\))?:\s*/, '')}</span>
                  <em>merged</em>
                </a>
              </Scroll>
            ))}
          </ol>
          {list.length > 4 && (
            <button type="button" className="link" onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show all ${list.length}`}</button>
          )}
        </div>
      </div>
    </section>
  );
};

const levelNames = ['Learning', 'Familiar', 'Working', 'Strong', 'Expert'];
const scale = [1, 2, 3, 4, 5];

export const Skills: React.FC = () => {
  const [active, setActive] = useState(0);
  const group = skillGroups[active];

  return (
    <section id="skills" className="wrap">
      <Head path="03 / skills" title="What I can do" />
      <Scroll className="console" from={{ y: 90, scale: 0.88 }}>
        <div className="tabs" role="tablist" aria-label="Skill areas">
          {skillGroups.map((g, i) => (
            <button key={g.category} type="button" role="tab" id={`tab-${i}`} aria-selected={i === active} aria-controls="skill-panel" onClick={() => setActive(i)}>
              <span>{g.category}</span>
              <span className="meter" role="img" aria-label={`${g.level} out of 5`}>
                {scale.map((s) => <i key={s} className={s <= g.level ? 'on' : ''} />)}
              </span>
              {i === active && <motion.b layoutId="tab-mark" />}
            </button>
          ))}
        </div>
        <div id="skill-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="tab-body">
          <AnimatePresence mode="wait">
            <motion.div key={group.category} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}>
              <p className="level">
                <span className="meter big-meter" aria-hidden="true">
                  {scale.map((s) => (
                    <motion.i key={s} className={s <= group.level ? 'on' : ''} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: s * 0.07 }} />
                  ))}
                </span>
                {group.level}/5 · {levelNames[group.level - 1]}
              </p>
              <ul className="abilities">{group.abilities.map((a) => <li key={a}>{a}</li>)}</ul>
              <ul className="chips">{group.skills.map((s) => <li key={s}>{s}</li>)}</ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </Scroll>
    </section>
  );
};

const thumb = (url: string) => url.replace('/certificates/', '/certificates/thumbs/');

const awards = [
  ['2026', '1st place', 'Alphabyte 3.0 national hackathon', 'gdgc-alphabyte-winner'],
  ['2026', 'National finalist', 'Smart India Hackathon, with NIRIKSHA', ''],
  ['2026', '3rd prize', 'IEEE InvEnt Pitch Competition, 1st in Round 1', 'ieee-smart-cities-pitch'],
  ['2026', 'Top Innovator', 'AI for Bharat, AWS and Hack2skill', 'aws-ai-bharat'],
  ['2025', 'AUD 750 grant', 'La Trobe Technology Infusion Grand Challenge, Phase II', ''],
  ['2025', '3rd position', 'IEEE R10 Inv.Ent Pitch Competition', 'ieee-r10-pitch-position'],
];

export const Awards: React.FC = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState<{ title: string; url: string } | null>(null);
  const show = (id: string) => {
    const c = certifications.find((x) => x.id === id)!;
    setShown({ title: c.title, url: c.previewUrl });
    dialog.current!.showModal();
  };

  return (
    <section id="awards" className="wrap">
      <Head path="04 / awards" title="Achievements" />
      <ul className="ledger">
        {awards.map(([year, rank, name, cert], i) => (
          <Scroll as="li" key={name} from={{ x: i % 2 ? 160 : -160 }} end="end 85%">
            <time>{year}</time>
            <strong>{rank}</strong>
            <span>{name}</span>
            {cert ? <button type="button" className="link" onClick={() => show(cert)}>Certificate<span className="sr"> for {name}</span></button> : <i />}
          </Scroll>
        ))}
      </ul>
      <dialog ref={dialog} data-lenis-prevent className="lightbox" onClick={(e) => e.target === dialog.current && dialog.current!.close()} onClose={() => setShown(null)}>
        <div>
          <p>{shown?.title}</p>
          <button type="button" aria-label="Close certificate" onClick={() => dialog.current!.close()}><X size={18} /></button>
        </div>
        {shown && <img src={shown.url} alt={shown.title} />}
      </dialog>
    </section>
  );
};

export const Certificates: React.FC = () => {
  const [filter, setFilter] = useState('all');
  const dialog = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState<Certification | null>(null);
  const [all, setAll] = useState(false);
  const list = certifications.filter((c) => filter === 'all' || c.category === filter);
  const filters = [['all', 'All'], ['competitions', 'Competitions'], ['courses', 'Courses & internship'], ['workshops', 'Workshops & volunteering']];

  return (
    <section id="certificates" className="wrap">
      <Head path="05 / certificates" title="Certificates and courses" />
      <div className="pills" role="group" aria-label="Filter certificates">
        {filters.map(([value, label]) => (
          <button key={value} type="button" aria-pressed={filter === value} onClick={() => { setFilter(value); setAll(false); }}>
            {label} ({certifications.filter((c) => value === 'all' || c.category === value).length})
          </button>
        ))}
      </div>
      <ul className="gallery">
        {(all ? list : list.slice(0, 5)).map((c, i) => (
          <Scroll as="li" key={c.id} from={{ y: 110, rotate: i % 2 ? 7 : -7, scale: 0.85 }} end={`start ${82 - (i % 5) * 6}%`}>
            <button type="button" onClick={() => { setShown(c); dialog.current!.showModal(); }}>
              <img src={thumb(c.previewUrl)} alt="" width={520} height={368} loading="lazy" decoding="async" />
              <strong>{c.title}</strong>
            </button>
          </Scroll>
        ))}
      </ul>
      {list.length > 5 && (
        <button type="button" className="btn more-btn" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? 'Show fewer' : `Show all ${list.length} certificates`}
        </button>
      )}
      <dialog ref={dialog} data-lenis-prevent className="lightbox" aria-label={shown?.title} onClick={(e) => e.target === dialog.current && dialog.current!.close()} onClose={() => setShown(null)}>
        <div>
          <p>{shown?.title}</p>
          <button type="button" aria-label="Close certificate" onClick={() => dialog.current!.close()}><X size={18} /></button>
        </div>
        {shown && (
          <>
            <img src={shown.previewUrl} alt={shown.title} />
            <p className="muted detail">{shown.details}</p>
            <div>
              <a className="link" href={shown.previewUrl} download><Download size={15} /> Download</a>
              {shown.verificationUrl && <a className="link" href={shown.verificationUrl} target="_blank" rel="noreferrer">Verify <ArrowUpRight size={15} /></a>}
            </div>
          </>
        )}
      </dialog>
    </section>
  );
};

export const About: React.FC = () => {
  const line = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: line, offset: ['start 85%', 'end 55%'] });
  const drawn = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
  <section id="resume" className="wrap">
    <Head path="06 / resume" title="Background" />
    <div className="split">
      <div>
        <div className="timeline" ref={line}>
        <motion.i style={{ scaleY: drawn }} />
        <ul className="edu">
          <Scroll as="li" from={{ x: -90 }} end="end 85%"><time>Ended March 2025</time><strong>AI intern (hybrid)</strong><span>My Job Grow, with IIT Bombay Techfest</span><em>2 months</em></Scroll>
          {educationList.map((e) => (
            <Scroll as="li" key={e.id} from={{ x: -90 }} end="end 85%">
              <time>{e.period}</time>
              <strong>{e.degree}</strong>
              <span>{e.institution}</span>
              <em>{e.score}</em>
            </Scroll>
          ))}
        </ul>
        </div>
        <Scroll className="actions" from={{ y: 40 }} end="end 95%">
          <a className="btn solid" href="./Om-Bharambe-Resume.pdf" download><Download size={16} /> Download résumé</a>
          <a className="btn" href="./Om-Bharambe-Resume.pdf" target="_blank" rel="noreferrer">View PDF</a>
        </Scroll>
      </div>
      <Scroll from={{ x: 160, rotate: 9, scale: 0.85 }} end="start 70%">
        <a className="paper" href="./Om-Bharambe-Resume.pdf" target="_blank" rel="noreferrer" aria-label="Open résumé PDF">
          <img src="./resume-preview.webp" alt="Preview of the one page résumé" width={794} height={1123} loading="lazy" />
        </a>
      </Scroll>
    </div>
  </section>
  );
};

export const Contact: React.FC = () => (
  <footer id="contact" className="wrap contact">
    <Scroll from={{ y: 80, scale: 0.92 }} end="end end">
      <p className="path">07 / contact</p>
      <h2><Scramble text="Let's build something." /></h2>
      <a className="mail" href={`mailto:${personalInfo.contacts.email}`}>{personalInfo.contacts.email} <ArrowUpRight size={24} /></a>
      <div className="actions">
        <a className="btn" href={personalInfo.contacts.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
        <a className="btn" href={personalInfo.contacts.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
        <a className="btn" href={personalInfo.contacts.telegram} target="_blank" rel="noreferrer"><Send size={16} /> Telegram</a>
        <a className="btn" href={`mailto:${personalInfo.contacts.email}`}><Mail size={16} /> Email</a>
      </div>
    </Scroll>
    <p className="muted small">© {new Date().getFullYear()} {personalInfo.name}</p>
  </footer>
);
