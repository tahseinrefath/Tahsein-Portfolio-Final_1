import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { WordReveal } from "./MotionText";

export default function Hero({ onNavigate }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 160, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 160, damping: 20 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.div
            className="hero-status"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="pulse" />
            <span>OPEN TO ROLES &bull; B.SC. CS &amp; DATA SCIENCE &rsquo;26</span>
          </motion.div>

          <h1 className="hero-title">
            <WordReveal text="TAHSEIN" stagger={0.08} />{" "}
            <span className="grad-text">
              <WordReveal text="RIFATH" delayBase={0.12} stagger={0.08} />
            </span>
            <br />
            <span className="serif-accent">
              <WordReveal text="Data Analyst & Python Engineer" delayBase={0.25} stagger={0.05} />
            </span>
          </h1>

          <motion.p
            className="hero-lead"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          >
            Designing full-stack Python &amp; MERN applications, relational &amp; NoSQL architectures,
            and anomaly-detecting analytics pipelines that turn messy data into clear decisions.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
          >
            <button type="button" className="btn-emerald" onClick={() => onNavigate?.("#projects")}>
              Explore Projects &rarr;
            </button>
            <button type="button" className="btn-ghost" onClick={() => onNavigate?.("#contact")}>
              Let&rsquo;s Connect
            </button>
            <a
              href="./TAHSEIN_REFATH_BSC_CS_DS_FRESHER_(CV).docx.pdf"
              download="TAHSEIN_REFATH_M_CV.pdf"
              className="btn-ghost"
            >
              Resume &darr;
            </a>
          </motion.div>
        </div>

        {/* 3D Interactive Portrait Frame with Iris-Aperture Entrance */}
        <div
          className="portrait-stage"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="portrait-ring" aria-hidden="true" />
          <motion.div
            className="portrait-card"
            style={{ rotateX, rotateY }}
            initial={{ opacity: 0, scale: 0.84, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="portrait-inner"
              initial={{ clipPath: "circle(12% at 50% 45%)", filter: "brightness(1.8) saturate(0)" }}
              animate={{ clipPath: "circle(85% at 50% 50%)", filter: "brightness(1) saturate(1.05)" }}
              transition={{ duration: 1.25, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <img
                src="./images/myphoto.jpg"
                alt="Tahsein Rifath M"
                className="portrait-img"
              />
              <div className="portrait-vignette" />
              <div className="portrait-hud">
                <div>
                  <strong>Tahsein Rifath M</strong>
                  <span>Thanjavur, India &bull; CGPA 7.1/10</span>
                </div>
                <span>&bull; LIVE</span>
              </div>
            </motion.div>

            <motion.div
              className="portrait-award"
              initial={{ opacity: 0, scale: 0.6, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 14, delay: 0.85 }}
            >
              &#127942; 1st Place &bull; Celestra &rsquo;26
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
