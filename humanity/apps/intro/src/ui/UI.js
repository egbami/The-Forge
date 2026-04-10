import { CHAPTER_TEXTS } from '../constants.js';

export class UI {
  constructor(scene) {
    this.scene  = scene;
    this.sub    = document.getElementById('ui-sub');
    this.main   = document.getElementById('ui-main');
    this.desc   = document.getElementById('ui-desc');
    this.status = document.getElementById('status-msg');
    this.deck   = document.getElementById('controls-deck');
    this.tgtA   = document.getElementById('tgtA');
    this.tgtB   = document.getElementById('tgtB');
    this.tgt6   = document.getElementById('tgt6');

    this._buildDeck();
    this._setupShareLinks();
    document.getElementById('btn-restart')?.addEventListener('click', () => location.reload());
  }

  _buildDeck() {
    this.deck.innerHTML = [1,2,3,4,5,6,7].map(n =>
      `<div class="control-item" id="c${n}">
         <div class="control-icon"><img src="/img/${n}.svg" alt="${n}" /></div>
       </div>`
    ).join('');
  }

  setStatus(msg) {
    this.status.innerText = msg;
    this.status.classList.remove('pulse');
    void this.status.offsetWidth;
    this.status.classList.add('pulse');
  }

  updateForState(s) {
    const t = CHAPTER_TEXTS[s] ?? {};
    if(this.sub)  this.sub.textContent  = t.sub  ?? '';
    if(this.main) this.main.textContent = t.main ?? '';
    if(this.desc) this.desc.textContent = t.desc ?? '';

    const dark = (s===1||s===2||s===4||s===5||s===6||s===7);
    document.body.classList.toggle('mode-dark', dark);
    document.body.classList.toggle('ui-white',  s===1);
    document.body.classList.toggle('ui-black',  s===3);
    if(this.scene?.fog) this.scene.fog.color.setHex(dark ? 0x191919 : 0xffffff);

    document.querySelectorAll('.control-item').forEach(el => el.classList.remove('active'));
    document.getElementById(`c${s}`)?.classList.add('active');
  }

  setMainText(main, desc) {
    if(this.main) this.main.textContent = main;
    if(this.desc) this.desc.textContent = desc;
  }

  showDeck() { this.deck.classList.remove('hide'); }
  hideDeck() { this.deck.classList.add('hide');    }

  setCircleProgress(p) {
    const v=Math.min(Math.max(p,0),1);
    this.tgtA?.style.setProperty('--p', v);
    this.tgtB?.style.setProperty('--p', v);
  }

  showTargets(visible) {
    document.getElementById('targets')?.classList.toggle('show', visible);
  }

  setStep6Progress(p) {
    this.tgt6?.style.setProperty('--p', Math.min(Math.max(p,0),1));
  }

  showStep6Ring(visible) {
    document.getElementById('step6Ring')?.classList.toggle('show', visible);
  }

  showEndScreen() {
    document.getElementById('end-screen')?.classList.add('show');
    this.hideDeck();
    const ui = document.getElementById('ui-container');
    if(ui) ui.style.opacity = '0';
  }

  hideEndScreen() {
    document.getElementById('end-screen')?.classList.remove('show');
  }

 _setupShareLinks() {
  const set = (id, href) => { const el=document.getElementById(id); if(el) el.href=href; };
  set('share-x',  'https://x.com/home');
  set('share-fb', 'https://www.facebook.com/profile.php?id=100091467061030');
  set('share-li', 'https://www.linkedin.com/in/caleb-messohounsounou-2376743b1/');
  set('share-wa', 'https://web.whatsapp.com/');
}
  }
