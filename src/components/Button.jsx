import { useMagnetic } from "../lib/hooks.js";
import { cx } from "../lib/motion.js";
import { ArrowIcon } from "./Icons.jsx";
import SmartLink from "./SmartLink.jsx";

const LOOK = {
  solid: "bg-ink text-white hover:bg-accent",
  outline: "border border-line-strong bg-white/60 backdrop-blur-[10px] hover:border-ink",
};
const SIZE = {
  normal: "h-[52px] px-[22px] text-[15px] sm:h-14 sm:px-7",
  small: "h-[42px] px-[18px] text-sm",
};

/* a link that looks like a button and leans gently towards the mouse */
export default function Button({ look = "solid", size = "normal", arrow = false, className, children, ...link }) {
  const ref = useMagnetic();
  return (
    <span ref={ref} className={cx("inline-flex [--mx:0px] [--my:0px]", className)}>
      <SmartLink
        {...link}
        className={cx(
          "group/btn inline-flex translate-x-(--mx) translate-y-(--my) items-center justify-center rounded-full font-semibold tracking-[0.01em] whitespace-nowrap",
          "transition-[background-color,color,border-color,scale] duration-400 ease-soft pointer-coarse:active:scale-93",
          LOOK[look], SIZE[size],
        )}
      >
        <span className="inline-flex translate-x-[calc(var(--mx)*0.35)] translate-y-[calc(var(--my)*0.35)] items-center gap-2.5">
          {children}
          {arrow && <ArrowIcon className="size-[18px] flex-none transition-[translate] duration-400 ease-soft group-hover/btn:translate-x-1" />}
        </span>
      </SmartLink>
    </span>
  );
}
