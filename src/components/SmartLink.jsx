import { useGo } from "./PageTransition.jsx";

/* <SmartLink to="/menu#burgers"> changes page inside the site.
   <SmartLink href="tel:…"> or an https address is an ordinary link; websites open in a new tab. */
export default function SmartLink({ to, href, onClick, children, ...props }) {
  const go = useGo();
  if (href) {
    const newTab = href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {};
    return <a href={href} onClick={onClick} {...newTab} {...props}>{children}</a>;
  }
  const click = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    go(to);
  };
  return <a href={to} onClick={click} {...props}>{children}</a>;
}
