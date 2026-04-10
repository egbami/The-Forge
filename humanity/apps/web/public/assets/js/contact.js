/**
 * contact.js — Contact panel slide-in + form submission
 */
import { $$, on, lockScroll, unlockScroll } from './utils.js';

const panel    = document.getElementById('contact-volet');
const openBtns = $$('.open-contact');

if (panel) {

  // ── Open / Close ──────────────────────────────────────────────

  const openPanel = () => {
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    lockScroll();
    openBtns.forEach(btn => btn.setAttribute('aria-expanded', 'true'));
  };

  const closePanel = () => {
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    unlockScroll();
    openBtns.forEach(btn => btn.setAttribute('aria-expanded', 'false'));
  };

  openBtns.forEach(btn => on(btn, 'click', openPanel));

  // Close on click outside
  on(document, 'click', (e) => {
    if (panel.classList.contains('open') && !panel.contains(e.target) && !e.target.closest('.open-contact')) {
      closePanel();
    }
  });

  // Close on Escape
  on(document, 'keydown', (e) => {
    if (e.key === 'Escape') closePanel();
  });


  // ── Form submission ───────────────────────────────────────────

  const form     = panel.querySelector('.contact-form');
  const feedback = panel.querySelector('.form-feedback');

  if (form) {
    on(form, 'submit', async (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Envoi en cours…';
      feedback.textContent  = '';

      try {
        const data     = new FormData(form);
        const response = await fetch(form.action, { method: 'POST', body: data });
        const json     = await response.json();

        if (json.status === 'mail_sent') {
          feedback.textContent = '✓ Votre message a bien été envoyé.';
          form.reset();
        } else {
          feedback.textContent = json.message || 'Une erreur est survenue. Veuillez réessayer.';
        }
      } catch {
        feedback.textContent = 'Connexion impossible. Veuillez réessayer plus tard.';
      } finally {
        submitBtn.disabled    = false;
        submitBtn.textContent = 'Envoyer';
      }
    });
  }
}
