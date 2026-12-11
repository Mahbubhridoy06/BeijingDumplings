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
reviewsTrack.append(reviewGroup.cloneNode(true));
reviewsTrack.lastElementChild.setAttribute('aria-hidden', 'true');

const visitClock = document.querySelector('#visit-clock');
const visitStatus = document.querySelector('#visit-status');
const ukTimeFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/London',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
  timeZoneName: 'short'
});
const ukDayFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/London',
  weekday: 'short'
});
const openingHours = {
  Mon: [11 * 60, 18 * 60],
  Tue: [11 * 60, 18 * 60],
  Wed: [11 * 60, 18 * 60],
  Thu: [11 * 60, 18 * 60],
  Fri: [11 * 60, 19 * 60],
  Sat: [11 * 60, 19 * 60],
  Sun: [10 * 60, 18 * 60]
};

function updateVisitStatus() {
  const now = new Date();
  const timeParts = ukTimeFormatter.formatToParts(now);
  const hour = Number(timeParts.find((part) => part.type === 'hour').value);
  const minute = Number(timeParts.find((part) => part.type === 'minute').value);
  const timeZoneName = timeParts.find((part) => part.type === 'timeZoneName').value;
  const day = ukDayFormatter.format(now);
  const [opensAt, closesAt] = openingHours[day];
  const currentMinutes = hour * 60 + minute;
  const status = currentMinutes >= opensAt && currentMinutes < closesAt
    ? 'Open now'
    : 'Closed now';

  visitClock.dateTime = now.toISOString();
  visitClock.textContent = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${timeZoneName}`;
  if (visitStatus.textContent !== status) visitStatus.textContent = status;
}

function scheduleVisitStatusUpdate() {
  const delayUntilNextMinute = 60_000 - (Date.now() % 60_000);
  window.setTimeout(() => {
    updateVisitStatus();
    scheduleVisitStatusUpdate();
  }, delayUntilNextMinute);
}

updateVisitStatus();
scheduleVisitStatusUpdate();

const revealTargets = document.querySelectorAll(
  '.hero-copy, .hero-image-wrap, .intro-copy, .intro-note, .menu-heading, .menu-category, .promise-items, .gallery-copy, .gallery-video-frame, .event-booking-copy, .event-booking-details, .visit-info, .visit-side'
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
