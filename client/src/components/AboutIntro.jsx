import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const INTRO_TEXT =
  "I build full-stack Python & Flask applications, React & Node.js platforms, relational & NoSQL databases, and data analytics pipelines that turn messy inputs into clear decisions. A 2026 B.Sc. Computer Science with Data Science graduate (CGPA 7.1/10) and 1st Place winner at the Celestra '26 Software Expo, I combine backend rigor, statistical analysis, and modern BI tooling to ship reliable software.";

const WORDS = INTRO_TEXT.split(" ");

function ScrubWord({ word, index, total, scrollYProgress }) {
  const start = (index / total) * 0.72;
  const end = Math.min(1, start + 0.14);
  const opacity = useTransform(scrollYProgress, [start, end], [0.14, 1]);
  const y = useTransform(scrollYProgress, [start, end], [6, 0]);

  return (
    <motion.span className="scrub-word" style={{ opacity, y }}>
      {word}
    </motion.span>
  );
}

export default function AboutIntro() {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 88%", "end 45%"]
  });

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="intro-grid">
          <motion.div
            className="intro-left"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="micro-label">ABOUT ME</span>
            <h2 className="display-xl metallic-text">Intro</h2>
          </motion.div>

          <motion.div
            ref={cardRef}
            className="island-card intro-island"
            initial={{ opacity: 0, y: 65, rotateX: 10 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="intro-scrub-text">
              {WORDS.map((word, idx) => (
                <ScrubWord
                  key={`${word}-${idx}`}
                  word={word}
                  index={idx}
                  total={WORDS.length}
                  scrollYProgress={scrollYProgress}
                />
              ))}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
