// Typed.js for the "And I'm ..." line
document.addEventListener("DOMContentLoaded", () => {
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

  // Active nav link on scroll
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".navbar a");

  const onScroll = () => {
    const scrollY = window.pageYOffset;

    sections.forEach((sec) => {
      const offset = sec.offsetTop - 140;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");

      if (scrollY >= offset && scrollY < offset + height) {
        navLinks.forEach((link) => link.classList.remove("active"));
        const active = document.querySelector(`.navbar a[href="#${id}"]`);

        active && active.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", onScroll);
  onScroll();
});