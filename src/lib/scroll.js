/* Soft scrolling.
   Mouse wheel: the page eases to a stop instead of jumping.
   Phones and tablets keep their own natural momentum.
   glideTo(target) moves gently to a section on any device.   */
import { clamp, easeInOut, isTouch, onFrame, prefersReduced } from "./motion.js";

const root = document.documentElement;
const maxY = () => root.scrollHeight - window.innerHeight;
export const jumpTo = (y) => window.scrollTo({ top: y, behavior: "instant" });

let move = null; // the movement in progress
const stop = () => { move?.off(); move = null; };

const topOf = (el) => el.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0);

export function jumpToElement(el) {
  stop();
  jumpTo(topOf(el));
}

export function glideTo(target) {
  const from = window.scrollY;
  const to = clamp(typeof target === "number" ? target : topOf(target), 0, maxY());
  stop();
  if (prefersReduced) return jumpTo(to);
  const seconds = clamp(0.7 + Math.abs(to - from) / 6000, 0.7, 1.6);
  let t = 0;
  move = {
    off: onFrame((dt) => {
      t += dt / seconds;
      jumpTo(from + (to - from) * easeInOut(clamp(t)));
      if (t >= 1) stop();
    }),
  };
}

/* true when the mouse is over something with its own scroll area */
function scrollsItself(node, dy) {
  for (let n = node; n instanceof Element && n !== document.body; n = n.parentElement) {
    if (n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY) &&
        (dy > 0 ? n.scrollTop + n.clientHeight < n.scrollHeight - 1 : n.scrollTop > 0)) return true;
  }
  return false;
}

/* turn soft wheel scrolling on; returns a function that turns it off */
export function startSoftScroll() {
  if (prefersReduced) return () => {};
  const control = new AbortController();
  const { signal } = control;
  // any touch, key press or scrollbar drag takes over straight away
  ["touchstart", "pointerdown", "keydown"].forEach((type) => window.addEventListener(type, stop, { passive: true, signal }));

  if (!isTouch) {
    window.addEventListener("wheel", (e) => {
      if (e.defaultPrevented || e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (root.style.overflow === "hidden" || scrollsItself(e.target, e.deltaY)) return;
      e.preventDefault();
      const distance = e.deltaY * (e.deltaMode === 1 ? 34 : e.deltaMode === 2 ? window.innerHeight * 0.9 : 1);
      if (!move?.wheel) {
        stop();
        const wheel = { wheel: true, now: window.scrollY, to: window.scrollY };
        wheel.off = onFrame((dt) => {
          if (Math.abs(window.scrollY - wheel.now) > 3) return stop(); // something else moved the page
          wheel.now += (wheel.to - wheel.now) * (1 - Math.exp(-dt * 7.5));
          if (Math.abs(wheel.to - wheel.now) < 0.4) wheel.now = wheel.to;
          jumpTo(wheel.now);
          if (wheel.now === wheel.to) stop();
        });
        move = wheel;
      }
      move.to = clamp(move.to + distance, 0, maxY());
    }, { passive: false, signal });
  }
  return () => { stop(); control.abort(); };
}
