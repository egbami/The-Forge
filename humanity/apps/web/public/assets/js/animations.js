/**
 * animations.js — IntersectionObserver pour scroll-reveal
 * et défilement horizontal des cartes références
 */
import { $$ } from './utils.js';

// ── Scroll reveal (.reveal elements) ────────────────────────────

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // fire once
      }
    });
  },
  { threshold: 0.15 }
);

$$('.reveal').forEach(el => revealObserver.observe(el));


// ── Animated headline (trigger letter animation on enter) ────────

const headlineObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        headlineObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

$$('.animated-headline').forEach(el => headlineObserver.observe(el));


// ── Parallax-style horizontal scroll for refs tracks ────────────
// Moves the track left/right proportional to page scroll position

const tracks = [
  { el: document.querySelector('.refs-scroll--forward  .refs-scroll__track'), dir:  1 },
  { el: document.querySelector('.refs-scroll--reverse  .refs-scroll__track'), dir: -1 },
];

let ticking = false;

const updateTracks = () => {
  const scrollY = window.scrollY;

  tracks.forEach(({ el, dir }) => {
    if (!el) return;
    const rect    = el.closest('.refs-scroll').getBoundingClientRect();
    const visible = rect.top < window.innerHeight && rect.bottom > 0;
    if (!visible) return;

    // Offset: move up to ±120px based on section scroll position
    const progress = (window.innerHeight / 2 - rect.top) / window.innerHeight;
    const offset   = progress * 120 * dir;
    el.style.transform = `translateX(${offset}px)`;
  });

  ticking = false;
};

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(updateTracks);
    ticking = true;
  }
}, { passive: true });

// Run once on load
updateTracks();
