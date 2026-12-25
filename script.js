// ==========================================================================
// Tahsein Rifath M — Exact Reference-Matched Interactive Portfolio
// ==========================================================================

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let portraitActive = reduceMotion;

// ---------- 1. Intro Preloader Choreography ----------
const introOverlay = document.getElementById("introOverlay");
const introDot = document.getElementById("introDot");
const introExcl = document.getElementById("introExcl");
const introWord = document.getElementById("introWord");
const siteHeader = document.getElementById("siteHeader");
const heroSection = document.getElementById("home");

function scrambleTo(el, targetText, duration = 700) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const steps = Math.max(14, Math.floor(duration / 32));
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
  }, 32);
}

if (reduceMotion) {
  document.body.classList.remove("is-preloading");
  introOverlay?.classList.add("done");
  siteHeader?.classList.add("visible");
  heroSection?.classList.add("ready");
} else {
  setTimeout(() => introExcl?.classList.add("grow"), 800);
  setTimeout(() => introExcl?.classList.add("tilt"), 1180);
  setTimeout(() => {
    introDot?.classList.add("hide");
    introExcl?.classList.add("hide");
    if (introWord) {
      introWord.textContent = "TAHSEIN";
      introWord.classList.add("show");
    }
  }, 1580);

  setTimeout(() => {
    if (introWord) scrambleTo(introWord, "PORTFOLIO", 720);
  }, 2350);

  setTimeout(() => {
    introWord?.classList.add("settle");
    portraitActive = true;
  }, 3150);

  setTimeout(() => {
    document.body.classList.remove("is-preloading");
    introOverlay?.classList.add("done");
    siteHeader?.classList.add("visible");
    heroSection?.classList.add("ready");
  }, 3650);
}

// ---------- 2. Centered High-Contrast Particle Portrait ----------
const pCanvas = document.getElementById("particleCanvas");
const pCtx = pCanvas?.getContext("2d");

if (pCanvas && pCtx) {
  let particles = [];
  const mouse = { x: -9999, y: -9999 };
  let scrollFactor = 0;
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

        // Skip white background
        if (bright > 240) continue;

        // Edge detection against right & bottom neighbors for crisp facial contours
        const idxR = (y * w + (x + gap)) * 4;
        const idxD = ((y + gap) * w + x) * 4;
        const bR = 0.299 * data[idxR] + 0.587 * data[idxR + 1] + 0.114 * data[idxR + 2];
        const bD = 0.299 * data[idxD] + 0.587 * data[idxD + 1] + 0.114 * data[idxD + 2];
        const edge = Math.abs(bright - bR) + Math.abs(bright - bD);

        // High-contrast stipple: bright highlights & edges get dense white particles,
        // deep shadows stay sparse so the face has 3D depth like the reference video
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

  function resizeCanvas() {
    pCanvas.width = pCanvas.offsetWidth;
    pCanvas.height = pCanvas.offsetHeight;
    if (imgLoaded) buildParticles();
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

  function animateParticles() {
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      if (!portraitActive) {
        // Gentle drifting starfield before portrait coalesces
        p.x += Math.sin(i * 0.3) * 0.25;
        p.y += Math.cos(i * 0.2) * 0.25;
        pCtx.fillStyle = "rgba(244, 244, 245, 0.22)";
        pCtx.fillRect(p.x, p.y, 1.2, 1.2);
        continue;
      }

      const goalX = p.tx + p.dx * scrollFactor * 1.45;
      const goalY = p.ty + p.dy * scrollFactor * 1.45;

      const distMouseX = p.x - mouse.x;
      const distMouseY = p.y - mouse.y;
      const distSq = distMouseX * distMouseX + distMouseY * distMouseY;

      if (distSq < 7200) {
        const dist = Math.sqrt(distSq) || 1;
        const force = (85 - dist) / 85;
        p.vx += (distMouseX / dist) * force * 4.8;
        p.vy += (distMouseY / dist) * force * 4.8;
      }

      p.vx += (goalX - p.x) * 0.07;
      p.vy += (goalY - p.y) * 0.07;
      p.vx *= 0.82;
      p.vy *= 0.82;

      p.x += p.vx;
      p.y += p.vy;

      const alpha = p.alpha * (1 - scrollFactor * 0.72);
      if (alpha > 0.03) {
        pCtx.fillStyle = `rgba(244, 244, 245, ${alpha.toFixed(2)})`;
        pCtx.fillRect(p.x, p.y, p.size, p.size);
      }
    }
    requestAnimationFrame(animateParticles);
  }

  resizeCanvas();
  animateParticles();

  window.addEventListener("scroll", () => {
    scrollFactor = Math.min(1, window.scrollY / (window.innerHeight * 0.85));
  }, { passive: true });
}

// ---------- 3. Lenis Smooth Scroll, Intro Word Scrubbing & Per-Word Reveal ----------
if (typeof Lenis !== "undefined" && !reduceMotion) {
  const lenis = new Lenis({
    duration: 1.25,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
  });
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href") || "");
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -70 });
      }
    });
  });
}

// Wrap words in .js-word-reveal elements while preserving child tags like <em class="serif-italic">
document.querySelectorAll(".js-word-reveal").forEach((el) => {
  let wordIdx = 0;
  const wrapNode = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = node.textContent.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const mask = document.createElement("span");
          mask.className = "w-mask";
          const inner = document.createElement("span");
          inner.className = "w-inner";
          inner.style.transitionDelay = `${Math.min(wordIdx * 24, 420)}ms`;
          inner.textContent = part;
          wordIdx++;
          mask.appendChild(inner);
          frag.appendChild(mask);
        }
      });
      node.replaceWith(frag);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      Array.from(node.childNodes).forEach(wrapNode);
    }
  };
  Array.from(el.childNodes).forEach(wrapNode);
});

const wordRevealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("in-view");
        wordRevealObs.unobserve(en.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".js-word-reveal").forEach((el) => wordRevealObs.observe(el));

const scrollProgress = document.getElementById("scrollProgress");
const introScrubEl = document.getElementById("introScrubText");
let scrubWords = [];

if (introScrubEl) {
  const words = introScrubEl.textContent.trim().split(/\s+/);
  introScrubEl.innerHTML = words.map((w) => `<span class="scrub-word">${w}</span>`).join(" ");
  scrubWords = Array.from(introScrubEl.querySelectorAll(".scrub-word"));
}

function handleScrollEffects() {
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollProgress && docH > 0) {
    const pct = Math.min(100, Math.max(0, (window.scrollY / docH) * 100));
    scrollProgress.style.width = `${pct.toFixed(2)}%`;
  }

  if (introScrubEl && scrubWords.length) {
    const rect = introScrubEl.getBoundingClientRect();
    const start = window.innerHeight * 0.88;
    const end = window.innerHeight * 0.34;
    const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
    const litCount = Math.floor(progress * scrubWords.length);
    for (let i = 0; i < scrubWords.length; i++) {
      scrubWords[i].classList.toggle("lit", i <= litCount);
    }
  }
}

window.addEventListener("scroll", handleScrollEffects, { passive: true });
handleScrollEffects();

// Staggered Scroll-Reveal Observer
const revealTargets = document.querySelectorAll(".reveal-up");
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        const delay = Number(en.target.getAttribute("data-delay") || 0);
        setTimeout(() => en.target.classList.add("in-view"), delay);
        revealObs.unobserve(en.target);
      }
    });
  },
  { threshold: 0.1 }
);
revealTargets.forEach((el) => revealObs.observe(el));

// Mobile Nav & Active Section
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

// ---------- 5. Break It If You Can (5x7 Bitmap Matrix + Auto-Play Demo) ----------
const gCanvas = document.getElementById("breakoutCanvas");
const gCtx = gCanvas?.getContext("2d");
const gameStateEl = document.getElementById("gameState");
const gameStartBtn = document.getElementById("gameStartBtn");
const gameRestartBtn = document.getElementById("gameRestart");
const ballDotsEl = document.getElementById("ballDots");
const customLine1El = document.getElementById("customLine1");
const customLine2El = document.getElementById("customLine2");
const rasterizeBtn = document.getElementById("rasterizeBtn");

if (gCanvas && gCtx) {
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
    P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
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

  let bricks = [];
  let hits = 0;
  let totalBricks = 0;
  let ballsLeft = 3;
  let autoPlay = true;
  let paddleX = 380;
  const paddleW = 132;
  const paddleH = 10;
  const paddleY = 344;
  let ball = { x: 450, y: 315, dx: 4.3, dy: -4.6, r: 6.5 };
  const keys = { left: false, right: false };

  function updateBallDots() {
    if (!ballDotsEl) return;
    const dots = ballDotsEl.querySelectorAll("i");
    dots.forEach((d, idx) => d.classList.toggle("active", idx < ballsLeft));
  }

  function updateModeHud() {
    if (gameStateEl) {
      gameStateEl.textContent = autoPlay ? "AUTO-PLAY DEMO" : `PLAYER MODE • ${hits}/${totalBricks}`;
    }
    if (gameStartBtn) {
      gameStartBtn.textContent = autoPlay ? "CLICK OR MOVE TO PLAY" : "PLAYING";
    }
  }

  function buildBricks(line1 = "DATA THAT", line2 = "SHIPS") {
    bricks = [];
    const lines = [line1.toUpperCase() || "DATA THAT", line2.toUpperCase() || "SHIPS"];
    const cell = 12;
    const gap = 3;

    lines.forEach((line, lineIdx) => {
      let lineCols = 0;
      for (const ch of line) lineCols += (FONT_5X7[ch]?.[0].length || 3) + 2;
      lineCols = Math.max(0, lineCols - 2);
      const startX = (gCanvas.width - lineCols * (cell + gap)) / 2;
      const startY = 36 + lineIdx * (7 * (cell + gap) + 24);

      let cursorCol = 0;
      for (const ch of line) {
        const glyph = FONT_5X7[ch] || FONT_5X7[" "];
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
        cursorCol += glyph[0].length + 2;
      }
    });

    totalBricks = bricks.length;
    hits = 0;
    ballsLeft = 3;
    ball = { x: gCanvas.width / 2, y: 315, dx: 4.3, dy: -4.6, r: 6.5 };
    updateBallDots();
    updateModeHud();
  }

  function takeControl() {
    if (autoPlay) {
      autoPlay = false;
      updateModeHud();
    }
  }

  function movePaddle(clientX) {
    takeControl();
    const rect = gCanvas.getBoundingClientRect();
    const scaleX = gCanvas.width / rect.width;
    const mx = (clientX - rect.left) * scaleX;
    paddleX = Math.max(8, Math.min(gCanvas.width - paddleW - 8, mx - paddleW / 2));
  }

  gCanvas.addEventListener("mousemove", (e) => movePaddle(e.clientX));
  gCanvas.addEventListener("touchmove", (e) => {
    if (e.touches[0]) movePaddle(e.touches[0].clientX);
  }, { passive: true });
  gCanvas.addEventListener("click", takeControl);
  gameStartBtn?.addEventListener("click", takeControl);

  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { keys.left = true; takeControl(); }
    if (e.key === "ArrowRight") { keys.right = true; takeControl(); }
  });
  window.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft") keys.left = false;
    if (e.key === "ArrowRight") keys.right = false;
  });

  rasterizeBtn?.addEventListener("click", () => {
    buildBricks(customLine1El?.value, customLine2El?.value);
  });

  gameRestartBtn?.addEventListener("click", () => {
    autoPlay = true;
    buildBricks(customLine1El?.value, customLine2El?.value);
  });

  function gameLoop() {
    gCtx.clearRect(0, 0, gCanvas.width, gCanvas.height);

    if (autoPlay) {
      const targetPaddle = ball.x - paddleW / 2;
      paddleX += (targetPaddle - paddleX) * 0.14;
      paddleX = Math.max(8, Math.min(gCanvas.width - paddleW - 8, paddleX));
    } else {
      if (keys.left) paddleX = Math.max(8, paddleX - 8);
      if (keys.right) paddleX = Math.min(gCanvas.width - paddleW - 8, paddleX + 8);
    }

    // Crisp 5x7 LED pixel blocks
    for (const b of bricks) {
      if (b.alive) {
        gCtx.fillStyle = "#f4f4f5";
        gCtx.fillRect(b.x, b.y, b.w, b.h);
      }
    }

    // Glowing red paddle
    gCtx.fillStyle = "#ef233c";
    gCtx.shadowColor = "#ef233c";
    gCtx.shadowBlur = 16;
    gCtx.beginPath();
    gCtx.roundRect(paddleX, paddleY, paddleW, paddleH, 5);
    gCtx.fill();

    // Glowing red ball
    gCtx.beginPath();
    gCtx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
    gCtx.fill();
    gCtx.shadowBlur = 0;

    ball.x += ball.dx;
    ball.y += ball.dy;

    if (ball.x - ball.r < 0 || ball.x + ball.r > gCanvas.width) ball.dx *= -1;
    if (ball.y - ball.r < 0) ball.dy *= -1;

    // Paddle bounce
    if (
      ball.y + ball.r >= paddleY &&
      ball.y - ball.r <= paddleY + paddleH &&
      ball.x >= paddleX &&
      ball.x <= paddleX + paddleW &&
      ball.dy > 0
    ) {
      const hitPos = (ball.x - (paddleX + paddleW / 2)) / (paddleW / 2);
      ball.dx = hitPos * 5.8;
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
        updateModeHud();
        if (hits === totalBricks) {
          setTimeout(() => buildBricks(customLine1El?.value, customLine2El?.value), 900);
        }
        break;
      }
    }

    // Missed ball
    if (ball.y - ball.r > gCanvas.height) {
      if (!autoPlay) {
        ballsLeft--;
        updateBallDots();
        if (ballsLeft <= 0) {
          buildBricks(customLine1El?.value, customLine2El?.value);
        } else {
          ball = { x: paddleX + paddleW / 2, y: 315, dx: 4.3, dy: -4.6, r: 6.5 };
        }
      } else {
        ball = { x: gCanvas.width / 2, y: 315, dx: 4.3, dy: -4.6, r: 6.5 };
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

function openModalFromTrigger(trigger) {
  const tpl = document.getElementById(trigger.dataset.tpl || "");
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
}

document.querySelectorAll(".js-open-modal").forEach((el) => {
  el.addEventListener("click", () => openModalFromTrigger(el));
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openModalFromTrigger(el);
    }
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
