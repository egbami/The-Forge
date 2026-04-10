/**
 * AudioEngine.js — version simplifiée
 * Une seule piste audio, fondu entrant au chapitre 1, fondu sortant à la fin.
 */

export class AudioEngine {
  constructor() {
    this.ctx        = null;
    this.gainNode   = null;
    this.source     = null;
    this.buffer     = null;
    this.el         = null;
    this.elNode     = null;
    this.loaded     = false;
    this.playing    = false;
    this.volume     = 0;
    this._targetVol = 0;
    this._getState  = () => 0;
  }

  init(getStateFn) {
    this._getState = getStateFn;
    try {
      const AC   = window.AudioContext || window.webkitAudioContext;
      this.ctx   = new AC();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.value = 0;
      this.gainNode.connect(this.ctx.destination);
      this._loadTrack();
    } catch(e) {
      console.warn('AudioEngine init failed:', e);
    }
  }

  _loadTrack() {
    fetch('/img/theme.mp3')
      .then(r  => r.arrayBuffer())
      .then(ab => this.ctx.decodeAudioData(ab))
      .then(decoded => {
        this.buffer = decoded;
        this.loaded = true;
      })
      .catch(() => {
        // fallback : HTMLAudioElement si le décodage échoue
        this._loadElement();
      });
  }

  _loadElement() {
    if (this.el) return;
    const el = document.createElement('audio');
    el.src        = '/img/theme.mp3';
    el.loop       = true;
    el.preload    = 'auto';
    el.crossOrigin = 'anonymous';
    el.volume     = 0;
    el.style.display = 'none';
    document.body.appendChild(el);
    try {
      this.elNode = this.ctx.createMediaElementSource(el);
      this.elNode.connect(this.gainNode);
    } catch(e) {}
    this.el     = el;
    this.loaded = true;
  }

  resume() {
    if (this.ctx?.state === 'suspended') this.ctx.resume().catch(() => {});
  }

  /** Appelé quand le chapitre 1 démarre — fondu entrant */
  start() {
    if (this.playing) return;
    this.playing = true;
    this.resume();

    if (this.buffer) {
      const src    = this.ctx.createBufferSource();
      src.buffer   = this.buffer;
      src.loop     = true;
      src.connect(this.gainNode);
      src.start(0);
      this.source  = src;
    } else if (this.el) {
      this.el.currentTime = 0;
      this.el.play().catch(() => {});
    } else {
      // buffer pas encore prêt — on attend
      const wait = setInterval(() => {
        if (!this.loaded) return;
        clearInterval(wait);
        this.start();
      }, 200);
      return;
    }

    // Fondu entrant sur 3 secondes
    this._fadeTo(0.72, 3.0);
  }

  /** Fondu sortant à la fin */
  fadeOut() {
    this._fadeTo(0, 4.5, () => {
      try { this.source?.stop(); } catch(e) {}
      if (this.el) { this.el.pause(); }
    });
  }

  /** Fondu vers un volume cible en N secondes */
  _fadeTo(targetVol, durationSec, onDone) {
    if (!this.ctx) return;
    const now  = this.ctx.currentTime;
    this.gainNode.gain.cancelScheduledValues(now);
    this.gainNode.gain.setValueAtTime(this.gainNode.gain.value, now);
    this.gainNode.gain.linearRampToValueAtTime(targetVol, now + durationSec);
    if (onDone) setTimeout(onDone, durationSec * 1000);
  }

  // ── Stubs vides — appelés depuis main.js / Game.js mais ne font rien ──
  morph()              {}
  setDrone()           {}
  setOrchestra()       {}
  setTension()         {}
  setHumanityLevel()   {}
  setHumanityMood()    {}
  setHumanityRate()    {}
  startHumanity()      {}
  startHumanityElement() {}
  restartHumanity()    {}
  triggerHeartbeat()   {}
  tickTock()           {}
  getFFT()             { return null; }
}