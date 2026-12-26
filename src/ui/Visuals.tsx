import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

/* Illustrations of how each flagship project works. They are drawings, not live data. */

const pos = [[52, 160], [130, 70], [140, 240], [225, 140], [300, 55], [305, 250], [385, 155]];
const edges = [[0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [2, 5], [3, 4], [3, 5], [4, 6], [5, 6], [3, 6]];

const route = (from: number, down: Set<number>): number[] => {
  const queue = [[from]], seen = new Set([from]);
  while (queue.length) {
    const path = queue.shift()!;
    const last = path[path.length - 1];
    if (last === 6) return path;
    for (const [a, b] of edges) {
      const next = a === last ? b : b === last ? a : -1;
      if (next >= 0 && !seen.has(next) && !down.has(next)) { seen.add(next); queue.push([...path, next]); }
    }
  }
  return [];
};

const Mesh: React.FC = () => {
  const [down, setDown] = useState<Set<number>>(new Set());
  const path = route(0, down);
  const d = path.map((n, i) => `${i ? 'L' : 'M'}${pos[n][0]} ${pos[n][1]}`).join(' ');
  const toggle = (n: number) => setDown((old) => {
    const next = new Set(old);
    if (next.has(n)) next.delete(n); else next.add(n);
    return next;
  });

  return (
    <>
      <svg viewBox="0 0 440 310" role="group" aria-label="Sensor mesh illustration. Switch nodes off and the packets reroute.">
        {edges.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]} className={down.has(a) || down.has(b) ? 'edge off' : 'edge'} />
        ))}
        {d && <path d={d} className="route" />}
        {d && [0, 0.6, 1.2].map((begin) => (
          <circle key={`${d}-${begin}`} r="4.5" className="packet">
            <animateMotion dur="1.8s" begin={`${begin}s`} repeatCount="indefinite" path={d} />
          </circle>
        ))}
        {pos.map(([x, y], n) => {
          const fixed = n === 0 || n === 6;
          return (
            <g
              key={n}
              className={`node${down.has(n) ? ' off' : ''}${fixed ? ' fixed' : ''}`}
              transform={`translate(${x} ${y})`}
              {...(!fixed && {
                role: 'button', tabIndex: 0, 'aria-pressed': down.has(n), 'aria-label': `Sensor node ${n}`,
                onClick: () => toggle(n),
                onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(n); } },
              })}
            >
              <circle r="17" />
              <text y="4">{n === 6 ? 'GW' : `N${n + 1}`}</text>
            </g>
          );
        })}
      </svg>
      <p className="caption">{d ? 'Click a node to knock it out. The mesh finds another way.' : 'No route left. Bring a node back.'}</p>
    </>
  );
};

/** A rotating 3D dependency graph. */
const Galaxy: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current!;
    const g = canvas.getContext('2d')!;
    const points = Array.from({ length: 46 }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / 46, r = Math.sqrt(1 - y * y), a = i * 2.39996, k = i % 6 === 0 ? 0.45 : 1;
      return [Math.cos(a) * r * k, y * k, Math.sin(a) * r * k];
    });
    let raf = 0, tilt = 0.3, spin = 0;
    const move = (e: PointerEvent) => { tilt = (e.clientY / window.innerHeight - 0.5) * 1.4; };
    const draw = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight, d = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * d)) { canvas.width = w * d; canvas.height = h * d; }
      g.setTransform(d, 0, 0, d, 0, 0);
      g.clearRect(0, 0, w, h);
      const ink = getComputedStyle(document.documentElement).getPropertyValue('--acc-rgb');
      spin += 0.004;
      const R = Math.min(w, h) * 0.42;
      const p = points.map(([x, y, z]) => {
        const X = x * Math.cos(spin) + z * Math.sin(spin), Z = z * Math.cos(spin) - x * Math.sin(spin);
        const Y = y * Math.cos(tilt) - Z * Math.sin(tilt), Z2 = y * Math.sin(tilt) + Z * Math.cos(tilt);
        return [w / 2 + X * R, h / 2 + Y * R, (Z2 + 1) / 2];
      });
      p.forEach((a, i) => {
        [p[(i * 5 + 3) % p.length], p[(i - (i % 6) + 6) % p.length]].forEach((b) => {
          g.strokeStyle = `rgba(${ink},${0.05 + 0.25 * a[2]})`;
          g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
        });
        const hub = i % 6 === 0, s = (hub ? 7 : 4) * (0.5 + a[2]);
        g.fillStyle = `rgba(${ink},${0.25 + 0.7 * a[2]})`;
        g.fillRect(a[0] - s / 2, a[1] - s / 2, s, s);
      });
      if (!still) raf = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener('pointermove', move);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); };
  }, [still]);

  return (
    <>
      <canvas ref={ref} aria-label="Rotating 3D dependency graph illustration" role="img" />
      <p className="caption">A codebase as a graph: files are points, imports are links.</p>
    </>
  );
};

const boxes = [
  { x: 40, y: 50, w: 92, h: 84, weed: true }, { x: 172, y: 30, w: 78, h: 76, weed: false },
  { x: 292, y: 72, w: 100, h: 92, weed: true }, { x: 88, y: 180, w: 84, h: 90, weed: false },
  { x: 220, y: 160, w: 70, h: 72, weed: true }, { x: 322, y: 200, w: 80, h: 74, weed: false },
];

const Vision: React.FC = () => (
  <>
    <svg viewBox="0 0 440 310" role="img" aria-label="Object detection illustration: boxes mark weeds and crops in a field">
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1="10" x2="430" y1={45 + i * 48} y2={45 + i * 48} className="edge off" />)}
      {boxes.map((b, i) => (
        <g key={i} className={b.weed ? 'det weed' : 'det'} style={{ animationDelay: `${(b.x / 440) * 3}s` }}>
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} cx={b.x + b.w / 2} cy={b.y + b.h / 2 - b.h * 0.17} rx={b.w * (b.weed ? 0.07 : 0.14)} ry={b.h * 0.2}
              transform={`rotate(${r} ${b.x + b.w / 2} ${b.y + b.h / 2})`} className="leaf" />
          ))}
          <rect x={b.x} y={b.y} width={b.w} height={b.h} />
          <text x={b.x + 4} y={b.y - 5}>{b.weed ? 'weed' : 'crop'}</text>
        </g>
      ))}
      <rect x="0" y="0" width="2" height="310" className="scan" />
    </svg>
    <p className="caption">YOLO26 finds each plant and names it, on the device.</p>
  </>
);

const code = [
  '$ git clone repo && nivora scan', '> parsing syntax trees ...', '> 94 files indexed', '',
  '$ ask "why does login fail?"', '> reading auth_service.dart', '> token is never refreshed', '> patch ready. apply? [y]',
];

const Terminal: React.FC = () => {
  const ref = useRef<HTMLPreElement>(null);
  const seen = useInView(ref);
  const still = useReducedMotion();
  const full = code.join('\n');
  const [n, setN] = useState(0);

  useEffect(() => {
    if (still) { setN(full.length); return; }
    if (!seen) return;
    const id = window.setInterval(() => setN((v) => (v > full.length + 60 ? 0 : v + 1)), 35);
    return () => window.clearInterval(id);
  }, [seen, still, full.length]);

  return (
    <>
      <pre ref={ref} className="term" role="img" aria-label="Terminal illustration of repository scanning and AI help">
        {full.slice(0, n)}<span className="cursor">▍</span>
      </pre>
      <p className="caption">A coding workstation that fits in your hand.</p>
    </>
  );
};

export const visuals: Record<string, React.FC> = {
  niriksha: Mesh,
  'semantic-intel': Galaxy,
  weedsight: Vision,
  nivora: Terminal,
};
