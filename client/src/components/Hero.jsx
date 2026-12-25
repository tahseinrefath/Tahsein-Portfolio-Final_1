import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const HERO_PILLS = [
  "Python & Flask",
  "Power BI & Pandas",
  "React & MongoDB",
  "Applied ML"
];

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
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="pulse" />
            <span>OPEN TO ROLES &bull; B.SC. CS &amp; DATA SCIENCE &rsquo;26</span>
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            TAHSEIN <span className="grad-text">RIFATH M</span>
            <br />
            <span className="serif-accent">Data Analyst &amp; Python Engineer</span>
          </motion.h1>

          <motion.p
            className="hero-lead"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            Designing full-stack Python &amp; MERN applications, relational &amp; NoSQL architectures,
            and anomaly-detecting analytics pipelines that turn messy data into clear decisions.
          </motion.p>

          <motion.div
            className="hero-tech-strip"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {HERO_PILLS.map((pill) => (
              <span key={pill} className="hero-tech-chip">
                <i />
                {pill}
              </span>
            ))}
          </motion.div>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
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
            initial={{ opacity: 0, scale: 0.88, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="portrait-inner"
              initial={{ clipPath: "circle(12% at 50% 45%)", filter: "brightness(1.6) saturate(0)" }}
              animate={{ clipPath: "circle(85% at 50% 50%)", filter: "brightness(1) saturate(1.05)" }}
              transition={{ duration: 1.15, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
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
              transition={{ type: "spring", stiffness: 160, damping: 14, delay: 0.7 }}
            >
              &#127942; 1st Place &bull; Celestra &rsquo;26
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
