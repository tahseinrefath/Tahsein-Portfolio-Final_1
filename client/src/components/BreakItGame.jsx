import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const FONT_5X7 = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  C: ["01111", "10000", "10000", "10000", "10000", "10000", "01111"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
  G: ["01111", "10000", "10000", "10111", "10001", "10001", "01110"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
  J: ["00111", "00010", "00010", "00010", "10010", "10010", "01100"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "00000"],
  Q: ["01110", "10001", "10001", "10001", "10101", "10010", "01101"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  V: ["10001", "10001", "10001", "10001", "10001", "01010", "00100"],
  W: ["10001", "10001", "10001", "10101", "10101", "11011", "10001"],
  X: ["10001", "10001", "01010", "00100", "01010", "10001", "10001"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  Z: ["11111", "00001", "00010", "00100", "01000", "10000", "11111"],
  0: ["01110", "10011", "10101", "10101", "11001", "10001", "01110"],
  1: ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  2: ["01110", "10001", "00001", "00110", "01000", "10000", "11111"],
  3: ["11110", "00001", "00001", "01110", "00001", "00001", "11110"],
  4: ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  5: ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  6: ["01110", "10000", "11110", "10001", "10001", "10001", "01110"],
  7: ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  8: ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  9: ["01110", "10001", "10001", "01111", "00001", "00001", "01110"],
  "!": ["00100", "00100", "00100", "00100", "00100", "00000", "00100"],
  "-": ["00000", "00000", "00000", "11111", "00000", "00000", "00000"],
  ".": ["00000", "00000", "00000", "00000", "00000", "00000", "00100"],
  " ": ["000", "000", "000", "000", "000", "000", "000"]
};

export default function BreakItGame() {
  const canvasRef = useRef(null);
  const [line1, setLine1] = useState("DATA THAT");
  const [line2, setLine2] = useState("SHIPS");
  const [ballsLeft, setBallsLeft] = useState(3);
  const [hudText, setHudText] = useState("AUTO-PLAY DEMO");
  const [autoPlay, setAutoPlay] = useState(true);
  const gameRef = useRef({
    bricks: [],
    hits: 0,
    totalBricks: 0,
    ballsLeft: 3,
    autoPlay: true,
    paddleX: 380,
    ball: { x: 450, y: 315, dx: 4.3, dy: -4.6, r: 6.5 },
    keys: { left: false, right: false },
    text: "DATA THAT SHIPS"
  });

  function buildBricks(l1, l2) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const g = gameRef.current;
    g.bricks = [];
    const lines = [(l1 || "DATA THAT").toUpperCase(), (l2 || "SHIPS").toUpperCase()];
    g.text = `${lines[0]} ${lines[1]}`;
    const cell = 12;
    const gap = 3;

    lines.forEach((line, lineIdx) => {
      let lineCols = 0;
      for (const ch of line) lineCols += (FONT_5X7[ch]?.[0].length || 3) + 2;
      lineCols = Math.max(0, lineCols - 2);
      const startX = (canvas.width - lineCols * (cell + gap)) / 2;
      const startY = 36 + lineIdx * (7 * (cell + gap) + 24);

      let cursorCol = 0;
      for (const ch of line) {
        const glyph = FONT_5X7[ch] || FONT_5X7[" "];
        for (let r = 0; r < glyph.length; r++) {
          for (let c = 0; c < glyph[r].length; c++) {
            if (glyph[r][c] === "1") {
              g.bricks.push({
                x: startX + (cursorCol + c) * (cell + gap),
                y: startY + r * (cell + gap),
                w: cell,
                h: cell,
                alive: true
              });
            }
          }
        }
        cursorCol += glyph[0].length + 2;
      }
    });

    g.totalBricks = g.bricks.length;
    g.hits = 0;
    g.ballsLeft = 3;
    g.ball = { x: canvas.width / 2, y: 315, dx: 4.3, dy: -4.6, r: 6.5 };
    setBallsLeft(3);
    setHudText(g.autoPlay ? "AUTO-PLAY DEMO" : `PLAYER MODE • 0/${g.totalBricks}`);
  }

  function takeControl() {
    const g = gameRef.current;
    if (g.autoPlay) {
      g.autoPlay = false;
      setAutoPlay(false);
      setHudText(`PLAYER MODE • ${g.hits}/${g.totalBricks}`);
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    buildBricks(line1, line2);
    const paddleW = 132;
    const paddleH = 10;
    const paddleY = 344;
    let rafId = 0;

    const onKeyDown = (e) => {
      if (e.key === "ArrowLeft") { gameRef.current.keys.left = true; takeControl(); }
      if (e.key === "ArrowRight") { gameRef.current.keys.right = true; takeControl(); }
    };
    const onKeyUp = (e) => {
      if (e.key === "ArrowLeft") gameRef.current.keys.left = false;
      if (e.key === "ArrowRight") gameRef.current.keys.right = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    function loop() {
      const g = gameRef.current;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (g.autoPlay) {
        g.paddleX += (g.ball.x - paddleW / 2 - g.paddleX) * 0.14;
      } else {
        if (g.keys.left) g.paddleX -= 8;
        if (g.keys.right) g.paddleX += 8;
      }
      g.paddleX = Math.max(8, Math.min(canvas.width - paddleW - 8, g.paddleX));

      ctx.fillStyle = "#f4f4f5";
      for (const b of g.bricks) {
        if (b.alive) ctx.fillRect(b.x, b.y, b.w, b.h);
      }

      ctx.fillStyle = "#10b981";
      ctx.shadowColor = "#34d399";
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.roundRect(g.paddleX, paddleY, paddleW, paddleH, 5);
      ctx.fill();

      ctx.fillStyle = "#fbbf24";
      ctx.shadowColor = "#f59e0b";
      ctx.beginPath();
      ctx.arc(g.ball.x, g.ball.y, g.ball.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      g.ball.x += g.ball.dx;
      g.ball.y += g.ball.dy;
      if (g.ball.x - g.ball.r < 0 || g.ball.x + g.ball.r > canvas.width) g.ball.dx *= -1;
      if (g.ball.y - g.ball.r < 0) g.ball.dy *= -1;

      if (
        g.ball.y + g.ball.r >= paddleY &&
        g.ball.y - g.ball.r <= paddleY + paddleH &&
        g.ball.x >= g.paddleX &&
        g.ball.x <= g.paddleX + paddleW &&
        g.ball.dy > 0
      ) {
        const hitPos = (g.ball.x - (g.paddleX + paddleW / 2)) / (paddleW / 2);
        g.ball.dx = hitPos * 5.8;
        g.ball.dy = -Math.abs(g.ball.dy);
      }

      for (const b of g.bricks) {
        if (
          b.alive &&
          g.ball.x + g.ball.r > b.x &&
          g.ball.x - g.ball.r < b.x + b.w &&
          g.ball.y + g.ball.r > b.y &&
          g.ball.y - g.ball.r < b.y + b.h
        ) {
          b.alive = false;
          g.ball.dy *= -1;
          g.hits++;
          if (!g.autoPlay) setHudText(`PLAYER MODE • ${g.hits}/${g.totalBricks}`);
          if (g.hits === g.totalBricks) {
            if (!g.autoPlay) {
              fetch("/api/arcade/score", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ hits: g.hits, totalBricks: g.totalBricks, customText: g.text })
              }).catch(() => {});
            }
            setTimeout(() => buildBricks(line1, line2), 900);
          }
          break;
        }
      }

      if (g.ball.y - g.ball.r > canvas.height) {
        if (!g.autoPlay) {
          g.ballsLeft--;
          setBallsLeft(g.ballsLeft);
          if (g.ballsLeft <= 0) {
            buildBricks(line1, line2);
          } else {
            g.ball = { x: g.paddleX + paddleW / 2, y: 315, dx: 4.3, dy: -4.6, r: 6.5 };
          }
        } else {
          g.ball = { x: canvas.width / 2, y: 315, dx: 4.3, dy: -4.6, r: 6.5 };
        }
      }

      rafId = requestAnimationFrame(loop);
    }

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  const movePaddle = (clientX) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    takeControl();
    const rect = canvas.getBoundingClientRect();
    const mx = ((clientX - rect.left) * canvas.width) / rect.width;
    gameRef.current.paddleX = Math.max(8, Math.min(canvas.width - 140, mx - 66));
  };

  return (
    <section id="play" className="section">
      <div className="container">
        <motion.div
          className="play-head"
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="kicker"><i /> INTERACTIVE ARCADE</span>
          <h2 className="sec-title">Break It <span className="grad-text">If You Can</span></h2>
          <p className="play-sub">
            Break the barrier. Autonomous, resilient systems. Move your mouse or use arrow keys to control the paddle.
          </p>
        </motion.div>

        <motion.div
          className="game-island glass-card"
          initial={{ opacity: 0, y: 65, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="game-topbar">
            <span className="game-matrix-label">DESTRUCTIBLE 5X7 ASCII BITMAP FONT MATRIX</span>
            <div className="game-balls-wrap">
              <span>BALLS</span>
              <span className="ball-dots" aria-label={`${ballsLeft} balls remaining`}>
                {[0, 1, 2].map((i) => (
                  <i key={i} className={i < ballsLeft ? "active" : ""} />
                ))}
              </span>
            </div>
          </div>

          <canvas
            ref={canvasRef}
            id="breakoutCanvas"
            width={900}
            height={380}
            onMouseMove={(e) => movePaddle(e.clientX)}
            onTouchMove={(e) => e.touches[0] && movePaddle(e.touches[0].clientX)}
            onClick={takeControl}
          />

          <div className="game-bottombar">
            <span className="game-mode-label">{hudText}</span>
            <button type="button" className="btn-ghost" onClick={takeControl}>
              {autoPlay ? "CLICK OR MOVE TO PLAY" : "PLAYING"}
            </button>
          </div>
        </motion.div>

        <motion.div
          className="custom-raster-bar"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <input
            type="text"
            value={line1}
            maxLength={12}
            onChange={(e) => setLine1(e.target.value)}
            aria-label="First line"
          />
          <input
            type="text"
            value={line2}
            maxLength={12}
            onChange={(e) => setLine2(e.target.value)}
            aria-label="Second line"
          />
          <button type="button" className="btn-rasterize" onClick={() => buildBricks(line1, line2)}>
            RASTERIZE CUSTOM TEXT
          </button>
          <button
            type="button"
            className="btn-icon-reset"
            aria-label="Reset game"
            onClick={() => {
              gameRef.current.autoPlay = true;
              setAutoPlay(true);
              buildBricks(line1, line2);
            }}
          >
            &#8635;
          </button>
        </motion.div>
      </div>
    </section>
  );
}
