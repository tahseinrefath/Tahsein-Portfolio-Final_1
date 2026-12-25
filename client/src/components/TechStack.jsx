import { motion } from "framer-motion";

const PILLARS = [
  {
    title: "Python & Full-Stack Web",
    tag: "BACKEND & UI",
    items: ["Python", "Flask", "React", "Node.js", "Express.js", "HTML5", "CSS3", "JavaScript", "Jinja2", "REST APIs"]
  },
  {
    title: "Data Science & BI",
    tag: "ANALYTICS",
    items: ["Pandas", "NumPy", "Scikit-learn", "Plotly", "Power BI", "Tableau", "MS Excel", "R Programming", "dplyr", "ggplot2"]
  },
  {
    title: "Databases & QA",
    tag: "PERSISTENCE",
    items: ["MongoDB", "MySQL", "PostgreSQL", "SQLite", "SQL", "Data Modeling", "Pytest", "ETL Pipelines"]
  },
  {
    title: "AI & Engineering Tooling",
    tag: "MODERN WORKFLOW",
    items: ["Agentic AI", "Prompt Engineering", "Isolation Forest", "MAD Z-Score", "GitHub", "VS Code", "Git Workflows", "Java"]
  }
];

export default function TechStack() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          className="sec-head"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="kicker"><i /> TECHNICAL SKILLS</span>
          <h2 className="sec-title">
            The <span className="grad-text">Stack</span> &amp; Tooling
          </h2>
        </motion.div>

        <div className="skills-grid">
          {PILLARS.map((pillar, idx) => {
            const fromLeft = idx % 2 === 0;
            return (
              <motion.div
                key={pillar.title}
                className="glass-card skill-pillar"
                initial={{ opacity: 0, y: 55, x: fromLeft ? -28 : 28 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: idx * 0.09, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="pillar-head">
                  <h3>{pillar.title}</h3>
                  <span className="pillar-tag">{pillar.tag}</span>
                </div>
                <div className="skill-chips">
                  {pillar.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
