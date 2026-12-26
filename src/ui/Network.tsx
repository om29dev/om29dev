import React, { useEffect, useRef } from 'react';

/** Hero backdrop: a drifting node network with packets; nodes make way for the cursor. */
export const Network: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const g = canvas.getContext('2d')!;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, raf = 0, visible = true;
    let nodes: { x: number; y: number; vx: number; vy: number }[] = [];
    const mouse = { x: -999, y: -999 };

    const resize = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * d; canvas.height = h * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      nodes = Array.from({ length: Math.min(90, Math.round((w * h) / 15000)) }, () => ({
        x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      }));
    };

    const draw = (time: number) => {
      const ink = getComputedStyle(document.documentElement).getPropertyValue('--acc-rgb');
      g.clearRect(0, 0, w, h);
      for (const n of nodes) {
        const dx = n.x - mouse.x, dy = n.y - mouse.y, dist = Math.hypot(dx, dy);
        if (dist < 140 && dist > 0) { n.x += (dx / dist) * 1.4; n.y += (dy / dist) * 1.4; }
        n.x = (n.x + n.vx + w) % w; n.y = (n.y + n.vy + h) % h;
      }
      nodes.forEach((a, i) => {
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist > 130) continue;
          g.strokeStyle = `rgba(${ink},${0.22 * (1 - dist / 130)})`;
          g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
          if ((i * 7 + j) % 23 === 0) {
            const t = (time / 1600 + i * 0.13) % 1;
            g.fillStyle = `rgba(${ink},0.95)`;
            g.fillRect(a.x + (b.x - a.x) * t - 1.5, a.y + (b.y - a.y) * t - 1.5, 3, 3);
          }
        }
        g.fillStyle = `rgba(${ink},0.55)`;
        g.beginPath(); g.arc(a.x, a.y, 1.6, 0, 7); g.fill();
      });
    };

    const loop = (time: number) => {
      if (visible) draw(time);
      raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(canvas);
    resize();
    if (still) draw(0); else raf = requestAnimationFrame(loop);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return <canvas ref={ref} className="network" aria-hidden="true" />;
};
