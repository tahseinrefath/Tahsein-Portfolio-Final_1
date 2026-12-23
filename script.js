// ==========================================================================
// Tahsein Rifath M — Portfolio Interactive Script
// ==========================================================================

// ---------- 1. Theme Toggle (Light / Dark) ----------
const htmlEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark" || savedTheme === "light") {
  htmlEl.setAttribute("data-theme", savedTheme);
}

themeToggle?.addEventListener("click", () => {
  const current = htmlEl.getAttribute("data-theme") || "light";
  const next = current === "light" ? "dark" : "light";
  htmlEl.setAttribute("data-theme", next);
  localStorage.setItem("portfolio-theme", next);
});

// ---------- 2. Mobile Navigation ----------
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

function closeMenu() {
  menu?.classList.remove("show");
  menuBtn?.setAttribute("aria-expanded", "false");
}

menuBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = menu.classList.toggle("show");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll("#menu a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("click", (e) => {
  if (menu?.classList.contains("show") && !menu.contains(e.target) && e.target !== menuBtn) {
    closeMenu();
  }
});

// ---------- 3. Scroll Progress & Header State ----------
const scrollProgress = document.getElementById("scrollProgress");
const siteHeader = document.getElementById("siteHeader");

function handleScroll() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  if (scrollProgress) scrollProgress.style.width = `${pct}%`;
  if (siteHeader) siteHeader.classList.toggle("scrolled", scrollTop > 12);
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

// ---------- 4. Typing Role Rotator ----------
const typedRoleEl = document.getElementById("typedRole");
const roles = [
  "Python & Flask Developer",
  "Data Analyst & BI Builder",
  "Full-Stack Web Developer",
  "CS & Data Science Graduate"
];

if (typedRoleEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = true;

  setTimeout(function tick() {
    const currentRole = roles[roleIdx];
    if (deleting) {
      charIdx--;
      typedRoleEl.textContent = currentRole.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 35);
    } else {
      charIdx++;
      typedRoleEl.textContent = currentRole.slice(0, charIdx);
      if (charIdx === currentRole.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 60);
    }
  }, 1800);
}

// ---------- 5. Scroll Reveal & Active Nav Highlight ----------
const revealTargets = document.querySelectorAll(".reveal-section");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.01, rootMargin: "0px 0px -20px 0px" }
);
revealTargets.forEach((section) => revealObserver.observe(section));

// Safety fallback: ensure all sections are visible if observer doesn't fire
setTimeout(() => {
  revealTargets.forEach((section) => section.classList.add("in-view"));
}, 1200);

const navLinks = document.querySelectorAll("#menu a");
const sections = document.querySelectorAll("section[id]");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -52% 0px" }
);
sections.forEach((section) => navObserver.observe(section));

// ---------- 6. Skills Category Filter ----------
const filterBtns = document.querySelectorAll(".filter-btn");
const skillTiles = document.querySelectorAll(".skill-tile");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    filterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });

    skillTiles.forEach((tile) => {
      const match = filter === "all" || tile.dataset.category === filter;
      tile.classList.toggle("hidden", !match);
    });
  });
});

// ---------- 7. Capability Radar Readout ----------
const radarReadout = document.getElementById("radarReadout");
document.querySelectorAll(".radar-dot").forEach((dot) => {
  const updateReadout = () => {
    const label = dot.getAttribute("data-label");
    const score = dot.getAttribute("data-score");
    if (radarReadout && label && score) {
      radarReadout.innerHTML = `${label} &mdash; <strong>${score}</strong>`;
    }
  };
  dot.addEventListener("mouseenter", updateReadout);
  dot.addEventListener("focus", updateReadout);
});

// ---------- 8. Project Category Filter ----------
const projFilterBtns = document.querySelectorAll(".proj-filter-btn");
const projectCards = document.querySelectorAll(".project-showcase");

projFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.projFilter;

    projFilterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });

    projectCards.forEach((card) => {
      const cats = (card.dataset.projCategory || "").split(" ");
      const match = filter === "all" || cats.includes(filter);
      card.classList.toggle("hidden", !match);
    });
  });
});

// ---------- 9. Project Detail Modal ----------
const projectModal = document.getElementById("projectModal");
const pmKicker = document.getElementById("pmKicker");
const pmTitle = document.getElementById("pmTitle");
const pmBody = document.getElementById("pmBody");
const pmClose = document.getElementById("pmClose");

function closeModal() {
  if (!projectModal) return;
  projectModal.classList.remove("open");
  projectModal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".js-open-modal").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tplId = btn.dataset.template;
    const tpl = tplId ? document.getElementById(tplId) : null;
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
  if (e.key === "Escape") {
    closeMenu();
    closeModal();
  }
});

// ---------- 10. Copy to Clipboard + Toast ----------
const toastEl = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

document.querySelectorAll(".copy-trigger").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const text = btn.dataset.copy;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied: ${text}`);
    } catch {
      showToast(`Contact: ${text}`);
    }
  });
});
