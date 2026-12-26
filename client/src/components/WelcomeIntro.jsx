import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EMBERS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 19) % 84)}%`,
  delay: (i % 6) * 0.25,
  duration: 1.8 + (i % 4) * 0.4,
  size: 3 + (i % 3) * 2
}));

export default function WelcomeIntro({ onFinish }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onFinish}>
      {visible && (
        <motion.div
          className="fire-intro-overlay"
          initial={{ y: "0%", opacity: 1 }}
          exit={{
            y: "-100%",
            opacity: 0.96,
            transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] }
          }}
          aria-label="Welcome Screen"
        >
          <div className="fire-glow-bg" aria-hidden="true" />

          {/* Rising Ember Sparks */}
          <div className="fire-embers" aria-hidden="true">
            {EMBERS.map((e) => (
              <motion.span
                key={e.id}
                className="ember-spark"
                style={{ left: e.left, width: e.size, height: e.size }}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: -240, opacity: [0, 0.95, 0] }}
                transition={{
                  duration: e.duration,
                  delay: e.delay,
                  repeat: Infinity,
                  ease: "easeOut"
                }}
              />
            ))}
          </div>

          <div className="fire-intro-content">
            <motion.div
              className="fire-emblem"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: [0.6, 1.08, 1], opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span>&#128293;</span>
            </motion.div>

            <motion.h1
              className="fire-title"
              initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              Welcome to <span className="fire-text-flow">Tahseen&rsquo;s Portfolio</span>
            </motion.h1>

            <motion.p
              className="fire-tagline"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
            >
              Python Developer &bull; Data Analyst &bull; Crafting Intelligent Systems
            </motion.p>

            <motion.div
              className="fire-bar-track"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <motion.div
                className="fire-bar-fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              />
            </motion.div>
          </div>

          <button
            type="button"
            className="fire-skip-btn"
            onClick={() => setVisible(false)}
          >
            Enter Portfolio &rarr;
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
