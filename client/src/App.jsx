import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import WelcomeIntro from "./components/WelcomeIntro";
import SpiderEffects from "./components/SpiderEffects";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutIntro from "./components/AboutIntro";
import TechStack from "./components/TechStack";
import Services from "./components/Services";
import FeaturedProjects from "./components/FeaturedProjects";
import Certifications from "./components/Certifications";
import BreakItGame from "./components/BreakItGame";
import Contact from "./components/Contact";
import Chatbot from "./components/Chatbot";

export default function App() {
  const lenisRef = useRef(null);
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("is-preloading", !introDone);
  }, [introDone]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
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
      lenisRef.current.scrollTo(target, { offset: -84 });
    } else if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <WelcomeIntro onFinish={() => setIntroDone(true)} />
      <SpiderEffects />

      <div className="aurora-bg" aria-hidden="true">
        <div className="aurora-orb one" />
        <div className="aurora-orb two" />
      </div>

      <Navbar onNavigate={scrollTo} />

      <main>
        <Hero onNavigate={scrollTo} />
        <AboutIntro />
        <TechStack />
        <Services />
        <FeaturedProjects />
        <Certifications />
        <BreakItGame />
        <Contact />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>&copy; 2026 Tahsein Refath M. All rights reserved.</p>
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

      <Chatbot />
    </>
  );
}
