/**
 * cursor.js — Custom cursor follower
 */

const cursor = document.querySelector('.cursor');

if (cursor && window.matchMedia('(pointer: fine)').matches) {
  let mouseX = 0;
  let mouseY = 0;
  let curX   = 0;
  let curY   = 0;

  // Track mouse position
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth follow via rAF
  const animate = () => {
    // Linear interpolation factor — higher = snappier
    const lerp = 0.18;
    curX += (mouseX - curX) * lerp;
    curY += (mouseY - curY) * lerp;

    cursor.style.transform = `translate(${curX}px, ${curY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animate);
  };

  requestAnimationFrame(animate);

  // Expand on hover
  const interactiveEls = 'a, button, [role="button"], input, select, textarea, label';

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveEls)) {
      cursor.classList.add('cursor--hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveEls)) {
      cursor.classList.remove('cursor--hover');
    }
  });

  // Hide when leaving window
  document.addEventListener('mouseleave', () => cursor.classList.add('cursor--hidden'));
  document.addEventListener('mouseenter', () => cursor.classList.remove('cursor--hidden'));
}
