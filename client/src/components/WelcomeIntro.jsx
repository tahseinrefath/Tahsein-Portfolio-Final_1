import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EMBERS = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 19) % 84)}%`,
  delay: (i % 6) * 0.25,
  duration: 1.8 + (i % 4) * 0.4,
  size: 3 + (i % 3) * 2
}));

function GreenFlameCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let rafId = 0;
    const wisps = [];
    const w = (canvas.width = 560);
    const h = (canvas.height = 170);

    function spawnWisp() {
      wisps.push({
        x: w * 0.12 + Math.random() * (w * 0.76),
        y: h - 14 + Math.random() * 10,
        vx: (Math.random() - 0.5) * 0.65,
        vy: -(1.3 + Math.random() * 1.9),
        r: 12 + Math.random() * 18,
        life: 0,
        maxLife: 34 + Math.random() * 28,
        seed: Math.random() * Math.PI * 2
      });
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (let i = 0; i < 4; i++) spawnWisp();

      for (let i = wisps.length - 1; i >= 0; i--) {
        const p = wisps[i];
        p.life++;
        const t = p.life / p.maxLife;
        if (t >= 1) {
          wisps.splice(i, 1);
          continue;
        }

        p.x += p.vx + Math.sin(p.life * 0.14 + p.seed) * 0.75;
        p.y += p.vy;
        const radius = p.r * (1 - t * 0.72);
        const alpha = (1 - t) * 0.34;

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
        if (t < 0.25) {
          grad.addColorStop(0, `rgba(220, 255, 240, ${alpha})`);
          grad.addColorStop(0.45, `rgba(52, 211, 153, ${alpha * 0.85})`);
        } else {
          grad.addColorStop(0, `rgba(52, 211, 153, ${alpha})`);
          grad.addColorStop(0.55, `rgba(16, 185, 129, ${alpha * 0.7})`);
        }
        grad.addColorStop(1, "rgba(5, 150, 105, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return <canvas ref={canvasRef} className="green-flame-canvas" aria-hidden="true" />;
}

export default function WelcomeIntro({ onFinish }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2700);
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

          {/* Rising Green Ember Sparks */}
          <div className="fire-embers" aria-hidden="true">
            {EMBERS.map((e) => (
              <motion.span
                key={e.id}
                className="ember-spark"
                style={{ left: e.left, width: e.size, height: e.size }}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: -250, opacity: [0, 0.95, 0] }}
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
              <span>&#10022;</span>
            </motion.div>

            <div className="fire-title-stage">
              <GreenFlameCanvas />
              <motion.h1
                className="fire-title"
                initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                Welcome to <span className="fire-text-flow">Tahseen&rsquo;s Portfolio</span>
              </motion.h1>
            </div>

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
                transition={{ duration: 2.1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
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
