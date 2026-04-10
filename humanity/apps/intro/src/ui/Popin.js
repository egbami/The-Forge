export class Popin {
  constructor() {
    this.el       = document.getElementById('cam-popin');
    this.titleEl  = document.getElementById('pop-title');
    this.textEl   = document.getElementById('pop-text');
    this.stepEl   = document.getElementById('pop-step');
    this.timerEl  = document.getElementById('pop-timer');
    this.statusEl = document.getElementById('pop-status');
    this.hintEl   = document.getElementById('pop-hint');
    this.fillEl   = document.getElementById('pop-progress');
    this.okBtn    = document.getElementById('pop-ok');
    this._onCancel = () => {};
    this.okBtn?.addEventListener('click', () => this._onCancel());
  }

  show() { this.el.classList.add('show'); }
  hide() { this.el.classList.remove('show'); }

  set(opts = {}) {
    if (opts.title    != null) this.titleEl.textContent = opts.title;
    if (opts.html     != null) this.textEl.innerHTML    = opts.html;
    else if (opts.text != null) this.textEl.textContent = opts.text;
    if (opts.step     != null) this.stepEl.textContent  = opts.step;
    if (opts.timer    != null) this.timerEl.textContent = opts.timer;
    if (opts.hint     != null) this.hintEl.textContent  = opts.hint;
    if (opts.progress != null) this.fillEl.style.width  = `${opts.progress}%`;
    if (this.statusEl) this.statusEl.textContent = '';
    if (!this.okBtn) return;
    if (opts.locked) { this.okBtn.style.display = 'none'; return; }
    this.okBtn.style.display = '';
    if (opts.okOnly) {
      this.okBtn.textContent = 'OK';
      this.okBtn.onclick = () => { this.hide(); opts.onOk?.(); };
    } else {
      this.okBtn.textContent = 'Cancel';
      this.okBtn.onclick = () => this._onCancel();
    }
  }

  onCancel(fn) { this._onCancel = fn; }
}