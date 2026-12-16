const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".side-nav nav a")];
const filterButtons = [...document.querySelectorAll(".filter")];
const projectCards = [...document.querySelectorAll(".project-card")];
const revealTargets = [
  ".hero-content > *",
  ".hero-panel > *",
  ".section-heading",
  ".section-intro",
  ".expertise-grid article",
  ".quote-band blockquote",
  ".work-stage figure",
  ".featured-project",
  ".project-card",
  ".timeline article",
  ".testimonial > div",
  ".contact > *",
]
  .flatMap((selector) => [...document.querySelectorAll(selector)])
  .filter((element, index, elements) => elements.indexOf(element) === index);

const setActiveNav = () => {
  const current = sections
    .map((section) => ({
      id: section.id,
      top: Math.abs(section.getBoundingClientRect().top),
    }))
    .sort((a, b) => a.top - b.top)[0];

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current?.id}`);
  });
};

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    projectCards.forEach((card) => {
      const categories = card.dataset.category.split(" ");
      card.classList.toggle("is-hidden", filter !== "all" && !categories.includes(filter));
    });
  });
});

document.querySelectorAll('.js-download-cv').forEach((link) => {
  link.addEventListener('click', () => {
    const tempLink = document.createElement('a');
    tempLink.href = link.href;
    tempLink.download = 'Saurav_Kumar_CV.pdf';
    document.body.appendChild(tempLink);
    tempLink.click();
    document.body.removeChild(tempLink);
  });
});


revealTargets.forEach((element, index) => {
  element.classList.add("reveal");
  element.style.setProperty("--delay", `${Math.min(index % 5, 4) * 70}ms`);

  if (element.closest(".hero")) {
    element.classList.add("is-visible");
  }
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -10% 0px",
      threshold: 0.12,
    },
  );

  revealTargets
    .filter((element) => !element.classList.contains("is-visible"))
    .forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

setActiveNav();
window.addEventListener("scroll", setActiveNav, { passive: true });
