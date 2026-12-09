document.getElementById('year').textContent = new Date().getFullYear();

const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
toggle.addEventListener('click', () => {
  const expanded = header.classList.toggle('nav-open');
  toggle.setAttribute('aria-expanded', expanded);
});
document.querySelectorAll('.site-header nav a').forEach((link) => {
  link.addEventListener('click', () => {
    header.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

const revealTargets = document.querySelectorAll(
  '.hero-copy, .hero-image-wrap, .intro-copy, .intro-note, .menu-heading, .menu-category, .promise-items, .visit-photo, .visit-info'
);

revealTargets.forEach((element) => element.classList.add('reveal'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach((element) => observer.observe(element));
