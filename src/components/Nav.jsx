import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { BUSINESS } from "../data/business.js";
import { cx } from "../lib/motion.js";
import Button from "./Button.jsx";
import { LogoMark } from "./Icons.jsx";
import SmartLink from "./SmartLink.jsx";

const LINKS = [["/", "Home"], ["/menu", "Menu"], ["/about", "Our Story"], ["/visit", "Visit"]];

export default function Nav() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false); // phone menu
  const [hidden, setHidden] = useState(false); // slides away while scrolling down

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 300 && y > lastY + 2) setHidden(true);
      else if (y < lastY - 2 || y <= 300) setHidden(false);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { document.documentElement.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const close = () => setOpen(false);
  const bar = "absolute inset-x-[13px] h-[1.5px] bg-ink transition-[translate,rotate] duration-400 ease-soft";

  return (
    <>
      <header
        className={cx(
          "fixed top-[18px] left-1/2 z-1000 flex w-[min(1180px,calc(100%-28px))] -translate-x-1/2 items-center justify-between gap-4 rounded-full border border-line py-2.5 pr-2.5 pl-3.5 sm:pl-[18px]",
          "bg-white/92 shadow-[0_10px_24px_-18px_rgb(42_36_34/.22)] backdrop-blur-[18px] backdrop-saturate-140 transition-[translate] duration-600 ease-soft",
          hidden && !open && "-translate-y-[140%]",
        )}
      >
        <SmartLink to="/" onClick={close} aria-label="Fortune Cafe & Grill, home" className="flex items-center gap-2.5">
          <LogoMark className="h-8 w-[26px]" />
          <span className="flex flex-col leading-none">
            <b className="font-serif text-[17px] font-semibold tracking-[0.24em] uppercase sm:text-xl sm:leading-none sm:tracking-[0.3em]">fortune</b>
            <span className="mt-1 text-[8.5px] font-semibold tracking-[0.42em] whitespace-nowrap text-accent uppercase">cafe &amp; grill</span>
          </span>
        </SmartLink>

        <nav aria-label="Main" className="max-lg:hidden">
          <ul className="flex gap-1">
            {LINKS.map(([to, label]) => (
              <li key={to}>
                <SmartLink
                  to={to}
                  aria-current={pathname === to ? "page" : undefined}
                  className="relative block rounded-full px-4 py-2.5 text-[11px] font-semibold tracking-[0.26em] text-soft uppercase transition-colors duration-300 hover:bg-ink/5 hover:text-ink aria-[current=page]:text-ink aria-[current=page]:after:absolute aria-[current=page]:after:bottom-[3px] aria-[current=page]:after:left-1/2 aria-[current=page]:after:-ml-0.5 aria-[current=page]:after:size-1 aria-[current=page]:after:rounded-full aria-[current=page]:after:bg-accent"
                >
                  {label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>

        <Button href={BUSINESS.tel} size="small" className="max-lg:hidden">Call Now</Button>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="relative size-11 rounded-full border border-line lg:hidden"
        >
          <span className={cx(bar, "top-[17px]", open && "translate-y-1 rotate-45")} />
          <span className={cx(bar, "top-[25px]", open && "-translate-y-1 -rotate-45")} />
        </button>
      </header>

      {/* full-screen phone menu */}
      <div
        className={cx(
          "fixed inset-0 z-999 flex flex-col justify-center gap-0.5 bg-white px-pad transition-[clip-path,visibility] duration-800 ease-soft lg:hidden",
          open ? "visible [clip-path:inset(0)]" : "invisible [clip-path:inset(0_0_100%_0)]",
        )}
      >
        {LINKS.map(([to, label], i) => (
          <SmartLink
            key={to}
            to={to}
            onClick={close}
            style={{ transitionDelay: open ? `${i * 0.05}s` : "0s" }}
            className={cx("w-max font-serif text-[clamp(46px,11vw,96px)] leading-[1.04] transition-[translate,opacity] duration-800 ease-soft", !open && "translate-y-[30px] opacity-0")}
          >
            {label}
          </SmartLink>
        ))}
        <SmartLink
          href={BUSINESS.tel}
          style={{ transitionDelay: open ? "0.2s" : "0s" }}
          className={cx("caps mt-7 w-max text-sm text-accent transition-[translate,opacity] duration-800 ease-soft", !open && "translate-y-[30px] opacity-0")}
        >
          Call {BUSINESS.phone}
        </SmartLink>
      </div>
    </>
  );
}
