export class MouseInput {
  constructor({ game, cursors }) {
    this.game    = game;
    this.cursors = cursors;

    this._x           = 0.5;
    this._y           = 0.5;
    this._isDown      = false;
    this._lastClientX = null;

    this._bind();
  }

  get isDown() { return this._isDown; }
  get x()      { return this._x; }
  get y()      { return this._y; }

  _bind() {
    document.addEventListener('mousemove',  e => this._onMove(e));
    document.addEventListener('mousedown',  e => this._onDown(e));
    document.addEventListener('mouseup',    e => this._onUp(e));
    document.addEventListener('touchmove',  e => this._onTouch(e), { passive: true });
    document.addEventListener('touchstart', e => this._onTouch(e), { passive: true });
    document.addEventListener('touchend',   () => this._onUp({ clientX: this._lastClientX ?? 0 }));

    document.addEventListener('pointerdown', () => {
      this.game.audio.resume?.();
      this.game.audio.startHumanityElement?.();
    }, { passive: true, once: true });

    window.addEventListener('pointermove', e => {
      if (!this.game.endShown) return;
      this.game.endHover  = 1;
      this.game.endMouseX = e.clientX / innerWidth;
    }, { passive: true });
  }

  _onMove(e) {
    this._x = e.clientX / innerWidth;
    this._y = e.clientY / innerHeight;
    this.cursors.setLeft(e.clientX, e.clientY);
    this._lastClientX = e.clientX;
    if (this.game.mode !== 'mouse') return;

    const { mixLeft, mixRight } = this._computeMix(this._x, this._y);
    const zoomHold = this._isZoomHeld();
    this.game.updateZoom(zoomHold);
    this.game.mixLeft  = mixLeft;
    this.game.mixRight = mixRight;
    this.game.processMouse({ actionDown: this._isDown, clientX: e.clientX }, this._isDown, 0);
  }

  _onDown(e) {
    this._isDown = true; this._lastClientX = e.clientX;
    if (this.game.mode !== 'mouse') return;
    if (this.game.state === 3 && this.game.mouse3Phase === 'drag') this.game.mouse3SwipeStartX = e.clientX;
    this.game.updateZoom(this._isZoomHeld());
    this.game.processMouse({ actionDown: true, clientX: e.clientX }, true, 0);
  }

  _onUp(e) {
    this._isDown = false; this._lastClientX = e.clientX ?? this._lastClientX;
    if (this.game.mode !== 'mouse') return;
    this.game.updateZoom(false);
    this.game.processMouse({ actionDown: false, clientX: this._lastClientX }, false, 0);
  }

  _onTouch(e) {
    const t = e.touches[0]; if (!t) return;
    this._x = t.clientX / innerWidth; this._y = t.clientY / innerHeight;
    this.cursors.setLeft(t.clientX, t.clientY);
  }

  _isZoomHeld() {
    const g = this.game;
    return (g.state===2 && this._isDown && (g.mouse2Phase==='downMove'||g.mouse2Phase==='waitUp'))
        || (g.state===4 && this._isDown && (g.mouse4Phase==='downMove'||g.mouse4Phase==='waitUp'));
  }

  _computeMix(x, y) {
    const s=this.game.state, intensity=Math.min(Math.max(1-y,0),1);
    let mixLeft=0, mixRight=0;
    if(s===5){ if(x<0.5) mixLeft=intensity; else mixRight=intensity; }
    else if(s===6||s===7){
      const balance=Math.min(Math.max((x-0.5)*2,-1),1);
      mixLeft =intensity*(balance<=0?1:1-balance);
      mixRight=intensity*(balance>=0?1:1+balance);
    }
    return { mixLeft, mixRight };
  }
}