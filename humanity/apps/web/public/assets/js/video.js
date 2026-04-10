/**
 * video.js — Lecture vidéo au clic sur le bouton play
 */
import { on } from './utils.js';

const playBtn = document.querySelector('.video-play-btn');
const video   = document.querySelector('.video-player');

if (playBtn && video) {
  on(playBtn, 'click', () => {
    video.play();
    playBtn.classList.add('hidden');
    playBtn.setAttribute('aria-hidden', 'true');
  });

  // Restore play button when video ends
  on(video, 'ended', () => {
    playBtn.classList.remove('hidden');
    playBtn.removeAttribute('aria-hidden');
    video.currentTime = 0;
  });

  // Pause/play on video click
  on(video, 'click', () => {
    if (video.paused) {
      video.play();
      playBtn.classList.add('hidden');
    } else {
      video.pause();
      playBtn.classList.remove('hidden');
    }
  });
}
