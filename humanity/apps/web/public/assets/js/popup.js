/**
 * popup.js — Generic popup open/close
 */
import { $$, on } from './utils.js';

const overlay = document.querySelector('.popup-overlay');

$$('.btn-popup').forEach(btn => {
  on(btn, 'click', () => {
    const targetId = btn.getAttribute('aria-controls');
    const popup    = document.getElementById(targetId);
    if (!popup) return;

    popup.classList.add('active');
    popup.setAttribute('aria-hidden', 'false');
    overlay?.classList.add('active');
  });
});

const closePopup = (popup) => {
  popup.classList.remove('active');
  popup.setAttribute('aria-hidden', 'true');
  overlay?.classList.remove('active');
};

$$('.popup__close').forEach(btn => {
  on(btn, 'click', () => closePopup(btn.closest('.popup')));
});

on(overlay, 'click', () => {
  $$('.popup.active').forEach(closePopup);
});

on(document, 'keydown', (e) => {
  if (e.key === 'Escape') $$('.popup.active').forEach(closePopup);
});
