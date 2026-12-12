import { useRef } from "react";
import { usePhotoDepth } from "../lib/hooks.js";
import { cx } from "../lib/motion.js";
import { useRevealed } from "./Reveal.jsx";

/* the picture itself: webp with a jpg fallback. src = "menu/burger" */
export function Picture({ src, alt = "", className, imgClassName, eager = false }) {
  return (
    <picture className={cx("block size-full", className)}>
      <source srcSet={`/img/${src}.webp`} type="image/webp" />
      <img
        src={`/img/${src}.jpg`}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        // the banner's flat white photo has yellow corners: crop them away
        className={cx("size-full object-cover", src === "specials/latte" && "transform-[scale(1.24)]", imgClassName)}
      />
    </picture>
  );
}

/* A food photo in a soft frame. Give it a shape with className, e.g. "aspect-4/5 rounded-3xl".
   drift  = slow zoom, scroll depth and window light
   cool   = calms the icy drink photos so they match the rest
   zoom   = grows a little when its .group is hovered
   still  = skips the opening effect                                                          */
export default function Photo({ src, alt, className, drift = false, cool = false, zoom = false, still = false, eager = false, children }) {
  const ref = useRef(null);
  const shown = useRevealed() || still;
  usePhotoDepth(ref, drift);
  return (
    <span
      ref={ref}
      aria-hidden={alt ? undefined : true}
      className={cx(
        "relative isolate block overflow-hidden transition-[clip-path] delay-100 duration-1200 ease-soft",
        shown ? "[clip-path:inset(-12px)]" : "[clip-path:inset(100%_0_0_0)]",
        className,
      )}
    >
      <Picture
        src={src}
        alt={alt}
        eager={eager}
        className={drift ? "animate-drift translate-y-(--depth,0%) will-change-transform" : ""}
        imgClassName={cx(
          cool && "brightness-105 saturate-[0.72]",
          zoom && "transition-[scale] duration-1100 ease-soft group-hover:scale-107 group-data-live:scale-107",
        )}
      />
      {drift && (
        <span className="pointer-events-none absolute -inset-[40%] z-1 animate-window-light bg-[linear-gradient(112deg,transparent_38%,rgb(255_248_236/.2)_46%,rgb(255_248_236/.07)_51%,rgb(255_248_236/.17)_56%,transparent_66%)]" />
      )}
      {children}
    </span>
  );
}
