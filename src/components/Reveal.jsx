import { createContext, Fragment, useContext, useRef } from "react";
import { useInView, useTouchLive } from "../lib/hooks.js";
import { cx } from "../lib/motion.js";

const RevealContext = createContext(true);
/* lets a photo or drawing inside a <Reveal> know when to open */
export const useRevealed = () => useContext(RevealContext);

/* content rises into place the first time it comes into view */
export function Reveal({ as: Tag = "div", delay = 0, live = false, className, style, children, ...props }) {
  const ref = useRef(null);
  const shown = useInView(ref);
  useTouchLive(ref, live);
  return (
    <RevealContext value={shown}>
      <Tag
        ref={ref}
        className={cx("transition-[opacity,translate] duration-1100 ease-soft", !shown && "translate-y-10 opacity-0", className)}
        style={{ transitionDelay: `${delay}s`, ...style }}
        {...props}
      >
        {children}
      </Tag>
    </RevealContext>
  );
}

/* a heading whose letters rise one after another; `em` is the part in italics */
export function SplitText({ as: Tag = "h2", text, em, className, emClassName, label, ...props }) {
  const ref = useRef(null);
  const shown = useInView(ref);
  let letter = 0;
  const words = (copy) => copy.split(" ").map((word, w) => (
    <Fragment key={w}>
      {w > 0 && " "}
      <span className="inline-block whitespace-nowrap">
        {[...word].map((ch, c) => (
          <span
            key={c}
            className={cx("inline-block transition-[translate,opacity] duration-1200 ease-soft", !shown && "translate-y-[0.6em] opacity-0")}
            style={{ transitionDelay: `${letter++ * 28}ms` }}
          >
            {ch}
          </span>
        ))}
      </span>
    </Fragment>
  ));
  return (
    <Tag ref={ref} className={className} aria-label={label ?? [text, em].filter(Boolean).join(" ")} {...props}>
      <span aria-hidden="true">
        {words(text)}
        {em && <> <em className={emClassName}>{words(em)}</em></>}
      </span>
    </Tag>
  );
}

/* small orange label above a heading */
export function Eyebrow({ children }) {
  return (
    <Reveal as="span" className="caps inline-flex items-center gap-3 text-xs text-accent before:h-px before:w-7 before:bg-current">
      {children}
    </Reveal>
  );
}
