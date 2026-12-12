import { useEffect, useRef } from "react";
import { cx, onFrame, prefersReduced } from "../lib/motion.js";

/* Steam and snow, painted on a canvas that only runs while it is on screen. */

const random = (a, b) => a + Math.random() * (b - a);

/* one soft round puff, drawn once per colour and reused */
const puffs = {};
function puff(rgb) {
  if (puffs[rgb]) return puffs[rgb];
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, `rgba(${rgb},.55)`);
  g.addColorStop(0.45, `rgba(${rgb},.2)`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return (puffs[rgb] = c);
}

/* ribbons of warm air that curl as they rise */
function makeSteam({ x, y, tall, wisps, strength, spread, rgb }) {
  const ribbons = Array.from({ length: wisps }, (_, i) => ({
    offset: (i - (wisps - 1) / 2) * spread, phase: random(0, 9), speed: random(0.09, 0.13), width: random(0.8, 1.2),
  }));
  const image = puff(rgb);
  const COUNT = 70;
  return (ctx, { w, h, t }) => {
    for (const r of ribbons) {
      for (let i = 0; i < COUNT; i++) {
        const k = (i / COUNT + t * r.speed) % 1; // 0 at the cup, 1 at the top
        const alpha = Math.sin(k * Math.PI) ** 1.4 * (0.55 + 0.45 * Math.sin(k * 9 - t * 0.9 + r.phase));
        if (alpha < 0.02) continue;
        const curl = Math.sin(k * 6.5 - t * 0.7 + r.phase) * 0.055 * k
          + Math.sin(k * 14 - t * 1.1 + r.phase * 2) * 0.02 * k
          + Math.sin(t * 0.25 + r.phase) * 0.05 * k;
        const size = w * (0.01 + 0.034 * k) * r.width;
        ctx.globalAlpha = alpha * strength;
        ctx.drawImage(image, w * (x + r.offset + curl) - size, h * (y - k * tall) - size * 1.3, size * 2, size * 2.6);
      }
    }
    ctx.globalAlpha = 1;
  };
}

/* quiet flakes for the iced drinks */
function makeSnow({ flakes }) {
  const all = Array.from({ length: flakes }, () => ({ x: Math.random(), y: Math.random(), near: random(0.35, 1), phase: random(0, 9) }));
  const image = puff("255,255,255");
  return (ctx, { w, h, t, dt }) => {
    for (const f of all) {
      f.y += dt * 0.055 * f.near;
      if (f.y > 1.04) { f.y = -0.04; f.x = Math.random(); }
      const size = 2 + f.near * f.near * 7;
      ctx.globalAlpha = 0.35 + 0.6 * f.near;
      ctx.drawImage(image, (f.x + Math.sin(t * 0.5 * f.near + f.phase) * 0.025) * w - size, f.y * h - size, size * 2, size * 2);
    }
    ctx.globalAlpha = 1;
  };
}

function AirCanvas({ make, options, className }) {
  const ref = useRef(null);
  const key = JSON.stringify(options);
  useEffect(() => {
    if (prefersReduced) return;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const draw = make(JSON.parse(key));
    const s = { w: 0, h: 0, t: random(0, 50), dt: 0 };
    const resize = new ResizeObserver(() => {
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      s.w = canvas.clientWidth; s.h = canvas.clientHeight;
      canvas.width = s.w * dpr; canvas.height = s.h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
    resize.observe(canvas);
    let off = null;
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) { off?.(); off = null; return; }
      off ??= onFrame((dt) => {
        s.dt = dt; s.t += dt;
        if (!s.w) return;
        ctx.clearRect(0, 0, s.w, s.h);
        draw(ctx, s);
      });
    });
    watch.observe(canvas);
    return () => { resize.disconnect(); watch.disconnect(); off?.(); };
  }, [make, key]);
  return <canvas ref={ref} aria-hidden="true" className={cx("pointer-events-none absolute", className)} />;
}

/* x, y = where the steam starts (0 to 1 of the frame); tall = how far it climbs */
export function Steam({ className = "inset-0 z-2 size-full", x = 0.5, y = 0.55, tall = 0.6, wisps = 3, strength = 0.5, spread = 0.12, rgb = "255,255,255" }) {
  return <AirCanvas make={makeSteam} options={{ x, y, tall, wisps, strength, spread, rgb }} className={className} />;
}
export function Snow({ className = "inset-0 z-2 size-full", flakes = 34 }) {
  return <AirCanvas make={makeSnow} options={{ flakes }} className={className} />;
}
