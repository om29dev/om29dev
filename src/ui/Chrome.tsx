import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { personalInfo, projects } from '../data/portfolioData';

export const links = [
  ['work', 'Work'], ['open-source', 'Open source'], ['skills', 'Skills'],
  ['awards', 'Awards'], ['certificates', 'Certificates'], ['resume', 'Résumé'], ['contact', 'Contact'],
];

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

interface Props { dark: boolean; toggle: (x?: number, y?: number) => void; }

export const Chrome: React.FC<Props> = ({ dark, toggle }) => {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const [active, setActive] = useState('');
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id === 'top' ? '' : e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ['top', ...links.map(([id]) => id)].forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const openPalette = () => { setQuery(''); setIndex(0); if (!dialog.current!.open) dialog.current!.showModal(); };

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);

  const commands = useMemo(() => {
    const open = (url: string) => () => window.open(url, '_blank', 'noopener');
    return [
      ...links.map(([id, label]) => ({ group: 'go', label, run: () => go(id) })),
      { group: 'do', label: 'Toggle light / dark', run: () => toggle() },
      { group: 'do', label: 'Open résumé PDF', run: open('./Om-Bharambe-Resume.pdf') },
      { group: 'do', label: 'Send an email', run: () => { window.location.href = `mailto:${personalInfo.contacts.email}`; } },
      { group: 'do', label: 'Open GitHub profile', run: open(personalInfo.contacts.github) },
      ...projects.filter((p) => p.githubUrl).map((p) => ({ group: 'repo', label: p.title, run: open(p.githubUrl!) })),
    ];
  }, [toggle]);

  const found = commands.filter((c) => `${c.group} ${c.label}`.toLowerCase().includes(query.toLowerCase()));
  const run = (i: number) => { const c = found[i]; if (!c) return; dialog.current!.close(); c.run(); };
  const keys = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIndex((v) => Math.min(v + 1, found.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setIndex((v) => Math.max(v - 1, 0)); }
    if (e.key === 'Enter') { e.preventDefault(); run(index); }
  };
  useEffect(() => { document.getElementById(`cmd-${index}`)?.scrollIntoView({ block: 'nearest' }); }, [index]);

  return (
    <>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <header className="bar">
        <a className="brand" href="#top"><span>~/</span>om29dev</a>
        <nav aria-label="Main" id="main-nav" className={menu ? 'open' : ''}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setMenu(false)}>
              {active === id && <motion.b layoutId="nav-mark" />}
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <div className="tools">
          <button type="button" className="kbd" onClick={openPalette} aria-label="Open command menu"><Command size={14} /> <span>Ctrl K</span></button>
          <button type="button" onClick={(e) => toggle(e.clientX, e.clientY)} aria-label="Toggle theme">{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
          <button type="button" className="burger" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="main-nav" aria-label="Menu">
            {menu ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <dialog ref={dialog} data-lenis-prevent className="palette" aria-label="Command menu" onClick={(e) => e.target === dialog.current && dialog.current!.close()}>
        <div className="prompt">
          <span aria-hidden="true">$</span>
          <input autoFocus value={query} onChange={(e) => { setQuery(e.target.value); setIndex(0); }} onKeyDown={keys} placeholder="Jump to a section, open a repo..." aria-label="Search commands" />
        </div>
        <ul>
          {found.map((c, i) => (
            <li key={c.group + c.label}>
              <button type="button" id={`cmd-${i}`} className={i === index ? 'on' : ''} onClick={() => run(i)} onPointerMove={() => setIndex(i)}>
                <em>{c.group}</em>{c.label}
              </button>
            </li>
          ))}
          {!found.length && <li className="muted">No match.</li>}
        </ul>
      </dialog>
    </>
  );
};
