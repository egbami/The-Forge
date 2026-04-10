/**
 * utils.js — Shared utilities
 */

/**
 * Query selector shorthand
 * @param {string} selector
 * @param {Document|Element} ctx
 * @returns {Element|null}
 */
export const $ = (selector, ctx = document) => ctx.querySelector(selector);

/**
 * Query selector all shorthand
 * @param {string} selector
 * @param {Document|Element} ctx
 * @returns {NodeList}
 */
export const $$ = (selector, ctx = document) => ctx.querySelectorAll(selector);

/**
 * Add event listener with optional passive flag
 */
export const on = (el, event, handler, options = {}) => {
  if (!el) return;
  el.addEventListener(event, handler, options);
};

/**
 * Toggle class and aria attribute together
 * @param {Element} el
 * @param {string} cls
 * @param {boolean} [force]
 */
export const toggleClass = (el, cls, force) => {
  if (!el) return;
  if (typeof force !== 'undefined') {
    el.classList.toggle(cls, force);
  } else {
    el.classList.toggle(cls);
  }
};

/**
 * Trap focus inside a container (for accessibility in modals/panels)
 * @param {Element} container
 * @returns {Function} cleanup function
 */
export const trapFocus = (container) => {
  const focusable = container.querySelectorAll(
    'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
  );
  const first = focusable[0];
  const last  = focusable[focusable.length - 1];

  const handler = (e) => {
    if (e.key !== 'Tab') return;
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last)  { e.preventDefault(); first.focus(); }
    }
  };

  container.addEventListener('keydown', handler);
  first?.focus();

  return () => container.removeEventListener('keydown', handler);
};

/**
 * Prevent body scroll
 */
export const lockScroll = () => {
  document.body.style.overflow = 'hidden';
};

export const unlockScroll = () => {
  document.body.style.overflow = '';
};
