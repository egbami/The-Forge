import './styles/main.css';
import * as THREE from 'three';

import { SceneManager } from './visuals/Scene.js';
import { Particles }    from './visuals/Particles.js';
import { Stars }        from './visuals/Stars.js';
import { AudioEngine }  from './audio/AudioEngine.js';
import { Game }         from './game/Game.js';
import { UI }           from './ui/UI.js';
import { Cursors }      from './ui/Cursors.js';
import { Popin }        from './ui/Popin.js';
import { MouseInput }   from './input/MouseInput.js';
import { CameraInput }  from './input/CameraInput.js';

document.body.classList.add('ready');

// ── Singletons principaux ─────────────────────────────────────────────────────
const sceneMgr  = new SceneManager();
const particles = new Particles(sceneMgr.scene);
const stars     = new Stars(sceneMgr.scene);
const audio     = new AudioEngine();
const popin     = new Popin();
const ui        = new UI(sceneMgr.scene);
const cursors   = new Cursors();
const game      = new Game({ ui, audio });

audio.init(() => game.state);

const mouseInput = new MouseInput({ game, cursors });

// ── Chargement ────────────────────────────────────────────────────────────────
{
  const pBar     = document.getElementById('progress');
  const btnGroup = document.getElementById('btn-group');
  const check    = setInterval(() => {
    if (typeof THREE !== 'undefined') {
      clearInterval(check);
      if(pBar) pBar.style.width = '100%';
      setTimeout(() => { btnGroup?.classList.add('ready'); if(pBar) pBar.style.display='none'; }, 500);
    }
  }, 200);
  const sc = setInterval(() => {
    if (typeof THREE !== 'undefined') { clearInterval(sc); const s=document.getElementById('status-msg'); if(s) s.textContent=''; }
  }, 200);
}

// ── Démarrage ─────────────────────────────────────────────────────────────────
function startGame(mode) {
  game.mode = mode;
  if (!audio.ctx) audio.init(() => game.state);
  audio.resume();
  _hideStartScreen();
  if (mode === 'cam') {
    new CameraInput({ game, cursors, popin, onReady: () => _hardStartVisuals() }).start();
  } else {
    popin.hide(); _hardStartVisuals();
  }
}

function _hideStartScreen() {
  const ss = document.getElementById('start-screen');
  if (!ss) return;
  ss.style.opacity = '0';
  setTimeout(() => { ss.style.display = 'none'; }, 500);
}

let isGameStarted = false, introDone = false, introP = 0;

function _hardStartVisuals() {
  isGameStarted = true; introDone = false; introP = 0; cursors.center();
  audio.start();
}

document.getElementById('btn-cam')  ?.addEventListener('click', () => startGame('cam'));
document.getElementById('btn-mouse')?.addEventListener('click', () => startGame('mouse'));

// ── Skip → landing page ───────────────────────────────────────────────────────
document.getElementById('btn-skip')?.addEventListener('click', () => {
  const ss = document.getElementById('start-screen');
  if (ss) {
    ss.style.opacity = '0';
    setTimeout(() => { ss.style.display = 'none'; }, 400);
  }

  // En dev : port 3001 | En prod : même domaine /landing
  const isDev = window.location.hostname === 'localhost';
  const target = isDev
    ? 'http://localhost:3001'
    : '/landing';

  setTimeout(() => { window.location.href = target; }, 450);
});

// ── Suivi de rotation ─────────────────────────────────────────────────────────
let lastMoveX = 0.5, lastMoveY = 0.5;
const mesh = particles.mesh;

// ── Boucle de rendu ───────────────────────────────────────────────────────────
let lastT = performance.now();

function animate() {
  requestAnimationFrame(animate);
  const nowT = performance.now();
  const dt   = Math.min(0.05, (nowT - lastT) / 1000);
  lastT = nowT;
  const tnow = nowT * 0.001;

  audio.resume();

  // Hover + dwell écran de fin
  game.endHover *= 0.92;
  if (game.endShown) {
    game.endHover  = 1;
    game.endMouseX = cursors.targetLX / innerWidth;
    game.endMouseY = cursors.targetLY / innerHeight;
    if (game.mode === 'cam') cursors.updateEndDwell(dt, game.endMouseX, game.endMouseY, game.endHover);
  }

  cursors.update(game.mode, game.zoomTarget);

  // Rotation souris + tick step-6
  if (game.mode === 'mouse' && isGameStarted) {
    const x=mouseInput.x, y=mouseInput.y;
    if(game.state!==5&&game.state!==6&&game.state!==7){
      const dx=x-lastMoveX, dy=y-lastMoveY;
      const boost=(game.state===1||game.state===2||game.state===4)?1.70:1.0;
      game.rotY+=(-dx)*0.35*boost; game.rotX+=(-dy)*0.35*boost;
    }
    lastMoveX=mouseInput.x; lastMoveY=mouseInput.y;
    if(game.state===6) game._tickStep6Mouse(mouseInput.isDown, dt);
    const zoomHold=(game.state===2&&mouseInput.isDown&&(game.mouse2Phase==='downMove'||game.mouse2Phase==='waitUp'))
                 ||(game.state===4&&mouseInput.isDown&&(game.mouse4Phase==='downMove'||game.mouse4Phase==='waitUp'));
    game.updateZoom(zoomHold);
  }

  game.setCursorPositions(cursors.targetLX, cursors.targetLY, cursors.targetRX, cursors.targetRY);
  game.tickTimer(dt);
  game.tickHeartbeat(dt);
  game.tickStep7(dt);

  if(game._explode>0) particles.explode(game._explode);
  if(game._boom>0)    particles.boom(game._boom);
  game.tickExplosions();

  if (!isGameStarted) { sceneMgr.render(); return; }

  if (!introDone) {
    introP += 0.010;
    if(introP >= 1) { introDone=true; game.enterState(1); }
    particles.updateIntro(tnow);
    sceneMgr.update(38);
    sceneMgr.render();
    return;
  }

  const s    = game.state;
  const dark = (s===1||s===2||s===4||s===5||s===6||s===7);
  particles.mat.blending = s===1 ? THREE.NormalBlending : (dark ? THREE.AdditiveBlending : THREE.NormalBlending);

  ui.showTargets(s===5 && game.mode==='cam' && game.step5Phase==='targets');
  ui.showStep6Ring(s===6 && game.step6Phase==='control');
  stars.update(dt, s===2);

  const tz = {1:38, 2:35-Math.pow(game.zoomVal,1.6)*28, 3:45, 4:game.zoomVal>0.6?12:44, 5:55, 6:48, 7:44}[s] ?? 60;
  const spEnter = (s===3&&game.sinceEnter<0.6) ? 0.14 : 0.055;

  switch(s) {
    case 1:
      particles.updateState1(tnow);
      mesh.rotation.y+=(game.rotY-mesh.rotation.y)*0.06;
      mesh.rotation.x+=(game.rotX-mesh.rotation.x)*0.06;
      break;
    case 2:
      particles.updateState2(game.zoomVal);
      mesh.rotation.y+=(game.rotY-mesh.rotation.y)*0.06;
      mesh.rotation.x+=(game.rotX-mesh.rotation.x)*0.06;
      break;
    case 3:
      particles.updateState3(game.hbKick, spEnter);
      if(!game.autoRotReady) mesh.rotation.y+=(game.rotY-mesh.rotation.y)*0.06;
      else mesh.rotation.y+=game.autoRot;
      mesh.rotation.x+=(game.rotX-mesh.rotation.x)*0.06;
      break;
    case 4:
      particles.updateState4(game.zoomVal, tnow);
      mesh.rotation.y+=(game.rotY-mesh.rotation.y)*0.08;
      mesh.rotation.x+=(game.rotX-mesh.rotation.x)*0.08;
      break;
    case 5:
      particles.updateState5(null, game.mixLeft, game.mixRight);
      mesh.rotation.x+=(0-mesh.rotation.x)*0.08;
      mesh.rotation.y+=0.004;
      break;
    case 6: {
      let contain=game.handsCloseness;
      if(game.mode==='mouse') contain=Math.min(contain,0.72);
      particles.updateState6(contain, tnow);
      ui.setStep6Progress(game.step6Hold);
      mesh.rotation.y+=(0.02*(1-contain)+0.004);
      mesh.rotation.x+=(0-mesh.rotation.x)*0.06;
      break;
    }
    case 7:
      if(game.step7Phase==='await'){
        particles.updateState7Await(tnow);
        mesh.rotation.y+=0.012;
        mesh.rotation.x+=(0-mesh.rotation.x)*0.08;
      } else {
        particles.updateState7(game.step7T, game.endShown, game.endHover, game.endMouseX, nowT);
        particles.mat.size+=(0.34-particles.mat.size)*0.06;
        mesh.rotation.y+=(0-mesh.rotation.y)*0.06;
        mesh.rotation.x+=(0-mesh.rotation.x)*0.06;
      }
      break;
  }

  sceneMgr.update(tz);
  sceneMgr.render();
}

animate();