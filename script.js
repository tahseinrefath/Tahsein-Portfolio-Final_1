// ==========================================================================
// Tahsein Rifath M — Video-Matched Interactive Portfolio
// ==========================================================================

// ---------- 1. Intro Preloader Choreography ----------
const introOverlay = document.getElementById("introOverlay");
const introDot = document.getElementById("introDot");
const introExcl = document.getElementById("introExcl");
const introWord = document.getElementById("introWord");
const siteHeader = document.getElementById("siteHeader");

function scrambleTo(el, targetText, duration = 700) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const steps = Math.max(12, Math.floor(duration / 35));
  let frame = 0;

  const timer = setInterval(() => {
    frame++;
    const progress = frame / steps;
    const revealed = Math.floor(progress * targetText.length);
    let out = "";
    for (let i = 0; i < targetText.length; i++) {
      out += i < revealed ? targetText[i] : chars[Math.floor(Math.random() * chars.length)];
    }
    el.textContent = out;
    if (frame >= steps) {
      el.textContent = targetText;
      clearInterval(timer);
    }
  }, 35);
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion) {
  introOverlay?.classList.add("done");
  siteHeader?.classList.add("visible");
} else {
  setTimeout(() => introExcl?.classList.add("grow"), 850);
  setTimeout(() => introExcl?.classList.add("tilt"), 1250);
  setTimeout(() => {
    introDot?.classList.add("hide");
    introExcl?.classList.add("hide");
    if (introWord) {
      introWord.textContent = "TAHSEIN";
      introWord.classList.add("show");
    }
  }, 1650);

  setTimeout(() => {
    if (introWord) scrambleTo(introWord, "PORTFOLIO", 750);
  }, 2450);

  setTimeout(() => {
    introOverlay?.classList.add("done");
    siteHeader?.classList.add("visible");
  }, 3450);
}

// ---------- 2. Particle Portrait Canvas ----------
const pCanvas = document.getElementById("particleCanvas");
const pCtx = pCanvas?.getContext("2d");

if (pCanvas && pCtx) {
  let particles = [];
  let mouse = { x: -9999, y: -9999 };
  let scrollFactor = 0;

  function resizeCanvas() {
    pCanvas.width = pCanvas.offsetWidth;
    pCanvas.height = pCanvas.offsetHeight;
    if (imgLoaded) buildParticles();
  }

  let imgLoaded = false;
  const img = new Image();
  img.src = "images/myphoto.jpg";

  function buildParticles() {
    particles = [];
    const w = pCanvas.width;
    const h = pCanvas.height;
    if (!w || !h) return;

    const off = document.createElement("canvas");
    const octx = off.getContext("2d");
    const targetH = Math.min(h * 0.88, 660);
    const aspect = img.width / img.height || 0.78;
    const targetW = targetH * aspect;

    off.width = w;
    off.height = h;
    const drawX = w > 768 ? (w * 0.56) - (targetW / 2) : (w - targetW) / 2;
    const drawY = (h - targetH) * 0.35;

    octx.fillStyle = "#ffffff";
    octx.fillRect(0, 0, w, h);
    octx.drawImage(img, drawX, drawY, targetW, targetH);

    const data = octx.getImageData(0, 0, w, h).data;
    const gap = w < 640 ? 6 : 5;

    for (let y = 0; y < h; y += gap) {
      for (let x = 0; x < w; x += gap) {
        const idx = (y * w + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const bright = (r + g + b) / 3;

        // Subject pixels (non-white background) -> render as bright silver/white particles
        if (bright < 232) {
          const density = 1 - bright / 235;
          if (Math.random() < density * 0.95 + 0.15) {
            particles.push({
              tx: x,
              ty: y,
              x: Math.random() * w,
              y: Math.random() * h,
              vx: 0,
              vy: 0,
              size: density > 0.5 ? 1.9 : 1.25,
              alpha: Math.min(0.95, 0.35 + density * 0.7),
              dx: (Math.random() - 0.5) * w * 0.8,
              dy: (Math.random() - 0.5) * h * 0.8
            });
          }
        }
      }
    }
  }

  img.onload = () => {
    imgLoaded = true;
    resizeCanvas();
  };

  window.addEventListener("resize", resizeCanvas);
  pCanvas.addEventListener("mousemove", (e) => {
    const rect = pCanvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  pCanvas.addEventListener("mouseleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  window.addEventListener("scroll", () => {
    scrollFactor = Math.min(1, window.scrollY / (window.innerHeight * 0.85));
  }, { passive: true });

  function animateParticles() {
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const goalX = p.tx + p.dx * scrollFactor * 1.4;
      const goalY = p.ty + p.dy * scrollFactor * 1.4;

      const distMouseX = p.x - mouse.x;
      const distMouseY = p.y - mouse.y;
      const distSq = distMouseX * distMouseX + distMouseY * distMouseY;

      if (distSq < 6400) {
        const dist = Math.sqrt(distSq) || 1;
        const force = (80 - dist) / 80;
        p.vx += (distMouseX / dist) * force * 4.5;
        p.vy += (distMouseY / dist) * force * 4.5;
      }

      p.vx += (goalX - p.x) * 0.065;
      p.vy += (goalY - p.y) * 0.065;
      p.vx *= 0.82;
      p.vy *= 0.82;

      p.x += p.vx;
      p.y += p.vy;

      const alpha = p.alpha * (1 - scrollFactor * 0.75);
      if (alpha > 0.03) {
        pCtx.fillStyle = `rgba(244, 244, 245, ${alpha.toFixed(2)})`;
        pCtx.fillRect(p.x, p.y, p.size, p.size);
      }
    }
    requestAnimationFrame(animateParticles);
  }
  resizeCanvas();
  animateParticles();
}

// ---------- 3. Mobile Nav & Active Section ----------
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

function closeMenu() {
  menu?.classList.remove("show");
  menuBtn?.setAttribute("aria-expanded", "false");
}

menuBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  const open = menu.classList.toggle("show");
  menuBtn.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll("#menu a").forEach((a) => a.addEventListener("click", closeMenu));
document.addEventListener("click", (e) => {
  if (menu?.classList.contains("show") && !menu.contains(e.target) && e.target !== menuBtn) closeMenu();
});

const revealTargets = document.querySelectorAll(".reveal");
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("in-view");
        revealObs.unobserve(en.target);
      }
    });
  },
  { threshold: 0.01 }
);
revealTargets.forEach((el) => revealObs.observe(el));
setTimeout(() => revealTargets.forEach((el) => el.classList.add("in-view")), 1200);

const navLinks = document.querySelectorAll("#menu a");
const navObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        const id = en.target.getAttribute("id");
        navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${id}`));
      }
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);
document.querySelectorAll("section[id]").forEach((s) => navObs.observe(s));

// ---------- 4. Services Accordion ----------
document.querySelectorAll(".acc-trigger").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".acc-item");
    const isOpen = item?.classList.contains("open");
    document.querySelectorAll(".acc-item").forEach((el) => {
      el.classList.remove("open");
      el.querySelector(".acc-trigger")?.setAttribute("aria-expanded", "false");
    });
    if (!isOpen && item) {
      item.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
    }
  });
});

// ---------- 5. Break It If You Can (Pixel Brick Breaker) ----------
const gCanvas = document.getElementById("breakoutCanvas");
const gCtx = gCanvas?.getContext("2d");
const gameHitsEl = document.getElementById("gameHits");
const gameStateEl = document.getElementById("gameState");
const gamePctEl = document.getElementById("gamePct");
const gameRestartBtn = document.getElementById("gameRestart");

if (gCanvas && gCtx) {
  const FONT_MAP = {
    C: ["111", "100", "100", "100", "111"],
    O: ["111", "101", "101", "101", "111"],
    D: ["110", "101", "101", "101", "110"],
    E: ["111", "100", "110", "100", "111"],
    T: ["111", "010", "010", "010", "010"],
    H: ["101", "101", "111", "101", "101"],
    A: ["010", "101", "111", "101", "101"],
    S: ["111", "100", "111", "001", "111"],
    I: ["111", "010", "010", "010", "111"],
    P: ["111", "101", "111", "100", "100"],
    " ": ["0", "0", "0", "0", "0"]
  };

  let bricks = [];
  let totalBricks = 0;
  let hits = 0;
  let running = false;
  let paddleX = 390;
  const paddleW = 120;
  const paddleH = 12;
  let ball = { x: 450, y: 315, dx: 4.2, dy: -4.4, r: 7 };

  function buildBricks() {
    bricks = [];
    const lines = ["CODE THAT", "SHIPS"];
    const cell = 14;
    const gap = 3;

    lines.forEach((line, lineIdx) => {
      let lineCols = 0;
      for (const ch of line) lineCols += (FONT_MAP[ch]?.[0].length || 1) + 1;
      const startX = (gCanvas.width - lineCols * (cell + gap)) / 2;
      const startY = 42 + lineIdx * (5 * (cell + gap) + 22);

      let cursorCol = 0;
      for (const ch of line) {
        const glyph = FONT_MAP[ch] || FONT_MAP[" "];
        for (let r = 0; r < glyph.length; r++) {
          for (let c = 0; c < glyph[r].length; c++) {
            if (glyph[r][c] === "1") {
              bricks.push({
                x: startX + (cursorCol + c) * (cell + gap),
                y: startY + r * (cell + gap),
                w: cell,
                h: cell,
                alive: true
              });
            }
          }
        }
        cursorCol += glyph[0].length + 1;
      }
    });

    totalBricks = bricks.length;
    hits = 0;
    running = false;
    ball = { x: paddleX + paddleW / 2, y: 316, dx: 4.2, dy: -4.4, r: 7 };
    updateHud("CLICK TO PLAY");
  }

  function updateHud(stateText) {
    if (gameHitsEl) gameHitsEl.textContent = String(hits);
    if (gameStateEl) gameStateEl.textContent = stateText;
    const pct = totalBricks ? Math.round((hits / totalBricks) * 100) : 0;
    if (gamePctEl) gamePctEl.textContent = `${pct}%`;
  }

  function movePaddle(clientX) {
    const rect = gCanvas.getBoundingClientRect();
    const scaleX = gCanvas.width / rect.width;
    const mx = (clientX - rect.left) * scaleX;
    paddleX = Math.max(8, Math.min(gCanvas.width - paddleW - 8, mx - paddleW / 2));
    if (!running) ball.x = paddleX + paddleW / 2;
  }

  gCanvas.addEventListener("mousemove", (e) => movePaddle(e.clientX));
  gCanvas.addEventListener("touchmove", (e) => {
    if (e.touches[0]) movePaddle(e.touches[0].clientX);
  }, { passive: true });

  gCanvas.addEventListener("click", () => {
    if (!running) {
      running = true;
      updateHud("PLAYING");
    }
  });

  gameRestartBtn?.addEventListener("click", () => {
    buildBricks();
    running = true;
    updateHud("PLAYING");
  });

  function gameLoop() {
    gCtx.clearRect(0, 0, gCanvas.width, gCanvas.height);

    // Bricks
    gCtx.fillStyle = "#f4f4f5";
    for (const b of bricks) {
      if (b.alive) {
        gCtx.fillRect(b.x, b.y, b.w, b.h);
      }
    }

    // Paddle
    gCtx.fillStyle = "#ef233c";
    gCtx.shadowColor = "#ef233c";
    gCtx.shadowBlur = 14;
    gCtx.beginPath();
    gCtx.roundRect(paddleX, 330, paddleW, paddleH, 6);
    gCtx.fill();

    // Ball
    gCtx.beginPath();
    gCtx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
    gCtx.fill();
    gCtx.shadowBlur = 0;

    if (running) {
      ball.x += ball.dx;
      ball.y += ball.dy;

      if (ball.x - ball.r < 0 || ball.x + ball.r > gCanvas.width) ball.dx *= -1;
      if (ball.y - ball.r < 0) ball.dy *= -1;

      // Paddle bounce
      if (
        ball.y + ball.r >= 330 &&
        ball.y - ball.r <= 342 &&
        ball.x >= paddleX &&
        ball.x <= paddleX + paddleW &&
        ball.dy > 0
      ) {
        const hitPos = (ball.x - (paddleX + paddleW / 2)) / (paddleW / 2);
        ball.dx = hitPos * 5.6;
        ball.dy = -Math.abs(ball.dy);
      }

      // Brick collision
      for (const b of bricks) {
        if (
          b.alive &&
          ball.x + ball.r > b.x &&
          ball.x - ball.r < b.x + b.w &&
          ball.y + ball.r > b.y &&
          ball.y - ball.r < b.y + b.h
        ) {
          b.alive = false;
          ball.dy *= -1;
          hits++;
          updateHud(hits === totalBricks ? "CLEARED!" : "PLAYING");
          if (hits === totalBricks) running = false;
          break;
        }
      }

      // Missed ball
      if (ball.y - ball.r > gCanvas.height) {
        running = false;
        ball = { x: paddleX + paddleW / 2, y: 316, dx: 4.2, dy: -4.4, r: 7 };
        updateHud("CLICK TO RETRY");
      }
    }

    requestAnimationFrame(gameLoop);
  }

  buildBricks();
  gameLoop();
}

// ---------- 6. Case Study Modal & Toast ----------
const projectModal = document.getElementById("projectModal");
const pmKicker = document.getElementById("pmKicker");
const pmTitle = document.getElementById("pmTitle");
const pmBody = document.getElementById("pmBody");
const pmClose = document.getElementById("pmClose");

function closeModal() {
  projectModal?.classList.remove("open");
  projectModal?.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".js-open-modal").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tpl = document.getElementById(btn.dataset.tpl || "");
    if (!tpl || !projectModal) return;
    if (pmKicker) pmKicker.textContent = tpl.dataset.kicker || "";
    if (pmTitle) pmTitle.textContent = tpl.dataset.title || "";
    if (pmBody) {
      pmBody.innerHTML = "";
      pmBody.appendChild(tpl.content.cloneNode(true));
    }
    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
    pmClose?.focus();
  });
});

pmClose?.addEventListener("click", closeModal);
projectModal?.addEventListener("click", (e) => {
  if (e.target === projectModal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeMenu(); closeModal(); }
});

const toastEl = document.getElementById("toast");
let toastTimer;
document.querySelectorAll(".copy-trigger").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const text = btn.dataset.copy;
    if (!text || !toastEl) return;
    try { await navigator.clipboard.writeText(text); } catch {}
    toastEl.textContent = `Copied: ${text}`;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  });
});
