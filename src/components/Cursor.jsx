import { useEffect, useRef } from "react";
import { isTouch, onFrame, pointer, prefersReduced, Spring } from "../lib/motion.js";

/* a small orange dot with a ring that follows the mouse (computers only) */
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    if (isTouch || prefersReduced) return;
    const x = new Spring(pointer.x, 260, 26), y = new Spring(pointer.y, 260, 26);
    const off = onFrame((dt) => {
      x.target = pointer.x;
      y.target = pointer.y;
      dot.current.style.transform = `translate3d(${pointer.x}px,${pointer.y}px,0)`;
      ring.current.style.transform = `translate3d(${x.step(dt)}px,${y.step(dt)}px,0)`;
    });
    const over = (e) => ring.current.toggleAttribute("data-over", !!e.target.closest?.("a,button"));
    document.addEventListener("pointerover", over);
    return () => { off(); document.removeEventListener("pointerover", over); };
  }, []);

  if (isTouch || prefersReduced) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none">
      <div ref={dot} className="fixed -top-[3px] -left-[3px] z-[9500] size-1.5 rounded-full bg-accent will-change-transform" />
      <div
        ref={ring}
        className="fixed -top-[19px] -left-[19px] z-[9500] size-[38px] rounded-full border border-ink/35 transition-[width,height,top,left,background-color,border-color] duration-350 ease-soft will-change-transform data-over:-top-[35px] data-over:-left-[35px] data-over:size-[70px] data-over:border-accent/50 data-over:bg-accent/8"
      />
    </div>
  );
}
