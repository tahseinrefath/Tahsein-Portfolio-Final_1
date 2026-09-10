// ---------- Mobile menu ----------
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = menu.classList.toggle("show");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a link
document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("show");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// Close menu on outside click
document.addEventListener("click", (e) => {
  if (menu.classList.contains("show") && !menu.contains(e.target) && e.target !== menuBtn) {
    menu.classList.remove("show");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

// ---------- Scroll reveal for each section ----------
const revealTargets = document.querySelectorAll("section");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealTargets.forEach((section) => revealObserver.observe(section));

// ---------- Active nav link highlight on scroll ----------
const navLinks = document.querySelectorAll("nav a");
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
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((section) => navObserver.observe(section));
