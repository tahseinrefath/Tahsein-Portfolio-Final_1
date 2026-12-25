import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero({ portraitActive, ready, onNavigate }) {
  const canvasRef = useRef(null);
  const activeRef = useRef(portraitActive);
  const { scrollY } = useScroll();
  const titleY = useTransform(scrollY, [0, 600], [0, -70]);
  const titleOpacity = useTransform(scrollY, [0, 500], [1, 0.15]);

  useEffect(() => {
    activeRef.current = portraitActive;
  }, [portraitActive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let particles = [];
    const mouse = { x: -9999, y: -9999 };
    let scrollFactor = 0;
    let imgLoaded = false;
    let rafId = 0;

    const img = new Image();
    img.src = "./images/myphoto.jpg";

    function buildParticles() {
      particles = [];
      const w = canvas.width;
      const h = canvas.height;
      if (!w || !h) return;

      const off = document.createElement("canvas");
      const octx = off.getContext("2d");
      const targetH = Math.min(h * 0.94, 760);
      const aspect = img.width / img.height || 0.78;
      const targetW = targetH * aspect;

      off.width = w;
      off.height = h;
      const drawX = (w - targetW) / 2;
      const drawY = Math.max(24, (h - targetH) * 0.42);

      octx.fillStyle = "#ffffff";
      octx.fillRect(0, 0, w, h);
      octx.drawImage(img, drawX, drawY, targetW, targetH);

      const data = octx.getImageData(0, 0, w, h).data;
      const gap = w < 640 ? 5 : 4;

      for (let y = gap; y < h - gap; y += gap) {
        for (let x = gap; x < w - gap; x += gap) {
          const idx = (y * w + x) * 4;
          const bright = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
          if (bright > 240) continue;

          const idxR = (y * w + (x + gap)) * 4;
          const idxD = ((y + gap) * w + x) * 4;
          const bR = 0.299 * data[idxR] + 0.587 * data[idxR + 1] + 0.114 * data[idxR + 2];
          const bD = 0.299 * data[idxD] + 0.587 * data[idxD + 1] + 0.114 * data[idxD + 2];
          const edge = Math.abs(bright - bR) + Math.abs(bright - bD);

          const tone = bright / 240;
          const prob = Math.min(1, edge / 90 + (tone > 0.35 ? tone * 0.72 : 0.12));

          if (Math.random() < prob) {
            particles.push({
              tx: x,
              ty: y,
              x: Math.random() * w,
              y: Math.random() * h,
              vx: 0,
              vy: 0,
              size: edge > 35 || tone > 0.65 ? 1.85 : 1.15,
              alpha: Math.min(0.98, 0.28 + tone * 0.65 + edge / 140),
              dx: (Math.random() - 0.5) * w * 0.95,
              dy: (Math.random() - 0.5) * h * 0.95 - h * 0.15
            });
          }
        }
      }
    }

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      if (imgLoaded) buildParticles();
    }

    img.onload = () => {
      imgLoaded = true;
      resize();
    };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onScroll = () => {
      scrollFactor = Math.min(1, window.scrollY / (window.innerHeight * 0.85));
    };

    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!activeRef.current) {
          p.x += Math.sin(i * 0.3) * 0.25;
          p.y += Math.cos(i * 0.2) * 0.25;
          ctx.fillStyle = "rgba(244, 244, 245, 0.22)";
          ctx.fillRect(p.x, p.y, 1.2, 1.2);
          continue;
        }

        const goalX = p.tx + p.dx * scrollFactor * 1.45;
        const goalY = p.ty + p.dy * scrollFactor * 1.45;
        const dxM = p.x - mouse.x;
        const dyM = p.y - mouse.y;
        const distSq = dxM * dxM + dyM * dyM;

        if (distSq < 7200) {
          const dist = Math.sqrt(distSq) || 1;
          const force = (85 - dist) / 85;
          p.vx += (dxM / dist) * force * 4.8;
          p.vy += (dyM / dist) * force * 4.8;
        }

        p.vx = (p.vx + (goalX - p.x) * 0.07) * 0.82;
        p.vy = (p.vy + (goalY - p.y) * 0.07) * 0.82;
        p.x += p.vx;
        p.y += p.vy;

        const alpha = p.alpha * (1 - scrollFactor * 0.72);
        if (alpha > 0.03) {
          ctx.fillStyle = `rgba(244, 244, 245, ${alpha.toFixed(2)})`;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
      }
      rafId = requestAnimationFrame(tick);
    }

    resize();
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section id="home" className="hero">
      <motion.div
        className="hero-spotlight"
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 1.1 }}
        aria-hidden="true"
      />
      <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />

      <div className="container hero-bottom">
        <motion.div className="hero-title-block" style={{ y: titleY, opacity: titleOpacity }}>
          <h1 className="hero-mega">PORTFOLIO</h1>
          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 12 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            Data Analyst &amp; Python Developer
          </motion.p>
        </motion.div>

        <motion.a
          href="#about"
          className="scroll-cue"
          aria-label="Scroll to About"
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          onClick={(e) => {
            e.preventDefault();
            onNavigate?.("#about");
          }}
        >
          <span className="scroll-mouse"><i /></span>
        </motion.a>
      </div>
    </section>
  );
}
