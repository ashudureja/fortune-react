import { useRef } from "react";
import Button from "../components/Button.jsx";
import { ArrowIcon, InstagramIcon, MapPin, PhoneIcon, PinIcon } from "../components/Icons.jsx";
import Photo from "../components/Photo.jsx";
import { Eyebrow, Reveal, SplitText } from "../components/Reveal.jsx";
import SmartLink from "../components/SmartLink.jsx";
import { BUSINESS, DIRECTIONS_URL, hoursText, MAP_EMBED_URL, openStatus, todayIndex, toMinutes } from "../data/business.js";
import { useInView, useMagnetic } from "../lib/hooks.js";
import { cx } from "../lib/motion.js";

/* the bars show opening hours across a 6am to 8pm day */
const DAY_START = 6 * 60;
const DAY_LENGTH = 14 * 60;

function Hours() {
  const ref = useRef(null);
  const shown = useInView(ref, { threshold: 0.3, rootMargin: "0px" });
  const today = todayIndex();
  const columns = "grid grid-cols-[96px_1fr] gap-5 px-1 sm:grid-cols-[130px_1fr_150px]";
  return (
    <div ref={ref} className="mt-[30px]">
      <div aria-hidden="true" className={cx(columns, "text-[11px] text-faint")}>
        <span />
        <div className="flex justify-between"><span>6am</span><span>12pm</span><span>8pm</span></div>
      </div>
      {BUSINESS.hours.map((h, i) => {
        const left = ((toMinutes(h.open) - DAY_START) / DAY_LENGTH) * 100;
        const width = ((toMinutes(h.close) - toMinutes(h.open)) / DAY_LENGTH) * 100;
        return (
          <div
            key={h.day}
            style={{ transitionDelay: `${i * 70}ms` }}
            className={cx(columns, "items-center border-b border-line py-[18px] transition-[opacity,translate] duration-800 ease-soft", !shown && "-translate-x-[30px] opacity-0")}
          >
            <span className="font-serif text-[21px]">
              {h.day}
              {i === today && <span className="ml-2.5 align-middle font-sans text-[10px] font-bold tracking-[0.16em] text-accent uppercase">Today</span>}
            </span>
            <span className="relative h-[3px] overflow-hidden rounded-md bg-line">
              <i
                style={{ left: `${left}%`, width: shown ? `${width}%` : 0, transitionDelay: `${i * 70 + 300}ms` }}
                className="absolute inset-y-0 rounded-md bg-ink transition-[width] duration-1200 ease-soft"
              />
            </span>
            <span className={cx("text-[14.5px] max-sm:col-span-full max-sm:-mt-2.5 sm:text-right", i === today ? "font-semibold text-ink" : "text-soft")}>{hoursText(h)}</span>
          </div>
        );
      })}
    </div>
  );
}

function ContactCard({ icon: Icon, label, value, href }) {
  const ref = useMagnetic(0.12);
  return (
    <Reveal live className="group">
      <div ref={ref} className="[--mx:0px] [--my:0px]">
        <SmartLink href={href} className="flex translate-x-[calc(var(--mx)*0.25)] translate-y-[calc(var(--my)*0.25)] items-center gap-5 rounded-[28px] border border-line bg-white p-[26px]">
          <span className="grid size-[60px] flex-none translate-x-[calc(var(--mx)*0.3)] translate-y-[calc(var(--my)*0.3)] place-items-center rounded-full border border-line-strong"><Icon className="size-[26px]" /></span>
          <span className="min-w-0">
            <small className="block text-xs font-semibold tracking-[0.16em] text-faint uppercase">{label}</small>
            <b className="font-serif text-[clamp(22px,2.2vw,30px)] font-medium wrap-anywhere">{value}</b>
          </span>
          <span className="ml-auto grid size-[46px] flex-none place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white group-data-live:border-accent group-data-live:bg-accent group-data-live:text-white">
            <ArrowIcon className="w-[18px]" />
          </span>
        </SmartLink>
      </div>
    </Reveal>
  );
}

export default function Visit() {
  const status = openStatus();
  return (
    <>
      <title>Visit & Contact — Fortune Cafe & Grill, Lake Haven</title>
      <meta name="description" content="Find Fortune Cafe & Grill at Shop K77b, Lake Haven Shopping Centre, 43 Lake Haven Dr, Lake Haven NSW 2263. Opening hours, directions, phone and Instagram." />

      <section className="shell grid items-center gap-[4vw] pt-[130px] pb-10 lg:min-h-screen lg:grid-cols-[0.9fr_1.1fr] lg:pt-40">
        <div>
          <Eyebrow>Visit &amp; contact</Eyebrow>
          <SplitText as="h1" text="Come in," em="stay a while." className="mt-5 mb-[26px] text-[clamp(54px,7.4vw,128px)] leading-[0.9] tracking-[-0.025em]" />
          <Reveal as="p" delay={0.2} className="max-w-[36em] text-lede text-soft">{BUSINESS.street}<br />{BUSINESS.suburb}</Reveal>
          <Reveal delay={0.3} className="mt-[26px] inline-flex items-center gap-2.5 rounded-full border border-line py-[9px] pr-4 pl-3 text-sm font-medium">
            <i className={cx("size-[9px] rounded-full", status.open ? "animate-live-dot bg-open" : "bg-accent shadow-[0_0_0_4px_var(--color-accent-soft)]")} />
            {status.label}
          </Reveal>
          <Reveal delay={0.4} className="mt-[30px] flex flex-wrap gap-3">
            <Button href={DIRECTIONS_URL} arrow>Get Directions</Button>
            <Button href={BUSINESS.tel} look="outline">Call Now</Button>
          </Reveal>
        </div>
        <Reveal delay={0.2} className="relative pb-[14%] pl-[16%] max-lg:mx-auto max-lg:mt-2.5 max-lg:w-full max-lg:max-w-[560px]">
          <Photo src="menu/benedict" alt="Bacon eggs benedict" drift className="aspect-square rounded-3xl" />
          <div className="absolute bottom-0 left-0 w-[42%]">
            <Photo src="specials/latte" alt="Flat white with latte art" className="aspect-square rounded-3xl shadow-[0_0_0_10px_#fff]" />
          </div>
          <div className="absolute right-[18px] bottom-[calc(14%+18px)] z-2 rounded-2xl border border-line bg-white px-[18px] py-3 text-[13px] text-soft">
            <b className="block font-serif text-lg font-bold text-ink">Shop K77b</b>Dine-in · Kerbside pickup
          </div>
        </Reveal>
      </section>

      <section className="shell pt-[60px] pb-[120px]">
        <Reveal className="relative h-[440px] rounded-[36px] border border-line lg:h-[min(68vh,640px)] lg:overflow-hidden">
          <iframe
            title="Map of Lake Haven Shopping Centre"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={MAP_EMBED_URL}
            className="size-full border-0 brightness-105 contrast-[0.96] grayscale-75 max-lg:rounded-[36px]"
          />
          <MapPin className="pointer-events-none absolute top-1/2 left-1/2 -mt-20 -ml-8 h-20 w-16 animate-pin drop-shadow-[0_14px_12px_rgb(60_47_47/.35)]" />
          <div className="rounded-3xl border border-line bg-white px-6 py-[22px] max-lg:relative max-lg:mx-3.5 max-lg:-mt-[60px] lg:absolute lg:bottom-6 lg:left-6 lg:max-w-[360px]">
            <h3 className="mb-1.5 text-2xl leading-none">{BUSINESS.name}</h3>
            <p className="text-sm leading-[1.6] text-soft">Inside Lake Haven Shopping Centre. Centre parking is available, and kerbside pickup can be arranged when you order.</p>
            <Button href={DIRECTIONS_URL} size="small" arrow className="mt-4">Open in Google Maps</Button>
          </div>
        </Reveal>
      </section>

      <section className="shell grid items-start gap-[5vw] pt-10 pb-section lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Eyebrow>Opening hours</Eyebrow>
          <SplitText text="Breakfast" em="till close." className="mt-4 text-h2" />
          <Hours />
          <Reveal as="p" className="mt-[18px] rounded-[18px] border border-line px-[18px] py-4 text-sm text-soft">
            Open 7 days. Questions before you visit? Call <SmartLink href={BUSINESS.tel} className="underline">{BUSINESS.phone}</SmartLink>.
          </Reveal>
        </div>
        <div className="grid gap-4">
          <div><Eyebrow>Say hello</Eyebrow></div>
          <ContactCard icon={PhoneIcon} label="Call us" value={BUSINESS.phone} href={BUSINESS.tel} />
          <ContactCard icon={InstagramIcon} label="Instagram" value={BUSINESS.instagram} href={BUSINESS.instagramUrl} />
          <ContactCard icon={PinIcon} label="Directions" value="Lake Haven SC" href={DIRECTIONS_URL} />
        </div>
      </section>
    </>
  );
}
