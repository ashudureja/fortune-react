import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router";
import Cursor from "./components/Cursor.jsx";
import Footer from "./components/Footer.jsx";
import Nav from "./components/Nav.jsx";
import { PageTransition } from "./components/PageTransition.jsx";
import ScrollBar from "./components/ScrollBar.jsx";
import { startSoftScroll } from "./lib/scroll.js";
import About from "./pages/About.jsx";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import Visit from "./pages/Visit.jsx";

/* sends an old address to the new one and keeps the #section */
function Moved({ to }) {
  const { hash } = useLocation();
  return <Navigate to={to + hash} replace />;
}

export default function App() {
  useEffect(startSoftScroll, []);

  return (
    <PageTransition>
      <a href="#main" className="fixed -top-15 left-3 z-[10000] rounded-lg bg-ink px-4 py-2.5 text-white focus:top-3">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/visit" element={<Visit />} />
          {/* links to the older .html pages, and anything unknown, still land somewhere useful */}
          <Route path="/menu.html" element={<Moved to="/menu" />} />
          <Route path="/about.html" element={<Moved to="/about" />} />
          <Route path="/visit.html" element={<Moved to="/visit" />} />
          <Route path="*" element={<Moved to="/" />} />
        </Routes>
      </main>
      <Footer />
      <ScrollBar />
      {/* <Cursor /> */}
    </PageTransition>
  );
}
