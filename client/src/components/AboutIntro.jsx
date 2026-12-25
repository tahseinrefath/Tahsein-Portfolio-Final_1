import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const INTRO_TEXT =
  "Entry-level Python Developer and Data Science graduate (B.Sc. Computer Science with Data Science, CGPA 7.1/10) with hands-on experience building full-stack web applications using Python, Flask, MySQL, HTML, CSS and JavaScript. Skilled in data cleaning and visualization with Pandas, NumPy, Scikit-learn, Power BI, Tableau and Excel. 1st Prize winner at Celestra'26 for the Nehru Canteen Management System, and currently expanding into React.js, Node.js, MongoDB and R. Available to join immediately in Bengaluru.";

const WORDS = INTRO_TEXT.split(" ");

function ScrubWord({ word, index, total, scrollYProgress }) {
  const start = (index / total) * 0.7;
  const end = Math.min(1, start + 0.14);
  const opacity = useTransform(scrollYProgress, [start, end], [0.16, 1]);
  const y = useTransform(scrollYProgress, [start, end], [6, 0]);
  return (
    <motion.span className="scrub-word" style={{ opacity, y }}>
      {word}
    </motion.span>
  );
}

const STATS = [
  { label: "DEGREE", value: "7.1 / 10", sub: "B.Sc. CS & Data Science (2026)" },
  { label: "EXPO AWARD", value: "1st Prize", sub: "Celestra '26 (March 2026)" },
  { label: "RESEARCH", value: "2 Papers", sub: "Co-authored ML Research" },
  { label: "INTERNSHIP", value: "NPRO Tech", sub: "R Programming Intern (Remote)" }
];

export default function AboutIntro() {
  const bioRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: bioRef,
    offset: ["start 88%", "end 45%"]
  });

  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          className="sec-head"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="kicker"><i /> ABOUT ME</span>
          <h2 className="sec-title">
            Engineering Clarity from <span className="grad-text">Complex Data.</span>
          </h2>
        </motion.div>

        <div className="bento-grid">
          <motion.div
            ref={bioRef}
            className="glass-card bento-bio"
            initial={{ opacity: 0, y: 60, rotateX: 8 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="kicker"><i /> BIOGRAPHY</span>
            <p>
              {WORDS.map((w, i) => (
                <ScrubWord
                  key={`${w}-${i}`}
                  word={w}
                  index={i}
                  total={WORDS.length}
                  scrollYProgress={scrollYProgress}
                />
              ))}
            </p>
          </motion.div>

          {STATS.map((st, i) => (
            <motion.div
              key={st.label}
              className="glass-card bento-stat"
              initial={{ opacity: 0, y: 50, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.08 * (i + 1), ease: [0.16, 1, 0.3, 1] }}
            >
              <small>{st.label}</small>
              <strong className="grad-text">{st.value}</strong>
              <span>{st.sub}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
