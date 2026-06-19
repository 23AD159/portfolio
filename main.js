document.addEventListener("DOMContentLoaded", () => {
  // 1. Typed.js Typewriter Effect
  const typedTarget = document.querySelector(".text");
  if (typedTarget && window.Typed) {
    new Typed(".text", {
      strings: ["Technologist", "Full-Stack Developer", "Problem Solver"],
      typeSpeed: 70,
      backSpeed: 40,
      backDelay: 1200,
      loop: true
    });
  }

  // 2. Hamburger Menu Toggle
  const hamburger = document.getElementById("hamburger");
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".navbar a");

  if (hamburger && navbar) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navbar.classList.toggle("active");
    });

    // Close mobile nav when clicking a link
    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navbar.classList.remove("active");
      });
    });
  }

  // 3. Scroll Reveal & Scroll Spy Active Nav Link & Back to Top
  const sections = document.querySelectorAll("section[id]");
  const revealElements = document.querySelectorAll(".reveal");
  const backToTopBtn = document.getElementById("backToTop");

  // Intersection Observer for scroll reveal animations
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // Scroll handler
  const handleScroll = () => {
    const scrollY = window.pageYOffset;

    // A. Active Navigation Scroll Spy
    sections.forEach((sec) => {
      const offset = sec.offsetTop - 140;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");

      if (scrollY >= offset && scrollY < offset + height) {
        navLinks.forEach((link) => link.classList.remove("active"));
        const activeLink = document.querySelector(`.navbar a[href="#${id}"]`);
        if (activeLink) {
          activeLink.classList.add("active");
        }
      }
    });

    // B. Back to Top Button visibility
    if (backToTopBtn) {
      if (scrollY > 500) {
        backToTopBtn.classList.add("visible");
      } else {
        backToTopBtn.classList.remove("visible");
      }
    }
  };

  window.addEventListener("scroll", handleScroll);
  handleScroll(); // Trigger once on load
});