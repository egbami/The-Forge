import * as THREE from 'three';

const STAR_N = 60;

export class Stars {
  constructor(scene) {
    this._pos = new Float32Array(STAR_N * 3);
    this._vel = new Float32Array(STAR_N * 3);
    for (let i = 0; i < STAR_N; i++) this._reset(i);

    this.geom = new THREE.BufferGeometry()
      .setAttribute('position', new THREE.BufferAttribute(this._pos, 3));

    this.mat = new THREE.PointsMaterial({
      size: 1.2, color: 0xffffff, transparent: true,
      opacity: 0.9, depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.mesh = new THREE.Points(this.geom, this.mat);
    scene.add(this.mesh);
  }

  _reset(i) {
    const idx = i * 3;
    this._pos[idx]   = (Math.random()*2-1)*220;
    this._pos[idx+1] = (Math.random()*2-1)*140;
    this._pos[idx+2] = -80 - Math.random()*200;
    this._vel[idx]   = -40 - Math.random()*80;
    this._vel[idx+1] =  10 + Math.random()*40;
    this._vel[idx+2] = 120 + Math.random()*160;
  }

  update(dt, visible) {
    this.mesh.visible = visible;
    if (!visible) return;
    for (let i = 0; i < STAR_N; i++) {
      const idx = i * 3;
      this._pos[idx]   += this._vel[idx]   * dt;
      this._pos[idx+1] += this._vel[idx+1] * dt;
      this._pos[idx+2] += this._vel[idx+2] * dt;
      if (this._pos[idx] < -320 || this._pos[idx+1] > 240 || this._pos[idx+2] > 220) this._reset(i);
    }
    this.geom.attributes.position.needsUpdate = true;
  }
}