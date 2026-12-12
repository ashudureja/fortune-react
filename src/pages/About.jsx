import { useRef } from "react";
import { Steam } from "../components/Air.jsx";
import Button from "../components/Button.jsx";
import Photo from "../components/Photo.jsx";
import { Eyebrow, Reveal, SplitText } from "../components/Reveal.jsx";
import { BUSINESS, openStatus } from "../data/business.js";
import { usePinnedScroll } from "../lib/hooks.js";
import { cx, easeOut, pointer, prefersReduced, progress } from "../lib/motion.js";

const Chip = ({ children }) => <span className="rounded-full border border-line px-3.5 py-2 text-[13px] text-soft">{children}</span>;

/* words on one side, a tall photo on the other */
function Chapter({ eyebrow, text, em, photo, alt, steam, photoFirst, chips, children }) {
  return (
    <section className="shell grid items-center gap-[34px] py-[clamp(50px,7vw,100px)] lg:grid-cols-2 lg:gap-[7vw]">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <SplitText text={text} em={em} className="mt-4 mb-[22px] text-h2" />
        {children}
        {chips && <Reveal className="mt-[26px] flex flex-wrap gap-2">{chips.map((c) => <Chip key={c}>{c}</Chip>)}</Reveal>}
      </div>
      <Reveal className={cx(photoFirst && "lg:order-first")}>
        <Photo src={photo} alt={alt} drift className="aspect-square max-h-[78vh] w-full rounded-3xl lg:aspect-4/5">
          {steam && <Steam y={0.5} tall={0.45} spread={0.3} />}
        </Photo>
      </Reveal>
    </section>
  );
}

/* the slogan fills in word by word as you scroll */
function Slogan() {
  const section = useRef(null);
  const words = useRef([]);
  usePinnedScroll(section, (p) => {
    const leaving = progress(p, 0.9, 1);
    words.current.forEach((el, i) => {
      const k = easeOut(progress(p, 0.08 + i * 0.1, 0.22 + i * 0.1));
      el.style.opacity = (0.08 + k * 0.92) * (1 - leaving * 0.6);
      el.style.translate = `0 ${((1 - k) * 30 - leaving * 20).toFixed(1)}px`;
    });
  });
  return (
    <section ref={section} aria-label="Fortune Flavour Is In Your Favour" className={cx("relative", !prefersReduced && "h-[320vh]")}>
      <div className={cx("flex items-center justify-center overflow-hidden", prefersReduced ? "py-[120px]" : "sticky top-0 h-screen")}>
        <h2 className="max-w-[12ch] text-center text-[clamp(56px,10.5vw,200px)] leading-[0.92] tracking-[-0.045em]">
          {["Fortune", "Flavour", "Is", "In", "Your", "Favour"].map((word, i) => (
            <span key={word}>
              <span
                ref={(el) => { words.current[i] = el; }}
                className={cx("inline-block will-change-transform", word.startsWith("F") && i > 0 && "font-normal text-accent italic", !prefersReduced && "opacity-8")}
              >
                {word}
              </span>{" "}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}

const CARDS = [
  { photo: "menu/longblack", alt: "Long black coffee", title: "The pass", note: "Morning", depth: 160, place: "left-[6%] top-[12%]" },
  { photo: "specials/steak-sandwich", alt: "Steak sandwich", title: "Off the grill", note: "Lunch", depth: 80, place: "right-[7%] top-[9%]" },
  { photo: "menu/icedcoffee", alt: "Iced coffee", title: "Afternoons", note: "Iced", depth: 40, cool: true, place: "left-[5%] bottom-[6%] md:left-[12%]" },
  { photo: "menu/scones", alt: "Scones and a pot of tea", title: "Devonshire tea", note: "Slow", depth: 200, place: "right-[5%] bottom-[4%] md:right-[13%]" },
];

/* photos float past at different depths around the title */
function Atmosphere() {
  const section = useRef(null);
  const title = useRef(null);
  const cards = useRef([]);
  usePinnedScroll(section, (p) => {
    title.current.style.opacity = progress(p, 0, 0.25) * (1 - progress(p, 0.85, 1));
    const lean = (pointer.x / window.innerWidth) * 2 - 1;
    cards.current.forEach((el, i) => {
      const { depth } = CARDS[i];
      el.style.transform = `translate(${(lean * depth * 0.05).toFixed(1)}px, ${(-(p * 2 - 1) * depth * 0.9).toFixed(1)}px) rotate(${i % 2 ? -2 : 2}deg)`;
    });
  });
  return (
    <section ref={section} aria-label="Atmosphere" className={cx("relative", !prefersReduced && "h-[150vh]")}>
      <div className={cx(prefersReduced ? "flex flex-wrap justify-center gap-5 py-[120px]" : "sticky top-0 h-screen overflow-hidden")}>
        <div ref={title} className={cx("pointer-events-none z-2 text-center", prefersReduced ? "mb-[30px] w-full" : "absolute top-1/2 left-1/2 w-[min(700px,90vw)] -translate-1/2")}>
          <Eyebrow>Atmosphere</Eyebrow>
          <h2 className="mt-3.5 text-h2">Warm light, <em>good company.</em></h2>
        </div>
        {CARDS.map((card, i) => (
          <figure key={card.title} ref={(el) => { cards.current[i] = el; }} className={cx("w-[clamp(150px,19vw,300px)] will-change-transform", !prefersReduced && `absolute ${card.place}`)}>
            <Photo src={card.photo} alt={card.alt} cool={card.cool} className="aspect-4/5 rounded-[20px]" />
            <figcaption className="flex items-baseline justify-between gap-2.5 bg-white px-0.5 pt-3 text-[12.5px] text-soft">
              <b className="font-serif text-[15px] font-medium text-ink">{card.title}</b><span>{card.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const STEPS = ["Tell us your date, headcount and occasion", "We'll suggest a menu and confirm pricing", "Pick up from us in Lake Haven"];

function Catering() {
  return (
    <section id="catering" className="shell grid items-center gap-[6vw] py-section lg:grid-cols-2">
      <Reveal className="relative pb-[18%] pl-[20%]">
        <Photo src="menu/extras" alt="Breakfast plates and sides on a shared table" drift className="aspect-square rounded-3xl" />
        <div className="absolute bottom-0 left-0 w-[52%]">
          <Photo src="menu/wrap" alt="Breakky wraps" className="aspect-square rounded-3xl shadow-[0_0_0_10px_#fff]" />
        </div>
      </Reveal>
      <div>
        <Eyebrow>Catering service available</Eyebrow>
        <SplitText text="Bring Fortune" em="to your table." className="text-h2" />
        <Reveal as="p" className="mt-5 max-w-[36em] text-lede text-soft">
          From breakfast platters for the office to coffee for a crowd, we cater parties, events and orders of every size. Ask our team in store or give us a call to plan your menu.
        </Reveal>
        <ol className="mt-[26px] mb-8 grid gap-2.5">
          {STEPS.map((step, i) => (
            <Reveal as="li" key={step} delay={i * 0.08} className="flex items-center gap-3.5 rounded-2xl border border-line px-[18px] py-3.5">
              <b className="font-serif text-xl font-medium text-accent">0{i + 1}</b><span>{step}</span>
            </Reveal>
          ))}
        </ol>
        <Reveal className="flex flex-wrap gap-3">
          <Button href={BUSINESS.tel}>Call {BUSINESS.phone}</Button>
          <Button to="/visit" look="outline">Visit the counter</Button>
        </Reveal>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <>
      <title>Our Story — Fortune Cafe & Grill, Lake Haven</title>
      <meta name="description" content="The story of Fortune Cafe & Grill in Lake Haven: specialty coffee, an all-day grill and catering for your events." />

      <section className="shell pt-[190px] pb-[clamp(30px,5vw,70px)]">
        <Eyebrow>Our story</Eyebrow>
        <SplitText as="h1" text="A little fortune," em="every morning." className="mt-[22px] max-w-[9em] text-display" />
        <Reveal as="p" delay={0.3} className="mt-7 max-w-[36em] text-lede text-soft">
          Fortune Cafe &amp; Grill is Lake Haven's everyday luxury: specialty coffee poured with care, a grill that runs all day, and a counter where regulars are greeted by name.
        </Reveal>
      </section>

      <Chapter eyebrow="Morning, Lake Haven" text="It starts with" em="the first pour." photo="menu/matcha" alt="Freshly poured coffees" steam chips={["Dine-in", "Kerbside pickup"]}>
        <Reveal as="p" className="max-w-[36em] text-lede text-soft">
          Before the shutters of the shopping centre lift, the machine is warm and the grill is heating. The first flat whites go to the early starters. Then come the tradies, the parents fresh off the school run, and friends catching up over eggs.
        </Reveal>
      </Chapter>

      <Slogan />

      <Chapter eyebrow="The blend" text="Three origins," em="one signature cup." photo="menu/espresso" alt="Espresso, macchiato and piccolo" steam photoFirst>
        <Reveal as="p" className="max-w-[36em] text-lede text-soft">
          The Fortune Cafe Blend is versatile, fruity and complex. Pulled black, it's a fruit-bomb. Poured through milk, it turns to sweet caramel and malt. It's why our flat white tastes like ours and nobody else's.
        </Reveal>
        <Reveal as="p" className="mt-4 text-soft">Decaf, soy, almond, oat and lactose-free milk are always on hand, with free caramel, vanilla and hazelnut syrups in iced drinks.</Reveal>
      </Chapter>

      <Atmosphere />

      <Chapter eyebrow="The grill" text="Café by morning." em="Grill all day." photo="menu/burger" alt="Gourmet Angus beef burger with chips" chips={["Breakfast all day", "Vegetarian options", "Kids menu"]}>
        <Reveal as="p" className="max-w-[36em] text-lede text-soft">
          House-made Angus patties, open Turkish melts, beer-battered barramundi and a steak sandwich worth the trip. Generous, honest food, almost all of it under twenty-five dollars.
        </Reveal>
      </Chapter>

      <Catering />

      <section className="shell pt-5 pb-section">
        <Reveal className="grid items-center gap-10 rounded-[32px] border border-line p-[clamp(24px,4vw,56px)] lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Eyebrow>Visit us</Eyebrow>
            <h2 className="mt-4 mb-[18px] text-h2">Your table is <em>waiting.</em></h2>
            <p className="text-lede text-soft">{BUSINESS.street}<br />{BUSINESS.suburb}</p>
            <p className="mt-2.5 text-[13px] text-soft">{openStatus().label} · Open 7 days from 7:30am</p>
            <div className="mt-[30px] flex flex-wrap items-center gap-[18px]">
              <Button to="/visit" arrow>Plan your visit</Button>
              <Button href={BUSINESS.instagramUrl} look="outline">Follow {BUSINESS.instagram}</Button>
            </div>
          </div>
          <Photo src="menu/smashavo" alt="Smashed avocado on sourdough" className="aspect-4/3 rounded-[20px]" />
        </Reveal>
      </section>
    </>
  );
}
