import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Snow, Steam } from "../components/Air.jsx";
import DealOfWeek from "../components/DealOfWeek.jsx";
import Lightbox from "../components/Lightbox.jsx";
import Photo, { Picture } from "../components/Photo.jsx";
import { Eyebrow, Reveal, SplitText, useRevealed } from "../components/Reveal.jsx";
import SmartLink from "../components/SmartLink.jsx";
import { SpecialsStrip } from "../components/Specials.jsx";
import Tag from "../components/Tag.jsx";
import { MENU } from "../data/menu.js";
import { dishPhoto, SECTION_PHOTO } from "../data/photos.js";
import { useTouchLive } from "../lib/hooks.js";
import { cx, prefersReduced } from "../lib/motion.js";
import { glideTo } from "../lib/scroll.js";

/* dishes per row on a computer (3 unless listed) */
const COLUMNS = { cold: 5, melts: 4, fish: 4, bowls: 2, tea: 2 };

/* where steam rises on each section photo; cold drinks get snow instead */
const STEAM = {
  hot: { y: 0.42, tall: 0.42, spread: 0.27 },
  breakfast: { y: 0.45, tall: 0.5, strength: 0.28 },
  burgers: { y: 0.3, tall: 0.4, strength: 0.28 },
  melts: { y: 0.4, tall: 0.45, strength: 0.3 },
  fish: { y: 0.45, tall: 0.5, strength: 0.28 },
  tea: { x: 0.6, y: 0.3, tall: 0.35, wisps: 2 },
};

const FILTERS = [["all", "All"], ["V", "V"], ["GF", "GF"]];
const two = (n) => String(n).padStart(2, "0");

/* "Reg 8 · Lge 9" -> "$8.00 / $9.00"; 5.25 -> "$5.25" */
const priceText = (dish) => (dish.priceText
  ? dish.priceText.match(/[\d.]+/g).map((n) => "$" + (+n).toFixed(2)).join(" / ")
  : "$" + dish.p.toFixed(2));
const priceLabel = (dish) => (dish.priceText ? "REG/LGE" : dish.from ? "FROM" : "");

function Dish({ dish, index, cold, onOpen }) {
  const ref = useRef(null);
  const shown = useRevealed();
  useTouchLive(ref);
  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${0.1 + Math.min(index, 8) * 0.07}s` }}
      className={cx(
        "group relative transition-[translate,opacity] duration-900 ease-soft max-md:grid max-md:grid-cols-[108px_minmax(0,1fr)] max-md:items-center max-md:gap-4 max-md:border-t max-md:border-line max-md:py-4",
        !shown && "translate-y-[34px] opacity-0",
      )}
    >
      {dish.sig && (
        <span className="pointer-events-none text-[10px] font-bold tracking-[0.12em] uppercase max-md:col-start-2 max-md:-mb-2.5 max-md:justify-self-start max-md:text-accent md:absolute md:top-3 md:left-3 md:z-2 md:rounded-full md:bg-white md:px-2.5 md:py-[5px]">
          Signature
        </span>
      )}
      <button
        type="button"
        aria-label={`See a photo of ${dish.n}`}
        onClick={onOpen}
        className={cx(
          "relative block w-full cursor-zoom-in overflow-hidden rounded-[14px] transition-[scale] duration-350 ease-pop max-md:col-start-1 max-md:aspect-square md:rounded-2xl pointer-coarse:active:scale-93",
          cold ? "md:aspect-square" : "md:aspect-5/4",
          dish.sig && "max-md:row-span-2 max-md:row-start-1",
        )}
      >
        <Picture
          src={dishPhoto(dish.m)}
          alt={dish.n}
          imgClassName={cx("transition-[scale] duration-1100 ease-soft group-hover:scale-107 group-data-live:scale-107", cold && "brightness-105 saturate-[0.72]")}
        />
      </button>
      <div className="max-md:col-start-2 md:pt-4">
        <h3 className={cx("flex items-baseline justify-between gap-3 text-lg leading-[1.2] font-semibold md:gap-4", cold ? "md:block md:text-xl md:leading-[1.2]" : "md:text-[21px] md:leading-[1.2]")}>
          <span>
            {dish.n}
            {dish.tags && <span className="ml-1.5 inline-flex gap-1 align-middle">{dish.tags.map((t) => <Tag key={t}>{t}</Tag>)}</span>}
          </span>
          <span className={cx("font-sans text-[15px] font-medium tracking-normal whitespace-nowrap", cold && "md:mt-[5px] md:block")}>
            {priceLabel(dish) && <small className="mr-[3px] text-[11px] tracking-[0.04em] text-faint">{priceLabel(dish)}</small>}
            {priceText(dish)}
          </span>
        </h3>
        {dish.d && <p className="mt-1 text-[13.5px] leading-normal text-soft">{dish.d}</p>}
      </div>
    </article>
  );
}

function Section({ section, dishes, onOpen }) {
  const cold = section.id === "cold";
  const steam = STEAM[section.id];
  return (
    <section id={section.id} aria-labelledby={`h-${section.id}`} className="scroll-mt-[170px]">
      <Reveal className="mb-[clamp(34px,4vw,60px)] grid items-center gap-[clamp(28px,6vw,90px)] md:grid-cols-2">
        <div>
          <span className="text-xs font-medium tracking-[0.06em] text-faint">{two(MENU.indexOf(section) + 1)} / {two(MENU.length)} · {section.kicker}</span>
          <h2 id={`h-${section.id}`} className="mt-2.5 mb-4 text-[clamp(44px,5.4vw,84px)] tracking-[-0.03em]">{section.title}</h2>
          <p className="max-w-[30em] text-soft">{section.blurb}</p>
        </div>
        <div className="max-md:order-first">
          <Photo src={SECTION_PHOTO[section.id]} drift cool={cold} className="aspect-4/3 rounded-3xl">
            {steam && <Steam {...steam} />}
            {cold && <Snow />}
          </Photo>
        </div>
      </Reveal>
      <Reveal
        style={{ "--columns": COLUMNS[section.id] ?? 3 }}
        className="grid md:grid-cols-2 md:gap-x-[clamp(18px,2vw,30px)] md:gap-y-[clamp(34px,3.4vw,52px)] lg:grid-cols-[repeat(var(--columns),minmax(0,1fr))]"
      >
        {dishes.map((dish, i) => <Dish key={dish.n} dish={dish} index={i} cold={cold} onOpen={() => onOpen({ dish, section })} />)}
      </Reveal>
      {section.note && (
        <p className="mt-[22px] flex items-center gap-2.5 text-[13.5px] text-soft before:size-1.5 before:flex-none before:rounded-full before:bg-accent">{section.note}</p>
      )}
    </section>
  );
}

/* sticky bar: jump to a section, or show only V / GF dishes */
function Rail({ sections, active, filter, setFilter }) {
  const scroller = useRef(null);
  // keep the current section's name in the middle of the bar
  useEffect(() => {
    const bar = scroller.current;
    const link = bar.querySelector(`[data-section="${active}"]`);
    if (!link) return;
    const a = link.getBoundingClientRect(), b = bar.getBoundingClientRect();
    bar.scrollTo({ left: bar.scrollLeft + a.left - b.left - (b.width - a.width) / 2, behavior: prefersReduced ? "auto" : "smooth" });
  }, [active]);

  return (
    <nav aria-label="Menu categories" className="sticky top-[84px] z-50 mt-[30px] mb-2.5 flex justify-center px-3 lg:top-[92px]">
      <div ref={scroller} className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-line bg-white p-1.5">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            data-section={s.id}
            aria-current={active === s.id ? "true" : undefined}
            onClick={(e) => { e.preventDefault(); glideTo(document.getElementById(s.id)); }}
            className={cx("flex-none rounded-full px-4 py-[9px] text-[13.5px] font-medium transition-colors duration-300", active === s.id ? "bg-ink text-white" : "text-soft hover:text-ink")}
          >
            {s.nav}
          </a>
        ))}
        <div className="mx-1.5 h-[22px] w-px flex-none bg-line-strong" />
        <div role="group" aria-label="Dietary filter" className="flex flex-none gap-1">
          {FILTERS.map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              className="rounded-full border border-transparent px-[13px] py-2 text-[13px] font-semibold text-soft transition-colors duration-300 aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:text-accent"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default function Menu() {
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState(null);
  const [viewing, setViewing] = useState(null); // the dish shown large
  const closeViewer = useCallback(() => setViewing(null), []);

  const shown = useMemo(
    () => MENU
      .map((section) => ({ section, dishes: section.items.filter((d) => filter === "all" || d.tags?.includes(filter)) }))
      .filter((s) => s.dishes.length),
    [filter],
  );

  // highlight the section in the middle of the screen
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    shown.forEach(({ section }) => io.observe(document.getElementById(section.id)));
    return () => io.disconnect();
  }, [shown]);

  const chip = "inline-flex min-h-[38px] items-center gap-2 rounded-full border border-line px-4 py-2 text-[13px] leading-none text-soft";

  return (
    <>
      <title>Menu — Fortune Cafe & Grill, Lake Haven</title>
      <meta name="description" content="The full Fortune Cafe & Grill menu: hot and cold drinks, all-day breakfast, pancakes, burgers, rolls and wraps, melts, bowls and soup, fish and sides, kids menu, Devonshire tea and extras." />

      <header className="shell pt-[180px] pb-[60px] text-center">
        <Eyebrow>Food · Coffee · Cold drinks</Eyebrow>
        <SplitText as="h1" text="The" em="Menu" emClassName="font-normal" className="mt-[22px] mb-6 text-display" />
        <Reveal as="p" delay={0.2} className="mx-auto max-w-[36em] text-lede text-soft">Served all day, made fresh, and priced for every day. Order and pay at the counter.</Reveal>
        <Reveal delay={0.3} className="mt-[30px] flex flex-wrap justify-center gap-2.5">
          <span className={chip}>Served all day</span>
          <span className={chip}><Tag>V</Tag> Vegetarian, no egg</span>
          <span className={chip}><Tag>GF</Tag> Gluten free</span>
          <span className={chip}>Catering available</span>
        </Reveal>
        <Reveal as="p" delay={0.35} className="mt-[18px] text-[12.5px] text-faint">Tap any photo to see it larger. Photos are illustrations; your dish may look a little different.</Reveal>
      </header>

      <Reveal as="section" delay={0.35} aria-labelledby="combos-title">
        <div className="shell mb-[26px] flex flex-wrap items-baseline justify-center gap-3.5 text-center">
          <b id="combos-title" className="font-serif text-[clamp(28px,3vw,40px)] font-medium">Fortune <em>Special</em> combos</b>
          <SmartLink to="/#specials" className="text-xs font-bold tracking-[0.18em] text-accent uppercase">Every combo with coffee →</SmartLink>
        </div>
        <SpecialsStrip />
      </Reveal>

      <section id="deal" aria-label="Deal of the week" className="shell pt-2.5 pb-[clamp(40px,6vw,80px)]"><DealOfWeek /></section>

      <Rail sections={shown.map((s) => s.section)} active={active} filter={filter} setFilter={setFilter} />

      <div className="shell grid gap-[clamp(80px,10vw,150px)] pt-[70px] pb-[140px]">
        {shown.map(({ section, dishes }) => <Section key={section.id} section={section} dishes={dishes} onOpen={setViewing} />)}
      </div>

      <div className="shell">
        <Reveal className="mx-auto mb-[60px] max-w-[760px] rounded-[28px] border border-line p-[34px] text-center">
          <h3 className="mb-2.5 text-[26px]">A note on allergies</h3>
          <p className="text-[14.5px] text-soft">
            Please tell our staff about any allergies or dietary requirements. All items are prepared in an area that handles gluten, egg, dairy, nuts and meat. V means vegetarian with no meat, fish or egg. V and gluten-free (GF) marks are a guide, so please confirm with staff when ordering.
          </p>
        </Reveal>
      </div>

      {viewing && (
        <Lightbox
          dish={viewing.dish}
          section={viewing.section.title}
          price={priceText(viewing.dish)}
          air={STEAM[viewing.section.id] ? "steam" : viewing.section.id === "cold" ? "snow" : undefined}
          onClose={closeViewer}
        />
      )}
    </>
  );
}
