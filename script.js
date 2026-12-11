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

const reviewsTrack = document.querySelector('.reviews-track');
const reviewGroup = document.querySelector('.review-group');
const reviewToggle = document.querySelector('.review-toggle');
reviewsTrack.append(reviewGroup.cloneNode(true));
reviewsTrack.lastElementChild.setAttribute('aria-hidden', 'true');
reviewToggle.addEventListener('click', () => {
  const paused = reviewsTrack.classList.toggle('is-paused');
  reviewToggle.setAttribute('aria-pressed', paused);
  reviewToggle.setAttribute(
    'aria-label',
    `${paused ? 'Play' : 'Pause'} moving customer reviews`
  );
  reviewToggle.textContent = paused ? 'Play reviews' : 'Pause reviews';
});

const revealTargets = document.querySelectorAll(
  '.hero-copy, .hero-image-wrap, .intro-copy, .intro-note, .menu-heading, .menu-category, .promise-items, .gallery-copy, .gallery-video-frame, .event-booking-copy, .event-booking-details, .visit-photo, .visit-info'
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
