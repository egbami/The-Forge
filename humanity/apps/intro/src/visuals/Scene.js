import * as THREE from 'three';

export class SceneManager {
  constructor() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0xffffff, 0.015);

    this.camera = new THREE.PerspectiveCamera(75, innerWidth/innerHeight, 0.1, 2500);
    this.camera.position.z = 60;

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(innerWidth, innerHeight);
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

    document.getElementById('canvas-container').appendChild(this.renderer.domElement);

    window.addEventListener('resize', () => this._onResize());
  }

  update(targetZ) {
    this.camera.position.z += (targetZ - this.camera.position.z) * 0.06;
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }

  _onResize() {
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(innerWidth, innerHeight);
  }
}