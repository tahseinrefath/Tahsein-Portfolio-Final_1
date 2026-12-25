import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SERVICES } from "../data/fallbackData";

export default function Services() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section id="services" className="section">
      <div className="container">
        <motion.div
          className="services-head"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="display-lg right-title metallic-text">
            WHAT I<br />CAN DO
          </h2>
        </motion.div>

        <div className="accordion-list">
          {SERVICES.map((svc, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div
                key={svc.num}
                className={`acc-item ${isOpen ? "open" : ""}`}
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: "spring",
                  stiffness: 110,
                  damping: 20,
                  delay: idx * 0.08
                }}
              >
                <button
                  type="button"
                  className="acc-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <span className="acc-num">{svc.num}</span>
                  <span className="acc-title">{svc.title}</span>
                  <span className="acc-arrow">&searr;</span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="acc-panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      <p className="acc-panel-inner">{svc.desc}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
