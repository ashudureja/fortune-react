/* Small motion toolkit shared by every effect. */

export const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

export const cx = (...names) => names.filter(Boolean).join(" ");
export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const progress = (v, from, to) => clamp((v - from) / (to - from));
export const easeOut = (t) => 1 - Math.pow(1 - t, 3);
export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/* ---------- one frame loop for the whole site; it sleeps when nothing needs it ---------- */
const jobs = new Set();
let last = 0;
let running = false;
function frame(now) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  jobs.forEach((job) => job(dt));
  if (jobs.size) requestAnimationFrame(frame);
  else running = false;
}
/* run `job(secondsSinceLastFrame)` every frame; returns a function that stops it */
export function onFrame(job) {
  jobs.add(job);
  if (!running) {
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }
  return () => jobs.delete(job);
}

/* ---------- a value that moves like it is on a spring ---------- */
export class Spring {
  constructor(value = 0, stiffness = 170, damping = 22) {
    Object.assign(this, { value, velocity: 0, target: value, stiffness, damping });
  }
  step(dt) {
    const t = Math.min(dt, 1 / 30);
    this.velocity += (-this.stiffness * (this.value - this.target) - this.damping * this.velocity) * t;
    this.value += this.velocity * t;
    return this.value;
  }
  get idle() {
    return Math.abs(this.velocity) < 0.001 && Math.abs(this.value - this.target) < 0.001;
  }
}

/* ---------- where the mouse is ---------- */
export const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
window.addEventListener("pointermove", (e) => { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
