"use client";

import { useEffect, useRef, useState, type ReactNode, type PointerEvent } from "react";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Card that tilts towards the mouse and glows under the cursor. */
export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || reducedMotion()) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--x", `${x}px`);
    el.style.setProperty("--y", `${y}px`);
    el.style.transform = `perspective(900px) rotateX(${(0.5 - y / r.height) * 8}deg) rotateY(${(x / r.width - 0.5) * 8}deg)`;
  };
  return (
    <div className={`tilt ${className}`} onPointerMove={move} onPointerLeave={(e) => (e.currentTarget.style.transform = "")}>
      {children}
    </div>
  );
}

/** Fades the content in when it scrolls into view. */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add("is-visible");
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function Typewriter({ words }: { words: string[] }) {
  const [state, setState] = useState({ word: 0, length: 0, deleting: false });
  useEffect(() => {
    const full = words[state.word];
    const done = !state.deleting && state.length === full.length;
    const id = setTimeout(
      () => {
        setState((s) => {
          if (done) return { ...s, deleting: true };
          if (s.deleting && s.length === 0) return { word: (s.word + 1) % words.length, length: 0, deleting: false };
          return { ...s, length: s.length + (s.deleting ? -1 : 1) };
        });
      },
      done ? 1500 : state.deleting ? 35 : 80,
    );
    return () => clearTimeout(id);
  }, [state, words]);
  return (
    <span>
      {words[state.word].slice(0, state.length)}
      <span className="caret">▍</span>
    </span>
  );
}

/** Particle network on a canvas that reacts to the cursor. */
export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = reducedMotion();
    const mouse = { x: -9999, y: -9999 };
    let w = 0;
    let h = 0;
    let frame = 0;
    let dots: { x: number; y: number; vx: number; vy: number }[] = [];

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      const ratio = window.devicePixelRatio || 1;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      dots = Array.from({ length: Math.min(130, Math.floor((w * h) / 11000)) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      }));
      if (still) draw();
    };

    const line = (ax: number, ay: number, bx: number, by: number, alpha: number) => {
      ctx.strokeStyle = `rgba(80, 255, 170, ${alpha})`;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      dots.forEach((d, i) => {
        d.x = (d.x + d.vx + w) % w;
        d.y = (d.y + d.vy + h) % h;
        const dist = Math.hypot(d.x - mouse.x, d.y - mouse.y);
        if (dist < 180) {
          line(d.x, d.y, mouse.x, mouse.y, (1 - dist / 180) * 0.6);
          if (dist < 90 && dist > 0) {
            d.x += ((d.x - mouse.x) / dist) * 1.5;
            d.y += ((d.y - mouse.y) / dist) * 1.5;
          }
        }
        for (let j = i + 1; j < dots.length; j++) {
          const gap = Math.hypot(d.x - dots[j].x, d.y - dots[j].y);
          if (gap < 110) line(d.x, d.y, dots[j].x, dots[j].y, (1 - gap / 110) * 0.22);
        }
        ctx.fillStyle = "rgba(80, 255, 170, 0.7)";
        ctx.fillRect(d.x - 1, d.y - 1, 2, 2);
      });
    };

    const loop = () => {
      draw();
      frame = requestAnimationFrame(loop);
    };
    const move = (e: globalThis.PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    resize();
    window.addEventListener("resize", resize);
    if (!still) {
      window.addEventListener("pointermove", move);
      loop();
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 h-full w-full" />;
}
