import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutIntro from "./components/AboutIntro";
import TechStack from "./components/TechStack";
import Services from "./components/Services";
import FeaturedProjects from "./components/FeaturedProjects";
import BreakItGame from "./components/BreakItGame";
import Contact from "./components/Contact";

export default function App() {
  const [portraitActive, setPortraitActive] = useState(false);
  const [ready, setReady] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    document.body.classList.toggle("is-preloading", !ready);
  }, [ready]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const scrollTo = (selector) => {
    const target = document.querySelector(selector);
    if (target && lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -70 });
    } else if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Preloader
        onPortraitStart={() => setPortraitActive(true)}
        onComplete={() => setReady(true)}
      />

      <Navbar visible={ready} onNavigate={scrollTo} />

      <main>
        <Hero portraitActive={portraitActive} ready={ready} onNavigate={scrollTo} />
        <AboutIntro />
        <TechStack />
        <Services />
        <FeaturedProjects />
        <BreakItGame />
        <Contact />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>&copy; 2026 Tahsein Rifath M. All rights reserved.</p>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#home");
            }}
          >
            Back to top &uarr;
          </a>
        </div>
      </footer>
    </>
  );
}
