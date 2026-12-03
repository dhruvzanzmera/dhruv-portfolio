import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import { AnimatePresence, MotionConfig } from "motion/react";
import { setLenis, startScroll, stopScroll } from "./lib/motion";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import ScrollBar from "./components/ScrollBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Projects from "./components/Projects";
import Process from "./components/Process";
import TechStack from "./components/TechStack";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";

const INTRO_KEY = "dz-intro-seen";

export default function App() {
  // the intro plays once per browser session; returning to the tab or reloading goes straight in
  const [loading, setLoading] = useState(() => {
    try {
      return !sessionStorage.getItem(INTRO_KEY);
    } catch {
      return true;
    }
  });
  const finishLoading = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* storage unavailable: intro simply plays again next time */
    }
    setLoading(false);
  }, []);

  // smooth inertia scrolling (skipped when the visitor prefers reduced motion)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ anchors: true, lerp: 0.085, wheelMultiplier: 0.95 });
    setLenis(lenis);
    let id;
    const raf = (t) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // keep the page still while the preloader is on screen
  useEffect(() => {
    if (loading) {
      window.scrollTo(0, 0);
      document.documentElement.style.overflow = "hidden";
      stopScroll();
    } else {
      document.documentElement.style.overflow = "";
      startScroll();
    }
  }, [loading]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">{loading && <Preloader key="preloader" onDone={finishLoading} />}</AnimatePresence>
      <Cursor />
      <ScrollBar />
      <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 z-[95] opacity-[0.035] [transform:translateZ(0)]" />
      <Navbar ready={!loading} />
      <main>
        <Hero ready={!loading} />
        <Marquee />
        <Projects />
        <Process />
        <TechStack />
        <About />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </MotionConfig>
  );
}
