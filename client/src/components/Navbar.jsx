import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const LINKS = [
  { href: "#home", label: "HOME" },
  { href: "#about", label: "ABOUT" },
  { href: "#services", label: "SERVICES" },
  { href: "#projects", label: "PROJECTS" },
  { href: "#play", label: "PLAY" },
  { href: "#contact", label: "CONTACT" }
];

export default function Navbar({ visible, onNavigate }) {
  const [activeId, setActiveId] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActiveId(en.target.getAttribute("id") || "home");
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate?.(href);
  };

  return (
    <motion.header
      className="site-header"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -12 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      <nav className="nav-inner" aria-label="Primary Navigation">
        <a href="#home" className="brand" onClick={(e) => handleClick(e, "#home")}>
          TAHSEIN RIFATH
        </a>

        <ul className={`nav-links ${menuOpen ? "show" : ""}`}>
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={activeId === l.href.slice(1) ? "active" : ""}
                onClick={(e) => handleClick(e, l.href)}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="menu-btn"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </nav>
      <div className="nav-progress-track" aria-hidden="true">
        <motion.div className="nav-progress-fill" style={{ scaleX }} />
      </div>
    </motion.header>
  );
}
