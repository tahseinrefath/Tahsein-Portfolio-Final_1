import { motion } from "framer-motion";
import { SERVICES } from "../data/fallbackData";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <motion.div
          className="sec-head"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="kicker"><i /> CAPABILITIES</span>
          <h2 className="sec-title">
            What I <span className="grad-text">Deliver</span>
          </h2>
        </motion.div>

        <div className="cap-grid">
          {SERVICES.map((svc, idx) => (
            <motion.div
              key={svc.num}
              className="glass-card cap-card"
              initial={{ opacity: 0, y: 52, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 115,
                damping: 18,
                delay: idx * 0.08
              }}
              whileHover={{ y: -6 }}
            >
              <span className="cap-num">{svc.num}</span>
              <h3>{svc.title}</h3>
              <p>{svc.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
