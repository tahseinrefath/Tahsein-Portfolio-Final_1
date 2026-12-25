import { motion } from "framer-motion";
import { STACK_ROWS } from "../data/fallbackData";

export default function TechStack() {
  return (
    <div className="stack-section">
      <div className="container">
        <motion.div
          className="stack-divider"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "left center" }}
        />

        <motion.span
          className="micro-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          THE STACK
        </motion.span>

        <div className="marquee-wrap" aria-label="Technical Skills">
          {STACK_ROWS.map((row, idx) => (
            <motion.div
              key={idx}
              className="marquee-row"
              data-dir={row.dir}
              initial={{ opacity: 0, y: 42, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.1,
                ease: [0.16, 1, 0.3, 1]
              }}
            >
              <div className="marquee-track">
                {[...row.items, ...row.items].map((skill, i) => (
                  <span key={`${skill}-${i}`} className="stack-item">
                    <i />
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
