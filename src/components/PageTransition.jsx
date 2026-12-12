import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useNavigationType } from "react-router";
import { glideTo, jumpTo, jumpToElement } from "../lib/scroll.js";
import { prefersReduced } from "../lib/motion.js";
import { LogoMark } from "./Icons.jsx";

const GoContext = createContext(() => {});
/* go("/menu#burgers") changes page behind the white curtain */
export const useGo = () => useContext(GoContext);

const afterPaint = (fn) => requestAnimationFrame(() => requestAnimationFrame(fn));
const CLIP = { below: "inset(100% 0 0 0)", cover: "inset(0 0 0 0)", gone: "inset(0 0 100% 0)" };

export function PageTransition({ children }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [curtain, setCurtain] = useState(prefersReduced ? "gone" : "cover"); // covers the first load, then lifts

  useEffect(() => { afterPaint(() => setCurtain("gone")); }, []);

  const go = useCallback((to) => {
    const path = to.split("#")[0] || pathname;
    if (prefersReduced || path === pathname) return navigate(to);
    setCurtain("below");
    afterPaint(() => setCurtain("cover"));
    setTimeout(() => {
      navigate(to);
      afterPaint(() => setCurtain("gone"));
    }, 720);
  }, [navigate, pathname]);

  return (
    <GoContext value={go}>
      <ScrollToPlace />
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9800] grid place-items-center bg-white"
        style={{ clipPath: CLIP[curtain], transition: curtain === "below" ? "none" : "clip-path .7s var(--ease-glide)" }}
      >
        <LogoMark className={`h-[54px] w-11 transition-[translate,scale,opacity] duration-700 ease-soft ${curtain === "gone" ? "-translate-y-10 scale-80 opacity-0" : ""}`} />
      </div>
    </GoContext>
  );
}

/* after a page change: go to the #section in the link, or to the top */
function ScrollToPlace() {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType();
  const shownPath = useRef(null);

  useLayoutEffect(() => {
    const samePage = shownPath.current === pathname;
    const firstLoad = shownPath.current === null;
    shownPath.current = pathname;
    const target = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) {
      if (samePage) glideTo(target);
      else {
        jumpToElement(target);
        if (firstLoad) document.fonts?.ready.then(() => jumpToElement(target));
      }
    } else if (type !== "POP") {
      if (samePage) glideTo(0);
      else jumpTo(0);
    }
  }, [pathname, hash, key, type]);
  return null;
}
