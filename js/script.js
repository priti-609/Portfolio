/* =====================================================
   PRITI SANGLE – PORTFOLIO SCRIPT
   1. Tell the CSS that JavaScript is running
   2. Mobile menu
   3. Header shadow + scroll progress bar
   4. Highlight the current section in the menu
   5. Reveal items as you scroll
   6. Footer year
   ===================================================== */

/* 1. The CSS only hides items for animation when this class exists,
      so the site still works if JavaScript is off. */
document.documentElement.classList.add("js");

/* 2. MOBILE MENU ------------------------------------------------ */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

navToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

/* 3. HEADER SHADOW + SCROLL PROGRESS ---------------------------- */
const siteHeader = document.getElementById("siteHeader");
const progressBar = document.getElementById("scrollProgress");

function onScroll() {
  siteHeader.classList.toggle("scrolled", window.scrollY > 10);
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0) + "%";
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* 4. ACTIVE MENU LINK ------------------------------------------- */
const menuLinks = document.querySelectorAll(".nav-links a[href^='#']");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        menuLinks.forEach((link) =>
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id)
        );
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" } // a section counts when it crosses the middle of the screen
);
document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

/* 5. REVEAL ON SCROLL ------------------------------------------- */
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // animate only once
        }
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

/* 6. FOOTER YEAR ------------------------------------------------ */
document.getElementById("year").textContent = new Date().getFullYear();
