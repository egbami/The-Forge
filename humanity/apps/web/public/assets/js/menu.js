/**
 * menu.js — Mega menu open/close + submenus
 */
import { $$, on, toggleClass, lockScroll, unlockScroll } from './utils.js';

const megaMenu    = document.getElementById('mega-menu');
const overlay     = document.querySelector('.menu-overlay');
const openBtns    = $$('.open-mega-menu');

if (megaMenu) {

  // ── Open / Close ──────────────────────────────────────────────

  const openMenu = () => {
    megaMenu.classList.add('open');
    megaMenu.setAttribute('aria-hidden', 'false');
    overlay.classList.add('open');
    lockScroll();
    openBtns.forEach(btn => btn.setAttribute('aria-expanded', 'true'));
  };

  const closeMenu = () => {
    megaMenu.classList.remove('open');
    megaMenu.setAttribute('aria-hidden', 'true');
    overlay.classList.remove('open');
    unlockScroll();
    openBtns.forEach(btn => btn.setAttribute('aria-expanded', 'false'));
  };

  openBtns.forEach(btn => on(btn, 'click', (e) => {
    e.stopPropagation();
    megaMenu.classList.contains('open') ? closeMenu() : openMenu();
  }));

  on(overlay, 'click', closeMenu);

  // Close on Escape
  on(document, 'keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });


  // ── Submenu toggles ──────────────────────────────────────────

  const submenuToggles = $$('.submenu-toggle', megaMenu);

  submenuToggles.forEach(toggle => {
    on(toggle, 'click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      const submenu  = toggle.nextElementSibling;

      // Close all siblings at same level
      const parent = toggle.closest('li');
      const siblings = parent?.parentElement?.querySelectorAll(':scope > li > .submenu-toggle');
      siblings?.forEach(sib => {
        if (sib !== toggle) {
          sib.setAttribute('aria-expanded', 'false');
          sib.nextElementSibling?.classList.remove('open');
        }
      });

      // Toggle current
      toggle.setAttribute('aria-expanded', String(!expanded));
      submenu?.classList.toggle('open', !expanded);
    });
  });
}
