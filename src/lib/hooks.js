import { useEffect, useRef, useState } from "react";
import { clamp, isTouch, onFrame, pointer, prefersReduced, Spring } from "./motion.js";

/* true once the element has come into view */
export function useInView(ref, { rootMargin = "0px 0px -4% 0px", threshold = 0.01 } = {}) {
  const [shown, setShown] = useState(prefersReduced);
  useEffect(() => {
    if (shown) return;
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setShown(true); }, { rootMargin, threshold });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, rootMargin, shown, threshold]);
  return shown;
}

/* Phones have no hover: play the hover effect (data-live) while the element crosses the middle of the screen */
export function useTouchLive(ref, enabled = true) {
  useEffect(() => {
    if (!enabled || !isTouch || prefersReduced) return;
    const el = ref.current;
    const io = new IntersectionObserver(([entry]) => el.toggleAttribute("data-live", entry.isIntersecting), { rootMargin: "-38% 0px -38% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, enabled]);
}

/* the element leans towards the mouse; sets --mx and --my on it */
export function useMagnetic(strength = 0.35) {
  const ref = useRef(null);
  useEffect(() => {
    if (isTouch || prefersReduced) return;
    const el = ref.current;
    const x = new Spring(0, 200, 16), y = new Spring(0, 200, 16);
    let active = false, off = null;
    const run = () => {
      off ??= onFrame((dt) => {
        const r = el.getBoundingClientRect();
        x.target = active ? (pointer.x - (r.left + r.width / 2)) * strength : 0;
        y.target = active ? (pointer.y - (r.top + r.height / 2)) * strength : 0;
        el.style.setProperty("--mx", x.step(dt).toFixed(2) + "px");
        el.style.setProperty("--my", y.step(dt).toFixed(2) + "px");
        if (!active && x.idle && y.idle) { off(); off = null; }
      });
    };
    const enter = () => { active = true; run(); };
    const leave = () => { active = false; run(); };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => { off?.(); el.removeEventListener("pointerenter", enter); el.removeEventListener("pointerleave", leave); };
  }, [strength]);
  return ref;
}

/* the picture slides slowly inside its frame as you scroll; sets --depth */
export function usePhotoDepth(ref, enabled) {
  useEffect(() => {
    if (!enabled || prefersReduced) return;
    const el = ref.current;
    let off = null, lastY = -1;
    const paint = () => {
      if (window.scrollY === lastY) return;
      lastY = window.scrollY;
      const r = el.getBoundingClientRect();
      const k = clamp((r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight, -1, 1);
      el.style.setProperty("--depth", (k * -5).toFixed(2) + "%");
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) off ??= onFrame(paint);
      else { off?.(); off = null; }
    }, { rootMargin: "10% 0px" });
    io.observe(el);
    return () => { io.disconnect(); off?.(); };
  }, [ref, enabled]);
}

/* calls `paint(progress)` while a tall pinned section scrolls past: 0 at its top, 1 at its end */
export function usePinnedScroll(ref, paint) {
  const latest = useRef(paint);
  useEffect(() => { latest.current = paint; });
  useEffect(() => {
    if (prefersReduced) return;
    return onFrame(() => {
      const r = ref.current.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      latest.current(clamp(-r.top / (r.height - window.innerHeight)));
    });
  }, [ref]);
}
