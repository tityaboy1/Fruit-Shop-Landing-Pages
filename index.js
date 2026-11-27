const navLinks = Array.from(
  document.querySelectorAll('.nav-bar a[href^="#"]'),
);
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter((section) => section instanceof HTMLElement);
const visibleSections = new Map();

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      visibleSections.set(entry.target, entry.isIntersecting);
    });

    const activeSection = sections
      .filter((section) => visibleSections.get(section))
      .sort(
        (a, b) =>
          Math.abs(a.getBoundingClientRect().top - window.innerHeight * 0.45) -
          Math.abs(b.getBoundingClientRect().top - window.innerHeight * 0.45),
      )[0];

    if (!activeSection) return;

    navLinks.forEach((link) => {
      const isActive = link.hash === `#${activeSection.id}`;
      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  },
  { rootMargin: "-40% 0px -50% 0px" },
);

sections.forEach((section) => sectionObserver.observe(section));