import { useEffect, useRef, useState } from "react";
import { SPECIALS } from "../data/specials.js";
import { clamp, cx, prefersReduced } from "../lib/motion.js";
import { Steam } from "./Air.jsx";
import Cutlery from "./Cutlery.jsx";
import Photo, { Picture } from "./Photo.jsx";
import { Reveal } from "./Reveal.jsx";
import SmartLink from "./SmartLink.jsx";
import Tag from "./Tag.jsx";

const two = (n) => String(n).padStart(2, "0");
const RING = "FORTUNE SPECIAL · EVERY COMBO WITH COFFEE · FORTUNE SPECIAL · EVERY COMBO WITH COFFEE ·";

/* the plate that stays on screen and changes dish as the list scrolls by */
function Plate({ current, leaving, plateRef, changed }) {
  return (
    <div
      aria-hidden="true"
      className="sticky top-[74px] z-3 mb-[18px] aspect-square w-[min(58vw,240px)] justify-self-center max-lg:before:absolute max-lg:before:-top-20 max-lg:before:left-1/2 max-lg:before:-z-1 max-lg:before:h-[calc(100%+120px)] max-lg:before:w-screen max-lg:before:-translate-x-1/2 max-lg:before:bg-linear-to-b max-lg:before:from-white max-lg:before:from-[calc(100%-46px)] max-lg:before:to-transparent lg:top-[max(110px,calc(50vh-250px))] lg:z-auto lg:mb-0 lg:w-[min(100%,520px)]"
    >
      <svg viewBox="0 0 400 400" className="absolute inset-0 size-full animate-turn">
        <defs><path id="combo-ring" d="M200,200 m-176,0 a176,176 0 1,1 352,0 a176,176 0 1,1 -352,0" /></defs>
        <text className="fill-faint text-[17px] font-semibold tracking-[0.34em] lg:text-[13px]"><textPath href="#combo-ring">{RING}</textPath></text>
      </svg>

      <div ref={plateRef} className="absolute inset-[13%] rotate-(--turn,0deg) rounded-full bg-white shadow-[0_24px_40px_-28px_rgb(42_36_34/.4),0_0_0_10px_#fff,0_0_0_11px_var(--color-line)]">
        {SPECIALS.map((s, i) => (
          <Picture
            key={s.id}
            src={s.photo}
            eager={i < 2}
            className={cx(
              "absolute inset-0 overflow-hidden rounded-full transition-[opacity,rotate,scale] duration-900 ease-soft",
              i === current ? "z-2" : i === leaving ? "z-1 scale-115 rotate-60 opacity-0" : "scale-70 -rotate-70 opacity-0",
            )}
          />
        ))}
      </div>

      <Cutlery key={current} motion={changed ? "clink" : undefined} />

      {/* the coffee cup circles the plate and always stays upright */}
      <div className="pointer-events-none absolute inset-[2%] animate-orbit">
        <div className="absolute top-0 left-1/2 -ml-[12.5%] w-1/4 -translate-y-[10%] animate-orbit-back text-center">
          <div className="aspect-square overflow-hidden rounded-full shadow-[0_18px_34px_-14px_rgb(60_47_47/.6),0_0_0_5px_#fff]">
            <Picture src="specials/latte" />
          </div>
          <span className="mt-1 inline-block rounded-full bg-accent px-[7px] py-[3px] text-[9.5px] font-bold tracking-[0.06em] whitespace-nowrap text-white lg:mt-2 lg:px-2.5 lg:py-1 lg:text-[11px]">+ coffee</span>
          <Steam className="bottom-[45%] -left-[30%] z-3 h-[170%] w-[160%]" y={0.95} tall={0.85} wisps={2} rgb="120,108,100" />
        </div>
      </div>

      <div className="absolute -right-[24%] -bottom-[6%] text-xs font-semibold tracking-[0.2em] text-faint lg:right-0 lg:bottom-[2%]">
        <b className="align-[-0.12em] font-serif text-[32px] font-medium tracking-normal text-accent lg:text-[44px]">{two(current + 1)}</b> / {two(SPECIALS.length)}
      </div>
    </div>
  );
}

/* Home: scroll through the seven combos */
export function SpecialsShowcase() {
  const root = useRef(null);
  const plate = useRef(null);
  const [{ current, leaving }, setPlate] = useState({ current: 0, leaving: null });
  const show = (i) => setPlate((p) => (p.current === i ? p : { current: i, leaving: p.current }));

  // whichever combo is in the middle of the screen goes on the plate
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 981px)").matches;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && show(+e.target.dataset.index)),
      { rootMargin: wide ? "-48% 0px -48% 0px" : "-50% 0px -46% 0px" },
    );
    root.current.querySelectorAll("[data-index]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // the plate turns as the section scrolls past
  useEffect(() => {
    if (prefersReduced) return;
    let waiting = false;
    const turn = () => {
      waiting = false;
      if (!root.current) return; // the visitor has left this page
      const r = root.current.getBoundingClientRect();
      const p = clamp((window.innerHeight - r.top) / (window.innerHeight + r.height));
      plate.current.style.setProperty("--turn", (p * 300 - 60).toFixed(1) + "deg");
    };
    const onScroll = () => { if (!waiting) { waiting = true; requestAnimationFrame(turn); } };
    turn();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={root} className="grid items-start gap-[clamp(30px,6vw,90px)] lg:grid-cols-2">
      <Plate current={current} leaving={leaving} changed={leaving !== null} plateRef={plate} />
      <ol className="border-t border-line-strong">
        {SPECIALS.map((s, i) => (
          <Reveal
            as="li"
            key={s.id}
            data-index={i}
            onMouseEnter={() => show(i)}
            onClick={() => show(i)}
            className={cx(
              "relative border-b border-line-strong py-[34px] pl-[18px] lg:py-[clamp(34px,6vh,64px)] lg:pl-[22px]",
              "before:absolute before:top-[30%] before:bottom-[30%] before:left-0 before:w-[3px] before:rounded-[3px] before:bg-accent before:transition-transform before:duration-600 before:ease-soft",
              i === current ? "before:transform-[scaleY(1)]" : "before:transform-[scaleY(0)]",
            )}
          >
            <span className="font-serif text-[22px] text-accent italic">{two(i + 1)}</span>
            <h3 className={cx("mt-2 text-[27px] transition-colors duration-400 sm:text-[30px] lg:text-[clamp(30px,3.2vw,48px)]", i !== current && "text-faint")}>
              {s.name} <em className="mt-1.5 block font-script text-[0.62em] text-accent not-italic">with coffee</em>
            </h3>
            {s.note && <span className="mt-3 inline-block text-[11px] font-semibold tracking-[0.18em] text-faint uppercase">{s.note}</span>}
            <p className="mt-3.5 max-w-[30em] text-soft">{s.text}</p>
            <div className="mt-[18px] flex items-center gap-2.5">
              {s.glutenFree && <Tag>GF</Tag>}
              <span className="inline-flex h-8 items-center rounded-[10px_4px_10px_4px] bg-ink px-4 text-[12.5px] font-semibold tracking-[0.02em] text-white">
                {s.price ? `$${s.price}` : "Combo price in store"}
              </span>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

/* Menu: the combos as a moving row */
export function SpecialsStrip() {
  const gap = "pr-[clamp(22px,3vw,44px)]";
  const cards = (copy) => SPECIALS.map((s, i) => (
    <div key={copy + s.id} className={gap} aria-hidden={copy ? true : undefined}>
      <SmartLink to="/#specials" tabIndex={copy ? -1 : undefined} className="group grid w-[clamp(150px,16vw,220px)] justify-items-center gap-1 text-center">
        <span className="mb-3 block w-full pointer-coarse:animate-breeze" style={{ animationDelay: `${(i % 3) * -2.4}s` }}>
          <Photo src={s.photo} alt={copy ? "" : `${s.name} with coffee`} zoom className="aspect-square rounded-[18px]" />
        </span>
        <b className="font-serif text-[19px] leading-[1.1] font-medium">{s.name}</b>
        <span className="font-script text-lg text-accent">with coffee</span>
      </SmartLink>
    </div>
  ));
  return (
    <div className="group/strip overflow-hidden mask-[linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] pt-[18px] pb-11 motion-reduce:overflow-x-auto">
      <div className="flex w-max animate-combo-row group-hover/strip:[animation-play-state:paused]">
        {cards(0)}
        {cards(1)}
      </div>
    </div>
  );
}
