import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const INTRO_TEXT =
  "I build full-stack Python & Flask applications, React & Node.js platforms, relational & NoSQL databases, and data analytics pipelines that turn messy inputs into clear decisions. A 2026 B.Sc. Computer Science with Data Science graduate (CGPA 7.1/10) and 1st Place winner at the Celestra '26 Software Expo, I combine backend rigor, statistical analysis, and modern BI tooling to ship reliable software.";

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
  { label: "EXPO AWARD", value: "1st Place", sub: "Celestra '26 Software Expo" },
  { label: "TEST RIGOR", value: "48 Pytest", sub: "Automated QA & Data Checks" },
  { label: "INTERNSHIP", value: "Npro Tech", sub: "R Programming & Analytics" }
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
