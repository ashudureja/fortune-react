import { useEffect, useRef } from "react";

/* thin orange line along the top showing how far down the page you are */
export default function ScrollBar() {
  const ref = useRef(null);
  useEffect(() => {
    let waiting = false;
    const paint = () => {
      waiting = false;
      const room = document.documentElement.scrollHeight - window.innerHeight;
      ref.current.style.transform = `scaleX(${room > 0 ? Math.min(1, window.scrollY / room) : 0})`;
    };
    const onScroll = () => { if (!waiting) { waiting = true; requestAnimationFrame(paint); } };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-300 h-0.5 origin-left scale-x-100 transform-[scaleX(0)] bg-accent" />;
}
