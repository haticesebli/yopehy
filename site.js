// Plays each card's animation once, when it scrolls into view.
const seen = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add("in");
    seen.unobserve(entry.target);
  }
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((el) => seen.observe(el));
