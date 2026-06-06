/* =========================
   FARMAXIS SCROLL ENGINE
========================= */

const items = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  items.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if (top < triggerBottom) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* HERO PARALLAX */
window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero");
  hero.style.transform = `translateY(${window.scrollY * 0.2}px)`;
});