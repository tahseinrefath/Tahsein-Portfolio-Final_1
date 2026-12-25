import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader({ onPortraitStart, onComplete }) {
  const [phase, setPhase] = useState("dot"); // dot -> grow -> tilt -> name -> portfolio -> settle -> done
  const [word, setWord] = useState("TAHSEIN");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("grow"), 780);
    const t2 = setTimeout(() => setPhase("tilt"), 1150);
    const t3 = setTimeout(() => setPhase("name"), 1520);
    const t4 = setTimeout(() => {
      setPhase("portfolio");
      const target = "PORTFOLIO";
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      let frame = 0;
      const steps = 22;
      const timer = setInterval(() => {
        frame++;
        const revealed = Math.floor((frame / steps) * target.length);
        let out = "";
        for (let i = 0; i < target.length; i++) {
          out += i < revealed ? target[i] : chars[Math.floor(Math.random() * chars.length)];
        }
        setWord(out);
        if (frame >= steps) {
          setWord(target);
          clearInterval(timer);
        }
      }, 32);
    }, 2280);

    const t5 = setTimeout(() => {
      setPhase("settle");
      onPortraitStart?.();
    }, 3080);

    const t6 = setTimeout(() => {
      setPhase("done");
      onComplete?.();
    }, 3600);

    return () => [t1, t2, t3, t4, t5, t6].forEach(clearTimeout);
  }, [onPortraitStart, onComplete]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          className="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
          aria-hidden="true"
        >
          <div className="intro-glow" />
          <div className="intro-stage">
            {(phase === "dot" || phase === "grow" || phase === "tilt") && (
              <>
                <motion.div
                  className="intro-dot"
                  initial={{ y: -65, scale: 0.4, opacity: 0 }}
                  animate={{ y: 14, scale: 1, opacity: 1 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.div
                  className="intro-excl"
                  initial={{ height: 0, rotate: 0 }}
                  animate={{
                    height: phase === "grow" || phase === "tilt" ? 64 : 0,
                    rotate: phase === "tilt" ? -22 : 0,
                    x: phase === "tilt" ? 4 : 0
                  }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                />
              </>
            )}

            {(phase === "name" || phase === "portfolio" || phase === "settle") && (
              <motion.div
                className="intro-word"
                initial={{ opacity: 0, scale: 0.94, y: 0 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: phase === "settle" ? "26vh" : 0
                }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                {word}
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
