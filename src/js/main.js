// ========================
// NAV SCROLL
// ========================
const navbar = document.getElementById("navbar");
window.addEventListener(
  "scroll",
  () => {
    navbar.classList.toggle("scrolled", window.scrollY > 60);
  },
  { passive: true },
);

// ========================
// HAMBURGER
// ========================
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
const mobileClose = document.getElementById("mobileClose");

function openMobile() {
  hamburger.classList.add("open");
  mobileMenu.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeMobile() {
  hamburger.classList.remove("open");
  mobileMenu.classList.remove("open");
  document.body.style.overflow = "";
}
hamburger.addEventListener("click", openMobile);
hamburger.addEventListener("keydown", (e) => e.key === "Enter" && openMobile());
mobileClose.addEventListener("click", closeMobile);

// ========================
// SCROLL REVEAL
// ========================
const revealEls = document.querySelectorAll(
  ".reveal, .reveal-left, .reveal-right, .reveal-scale",
);
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
);
revealEls.forEach((el) => observer.observe(el));

// ========================
// FAQ TOGGLE
// ========================
function toggleFAQ(btn) {
  const item = btn.parentElement;
  const isOpen = item.classList.contains("open");
  // Close all
  document.querySelectorAll(".faq-item").forEach((i) => {
    i.classList.remove("open");
    i.querySelector(".faq-q").setAttribute("aria-expanded", "false");
  });
  // Open clicked
  if (!isOpen) {
    item.classList.add("open");
    btn.setAttribute("aria-expanded", "true");
  }
}

// ========================
// FORM SUBMIT
// ========================
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const btn = this.querySelector(".form-submit");
  btn.textContent = "✓ Message Sent!";
  btn.style.background = "#22c55e";
  setTimeout(() => {
    btn.textContent = "Send Message →";
    btn.style.background = "";
    this.reset();
  }, 3500);
});

// ========================
// SMOOTH ACTIVE NAV
// ========================
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.remove("active"));
        const active = document.querySelector(
          `.nav-links a[href="#${entry.target.id}"]`,
        );
        if (active) active.classList.add("active");
      }
    });
  },
  { threshold: 0.4 },
);
sections.forEach((s) => sectionObserver.observe(s));
