import * as THREE from 'three';
import { PARTICLE_COUNT, FFT_BINS } from '../constants.js';

const cnt = PARTICLE_COUNT;

export class Particles {
  constructor(scene) {
    this._pos = new Float32Array(cnt * 3);
    this._col = new Float32Array(cnt * 3);

    this.posAtom    = new Float32Array(cnt * 3);
    this.posSp      = new Float32Array(cnt * 3);
    this.posE       = new Float32Array(cnt * 3);
    this.posEQ      = new Float32Array(cnt * 3);
    this.posCube6   = new Float32Array(cnt * 3);
    this.posSphere6 = new Float32Array(cnt * 3);
    this.posCube7   = new Float32Array(cnt * 3);

    this.colAtom    = new Float32Array(cnt * 3);
    this.colSpWhite = new Float32Array(cnt * 3);
    this.colSpColor = new Float32Array(cnt * 3);
    this.colE       = new Float32Array(cnt * 3);
    this.col5L      = new Float32Array(cnt * 3);
    this.col5R      = new Float32Array(cnt * 3);
    this.colRed6    = new Float32Array(cnt * 3);
    this.colNotes6  = new Float32Array(cnt * 3);

    this.eqSide = new Uint8Array(cnt);
    this.eqBin  = new Uint16Array(cnt);
    this.seedA  = new Float32Array(cnt);
    for (let i = 0; i < cnt; i++) this.seedA[i] = Math.random();

    this._buildBuffers();

    this.geom = new THREE.BufferGeometry()
      .setAttribute('position', new THREE.BufferAttribute(this._pos, 3))
      .setAttribute('color',    new THREE.BufferAttribute(this._col, 3));

    this.mat = new THREE.PointsMaterial({
      size: 0.58, map: this._makeSprite(),
      vertexColors: true, transparent: true,
      opacity: 1, depthWrite: false,
      blending: THREE.NormalBlending,
    });

    this.mesh = new THREE.Points(this.geom, this.mat);
    scene.add(this.mesh);

    for (let i = 0; i < cnt*3; i++) { this._pos[i] = (Math.random()-0.5)*300; this._col[i] = 0.12; }
    this._markDirty();
  }

  _buildBuffers() {
    const nucleusCount = Math.floor(cnt * 0.33);
    const ringCount    = cnt - nucleusCount;
    const ringA = Math.floor(ringCount/3), ringB = Math.floor(ringCount/3), ringC = ringCount - ringA - ringB;

    for (let i = 0; i < nucleusCount; i++) {
      const s = this._randSphere(4.2);
      this.posAtom.set([s.x,s.y,s.z], i*3);
      this.colAtom.set([1,1,1], i*3);
    }
    let start = nucleusCount;
    this._fillRing(start, ringA, 'xy'); start += ringA;
    this._fillRing(start, ringB, 'xz'); start += ringB;
    this._fillRing(start, ringC, 'yz');

    for (let j = 0; j < cnt; j++) {
      const ph = Math.acos(Math.random()*2-1), th = Math.random()*Math.PI*2;
      const r1 = 40 + Math.random()*120, idx = j*3;

      this.posSp.set([r1*Math.sin(ph)*Math.cos(th), r1*Math.sin(ph)*Math.sin(th), r1*Math.cos(ph)], idx);
      this.colSpWhite[idx] = this.colSpWhite[idx+1] = this.colSpWhite[idx+2] = 1.45;

      const rnd = Math.random();
      if      (rnd<0.25) this.colSpColor.set([0.1,0.3,1.0], idx);
      else if (rnd<0.50) this.colSpColor.set([0.6,0.1,0.9], idx);
      else if (rnd<0.75) this.colSpColor.set([0.2,0.9,0.9], idx);
      else                this.colSpColor.set([1.0,0.5,0.7], idx);

      const r2=18;
      this.posE.set([r2*Math.sin(ph)*Math.cos(th), r2*Math.sin(ph)*Math.sin(th), r2*Math.cos(ph)], idx);
      this.colE.set([0.1, 0.2+Math.random()*0.2, 0.5+Math.random()*0.3], idx);

      const t2=j/(cnt-1), side=j%2; this.eqSide[j]=side;
      const xN=t2*2-1, gap=0.08;
      const xS=side===0?(-gap-Math.abs(xN)*(1-gap)):(gap+Math.abs(xN)*(1-gap));
      this.posEQ.set([xS*120, 0, (Math.random()-0.5)*18], idx);
      this.eqBin[j] = Math.floor(Math.pow(Math.random(),1.8)*(FFT_BINS-1));

      this.col5L.set([1.0, 0.55+Math.random()*0.18, 0.24+Math.random()*0.12], idx);
      this.col5R.set([0.18+Math.random()*0.10, 0.7+Math.random()*0.2, 1.0], idx);

      const cs=42;
      this.posCube6.set([(Math.random()*2-1)*cs, (Math.random()*2-1)*cs, (Math.random()*2-1)*cs], idx);
      const s6=this._randSphere(26); this.posSphere6.set([s6.x,s6.y,s6.z], idx);

      this.colRed6.set([0.25,0.03,0.05], idx);
      const n=Math.random();
      if      (n<0.10) this.colNotes6.set([0.1,0.95,0.35], idx);
      else if (n<0.20) this.colNotes6.set([0.12,0.55,1.0], idx);
      else              this.colNotes6.set([0.10,0.85,0.55], idx);

      const c7=28;
      this.posCube7.set([(Math.random()*2-1)*c7, (Math.random()*2-1)*c7, (Math.random()*2-1)*c7], idx);
    }
  }

  _fillRing(start, count, plane) {
    const R=14, thick=1.2;
    for (let k=0;k<count;k++) {
      const idx=(start+k)*3, t=(k/count)*Math.PI*2, rr=R+(Math.random()-.5)*thick;
      let x=0,y=0,z=0;
      if(plane==='xy'){x=rr*Math.cos(t);y=rr*Math.sin(t);z=(Math.random()-.5);}
      if(plane==='xz'){x=rr*Math.cos(t);z=rr*Math.sin(t);y=(Math.random()-.5);}
      if(plane==='yz'){y=rr*Math.cos(t);z=rr*Math.sin(t);x=(Math.random()-.5);}
      this.posAtom.set([x,y,z], idx);
      this.colAtom.set([0.85+Math.random()*0.15, 0.9+Math.random()*0.10, 1.0], idx);
    }
  }

  _randSphere(r) {
    const ph=Math.acos(Math.random()*2-1), th=Math.random()*Math.PI*2, rr=Math.cbrt(Math.random())*r;
    return {x:rr*Math.sin(ph)*Math.cos(th), y:rr*Math.sin(ph)*Math.sin(th), z:rr*Math.cos(ph)};
  }

  _makeSprite() {
    const cv=document.createElement('canvas'); cv.width=cv.height=32;
    const ctx=cv.getContext('2d');
    const g=ctx.createRadialGradient(16,16,0,16,16,16);
    g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=g; ctx.fillRect(0,0,32,32);
    const t=new THREE.Texture(cv); t.needsUpdate=true; return t;
  }

  _markDirty() {
    this.geom.attributes.position.needsUpdate = true;
    this.geom.attributes.color.needsUpdate    = true;
  }

  explode(strength=1) {
    const kick=strength*26;
    for(let j=0;j<cnt;j++){const idx=j*3;this._pos[idx]+=(Math.random()-.5)*kick;this._pos[idx+1]+=(Math.random()-.5)*kick;this._pos[idx+2]+=(Math.random()-.5)*kick;}
  }

  boom(strength=1) {
    const kick=strength*40;
    for(let j=0;j<cnt;j++){const idx=j*3;this._pos[idx]+=(Math.random()-.5)*kick;this._pos[idx+1]+=(Math.random()-.5)*kick;this._pos[idx+2]+=(Math.random()-.5)*kick;}
  }

  updateIntro(tnow) {
    for(let i=0;i<cnt;i++){
      const idx=i*3, sd=this.seedA[i], wob=Math.sin(tnow*2.6+sd*10)*0.6;
      this._pos[idx]  +=(this.posAtom[idx]  +wob-this._pos[idx])  *0.05;
      this._pos[idx+1]+=(this.posAtom[idx+1]+wob-this._pos[idx+1])*0.05;
      this._pos[idx+2]+=(this.posAtom[idx+2]+wob-this._pos[idx+2])*0.05;
      this._col[idx]  +=(this.colAtom[idx]  -this._col[idx])  *0.12;
      this._col[idx+1]+=(this.colAtom[idx+1]-this._col[idx+1])*0.12;
      this._col[idx+2]+=(this.colAtom[idx+2]-this._col[idx+2])*0.12;
    }
    this._markDirty();
  }

  updateState1(tnow) {
    this.mat.blending=THREE.NormalBlending; this.mat.opacity+=(0.42-this.mat.opacity)*0.06;
    for(let i=0;i<cnt;i++){
      const idx=i*3,sd=this.seedA[i],wob=0.9+sd*1.8;
      const wobX=Math.sin(tnow*2.2+sd*12.7)*0.55*wob;
      const wobY=Math.cos(tnow*1.9+sd*10.1)*0.55*wob;
      const wobZ=Math.sin(tnow*2.6+sd*8.3 )*0.35*wob;
      this._pos[idx]  +=(this.posAtom[idx]  +wobX-this._pos[idx])  *0.08;
      this._pos[idx+1]+=(this.posAtom[idx+1]+wobY-this._pos[idx+1])*0.08;
      this._pos[idx+2]+=(this.posAtom[idx+2]+wobZ-this._pos[idx+2])*0.08;
      this._col[idx]  +=(this.colAtom[idx]  -this._col[idx])  *0.12;
      this._col[idx+1]+=(this.colAtom[idx+1]-this._col[idx+1])*0.12;
      this._col[idx+2]+=(this.colAtom[idx+2]-this._col[idx+2])*0.12;
    }
    this._markDirty();
  }

  updateState2(zoomVal) {
    this.mat.blending=THREE.AdditiveBlending; this.mat.opacity+=(1-this.mat.opacity)*0.06;
    const ratio=Math.min(Math.max(zoomVal,0),1);
    for(let i=0;i<cnt;i++){
      const idx=i*3;
      this._pos[idx]  +=(this.posSp[idx]  -this._pos[idx])  *0.055;
      this._pos[idx+1]+=(this.posSp[idx+1]-this._pos[idx+1])*0.055;
      this._pos[idx+2]+=(this.posSp[idx+2]-this._pos[idx+2])*0.055;
      const r=this.colSpWhite[idx]  *(1-ratio)+this.colSpColor[idx]  *ratio;
      const g=this.colSpWhite[idx+1]*(1-ratio)+this.colSpColor[idx+1]*ratio;
      const b=this.colSpWhite[idx+2]*(1-ratio)+this.colSpColor[idx]  *ratio;
      this._col[idx]  +=(r-this._col[idx])  *0.12;
      this._col[idx+1]+=(g-this._col[idx+1])*0.12;
      this._col[idx+2]+=(b-this._col[idx+2])*0.12;
    }
    this._markDirty();
  }

  updateState3(hbKick, sp=0.055) {
    this.mat.blending=THREE.NormalBlending; this.mat.opacity+=(1-this.mat.opacity)*0.06;
    const pulse=1+0.030*hbKick;
    for(let i=0;i<cnt*3;i++){this._pos[i]+=(this.posE[i]-this._pos[i])*sp; this._col[i]+=(this.colE[i]-this._col[i])*sp;}
    for(let i=0;i<cnt;i++){
      if(this.seedA[i]>0.22) continue;
      const idx=i*3;
      this._pos[idx]*=pulse; this._pos[idx+1]*=pulse; this._pos[idx+2]*=pulse;
    }
    this._markDirty();
  }

  updateState4(zoomVal, tnow) {
    this.mat.blending=THREE.AdditiveBlending; this.mat.opacity+=(1-this.mat.opacity)*0.06;
    const inside=zoomVal>0.6, disperse=Math.pow(zoomVal,1.35);
    const wind=inside?8.0*disperse:0, swirl=inside?0.9*disperse:0;
    for(let i=0;i<cnt;i++){
      const idx=i*3, sd=this.seedA[i];
      const bx=this.posE[idx],by=this.posE[idx+1],bz=this.posE[idx+2];
      if(inside){
        const r=Math.sqrt(bx*bx+by*by+bz*bz)+1e-6;
        const nx=bx/r,ny=by/r,nz=bz/r;
        const t1=tnow*(1.4+sd*1.8),t2=tnow*(1.9+sd*2.3);
        const gX=Math.sin(t1+sd*12)*(.6+sd)*wind, gY=Math.cos(t2+sd*9)*(.6+sd)*wind*.75, gZ=Math.sin(t2+sd*7)*(.6+sd)*wind;
        const ang=tnow*(0.9+sd*1.6)*swirl;
        const sx=bx*Math.cos(ang)-bz*Math.sin(ang), sz=bx*Math.sin(ang)+bz*Math.cos(ang);
        const ex=18*disperse;
        this._pos[idx]  +=(sx+nx*ex+gX-this._pos[idx])  *0.085;
        this._pos[idx+1]+=(by+ny*ex+gY-this._pos[idx+1])*0.085;
        this._pos[idx+2]+=(sz+nz*ex+gZ-this._pos[idx+2])*0.085;
      } else {
        this._pos[idx]  +=(bx-this._pos[idx])  *0.055;
        this._pos[idx+1]+=(by-this._pos[idx+1])*0.055;
        this._pos[idx+2]+=(bz-this._pos[idx+2])*0.055;
      }
      this._col[idx]  +=(this.colE[idx]  -this._col[idx])  *0.08;
      this._col[idx+1]+=(this.colE[idx+1]-this._col[idx+1])*0.08;
      this._col[idx+2]+=(this.colE[idx+2]-this._col[idx+2])*0.08;
    }
    this._markDirty();
  }

  updateState5(fft, mixLeft, mixRight) {
    this.mat.blending=THREE.AdditiveBlending; this.mat.opacity+=(1-this.mat.opacity)*0.06;
    const L=fft?.L??null, R=fft?.R??null, ampRange=70;
    for(let j=0;j<cnt;j++){
      const idx=j*3, side=this.eqSide[j], bin=this.eqBin[j];
      let a=L&&R?Math.pow((side===0?L[bin]:R[bin])/255,0.85):0.2+0.15*Math.sin(j*0.01);
      const mix=side===0?mixLeft:mixRight; a*=0.25+0.75*mix;
      this._pos[idx]  +=(this.posEQ[idx]  -this._pos[idx])  *0.06;
      this._pos[idx+1]+=(a*ampRange        -this._pos[idx+1])*0.10;
      this._pos[idx+2]+=(this.posEQ[idx+2]-this._pos[idx+2])*0.06;
      const tR=side===0?this.col5L[idx]  :this.col5R[idx];
      const tG=side===0?this.col5L[idx+1]:this.col5R[idx+1];
      const tB=side===0?this.col5L[idx+2]:this.col5R[idx+2];
      this._col[idx]  +=(0.95*(1-mix)+tR*mix-this._col[idx])  *0.10;
      this._col[idx+1]+=(0.95*(1-mix)+tG*mix-this._col[idx+1])*0.10;
      this._col[idx+2]+=(0.95*(1-mix)+tB*mix-this._col[idx+2])*0.10;
    }
    this._markDirty();
  }

  updateState6(handsCloseness, tnow) {
    this.mat.blending=THREE.AdditiveBlending; this.mat.opacity+=(1-this.mat.opacity)*0.06;
    const cs=Math.min(Math.max(handsCloseness,0),1), cSlow=Math.pow(cs,1.8);
    const cubeScale=1-0.60*cSlow, morphToSphere=Math.pow(cSlow,1.15), jitter=(1-cs)*22;
    for(let j=0;j<cnt;j++){
      const idx=j*3, sd=this.seedA[j];
      const cx=this.posCube6[idx]*cubeScale, cy=this.posCube6[idx+1]*cubeScale, cz=this.posCube6[idx+2]*cubeScale;
      const sx=this.posSphere6[idx]*(0.85+0.15*cs), sy=this.posSphere6[idx+1]*(0.85+0.15*cs), sz=this.posSphere6[idx+2]*(0.85+0.15*cs);
      const tx=cx*(1-morphToSphere)+sx*morphToSphere+Math.sin(tnow*7+sd*30)*jitter;
      const ty=cy*(1-morphToSphere)+sy*morphToSphere+Math.cos(tnow*8.2+sd*22)*jitter;
      const tz=cz*(1-morphToSphere)+sz*morphToSphere+Math.sin(tnow*6.1+sd*14)*jitter;
      this._pos[idx]  +=(tx-this._pos[idx])  *0.10;
      this._pos[idx+1]+=(ty-this._pos[idx+1])*0.10;
      this._pos[idx+2]+=(tz-this._pos[idx+2])*0.10;
      const noteMix=0.08+0.82*Math.pow(cSlow,2.2), boost=1+0.55*(1-cs);
      const fr=Math.min(1,(this.colRed6[idx]  *(1-noteMix)+this.colNotes6[idx]  *noteMix)*boost);
      const fg=Math.min(1,(this.colRed6[idx+1]*(1-noteMix)+this.colNotes6[idx+1]*noteMix)*boost);
      const fb=Math.min(1,(this.colRed6[idx+2]*(1-noteMix)+this.colNotes6[idx+2]*noteMix)*boost);
      this._col[idx]  +=(fr-this._col[idx])  *0.12;
      this._col[idx+1]+=(fg-this._col[idx+1])*0.12;
      this._col[idx+2]+=(fb-this._col[idx+2])*0.12;
    }
    this._markDirty();
  }

  updateState7(step7T, endShown, endHover, endMouseX, nowMs) {
    this.mat.blending=THREE.AdditiveBlending;
    const tnow=nowMs*0.001, morph=Math.min(Math.max(step7T/8.5,0),1);
    const ease=morph<0.5?2*morph*morph:1-Math.pow(-2*morph+2,2)/2;
    const L=240,R=16.5,turns=2.6,waveA=2.2,waveF=0.65;
    const nStr=Math.floor(cnt/3), nBlue=nStr, nRung=cnt-nStr-nBlue;
    for(let j=0;j<cnt;j++){
      const idx=j*3, sd=this.seedA[j];
      const isGreen=j<nStr, isBlue=!isGreen&&j<nStr+nBlue;
      const jj=isGreen?j:(isBlue?j-nStr:j-nStr-nBlue);
      const denom=isGreen||isBlue?Math.max(1,nStr-1):Math.max(1,nRung-1);
      const u=jj/denom, x=(u-0.5)*L, phase=u*turns*Math.PI*2;
      const wob=waveA*Math.sin(tnow*waveF+u*7+sd*2);
      const angG=phase, angB=phase+Math.PI;
      const yG=(R+0.55*wob)*Math.sin(angG)+0.55*wob, zG=(R+0.55*wob)*Math.cos(angG);
      const yB=(R+0.55*wob)*Math.sin(angB)+0.55*wob, zB=(R+0.55*wob)*Math.cos(angB);
      let ty=0,tz=0;
      if(isGreen){const jig=0.22*Math.sin(tnow*1.1+sd*18+u*6),th=2.2*ease;ty=yG+jig+th*Math.sin(sd*97.1+tnow*0.55);tz=zG+0.35*jig+th*Math.cos(sd*83.7+tnow*0.55);}
      else if(isBlue){const jig=0.22*Math.sin(tnow*1.1+sd*18+u*6),th=2.2*ease;ty=yB+jig+th*Math.sin(sd*97.1+tnow*0.55+1.7);tz=zB+0.35*jig+th*Math.cos(sd*83.7+tnow*0.55+1.7);}
      else{const t=0.08+0.84*((Math.sin(sd*999)+1)*0.5),jig=0.12*Math.sin(tnow*0.9+sd*22+u*10);ty=yG*(1-t)+yB*t+jig;tz=zG*(1-t)+zB*t;}
      const sx=this.posCube7[idx],sy=this.posCube7[idx+1],sz=this.posCube7[idx+2];
      this._pos[idx]  +=((sx*(1-ease)+x*ease) -this._pos[idx])  *0.10;
      this._pos[idx+1]+=((sy*(1-ease)+ty*ease)-this._pos[idx+1])*0.10;
      this._pos[idx+2]+=((sz*(1-ease)+tz*ease)-this._pos[idx+2])*0.10;
      if(endShown&&endHover>0){const front=(endMouseX-0.5)*L,dx=x-front,falloff=Math.exp(-(dx*dx)/(2*2200)),amp=1.15*endHover;this._pos[idx]+=falloff*amp;this._pos[idx+1]+=falloff*amp*0.18;this._pos[idx+2]+=falloff*amp*0.10;}
      const tr=isGreen?0.06:(isBlue?0.10:0.10), tg=isGreen?0.92:(isBlue?0.55:0.72), tb=isGreen?0.55:(isBlue?1.00:0.92);
      this._col[idx]  +=(tr-this._col[idx])  *0.08;
      this._col[idx+1]+=(tg-this._col[idx+1])*0.08;
      this._col[idx+2]+=(tb-this._col[idx+2])*0.08;
    }
    this._markDirty();
  }

  updateState7Await(tnow) {
    this.mat.blending=THREE.AdditiveBlending; this.mat.opacity+=(1-this.mat.opacity)*0.06;
    for(let j=0;j<cnt;j++){
      const idx=j*3;
      this._pos[idx]  +=(this.posCube7[idx]  -this._pos[idx])  *0.08;
      this._pos[idx+1]+=(this.posCube7[idx+1]-this._pos[idx+1])*0.08;
      this._pos[idx+2]+=(this.posCube7[idx+2]-this._pos[idx+2])*0.08;
      this._col[idx]  +=(0.10-this._col[idx])  *0.10;
      this._col[idx+1]+=(0.95-this._col[idx+1])*0.10;
      this._col[idx+2]+=(0.55-this._col[idx+2])*0.10;
    }
    this._markDirty();
  }
}