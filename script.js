// ==========================================================================
// Tahsein Rifath M — Obsidian & Ember Portfolio Script
// ==========================================================================

// ---------- 1. Mobile Navigation ----------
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

// ---------- 2. Scroll Progress ----------
const scrollProgress = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (scrollProgress) scrollProgress.style.width = `${pct}%`;
}, { passive: true });

// ---------- 3. Typing Role Rotator ----------
const typedRoleEl = document.getElementById("typedRole");
const roles = [
  "Data Analyst",
  "Python & Flask Developer",
  "Full-Stack Web Builder",
  "CS & Data Science Graduate"
];

if (typedRoleEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = true;

  setTimeout(function tick() {
    const current = roles[roleIdx];
    if (deleting) {
      charIdx--;
      typedRoleEl.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tick, 300);
        return;
      }
      setTimeout(tick, 35);
    } else {
      charIdx++;
      typedRoleEl.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 1700);
        return;
      }
      setTimeout(tick, 55);
    }
  }, 1700);
}

// ---------- 4. Scroll Reveal & Active Nav ----------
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
revealTargets.forEach((sec) => revealObserver.observe(sec));

setTimeout(() => {
  revealTargets.forEach((sec) => sec.classList.add("in-view"));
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
sections.forEach((sec) => navObserver.observe(sec));

// ---------- 5. Project Filter & Live Search ----------
const filterPills = document.querySelectorAll(".f-pill");
const projSearch = document.getElementById("projSearch");
const projRows = document.querySelectorAll(".proj-row");
let activeFilter = "all";

function applyProjectFilters() {
  const q = (projSearch?.value || "").trim().toLowerCase();
  projRows.forEach((row) => {
    const cats = (row.dataset.cat || "").split(" ");
    const kw = (row.dataset.keywords || "").toLowerCase() + " " + row.textContent.toLowerCase();
    const catOk = activeFilter === "all" || cats.includes(activeFilter);
    const searchOk = !q || kw.includes(q);
    row.classList.toggle("hidden", !(catOk && searchOk));
  });
}

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    activeFilter = pill.dataset.filter || "all";
    filterPills.forEach((p) => {
      const active = p === pill;
      p.classList.toggle("active", active);
      p.setAttribute("aria-selected", String(active));
    });
    applyProjectFilters();
  });
});

projSearch?.addEventListener("input", applyProjectFilters);

// ---------- 6. Case Study Modal ----------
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

// ---------- 7. Interactive AI Portfolio Assistant ----------
const aiToggleBtn = document.getElementById("aiToggleBtn");
const aiDrawer = document.getElementById("aiDrawer");
const aiCloseBtn = document.getElementById("aiCloseBtn");
const aiMessages = document.getElementById("aiMessages");
const aiChips = document.getElementById("aiChips");
const aiForm = document.getElementById("aiForm");
const aiInput = document.getElementById("aiInput");

const aiKnowledge = {
  projects: "Tahsein built 3 full-stack Python/Flask apps: (1) AI Business Detective (6+ file formats, Pandas, Isolation Forest & MAD anomaly detection, Plotly, 48 pytest tests), (2) Digital Lost & Found System (5-factor weighted matching, 13 languages), and (3) Nehru Canteen Management System (1st Place at Celestra '26).",
  skills: "His core stack includes Python (90%), Flask & Jinja2 (80%), Pandas/NumPy/Scikit-learn (82%), HTML5/CSS3/JS, MySQL/SQL (75%), Power BI & MS Excel (75%), Plotly, and R (dplyr, ggplot2).",
  award: "He won 1st Place at Celestra '26 Software Expo (Nehru Arts & Science College), completed an R Programming Internship at Npro Technologies (Bangalore, Remote), and co-authored 2 Machine Learning research papers.",
  contact: "You can reach Tahsein at m.tahseinrifath@gmail.com or +91 9789530496 (Phone/WhatsApp). He is an immediate joiner from Thanjavur, open to Bengaluru and remote roles."
};

function appendMsg(text, who) {
  if (!aiMessages) return;
  const div = document.createElement("div");
  div.className = `ai-msg ${who}`;
  div.textContent = text;
  aiMessages.appendChild(div);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

function answerQuery(q) {
  const lower = q.toLowerCase();
  if (lower.includes("project") || lower.includes("detective") || lower.includes("canteen") || lower.includes("lost")) {
    return aiKnowledge.projects;
  }
  if (lower.includes("skill") || lower.includes("python") || lower.includes("power") || lower.includes("sql")) {
    return aiKnowledge.skills;
  }
  if (lower.includes("award") || lower.includes("intern") || lower.includes("celestra") || lower.includes("research")) {
    return aiKnowledge.award;
  }
  if (lower.includes("contact") || lower.includes("email") || lower.includes("phone") || lower.includes("hire")) {
    return aiKnowledge.contact;
  }
  return "Tahsein is a B.Sc. CS & Data Science graduate (2026) targeting Python Developer, Software Developer, and Data Analyst roles. Try asking about his projects, skills, internship, or contact info!";
}

aiToggleBtn?.addEventListener("click", () => {
  const isOpen = aiDrawer?.classList.toggle("open");
  aiDrawer?.setAttribute("aria-hidden", String(!isOpen));
  if (isOpen) aiInput?.focus();
});

aiCloseBtn?.addEventListener("click", () => {
  aiDrawer?.classList.remove("open");
  aiDrawer?.setAttribute("aria-hidden", "true");
});

aiChips?.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.q || "projects";
    appendMsg(btn.textContent || "", "user");
    setTimeout(() => appendMsg(aiKnowledge[key] || aiKnowledge.projects, "bot"), 180);
  });
});

aiForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = (aiInput?.value || "").trim();
  if (!val) return;
  appendMsg(val, "user");
  if (aiInput) aiInput.value = "";
  setTimeout(() => appendMsg(answerQuery(val), "bot"), 200);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeMenu();
    closeModal();
    aiDrawer?.classList.remove("open");
    aiDrawer?.setAttribute("aria-hidden", "true");
  }
});

// ---------- 8. Copy to Clipboard + Toast ----------
const toastEl = document.getElementById("toast");
let toastTimer;

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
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
