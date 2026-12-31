
'use strict';
(() => {
const A = window.Asc, $ = s => A.racine.querySelector(s), scene = A.scene, son = $('#son'), feuille = $('#feuille'), calme = Vue.calme, mode = () => scene.dataset.mode;
const attend = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]);
const icone = () => { const o = Son.oui; son.setAttribute('aria-pressed', o); son.setAttribute('aria-label', o ? 'Couper le son' : 'Mettre le son'); };
const bruits = () => (A.fem ? ['divine'] : ['tonnerre1', 'tonnerre2', 'tonnerre3', 'divin', 'divine', 'explosion']).reduce((q, n) => q.then(() => Son.charge(n)), Promise.resolve());
son.addEventListener('click', () => {
  Son.met(!Son.oui); icone(); if (A.surSon) A.surSon(Son.oui); Cine.muet(!Son.oui); if (!Son.oui) return;
  const m = mode(), p = Math.min(7, Monde.place()); if (m === 'repos' || m === 'demo') Vue.ambiance(); if (m === 'monde') { Son.place(p, 1, .4); Son.prepare(Math.round(p)); }
});
$('#toute').addEventListener('click', () => Vue.toute()); $('#retour').addEventListener('click', () => Vue.retour(Monde.place()));
A.racine.addEventListener('click', e => {
  const a = e.target.closest('[data-monde]'), b = e.target.closest('[data-cine]'), d = e.target.closest('[data-court]');
  if (a) { Vue.versMonde(+a.dataset.monde); if (!A.app) setTimeout(() => Cine.prepare(Cine.ORDRE[+a.dataset.monde]), 900); } else if (b) Cine.joue(b.dataset.cine); else if (d) Cine.court(+d.dataset.court);
});
let dernier = ''; Vue.surEtage(i => { const n = Cine.ORDRE[Math.max(1, i)], b = $('#bpas'); if (n === dernier) return; dernier = n; b.dataset.cine = n; b.innerHTML = 'Passage<br>en ' + Monde.noms[Math.max(1, i)]; });
$('#vrai').addEventListener('click', () => feuille.showModal()); $('#fermer').addEventListener('click', () => feuille.close()); feuille.addEventListener('click', e => { if (e.target === feuille) feuille.close(); });
if (A.app) {
  const hote = A.hote, vue = $('#vue'), quitte = $('#quitte'); let ouverte = false, z = 0, zs = 0;
  const montre = () => { clearTimeout(z); clearTimeout(zs); hote.hidden = false; scene.classList.remove('part', 'seul'); scene.classList.add('pret'); scene.style.clipPath = ''; ouverte = true; Son.met(!!A.veutSon()); icone(); };
  const ouvre = o => {
    if (ouverte) return; const c = o && o.cadre; montre(); vue.classList.remove('cachee');
    const pose = c && !calme && Math.abs(c.width - vue.clientWidth) < 2; if (!pose) { Vue.entre(); quitte.focus({ preventScroll: true }); } else {
      const H = scene.clientHeight, W = scene.clientWidth, r = [Math.max(0, c.top), Math.max(0, W - c.right), Math.max(0, H - c.bottom), Math.max(0, c.left)].map(x => x.toFixed(1) + 'px').join(' ');
      scene.style.transition = 'none'; scene.style.clipPath = `inset(${r})`; Vue.entre(o.y, c.top + c.height / 2); void scene.offsetWidth; scene.style.transition = ''; scene.style.clipPath = 'inset(0px 0px 0px 0px)'; z = setTimeout(() => { scene.style.clipPath = ''; }, 700); quitte.focus({ preventScroll: true });
    }
    setTimeout(() => { if (ouverte && Son.oui) { Son.charge('x-toute'); bruits(); } }, 1500);
  };
  const ferme = () => {
    if (!ouverte) return; ouverte = false; clearTimeout(z); if (feuille.open) feuille.close(); Cine.coupe(); Vue.stop(); Monde.ferme(); Son.silence(.35); scene.classList.add('part'); scene.dataset.mode = 'ferme';
    z = setTimeout(() => { hote.hidden = true; }, calme ? 0 : 280); zs = setTimeout(() => { Son.met(false); Son.vide(); }, 600); if (A.quitte) A.quitte();
  };
  const passage = (de, vers, o) => {
    montre(); vue.classList.add('cachee'); scene.classList.add('seul'); const n = Cine.ORDRE[Math.floor(vers / 3)], suite = f => () => { ferme(); if (f) f(); }, q = Object.assign({}, o, { a: de, b: vers, apres: suite(o.apres), rate: suite(o.rate) });
    Math.floor(vers / 3) > Math.floor(de / 3) ? Cine.joue(n, q) : Cine.court(vers, q);
  };
  const echap = () => { if (!ouverte) return false; if (feuille.open) return true; if (Cine.vif) Cine.pret ? Cine.fin() : Cine.passe(); else if (mode() === 'monde') Vue.retour(Monde.place()); else if (mode() === 'plan') Vue.halte(); else if (mode() !== 'entre') ferme(); return true; };
  const recule = () => { if (!ouverte) return; if (feuille.open) feuille.close(); else if (Cine.vif) Cine.fin(); else if (mode() === 'monde') Vue.retour(Monde.place()); else if (mode() === 'plan') Vue.halte(); else ferme(); };
  quitte.addEventListener('click', ferme);
  window.Ascension = { ouvre, ferme, passage, echap, recule, prevoit: Cine.prevoit, camp: t => { Object.assign(A, t); $('#camptxt').textContent = A.note; Vue.camp(A.camp); Monde.camp(A.camp); }, get ouverte() { return ouverte; } };
} else {
  const avance = () => { if (Son.possible) Son.charge('x-ouverture').then(() => Son.prepare(2)).then(() => Son.charge('x-toute')); }; let parti = false;
  const entre = async avec => {
    if (parti) return; parti = true; if (avec) Son.met(true); icone(); const b = avec ? $('#avec') : $('#sans'), mot = b.textContent, z = setTimeout(() => { b.textContent = 'Un instant'; }, 250);
    await attend(Vue.trajet, 6000); clearTimeout(z); await Vue.ouverture(); b.textContent = mot; Cine.prepare('champion'); setTimeout(() => { Monde.amorce(); bruits(); }, 1500);
  };
  $('#avec').addEventListener('click', () => entre(true)); $('#sans').addEventListener('click', () => entre(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && mode() === 'monde' && !feuille.open) Vue.retour(Monde.place()); });
  const debut = () => { scene.classList.add('pret'); if (calme) Vue.fixe(); else Vue.reveille(); setTimeout(avance, 300); };
  icone(); attend(Vue.pret, 5000).then(debut, debut);
}
})();
