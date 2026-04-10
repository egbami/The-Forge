export class Cursors {
  constructor() {
    this.left  = document.getElementById('cursor-left');
    this.right = document.getElementById('cursor-right');

    this.targetLX = innerWidth  / 2; this.targetLY = innerHeight / 2;
    this.targetRX = innerWidth  / 2; this.targetRY = innerHeight / 2;
    this._lx = this.targetLX;  this._ly = this.targetLY;
    this._rx = this.targetRX;  this._ry = this.targetRY;
  }

  setLeft(x, y)  { this.targetLX = x; this.targetLY = y; }
  setRight(x, y) { this.targetRX = x; this.targetRY = y; }

  center() {
    this.targetLX = innerWidth/2; this.targetLY = innerHeight/2;
    this.targetRX = innerWidth/2; this.targetRY = innerHeight/2;
    this._lx = this.targetLX; this._ly = this.targetLY;
    this._rx = this.targetRX; this._ry = this.targetRY;
  }

  update(mode, zoomTarget) {
    const ease = 0.22;
    this._lx += (this.targetLX - this._lx) * ease;
    this._ly += (this.targetLY - this._ly) * ease;
    this.left.style.transform = `translate(-50%,-50%) translate(${this._lx}px,${this._ly}px)`;

    if (mode === 'cam') {
      this._rx += (this.targetRX - this._rx) * ease;
      this._ry += (this.targetRY - this._ry) * ease;
      this.right.style.transform = `translate(-50%,-50%) translate(${this._rx}px,${this._ry}px)`;
      this.right.style.opacity = '1';
      this.left.classList.toggle('active',  zoomTarget > 0.2);
      this.right.classList.toggle('active', zoomTarget > 0.2);
    } else {
      this.right.style.opacity = '0';
    }
  }

  setDwell(active, progress = 0) {
    [this.left, this.right].forEach(c => {
      if (active) { c.classList.add('dwell'); c.style.setProperty('--p', progress); }
      else        { c.classList.remove('dwell'); c.style.setProperty('--p', 0); }
    });
  }

  updateEndDwell(dt, mouseX, mouseY, endHover) {
    if (!endHover) return;
    let el = null;
    try { el = document.elementFromPoint(mouseX*innerWidth, mouseY*innerHeight); } catch(e){}
    const dwell = el?.closest?.('.dwellable') ?? null;

    if (this._endDwellEl && this._endDwellEl !== dwell) {
      this.setDwell(false); this._endDwellEl = null; this._endDwellT = 0;
    }
    if (!dwell) { this.setDwell(false); return; }

    this._endDwellEl = dwell;
    this._endDwellT  = (this._endDwellT ?? 0) + dt;
    const p = Math.min(1, this._endDwellT / 2.0);
    this.setDwell(true, p);

    if (p >= 1) {
      this.setDwell(false); this._endDwellEl = null; this._endDwellT = 0;
      if (dwell.tagName === 'A') { const href=dwell.getAttribute('href'); if(href) window.open(href,'_blank','noopener'); }
      else dwell.click();
    }
  }
}