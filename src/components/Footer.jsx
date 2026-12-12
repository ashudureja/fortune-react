import { useEffect, useRef } from "react";
import { BUSINESS, hoursText } from "../data/business.js";
import { clamp, onFrame, prefersReduced, Spring } from "../lib/motion.js";
import { Reveal } from "./Reveal.jsx";
import SmartLink from "./SmartLink.jsx";

/* big moving line: drifts on its own, speeds up and leans as you scroll */
function Marquee() {
  const track = useRef(null);
  useEffect(() => {
    if (prefersReduced) return;
    let x = 0, lastY = window.scrollY, speed = 0;
    const lean = new Spring(0, 120, 18);
    return onFrame((dt) => {
      const y = window.scrollY;
      speed += ((y - lastY) / Math.max(dt, 1 / 120) - speed) * Math.min(1, dt * 6);
      lastY = y;
      const half = track.current.scrollWidth / 2;
      x -= (60 + Math.abs(speed) * 0.35) * dt * (speed < -5 ? -1 : 1);
      if (half) { x %= half; if (x > 0) x -= half; }
      lean.target = clamp(-speed * 0.006, -8, 8);
      track.current.style.transform = `translate3d(${x.toFixed(1)}px,0,0) skewX(${lean.step(dt).toFixed(2)}deg)`;
    });
  }, []);
  return (
    <div aria-hidden="true" className="overflow-hidden border-t border-line py-[clamp(40px,6vw,80px)]">
      <div ref={track} className="flex w-max items-center whitespace-nowrap will-change-transform">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="flex items-center">
            <span className="pr-[0.25em] font-serif text-[clamp(56px,9vw,150px)] leading-none font-medium tracking-[-0.01em]">Fortune flavour</span>
            <span className="inline-block translate-y-[0.08em] -rotate-4 pr-[0.45em] font-script text-[clamp(40px,6.2vw,104px)] text-accent">is in your favour</span>
            <span className="pr-[0.9em] text-[clamp(22px,2.6vw,40px)] text-accent">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Column({ title, delay, children }) {
  return (
    <Reveal delay={delay} className="text-[15px] leading-[1.9] text-soft">
      <h4 className="mb-4 font-sans text-[11px] leading-none font-semibold tracking-[0.26em] text-faint uppercase">{title}</h4>
      {children}
    </Reveal>
  );
}

export default function Footer() {
  const link = "block transition-colors hover:text-accent";
  return (
    <>
      <Marquee />
      <footer className="overflow-hidden border-t border-line pt-[130px]  pb-10">
        <div className="shell ">
          <Reveal className="flex flex-col items-start font-serif text-[clamp(64px,15vw,240px)] leading-[0.82] font-medium tracking-[0.12em] uppercase max-sm:text-[min(64px,17vw)]">
            Fortune
            <span className="mt-[0.1em] ml-[0.2em] -rotate-4 font-script text-[0.3em] font-normal tracking-normal text-accent normal-case">Fortune flavour is in your favour</span>
          </Reveal>
          <div className="mt-20 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <Column title="Cafe & Grill" delay={0.05}>
              <p className="max-w-[15em] font-serif text-[26px] leading-tight text-ink">Coffee, breakfast and the grill — every morning, all day, Lake Haven.</p>
            </Column>
            <Column title="Visit" delay={0.1}>
              <p>Shop K77b, Lake Haven<br />Shopping Centre<br />43 Lake Haven Dr<br />Lake Haven NSW 2263</p>
            </Column>
            <Column title="Hours" delay={0.15}>
              <p>Mon – Sat · {hoursText(BUSINESS.hours[0])}<br />Sunday · {hoursText(BUSINESS.hours[6])}</p>
            </Column>
            <Column title="Say hello" delay={0.2}>
              <SmartLink href={BUSINESS.tel} className={link}>{BUSINESS.phone}</SmartLink>
              <SmartLink href={BUSINESS.instagramUrl} className={link}>{BUSINESS.instagram}</SmartLink>
              <SmartLink to="/about#catering" className={link}>Catering</SmartLink>
            </Column>
          </div>
          <div className="mt-[70px] flex flex-wrap justify-between gap-5 border-t border-line pt-6 text-xs tracking-[0.08em] text-faint">
            <span>© {new Date().getFullYear()} Fortune Cafe &amp; Grill · Lake Haven</span>
            <span>Dine-in · Kerbside pickup</span>
          </div>
        </div>
      </footer>
    </>
  );
}
