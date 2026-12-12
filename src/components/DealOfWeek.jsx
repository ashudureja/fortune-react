import { cx } from "../lib/motion.js";
import Button from "./Button.jsx";
import { Reveal, useRevealed } from "./Reveal.jsx";

function Badge() {
  const shown = useRevealed();
  return (
    <span
      aria-hidden="true"
      className={cx(
        "relative grid aspect-square w-[clamp(96px,10vw,128px)] place-items-center rounded-full bg-accent transition-[scale,rotate,opacity] delay-200 duration-900 ease-pop",
        !shown && "scale-40 -rotate-90 opacity-0",
      )}
    >
      <svg viewBox="0 0 120 120" className="absolute inset-0 size-full animate-badge">
        <defs><path id="deal-ring" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
        <text className="fill-white text-[10px] font-extrabold tracking-[0.08em]">
          <textPath href="#deal-ring" textLength="272" lengthAdjust="spacingAndGlyphs">{"DEAL OF THE WEEK · ASK IN STORE · "}</textPath>
        </text>
      </svg>
      <b className="animate-pop font-serif text-[clamp(34px,3.4vw,46px)] text-white">%</b>
    </span>
  );
}

export default function DealOfWeek() {
  return (
    <Reveal className="grid bg-orange-200 items-center gap-[clamp(20px,3vw,44px)] rounded-[30px] border border-line-strong px-[clamp(26px,4vw,54px)] py-[clamp(26px,4vw,46px)] max-md:justify-items-center max-md:text-center md:grid-cols-[auto_minmax(0,1fr)_auto]">
      <Badge />
      <div>
        <span className="text-[11.5px] font-bold tracking-[0.24em] text-accent uppercase">This week at Fortune</span>
        <h2 className="mt-2 text-[clamp(28px,3.2vw,46px)] leading-[1.05]">Ask at the counter for our <em>deal of the week.</em></h2>
        <p className="mt-2.5 text-[15px] text-soft">A new combo every week, only in store. Our team will tell you what's on.</p>
      </div>
      <Button to="/visit">Find us</Button>
    </Reveal>
  );
}
