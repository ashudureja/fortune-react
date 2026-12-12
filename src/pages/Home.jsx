import { Steam } from "../components/Air.jsx";
import Button from "../components/Button.jsx";
import Cutlery from "../components/Cutlery.jsx";
import DealOfWeek from "../components/DealOfWeek.jsx";
import Photo from "../components/Photo.jsx";
import { Eyebrow, Reveal, SplitText, useRevealed } from "../components/Reveal.jsx";
import SmartLink from "../components/SmartLink.jsx";
import { SpecialsShowcase } from "../components/Specials.jsx";
import { BUSINESS, DIRECTIONS_URL, hoursText, openStatus, todayIndex } from "../data/business.js";
import { CRAVINGS, dishPhoto, HOME_ROW, SECTION_PHOTO, SIGNATURES } from "../data/photos.js";
import { cx } from "../lib/motion.js";

function Hero() {
  const status = openStatus();
  return (
    <section className="relative grid min-h-[min(74svh,760px)] content-center justify-items-center overflow-hidden px-pad pt-[140px] pb-[50px] text-center">
      <Reveal as="span" className="text-[11px] font-semibold tracking-[0.34em] text-soft uppercase">Lake Haven · All-day breakfast &amp; specialty coffee</Reveal>
      <SplitText
        as="h1"
        text="Fortune"
        label="Fortune Cafe & Grill"
        className="mt-[22px] pl-[0.12em] text-[min(clamp(64px,15vw,250px),calc((100vw-40px)/5.7))] leading-[0.82] tracking-[0.12em] uppercase"
      />
      <Reveal delay={0.5} className="-mt-[0.1em]">
        <p className="-rotate-4 font-script text-[clamp(32px,5vw,84px)] leading-[1.1] text-accent">flavour is in your favour</p>
      </Reveal>
      <Reveal as="p" delay={0.65} className="mt-[34px] max-w-[34em] text-[clamp(16px,1.25vw,19px)] text-soft">
        A local favourite inside Lake Haven Shopping Centre, serving specialty coffee, breakfast all day and honest food off the grill.
      </Reveal>
      <Reveal delay={0.75} className="mt-[34px] flex flex-wrap justify-center gap-3">
        <Button to="/menu" arrow>View the menu</Button>
        <Button to="/visit" look="outline">Plan your visit</Button>
      </Reveal>
      <Reveal delay={0.85} className="mt-[26px] inline-flex items-center gap-2.5 text-[13px] text-soft">
        <i className={cx("size-2 rounded-full", status.open ? "bg-open shadow-[0_0_0_4px_rgb(72_162_89/.16)]" : "bg-accent shadow-[0_0_0_4px_var(--color-accent-soft)]")} />
        {status.label}
      </Reveal>
    </section>
  );
}

/* the moving row of food photos; the list is shown twice so it loops without a jump */
function PhotoRow() {
  return (
    <Reveal delay={0.4} aria-hidden="true" className="group/row overflow-hidden">
      <div className="flex w-max animate-photo-row group-hover/row:[animation-play-state:paused]">
        {[...HOME_ROW, ...HOME_ROW].map((src, i) => (
          <div key={i} style={{ animationDelay: `${((i % 3) + 1) * -2.4}s` }} className="flex-none animate-breeze pr-[clamp(12px,1.4vw,22px)] even:mt-[34px]">
            <Photo src={src} still eager className="aspect-4/5 w-[clamp(190px,21vw,320px)] rounded-[20px]" />
          </div>
        ))}
      </div>
    </Reveal>
  );
}

function SectionHead({ eyebrow, text, em, children }) {
  return (
    <div className="mb-[50px] flex flex-wrap items-end justify-between gap-[30px]">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <SplitText text={text} em={em} className="mt-4 text-h2" />
      </div>
      <Reveal as="p" className="max-w-[26em] text-soft">{children}</Reveal>
    </div>
  );
}

function Cravings() {
  return (
    <section className="shell pt-[clamp(20px,3vw,50px)] pb-[clamp(30px,4vw,70px)]">
      <SectionHead eyebrow="The food menu" text="What are you" em="craving?">Pick a section and jump straight to it on the menu.</SectionHead>
      <div className="grid grid-cols-2 gap-x-[clamp(12px,1.8vw,26px)] gap-y-[clamp(26px,3vw,44px)] lg:grid-cols-4">
        {CRAVINGS.map((c, i) => (
          <Reveal key={c.id} delay={(i % 4) * 0.08}>
            <SmartLink to={`/menu#${c.id}`} className="group block focus-visible:outline-offset-6">
              <Photo src={SECTION_PHOTO[c.id]} zoom className="aspect-square rounded-[20px]" />
              <b className="mt-4 block font-serif text-[clamp(21px,2vw,28px)] leading-[1.05] font-semibold transition-colors duration-300 group-hover:text-accent">{c.nav}</b>
              <span className="mt-[5px] block text-[13px] text-soft">{c.items.length} to choose from</span>
            </SmartLink>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function DividerArt() {
  const shown = useRevealed();
  const rule = cx("absolute top-1/2 h-px w-[calc(50%-110px)] bg-line-strong transition-transform delay-200 duration-1400 ease-soft", shown ? "transform-[scaleX(1)]" : "transform-[scaleX(0)]");
  return (
    <>
      <span className={cx(rule, "right-[calc(50%+90px)] origin-right")} />
      <span className={cx(rule, "left-[calc(50%+90px)] origin-left")} />
      <div className="relative aspect-square w-[120px] before:absolute before:inset-[18%] before:rounded-full before:border-[1.5px] before:border-line-strong before:bg-white before:shadow-[inset_0_0_0_8px_rgb(255_255_255/.8),inset_0_0_0_9px_var(--color-line)]">
        <Cutlery motion="idle" edge="12%" height="100%" />
      </div>
    </>
  );
}

function Signatures() {
  return (
    <section className="shell py-section">
      <SectionHead eyebrow="The signatures" text="Six reasons" em="to stay a while.">The plates and pours our regulars come back for. Everything is made to order and served all day.</SectionHead>
      <div className="border-t border-line-strong">
        {SIGNATURES.map((s, i) => (
          <Reveal key={s.name} delay={i * 0.05} live className="group border-b border-line-strong">
            <SmartLink
              to="/menu"
              className="relative grid grid-cols-[84px_minmax(0,1fr)_auto] items-center gap-x-[18px] gap-y-1.5 py-[22px] transition-[padding] duration-500 ease-soft sm:px-2.5 sm:hover:pl-[26px] sm:before:absolute sm:before:inset-y-0 sm:before:left-0 sm:before:w-0 sm:before:bg-accent sm:before:transition-[width] sm:before:duration-500 sm:before:ease-soft sm:group-hover:before:w-[3px] sm:group-data-live:before:w-[3px] lg:grid-cols-[116px_minmax(0,1.1fr)_minmax(0,1fr)_150px_110px] lg:gap-6"
            >
              <Photo src={dishPhoto(s.m)} zoom className="aspect-square w-[84px] rounded-2xl max-lg:row-span-3 max-lg:self-start lg:w-[104px]" />
              <h3 className="text-[clamp(30px,3.4vw,52px)] transition-colors duration-400 group-hover:text-accent group-data-live:text-accent">{s.name}</h3>
              <p className="text-[15px] text-soft max-lg:col-span-2 max-lg:col-start-2 max-lg:row-start-2">{s.text}</p>
              <span className="text-[11px] font-semibold tracking-[0.22em] text-faint uppercase max-lg:col-span-2 max-lg:col-start-2 max-lg:row-start-3">{s.group}</span>
              <span className="text-right font-serif text-2xl max-lg:col-start-3 max-lg:row-start-1 sm:text-[30px]">
                <small className="mr-0.5 align-[0.6em] font-sans text-xs text-faint">$</small>{s.price.toFixed(2)}
              </span>
            </SmartLink>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-[50px] flex justify-center"><Button to="/menu" arrow>See the full menu</Button></Reveal>
    </section>
  );
}

function Story() {
  const facts = [["All day", "breakfast"], ["Fresh", "every cup"], ["Catering", "available"]];
  return (
    <section className="shell grid items-center gap-[7vw] py-[clamp(60px,8vw,110px)] lg:grid-cols-2">
      <Reveal className="relative pr-[22%] pb-[16%]">
        <Photo src="menu/matcha" alt="Coffees with latte art on a cafe table" drift className="aspect-4/5 rounded-3xl"><Steam y={0.45} tall={0.42} spread={0.3} /></Photo>
        <div className="absolute right-0 bottom-0 w-[46%]">
          <Photo src="menu/bigbreakky" alt="Big Breakky plate" className="aspect-square rounded-3xl shadow-[0_0_0_10px_#fff]" />
        </div>
      </Reveal>
      <div>
        <Eyebrow>Our story</Eyebrow>
        <SplitText text="From the heart of Lake Haven" className="mt-[18px] text-[clamp(42px,5vw,80px)] leading-[0.98]" />
        <Reveal as="p" delay={0.3} className="mt-2 mb-6 font-script text-[clamp(30px,3vw,48px)] text-accent">to your morning table</Reveal>
        <Reveal as="p" className="max-w-[32em] text-[clamp(16px,1.25vw,19px)] text-soft">
          A local favourite serving all-day breakfast, specialty coffee and honest food. Made with care, served with a smile, and priced for every day.
        </Reveal>
        <Reveal delay={0.1} className="mt-[34px] mb-[38px] grid grid-cols-3 gap-3 border-t border-line-strong pt-[26px] text-[9.5px] font-semibold tracking-[0.2em] text-faint uppercase sm:gap-5 sm:text-[11px]">
          {facts.map(([big, small]) => (
            <div key={big}><b className="mb-1 block font-serif text-[clamp(28px,2.6vw,40px)] font-medium tracking-normal text-ink normal-case">{big}</b>{small}</div>
          ))}
        </Reveal>
        <Reveal delay={0.2} className="flex flex-wrap gap-3">
          <Button to="/about" arrow>Read our story</Button>
          <Button to="/about#catering" look="outline">Catering</Button>
        </Reveal>
      </div>
    </section>
  );
}

function VisitUs() {
  const today = todayIndex();
  return (
    <section className="shell grid items-start gap-[6vw] py-section lg:grid-cols-2">
      <div>
        <Eyebrow>Visit us</Eyebrow>
        <SplitText text="Your table is" em="waiting." className="mt-4 text-h2" />
        <Reveal as="p" className="mt-[22px] text-[clamp(18px,1.5vw,22px)] text-soft">{BUSINESS.street}<br />{BUSINESS.suburb}</Reveal>
        <Reveal className="mt-[30px] flex flex-wrap gap-3">
          <Button href={DIRECTIONS_URL} arrow>Get Directions</Button>
          <Button href={BUSINESS.tel} look="outline">Call {BUSINESS.phone}</Button>
        </Reveal>
      </div>
      <Reveal delay={0.15}>
        <div className="border-t border-line-strong">
          {BUSINESS.hours.map((h, i) => (
            <div key={h.day} className="flex items-center justify-between gap-5 border-b border-line px-1 py-4 text-[15px] text-soft">
              <b className="font-serif text-[22px] leading-[1.6] font-medium text-ink">
                {h.day}
                {i === today && <span className="ml-2.5 align-middle font-sans text-[10px] font-bold tracking-[0.16em] text-accent uppercase">Today</span>}
              </b>
              <span>{hoursText(h)}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <title>Fortune Cafe & Grill — Lake Haven | All-day breakfast & specialty coffee</title>
      <meta name="description" content="Fortune Cafe & Grill, Lake Haven Shopping Centre. All-day breakfast, specialty coffee and honest food. Fortune Flavour Is In Your Favour." />
      <Hero />
      <PhotoRow />
      <div className="shell mt-[34px]">
        <Reveal delay={0.1} className="flex flex-wrap justify-center gap-5 border-t border-line pt-[18px] text-center text-[10px] font-semibold tracking-[0.2em] text-faint uppercase sm:justify-between sm:text-[11.5px]">
          <span>Shop K77b · Lake Haven SC</span>
          <span className="max-sm:hidden">Open 7 days from 7:30am</span>
          <SmartLink href={BUSINESS.tel} className="hover:text-accent">{BUSINESS.phone}</SmartLink>
        </Reveal>
      </div>

      <section id="specials" className="overflow-x-clip pt-section pb-[clamp(30px,4vw,60px)]">
        <div className="shell">
          <div className="mb-[60px] flex flex-wrap items-end justify-between gap-[30px]">
            <div>
              <Eyebrow>Fortune Special</Eyebrow>
              <SplitText text="Every combo" em="comes with a coffee." className="mt-4 text-h2" />
            </div>
            <Reveal as="p" className="max-w-[26em] text-soft">Seven house favourites, each paired with a coffee made your way. Ask at the counter for today's combo prices.</Reveal>
          </div>
          <SpecialsShowcase />
        </div>
      </section>

      <section id="deal" aria-label="Deal of the week" className="shell pt-[clamp(20px,4vw,60px)] pb-[clamp(40px,6vw,90px)]"><DealOfWeek /></section>
      <Cravings />
      <Reveal aria-hidden="true" className="relative mx-auto grid h-[150px] max-w-site place-items-center overflow-x-clip"><DividerArt /></Reveal>
      <Signatures />
      <Story />
      <VisitUs />
    </>
  );
}
