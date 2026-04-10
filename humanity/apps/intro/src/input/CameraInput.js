import { FLOW } from '../constants.js';

export class CameraInput {
  constructor({ game, cursors, popin, onReady }) {
    this.game    = game;
    this.cursors = cursors;
    this.popin   = popin;
    this.onReady = onReady;

    this._cancelled   = false;
    this._handsApi    = null;
    this._cameraApi   = null;
    this._calibrating = true;
    this._calibLeft   = FLOW.camCalib;
    this._calibSeen   = false;
    this._calibLastX  = null;
    this._calibLastY  = null;
    this._lastInputX  = 0.5;
  }

  start() {
    this._showOnboarding();
    try {
      this._handsApi = new window.Hands({ locateFile: f => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${f}` });
      this._handsApi.setOptions({ maxNumHands:2, modelComplexity:1, minDetectionConfidence:0.6, minTrackingConfidence:0.6 });
      this._handsApi.onResults(r => this._onResults(r));
      const video = document.querySelector('.input_video');
      this._cameraApi = new window.Camera(video, {
        onFrame: async () => { if(this._handsApi) await this._handsApi.send({image:video}); },
        width:640, height:480,
      });
      this._cameraApi.start();
    } catch(e) { console.error('MediaPipe init failed:', e); this.cancel(); }
  }

  cancel() {
    this._cancelled = true;
    this.popin.hide();
    this.game.mode = 'mouse';
    document.body.classList.remove('show-hand-cursors');
    this.onReady?.();
  }

  _showOnboarding() {
    this.popin.onCancel(() => this.cancel());
    this.popin.set({
      title: 'Camera Setup',
      text:  'Allow camera access. Use a well-lit room with the camera facing you. Hold a closed fist close to the camera and move it slightly to calibrate.',
      step:  'Calibration',
      timer: `${Math.ceil(FLOW.camCalib)}s`,
      hint:  'Tip: Keep your second hand hidden at first. Make slow gestures close to the camera, follow your cursor, and keep your hand in frame.',
      progress: 0,
    });
    this.popin.show();
  }

  _updateCalibUI() {
    const pct = Math.min(100, (1-this._calibLeft/FLOW.camCalib)*100);
    this.popin.set({ timer:`${Math.max(0,Math.ceil(this._calibLeft))}s`, progress:pct });
  }

  _onResults(r) {
    if (this._cancelled) return;
    const hands=r.multiHandLandmarks??[], handed=(r.multiHandedness??[]).map(h=>h.label);
    if (!hands.length) {
      document.body.classList.remove('show-hand-cursors');
      this.game.hasTwoHands=false; this.game.handsCloseness=0; this.game.handsDist=1;
      if(this._calibrating) this._updateCalibUI();
      return;
    }
    document.body.classList.add('show-hand-cursors');
    const f0=this._features(hands[0]), f1=hands[1]?this._features(hands[1]):null;

    this.cursors.setLeft(f0.x*innerWidth, f0.y*innerHeight);
    if(f1) this.cursors.setRight(f1.x*innerWidth, f1.y*innerHeight);
    else   this.cursors.setRight(f0.x*innerWidth, f0.y*innerHeight);

    this.game.hasTwoHands=!!f1;
    if(f1){
      const dx=f0.x-f1.x, dy=f0.y-f1.y, dist=Math.sqrt(dx*dx+dy*dy);
      this.game.handsDist=dist;
      this.game.handsCloseness=Math.min(Math.max((0.70-dist)/(0.70-0.10),0),1);
    } else { this.game.handsDist=1; this.game.handsCloseness=0; }

    let mixLeft=f0.mix, mixRight=f0.mix;
    if(f1){
      const a={label:handed[0]??'Right',mix:f0.mix}, b={label:handed[1]??'Left',mix:f1.mix};
      mixLeft =(a.label==='Left'?a.mix:(b.label==='Left'?b.mix:0));
      mixRight=(a.label==='Right'?a.mix:(b.label==='Right'?b.mix:0));
      if(!mixLeft&&!mixRight){ mixLeft=f0.x<0.5?f0.mix:f1.mix; mixRight=f0.x>=0.5?f0.mix:f1.mix; }
    }
    this.game.mixLeft=mixLeft; this.game.mixRight=mixRight;

    if(this._calibrating){
      if(f0.isClosed){
        const px=f0.x, py=f0.y;
        if(this._calibLastX==null){this._calibLastX=px;this._calibLastY=py;}
        const mv=Math.hypot(px-this._calibLastX, py-this._calibLastY);
        if(mv>0.018){this._calibSeen=true;this._calibLeft-=1/30;this._calibLastX=px;this._calibLastY=py;}
        this._updateCalibUI();
        if(this._calibSeen&&this._calibLeft<=0){this._calibrating=false;this.popin.hide();this.onReady?.();}
      } else { this._updateCalibUI(); }
      return;
    }

    const zoomHold=(this.game.state===2||this.game.state===3||this.game.state===4)&&f0.isClosed;
    this.game.updateZoom(zoomHold);

    if(this.game.state!==5&&this.game.state!==6&&this.game.state!==7){
      const dx=f0.x-this._lastInputX;
      if(this.game.state===3&&!this.game.autoRotReady) this.game.rotY+=dx*0.7;
      else this.game.rotY+=(-dx)*0.35;
    }

    this.game.processCam({isOpen:f0.isOpen,isClosed:f0.isClosed,isIndexOnly:f0.isIndexOnly}, f0.x, this._lastInputX, 1/60);
    this._lastInputX=f0.x;
  }

  _features(lm) {
    const x=1-lm[9].x, y=lm[9].y;
    const d=Math.hypot(lm[8].x-lm[0].x, lm[8].y-lm[0].y);
    const isOpen=d>0.36, isClosed=d<0.30;
    const isIndexOnly=lm[8].y<(lm[6].y-0.015)&&lm[12].y>(lm[10].y+0.010)&&lm[16].y>(lm[14].y+0.010)&&lm[20].y>(lm[18].y+0.010);
    return { x, y, isOpen, isClosed, isIndexOnly, mix:Math.min(Math.max(1-y,0),1) };
  }
}