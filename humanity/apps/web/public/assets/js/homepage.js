/**
 * The Forge — Homepage JS
 *
 * 1. Hero load animation  (lines stagger in on page load)
 * 2. Scroll reveal         (IntersectionObserver, staggered)
 * 3. Mobile nav toggle
 * 4. Header scroll shadow
 */
(function () {
  'use strict';

  /* ─────────────────────────────────────────────────
     1. HERO LOAD ANIMATION
     Linear animates the title line-by-line on load.
     We do the same: each .hero-line fades + slides up
     with increasing delay.
  ───────────────────────────────────────────────── */

  // Inject the keyframe + base styles once
  const heroStyle = document.createElement('style');
  heroStyle.textContent = `
    /* Hero elements start hidden */
    .hero-anim {
      opacity: 0;
      transform: translateY(18px);
      transition: opacity .55s cubic-bezier(.16,1,.3,1),
                  transform .55s cubic-bezier(.16,1,.3,1);
    }
    .hero-anim.in {
      opacity: 1;
      transform: none;
    }
  `;
  document.head.appendChild(heroStyle);

  // Elements to animate in sequence on load
  const heroItems = [
    { sel: '.hero__title',      delay: 0    },
    { sel: '.hero__tagline',    delay: 120  },
    { sel: '.hero__cta',        delay: 220  },
    { sel: '.hero__screen',     delay: 380  },
  ];

  // Mark them hidden first
  heroItems.forEach(({ sel }) => {
    const el = document.querySelector(sel);
    if (el) el.classList.add('hero-anim');
  });

  // Trigger after first paint
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      heroItems.forEach(({ sel, delay }) => {
        const el = document.querySelector(sel);
        if (!el) return;
        setTimeout(() => el.classList.add('in'), delay);
      });
    });
  });


  /* ─────────────────────────────────────────────────
     2. SCROLL REVEAL (sections below the fold)
  ───────────────────────────────────────────────── */
  const revealStyle = document.createElement('style');
  revealStyle.textContent = `
    .reveal {
      opacity: 0;
      transform: translateY(24px);
      transition: opacity .65s cubic-bezier(.16,1,.3,1),
                  transform .65s cubic-bezier(.16,1,.3,1);
    }
    .reveal.visible {
      opacity: 1;
      transform: none;
    }
  `;
  document.head.appendChild(revealStyle);

  const revealSels = [
    '.vp',
    '.feat__copy',
    '.feat__media',
    '.cl-item',
    '.tcard',
    '.cta-banner__title',
    '.cta-banner__row',
    '.vp-eyebrow',
    '.vp-headline',
  ];

  const revealEls = document.querySelectorAll(revealSels.join(','));

  revealEls.forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger siblings in the same parent
    el.style.transitionDelay = ((i % 3) * 90) + 'ms';
  });

  const io = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    }),
    { threshold: 0.07, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(el => io.observe(el));


  /* ─────────────────────────────────────────────────
     3. MOBILE NAV TOGGLE
  ───────────────────────────────────────────────── */
  const burger   = document.querySelector('.nav__burger');
  const navLinks = document.querySelector('.nav__links');

  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      const open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      navLinks.classList.toggle('open', !open);
      document.body.style.overflow = open ? '' : 'hidden';
    });

    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        burger.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        burger.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
        burger.focus();
      }
    });
  }


  /* ─────────────────────────────────────────────────
     4. HEADER SHADOW ON SCROLL
  ───────────────────────────────────────────────── */
  const header = document.querySelector('.site-header');
  if (header) {
    const tick = () => header.classList.toggle('scrolled', window.scrollY > 6);
    window.addEventListener('scroll', tick, { passive: true });
    tick();
  }

})();