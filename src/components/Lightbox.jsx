import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { dishPhoto } from "../data/photos.js";
import { cx, prefersReduced } from "../lib/motion.js";
import { Snow, Steam } from "./Air.jsx";
import { Picture } from "./Photo.jsx";

/* large view of one dish; `air` is "steam", "snow" or nothing */
export default function Lightbox({ dish, section, price, air, onClose }) {
  const [open, setOpen] = useState(false);
  const closeButton = useRef(null);

  const close = useCallback(() => {
    setOpen(false);
    setTimeout(onClose, prefersReduced ? 0 : 450);
  }, [onClose]);

  useEffect(() => {
    const opener = document.activeElement;
    const id = requestAnimationFrame(() => setOpen(true));
    document.documentElement.style.overflow = "hidden";
    closeButton.current.focus();
    return () => {
      cancelAnimationFrame(id);
      document.documentElement.style.overflow = "";
      opener?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") { e.preventDefault(); closeButton.current.focus(); } // the close button is the only control
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={dish.n}
      onClick={(e) => e.target === e.currentTarget && close()}
      className={cx("fixed inset-0 z-1100 grid place-items-center bg-white/88 p-5 backdrop-blur-[10px] transition-opacity duration-450 ease-soft", !open && "opacity-0")}
    >
      <div
        className={cx(
          "relative grid w-full max-w-[880px] items-center gap-[clamp(20px,4vw,50px)] overflow-clip rounded-[32px] border border-line bg-white p-[clamp(26px,4vw,52px)] shadow-[0_40px_90px_-40px_rgb(42_36_34/.4)] transition-[translate,scale] duration-600 ease-soft max-md:text-center md:grid-cols-2",
          !open && "translate-y-[30px] scale-96",
        )}
      >
        <button
          ref={closeButton}
          type="button"
          aria-label="Close photo"
          onClick={close}
          className="absolute top-3.5 right-4 z-3 size-[42px] rounded-full bg-white/85 text-[26px] leading-none shadow-[0_6px_18px_-8px_rgb(0_0_0/.4)] hover:bg-white hover:text-accent"
        >
          &times;
        </button>
        <div className={cx("relative aspect-square overflow-hidden rounded-[20px] transition-[scale,opacity] delay-100 duration-900 ease-soft max-md:w-[min(72vw,300px)] max-md:justify-self-center", !open && "scale-92 opacity-0")}>
          <Picture src={dishPhoto(dish.m)} eager imgClassName={air === "snow" ? "brightness-105 saturate-[0.72]" : ""} />
          {air === "steam" && <Steam y={0.45} tall={0.45} strength={0.35} />}
          {air === "snow" && <Snow flakes={26} />}
        </div>
        <div>
          <span className="text-[11px] font-bold tracking-[0.24em] text-accent uppercase">{section}</span>
          <h3 className="mt-3 text-[clamp(30px,3.6vw,48px)] leading-[1.02]">{dish.n}</h3>
          {dish.d && <p className="mt-3.5 text-soft">{dish.d}</p>}
          <b className="mt-5 inline-block font-serif text-[30px] font-medium">{price}</b>
        </div>
      </div>
    </div>,
    document.body,
  );
}
