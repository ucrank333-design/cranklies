const revealItems = document.querySelectorAll(
  ".section, .feature-card, .menu-card, .gallery-item, .event-card"
);

revealItems.forEach((item) => item.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

revealItems.forEach((item) => observer.observe(item));

const buttons = document.querySelectorAll(".hero-actions button");
buttons[0].addEventListener("click", () =>
  document.querySelector("#menu").scrollIntoView({ behavior: "smooth" })
);
buttons[1].addEventListener("click", () =>
  document.querySelector("#contact").scrollIntoView({ behavior: "smooth" })
);
