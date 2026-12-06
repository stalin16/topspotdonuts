// ==============================
// SCROLL REVEAL
// ==============================

const reveals = document.querySelectorAll(
  ".card, .hero-content, .hero-image, .about-content, .about-image, .location"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

reveals.forEach((element) => {
  observer.observe(element);
});

// ==============================
// NAVBAR HIDE ON SCROLL
// ==============================

const header = document.querySelector(".header");

let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  // Close mobile menu when scrolling
  mobileMenu.classList.remove("active");

  if (currentScroll > lastScroll && currentScroll > 150) {
    header.style.transform = "translateY(-120%)";
    header.style.opacity = "0";
  } else {
    header.style.transform = "translateY(0)";
    header.style.opacity = "1";
  }

  lastScroll = currentScroll;
});

// ==============================
// HERO SHOW ON LOAD
// ==============================

window.addEventListener("load", () => {
  document.querySelector(".hero-content").classList.add("show");

  document.querySelector(".hero-image").classList.add("show");
});

// ==============================
// MOBILE MENU
// ==============================

const menuBtn = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();

    mobileMenu.classList.toggle("active");
  });

  document.addEventListener("click", (e) => {
    if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
      mobileMenu.classList.remove("active");
    }
  });

  document.querySelectorAll(".mobile-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("active");
    });
  });
}

// smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

