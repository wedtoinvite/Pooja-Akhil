export function initAnimations() {
  const revealItems = document.querySelectorAll(".event-card, .invitation-card, .venue-card, .gallery-grid img");
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => {
    item.style.opacity = "0";
    item.style.transform = "translateY(18px)";
    item.style.transition = "opacity .8s ease, transform .8s ease";
    observer.observe(item);
  });
  const style = document.createElement("style");
  style.textContent = ".visible{opacity:1!important;transform:translateY(0)!important}";
  document.head.append(style);
}
