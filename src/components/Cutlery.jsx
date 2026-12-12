import { cx } from "../lib/motion.js";
import { useRevealed } from "./Reveal.jsx";

const FORK = "M3 0h3v60h3.5V0h3v60H16V0h3v60h3.5V0h3v66c0 12-3.5 18-5.25 21v138a6 6 0 0 1-12 0V87C6.5 84 3 78 3 66z";
const KNIFE = "M8 0c10 8 13 40 12 112v6l-2 2v105a6 6 0 0 1-12 0V120l-2-2V10c0-6 1-9 4-10z";

/* Knife and fork either side of a plate.
   motion = "idle" (a slow cut, on repeat) or "clink" (one quick tap)
   edge   = how far in from each side they sit                         */
export default function Cutlery({ motion, edge = "4%", height = "62%" }) {
  const shown = useRevealed();
  const svg = "absolute top-1/2 w-auto origin-[50%_90%] fill-steel transition-[translate,rotate,opacity] duration-1300 ease-soft";
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0">
      <svg
        viewBox="0 0 28.5 232"
        style={{ left: edge, height }}
        className={cx(svg, "delay-300 transform-[translate(-100%,-50%)_rotate(-8deg)]",
          motion === "idle" && "animate-fork", motion === "clink" && "animate-fork-clink",
          !shown && "-translate-x-15 -rotate-30 opacity-0")}
      >
        <path d={FORK} />
      </svg>
      <svg
        viewBox="0 0 24 232"
        style={{ right: edge, height }}
        className={cx(svg, "delay-450 transform-[translate(100%,-50%)_rotate(8deg)]",
          motion === "idle" && "animate-knife", motion === "clink" && "animate-knife-clink",
          !shown && "translate-x-15 rotate-30 opacity-0")}
      >
        <path d={KNIFE} />
      </svg>
    </span>
  );
}
