/**
 * faq.js — Accordion FAQ accessible
 */
import { $$, on } from './utils.js';

$$('.faq-toggle').forEach(toggle => {
  on(toggle, 'click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    const answerId = toggle.getAttribute('aria-controls');
    const answer   = document.getElementById(answerId);

    // Close all others
    $$('.faq-toggle').forEach(t => {
      if (t !== toggle) {
        t.setAttribute('aria-expanded', 'false');
        const id = t.getAttribute('aria-controls');
        const a  = document.getElementById(id);
        if (a) a.hidden = true;
      }
    });

    // Toggle current
    toggle.setAttribute('aria-expanded', String(!expanded));
    if (answer) answer.hidden = expanded;
  });
});
