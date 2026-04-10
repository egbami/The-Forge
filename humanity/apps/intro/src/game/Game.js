import { FLOW } from '../constants.js';

export class Game {
  constructor({ ui, audio }) {
    this.ui    = ui;
    this.audio = audio;

    this.state  = 1;
    this.locked = true;
    this.mode   = 'mouse';

    this.rotX=0; this.rotY=0;
    this.zoomVal=0; this.zoomTarget=0;
    this.autoRot=0; this.autoRotReady=false;

    this.mixLeft=0; this.mixRight=0;
    this.hasTwoHands=false; this.handsCloseness=0; this.handsDist=1;

    this._timerActive=false; this._timerLeft=0; this._timerLabel=''; this._timerOnDone=null;

    this.step2Cycle=0; this.step2Phase='openMove';
    this.step3Phase='move'; this.step3SwipeAccum=0; this.step3IndexGraceLeft=0;
    this.step4Phase='openMove';
    this.step5Hold=0; this.step5Phase='move';
    this.step6Hold=0; this.step6Armed=false; this.step6Phase='approach'; this.step6Released=false;

    this.hbTime=0; this.hbBeatIndex=0; this.hbNextBeat=0; this.hbKick=0;

    this.step7Phase='await'; this.step7T=0;
    this.endShown=false; this.endHover=0; this.endMouseX=0.5; this.endMouseY=0.5;

    this._explode=0; this._boom=0;

    this.mouse2Cycle=0; this.mouse2Phase='move';
    this.mouse3Phase='move'; this.mouse3SwipeStartX=null;
    this.mouse4Phase='move'; this.mouse5Phase='move';
    this._prevMouseDown=false;

    this._stateEnterTime = performance.now();
    this._cursors = { targetLX:0, targetLY:0, targetRX:0, targetRY:0 };
  }

  setStatus(msg) { this.ui.setStatus(msg); }
  get sinceEnter() { return (performance.now() - this._stateEnterTime) * 0.001; }
  get timerActive() { return this._timerActive; }

  startCountdown(seconds, label, onDone) {
    this._timerActive=true; this._timerLeft=seconds; this._timerLabel=label; this._timerOnDone=onDone;
  }

  tickTimer(dt) {
    if (!this._timerActive) return;
    this._timerLeft -= dt;
    this.setStatus(`${this._timerLabel} ${Math.max(0,Math.ceil(this._timerLeft))}s`);
    if (this._timerLeft <= 0) {
      this._timerActive=false;
      const fn=this._timerOnDone; this._timerOnDone=null; fn?.();
    }
  }

  setCursorPositions(lx, ly, rx, ry) {
    this._cursors = { targetLX:lx, targetLY:ly, targetRX:rx, targetRY:ry };
  }

  updateZoom(hold) {
    this.zoomTarget = hold ? 1 : 0;
    this.zoomVal   += (this.zoomTarget - this.zoomVal) * 0.10;
  }

  enterState(s) {
    this.state=s; this.locked=true;
    this._stateEnterTime=performance.now();
    this._timerActive=false;

    this.ui.updateForState(s);
    this.audio.morph(s);
    this.autoRot=0; this.autoRotReady=false;

    if(s===2){this.step2Cycle=0; this.step2Phase='openMove';}
    if(s===3){
      this.step3Phase='move'; this.step3SwipeAccum=0; this.step3IndexGraceLeft=FLOW.step3IndexGrace;
      this.hbTime=this.hbBeatIndex=this.hbNextBeat=this.hbKick=0;
    }
    if(s===4){this.step4Phase='openMove'; this.zoomVal=0; this.zoomTarget=0;}
    if(s===5){this.step5Hold=0; this.step5Phase='move'; this.ui.setCircleProgress(0);}
    if(s===6){this.step6Hold=0; this.step6Armed=false; this.step6Phase='approach'; this.step6Released=false; this.ui.showDeck();}
    if(s===7){
      this.ui.hideDeck(); this.step7Phase='await'; this.step7T=0;
      this.endShown=false; this.ui.hideEndScreen();
      document.getElementById('ui-container').style.opacity='';
    }

    // ── Messages de statut ──────────────────────────────────────────────
    const statusMap = {
      1: this.mode==='cam' ? 'BOUGEZ VOTRE POING FERMÉ'            : 'CLIQUEZ',
      2: this.mode==='cam' ? 'BOUGEZ VOTRE MAIN OUVERTE'           : 'RESTEZ CLIQUÉ',
      3: this.mode==='cam' ? 'FAITES PIVOTER (MAIN OUVERTE)'       : 'BALAYEZ',
      4: this.mode==='cam' ? 'ZOOMEZ (POING FERMÉ)'                : 'CLIQUEZ',
      5: this.mode==='cam' ? 'PLACEZ VOS 2 MAINS DANS LES CERCLES' : 'BOUGEZ LE CURSEUR',
      6:                     "CONTRÔLEZ L'ÉNERGIE",
      7: this.mode==='cam' ? "MONTREZ L'INDEX"                     : 'CLIQUEZ',
    };
    this.setStatus(statusMap[s] ?? '');
    setTimeout(()=>{this.locked=false;}, 250);
    if(this.mode==='cam')   this._startCamScript(s);
    if(this.mode==='mouse') this._startMouseScript(s);
  }

  _startCamScript(s) {
    if(s===1) this.startCountdown(FLOW.stepMove,'BOUGEZ VOTRE POING FERMÉ',()=>this.setStatus('OUVREZ VOTRE MAIN'));
    if(s===2) this.startCountdown(FLOW.stepMove,'BOUGEZ VOTRE MAIN OUVERTE',()=>{this.setStatus('FERMEZ VOTRE POING');this.step2Phase='waitClose';});
    if(s===3) this.startCountdown(FLOW.step3MoveBeforeSwipe,'BOUGEZ VOTRE MAIN OUVERTE',()=>{this.step3Phase='swipe';this.setStatus('BALAYEZ À GAUCHE');});
    if(s===4) this.startCountdown(FLOW.stepMove,'BOUGEZ VOTRE MAIN OUVERTE',()=>{this.setStatus('FERMEZ VOTRE POING');this.step4Phase='waitClose';});
    if(s===5){this._timerActive=false; this.setStatus('BOUGEZ VOS 2 MAINS DE HAUT EN BAS');}
    if(s===6){this._timerActive=false; this.step6Phase='approach'; this.setStatus("CONTRÔLEZ L'ÉNERGIE");}
  }

  _startMouseScript(s) {
    if(s===1) this.startCountdown(FLOW.stepMove,'BOUGEZ LE CURSEUR',()=>this.setStatus('CLIQUEZ'));
    if(s===2){this.mouse2Cycle=0;this.mouse2Phase='move';this.startCountdown(FLOW.stepMove,'BOUGEZ LE CURSEUR',()=>{this.setStatus('MAINTENEZ LE CLIC');this.mouse2Phase='waitDown';});}
    if(s===3){this.mouse3Phase='move';this.mouse3SwipeStartX=null;this.startCountdown(FLOW.step3MoveBeforeSwipe,'BOUGEZ LE CURSEUR',()=>{this.setStatus('GLISSEZ DE DROITE À GAUCHE (CLIC PRESSÉ)');this.mouse3Phase='drag';});}
    if(s===4){this.mouse4Phase='move';this.startCountdown(FLOW.stepMove,'BOUGEZ LE CURSEUR',()=>{this.setStatus('MAINTENEZ LE CLIC');this.mouse4Phase='waitDown';});}
    if(s===5){this.mouse5Phase='move';this.startCountdown(FLOW.step5MoveBeforeTargets,'BOUGEZ LE CURSEUR',()=>{this.setStatus('CLIQUEZ POUR CONTINUER');this.mouse5Phase='click';});}
  }

  startStep7Finale() {
    if(this.step7Phase!=='await') return;
    this.step7Phase='dna'; this.step7T=0; this._boom=1; this.setStatus('');
    this.ui.setMainText('THE FORGE', 'Publiez. Partagez. Construisez.');
    this.audio.fadeOut();
  }

  processCam({isOpen,isClosed,isIndexOnly}, x, lastInputX, dt) {
    if(this.locked) return;
    if(this.state===7){if(isIndexOnly) this.startStep7Finale(); return;}
    if(this.state===1&&!this._timerActive&&isOpen){this.enterState(2); return;}
    if(this.state===2){
      if(this.step2Phase==='waitClose'&&isClosed){
        this.step2Phase='closedMove';
        this.startCountdown(FLOW.stepMove,'BOUGEZ VOTRE POING FERMÉ',()=>{this.setStatus('OUVREZ VOTRE MAIN');this.step2Phase='waitOpen';});
      }
      if(this.step2Phase==='waitOpen'&&isOpen){
        this.step2Cycle++;
        if(this.step2Cycle>=2){this.enterState(3); return;}
        this.step2Phase='openMove';
        this.startCountdown(FLOW.stepMove,'BOUGEZ VOTRE MAIN OUVERTE',()=>{this.setStatus('FERMEZ VOTRE POING');this.step2Phase='waitClose';});
      }
    }
    if(this.state===3){
      if(this.step3Phase==='swipe'){
        const wantLeft=-(x-lastInputX);
        if(wantLeft>0.012) this.step3SwipeAccum+=Math.max(0,wantLeft-0.012);
        else this.step3SwipeAccum*=0.92;
        if(this.step3SwipeAccum>0.12){this.step3Phase='index';this.setStatus("MONTREZ L'INDEX");this.autoRotReady=true;this.autoRot=-0.18;}
      }
      if(this.step3Phase==='index'){
        this.step3IndexGraceLeft-=dt;
        if(isIndexOnly){this.autoRotReady=false;this.autoRot=0;this.enterState(4); return;}
        if(this.step3IndexGraceLeft<=0){this.step3Phase='swipe';this.step3SwipeAccum=0;this.setStatus('BALAYEZ À GAUCHE');}
      }
    }
    if(this.state===4){
      if(this.step4Phase==='waitClose'&&isClosed){
        this.step4Phase='closedMove';
        this.startCountdown(FLOW.stepMove,'BOUGEZ VOTRE POING FERMÉ',()=>{this.setStatus('OUVREZ VOTRE MAIN');this.step4Phase='waitOpen';});
      }
      if(this.step4Phase==='waitOpen'&&isOpen){this.enterState(5); return;}
    }
    if(this.state===5) this._tickStep5Cam();
    if(this.state===6) this._tickStep6Cam();
  }

  _tickStep5Cam() {
    const tgtA=document.getElementById('tgtA'), tgtB=document.getElementById('tgtB');
    if(this.step5Phase==='move'){
      if(!this.hasTwoHands){this._timerActive=false;this.setStatus('MONTREZ VOS 2 MAINS'); return;}
      if(!this._timerActive){
        this.startCountdown(FLOW.step5MoveBeforeTargets,'BOUGEZ VOS 2 MAINS DE HAUT EN BAS',()=>{
          this.step5Phase='targets';this.setStatus('PLACEZ VOS MAINS DANS LES CERCLES');
          document.getElementById('targets')?.classList.add('show');
        });
      }
      return;
    }
    if(!this.hasTwoHands){this.step5Hold*=0.85;this.ui.setCircleProgress(this.step5Hold/FLOW.step5Lock);this.setStatus('MONTREZ VOS 2 MAINS'); return;}
    const {targetLX:lx,targetLY:ly,targetRX:rx,targetRY:ry}=this._cursors;
    const inA=tgtA&&(this._inCircle(lx,ly,tgtA)||this._inCircle(rx,ry,tgtA));
    const inB=tgtB&&(this._inCircle(lx,ly,tgtB)||this._inCircle(rx,ry,tgtB));
    if(inA&&inB){
      this.step5Hold+=1/60;
      const prog=Math.min(1,this.step5Hold/FLOW.step5Lock);
      this.ui.setCircleProgress(prog);
      if(prog<1) this.setStatus(`MAINTENEZ… ${Math.max(0,Math.ceil(FLOW.step5Lock-this.step5Hold))}s`);
      if(prog>=1){this.setStatus('VERROUILLÉ');this._explode=1;this.enterState(6);}
    } else {
      this.step5Hold*=0.85; this.ui.setCircleProgress(this.step5Hold/FLOW.step5Lock);
      this.setStatus('PLACEZ VOS MAINS DANS LES CERCLES');
    }
  }

  _inCircle(px, py, el) {
    if(!el||px==null) return false;
    const r=el.getBoundingClientRect(), cx=r.left+r.width/2, cy=r.top+r.height/2;
    return Math.hypot(px-cx, py-cy) <= r.width/2;
  }

  _tickStep6Cam() {
    const ok=this.handsCloseness>0.55;
    if(this.step6Phase==='approach'){
      this.setStatus("CONTRÔLEZ L'ÉNERGIE — RAPPROCHEZ LENTEMENT VOS MAINS");
      if(ok){this.step6Phase='control';this.step6Hold=0;}
    }
    if(this.step6Phase==='control'){
      if(!ok){this.step6Phase='approach';this.step6Hold=0;this.ui.setStep6Progress(0); return;}
      this.step6Hold+=1/60;
      const left=Math.max(0,Math.ceil(FLOW.step6DeckHold-this.step6Hold));
      if(this.step6Hold<FLOW.step6DeckHold) this.setStatus(`MAINTENEZ ${left}s`);
      if(this.step6Hold>=FLOW.step6DeckHold){this.step6Phase='release';this.setStatus('RELÂCHEZ — ÉCARTEZ VOS MAINS');}
      this.ui.setStep6Progress(this.step6Hold/FLOW.step6DeckHold);
    }
    if(this.step6Phase==='release'&&this.handsCloseness<0.35){this._boom=1;this.enterState(7);}
  }

  processMouse({actionDown, clientX}, isMouseDown, dt) {
    const rising=actionDown&&!this._prevMouseDown;
    this._prevMouseDown=actionDown;
    if(this._timerActive) return;
    if(this.state===1&&rising){this.enterState(2); return;}
    if(this.state===2){
      if(this.mouse2Phase==='waitDown'&&actionDown){
        this.mouse2Phase='downMove';
        this.startCountdown(FLOW.stepMove,'MAINTENEZ LE CLIC',()=>{this.setStatus('RELÂCHEZ');this.mouse2Phase='waitUp';});
      }
      if(this.mouse2Phase==='waitUp'&&!actionDown){
        this.mouse2Cycle++;
        if(this.mouse2Cycle>=2){this.enterState(3); return;}
        this.mouse2Phase='move';
        this.startCountdown(FLOW.stepMove,'BOUGEZ LE CURSEUR',()=>{this.setStatus('MAINTENEZ LE CLIC');this.mouse2Phase='waitDown';});
      }
    }
    if(this.state===3){
      if(this.mouse3Phase==='drag'){
        if(!actionDown){this.mouse3SwipeStartX=null; return;}
        if(this.mouse3SwipeStartX==null&&clientX!=null) this.mouse3SwipeStartX=clientX;
        if(clientX!=null&&this.mouse3SwipeStartX!=null&&(this.mouse3SwipeStartX-clientX)>80){
          this.mouse3SwipeStartX=null; this.autoRotReady=true; this.autoRot=-0.11;
          this.setStatus('CLIQUEZ'); this.mouse3Phase='click';
        }
      }
      if(this.mouse3Phase==='click'&&rising){this.autoRotReady=false;this.autoRot=0;this.enterState(4); return;}
    }
    if(this.state===4){
      if(this.mouse4Phase==='waitDown'&&actionDown){
        this.mouse4Phase='downMove';
        this.startCountdown(FLOW.stepMove,'BOUGEZ LE CURSEUR (CLIC PRESSÉ)',()=>{this.setStatus('RELÂCHEZ');this.mouse4Phase='waitUp';});
      }
      if(this.mouse4Phase==='waitUp'&&!actionDown){this.enterState(5); return;}
    }
    if(this.state===5&&this.mouse5Phase==='click'&&rising){this.enterState(6); return;}
    if(this.state===6) this._tickStep6Mouse(isMouseDown, dt);
    if(this.state===7&&rising) this.startStep7Finale();
  }

  _tickStep6Mouse(isMouseDown, dt) {
    if(isMouseDown){
      this.step6Phase='control';
      this.step6Hold=(this.step6Hold??0)+dt*0.5;
      this.handsCloseness=Math.min(1,this.step6Hold/FLOW.step6DeckHold);
      this.ui.setStep6Progress(this.handsCloseness);
      const left=Math.max(0,Math.ceil(FLOW.step6DeckHold-this.step6Hold));
      this.setStatus(this.step6Hold<FLOW.step6DeckHold?`MAINTENEZ ${left}s`:'RELÂCHEZ');
      if(this.step6Hold>=FLOW.step6DeckHold) this.step6Phase='release';
    } else {
      if(this.step6Phase==='release'){this._boom=1;this.enterState(7); return;}
      this.step6Hold*=0.90; this.handsCloseness*=0.85; this.ui.setStep6Progress(0);
      this.setStatus("CONTRÔLEZ L'ÉNERGIE — MAINTENEZ LE CLIC");
    }
  }

  tickHeartbeat(dt) {
    if(this.state!==3) return;
    const levels=[1.0,1.45,1.20,1.45], beatGap=0.33, beatRest=0.78, cycleLen=beatGap*levels.length+beatRest;
    this.hbTime+=dt;
    if(this.hbTime>=cycleLen){this.hbTime-=cycleLen;this.hbBeatIndex=0;this.hbNextBeat=0;}
    while(this.hbTime>=(this.hbNextBeat??0)&&this.hbBeatIndex<levels.length){
      const lvl=levels[this.hbBeatIndex]; this.hbKick=lvl;
      this.audio.triggerHeartbeat(lvl, this.hbBeatIndex===3);
      this.hbBeatIndex++; this.hbNextBeat=this.hbBeatIndex*beatGap;
    }
    this.hbKick*=0.86;
  }

  tickStep7(dt) {
    if(this.state===7&&this.step7Phase==='dna'){
      this.step7T+=dt;
      if(this.step7T>=9.2&&!this.endShown){this.endShown=true; this.ui.showEndScreen();}
    }
  }

  tickExplosions() {
    if(this._explode>0) this._explode*=0.92;
    if(this._boom>0)    this._boom   *=0.86;
    if(this._explode<0.02) this._explode=0;
    if(this._boom<0.02)    this._boom   =0;
  }
}