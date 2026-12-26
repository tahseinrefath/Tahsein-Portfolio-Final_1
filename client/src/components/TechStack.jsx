import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const SKILLS = [
  { name: "Python", cat: "Backend", level: 95, tag: "Core Language" },
  { name: "Flask", cat: "Backend", level: 92, tag: "Web & APIs" },
  { name: "React", cat: "Backend", level: 86, tag: "Frontend UI" },
  { name: "Node.js", cat: "Backend", level: 85, tag: "Runtime & API" },
  { name: "Pandas", cat: "Data & BI", level: 94, tag: "Data Wrangling" },
  { name: "Power BI", cat: "Data & BI", level: 90, tag: "BI Dashboards" },
  { name: "Scikit-learn", cat: "Data & BI", level: 88, tag: "Applied ML" },
  { name: "R Programming", cat: "Data & BI", level: 86, tag: "Statistics" },
  { name: "Plotly & Tableau", cat: "Data & BI", level: 88, tag: "Visualization" },
  { name: "MS Excel", cat: "Data & BI", level: 92, tag: "Modeling" },
  { name: "MySQL", cat: "Databases & AI", level: 91, tag: "Relational DB" },
  { name: "MongoDB", cat: "Databases & AI", level: 85, tag: "NoSQL DB" },
  { name: "PostgreSQL", cat: "Databases & AI", level: 84, tag: "SQL & Schemas" },
  { name: "Pytest", cat: "Databases & AI", level: 89, tag: "Automated QA" },
  { name: "Agentic AI", cat: "Databases & AI", level: 90, tag: "LLM Workflows" },
  { name: "Git & GitHub", cat: "Databases & AI", level: 90, tag: "Version Control" }
];

const CATEGORIES = ["All", "Backend", "Data & BI", "Databases & AI"];

export default function TechStack() {
  const [activeCat, setActiveCat] = useState("All");
  const gridRef = useRef(null);
  const gridInView = useInView(gridRef, { once: true, amount: 0.05 });

  const filtered = activeCat === "All" ? SKILLS : SKILLS.filter((s) => s.cat === activeCat);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section id="skills" className="section skills-showcase-sec">
      <div className="container">
        <div className="skills-header-row">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="kicker"><i /> TECHNICAL ARSENAL</span>
            <h2 className="sec-title">
              Bold <span className="grad-text">Skills</span> &amp; Mastery
            </h2>
          </motion.div>

          <motion.div
            className="skill-filter-bar"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${activeCat === cat ? "active" : ""}`}
                onClick={() => setActiveCat(cat)}
              >
                {activeCat === cat && (
                  <motion.span
                    layoutId="skillFilterBg"
                    className="filter-pill-bg"
                    transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  />
                )}
                <span className="filter-pill-text">{cat}</span>
              </button>
            ))}
          </motion.div>
        </div>

        <div ref={gridRef} className="skill-cards-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((skill, idx) => (
              <motion.div
                key={skill.name}
                layout
                className="skill-spotlight-card glass-card"
                onMouseMove={handleMouseMove}
                initial={{ opacity: 0, y: 32, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 4) * 0.04,
                  ease: [0.16, 1, 0.3, 1]
                }}
                whileHover={{ y: -6, scale: 1.02 }}
              >
                <div className="skill-card-top">
                  <span className="skill-tag">{skill.tag}</span>
                  <span className="skill-pct">{skill.level}%</span>
                </div>

                <h3 className="skill-bold-name">{skill.name}</h3>

                <div className="skill-meter-track">
                  <motion.div
                    className="skill-meter-fill"
                    initial={{ width: "0%" }}
                    animate={{ width: gridInView ? `${skill.level}%` : "0%" }}
                    transition={{ duration: 0.95, delay: 0.1 + (idx % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Bold Kinetic Display Ribbon */}
      <div className="kinetic-ribbon-wrap" aria-hidden="true">
        <div className="kinetic-ribbon-track">
          {[...SKILLS, ...SKILLS].map((s, i) => (
            <span key={`${s.name}-${i}`} className="ribbon-word">
              {s.name.toUpperCase()} <i>&bull;</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
