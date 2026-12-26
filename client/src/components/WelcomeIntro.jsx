import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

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

function BurnTransitionCanvas({ active, overlayRef, onDone }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let rafId = 0;
    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);
    const flames = [];
    const start = performance.now();
    const duration = 1250;

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // Smooth ease-in-out sweep from bottom (h) to top (-80)
      const ease = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      const burnY = h - ease * (h + 90);

      // Clip the welcome overlay above the burning edge so main portfolio reveals smoothly below
      if (overlayRef.current) {
        const clipPct = Math.min(100, Math.max(0, ease * 104));
        overlayRef.current.style.clipPath = `inset(0 0 ${clipPct}% 0)`;
      }

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      // Spawn intense green flame wisps along the entire horizontal burn line
      const spawnCount = Math.max(18, Math.floor(w / 42));
      for (let i = 0; i < spawnCount; i++) {
        const fx = Math.random() * w;
        const wave = Math.sin(fx * 0.02 + elapsed * 0.01) * 18;
        flames.push({
          x: fx,
          y: burnY + wave,
          vx: (Math.random() - 0.5) * 1.4,
          vy: -(2.2 + Math.random() * 3.4),
          r: 18 + Math.random() * 28,
          life: 0,
          maxLife: 24 + Math.random() * 20,
          seed: Math.random() * Math.PI * 2
        });
      }

      for (let i = flames.length - 1; i >= 0; i--) {
        const p = flames[i];
        p.life++;
        const t = p.life / p.maxLife;
        if (t >= 1) {
          flames.splice(i, 1);
          continue;
        }
        p.x += p.vx + Math.sin(p.life * 0.18 + p.seed) * 1.1;
        p.y += p.vy;
        const radius = p.r * (1 - t * 0.65);
        const alpha = (1 - t) * 0.42;

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
        if (t < 0.28) {
          grad.addColorStop(0, `rgba(236, 253, 245, ${alpha})`);
          grad.addColorStop(0.45, `rgba(52, 211, 153, ${alpha * 0.9})`);
        } else {
          grad.addColorStop(0, `rgba(16, 185, 129, ${alpha})`);
          grad.addColorStop(0.6, `rgba(5, 150, 105, ${alpha * 0.65})`);
        }
        grad.addColorStop(1, "rgba(4, 120, 87, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";

      if (progress < 1 || flames.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        onDone?.();
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, overlayRef, onDone]);

  if (!active) return null;
  return <canvas ref={canvasRef} className="burn-transition-canvas" aria-hidden="true" />;
}

export default function WelcomeIntro({ onFinish }) {
  const [burning, setBurning] = useState(false);
  const [gone, setGone] = useState(false);
  const overlayRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setBurning(true), 2300);
    return () => clearTimeout(timer);
  }, []);

  if (gone) return null;

  const handleBurnDone = () => {
    setGone(true);
    onFinish?.();
  };

  return (
    <>
      <div ref={overlayRef} className="fire-intro-overlay" aria-label="Welcome Screen">
        <div className="fire-glow-bg" aria-hidden="true" />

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
              transition={{ duration: 2.0, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.div>
        </div>

        <button
          type="button"
          className="fire-skip-btn"
          onClick={() => setBurning(true)}
        >
          Enter Portfolio &rarr;
        </button>
      </div>

      <BurnTransitionCanvas active={burning} overlayRef={overlayRef} onDone={handleBurnDone} />
    </>
  );
}
