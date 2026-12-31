
'use strict';
(() => {
const MONDES = window.Asc && window.Asc.sons || ['fosse', 'rivage', 'defile', 'stade', 'elysees', 'voute', 'cratere', 'olympe'];
const MARGE = .1, DUREE = { m: 24, a: 16 };
const NM = window.Asc && window.Asc.fem ? [1.3, 1.2, 1.1, 1, 1, 1.15, .9, .8] : [1.5, 1.35, 1, .95, 1, .95, .85, .9], NA = window.Asc && window.Asc.fem ? [.8, .8, .8, .7, .8, .8, .75, .75] : [.95, .95, .62, .7, .9, .8, .62, .75];
const AC = window.AudioContext || window.webkitAudioContext, OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
const A = window.Asc;
let ctx = null, maitre = null, sortie = null, oui = false, T0 = 0, tab = {};
const tampons = new Map(), voies = new Map(), bandes = new Set();
const lit = () => { try { return localStorage.getItem('asc-son'); } catch (e) { return null; } }, ecrit = v => { try { localStorage.setItem('asc-son', v); } catch (e) {  } };
let atelier = null;
function charge(n) {
  if (!tampons.has(n)) { atelier = atelier || new OC(2, 1, 44100); tampons.set(n, fetch(A.son && A.son(n) || A.base + 's/' + n + '.mp3').then(r => { if (!r.ok) throw new Error(n); return r.arrayBuffer(); }).then(b => new Promise((ok, ko) => { const p = atelier.decodeAudioData(b, ok, ko); if (p && p.catch) p.catch(ko); })).catch(() => { tampons.delete(n); return null; })); }
  return tampons.get(n);
}
const monte = (g, v, d) => { const t = ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(v, t + d); };
function demarre() {
  if (!AC || !OC) return false;
  if (!ctx) {
    ctx = A.ctx && A.ctx() || new AC(); const c = ctx.createDynamicsCompressor(); c.threshold.value = -9; c.ratio.value = 6; c.attack.value = .004; c.release.value = .22;
    maitre = ctx.createGain(); maitre.gain.value = 1; maitre.connect(c); sortie = ctx.createGain(); sortie.gain.value = .78; c.connect(sortie); sortie.connect(ctx.destination); T0 = ctx.currentTime;
  }
  if (ctx.state !== 'running') { const p = ctx.resume(); if (p && p.catch) p.catch(() => {}); }
  return true;
}
async function voie(n, v) {
  const e = { g: null, v, src: null }; voies.set(n, e); const b = await charge(n); if (!b || !ctx || voies.get(n) !== e) return;
  const L = DUREE[n[0]], s = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = MARGE; s.loopEnd = MARGE + L; e.g = ctx.createGain(); e.g.gain.value = 0; s.connect(e.g); e.g.connect(maitre); const t = ctx.currentTime + .03; s.start(t, MARGE + ((t - T0) % L + L) % L); e.src = s; monte(e.g.gain, e.v, .9);
}
function regle(t, d) {
  tab = t; if (!ctx || !oui) return;
  for (const n in t) { const e = voies.get(n), v = t[n]; if (!e) { if (v > .01) voie(n, v); } else if (Math.abs(e.v - v) > .008) { e.v = v; if (e.g) monte(e.g.gain, v, d || .25); } }
  voies.forEach((e, n) => { if (!(n in t) || t[n] <= .01) { voies.delete(n); if (e.g) { monte(e.g.gain, 0, d || .9); e.src.stop(ctx.currentTime + (d || .9) + .05); } } });
}
async function coup(n, v, retard, vit, depuis) {
  if (!oui || !ctx) return; const b = await charge(n); if (!b || !oui) return; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.playbackRate.value = vit || 1; g.gain.value = v; s.connect(g); g.connect(maitre); s.start(ctx.currentTime + (retard || 0), depuis || 0); bandes.add(g); s.onended = () => bandes.delete(g);
}
async function bande(n, v) {
  const b = oui && ctx ? await charge(n) : null; if (!b) return null; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; g.gain.value = v || 1; s.connect(g); g.connect(maitre); const t0 = ctx.currentTime + .05; s.start(t0); T0 = t0;
  return { t: () => ctx.currentTime - t0, vif: () => oui && ctx.state === 'running', fin: d => { monte(g.gain, 0, d || .6); s.stop(ctx.currentTime + (d || .6) + .05); } };
}
function place(p, k, d) {
  p = Math.max(0, Math.min(7, p)); k = k === undefined ? 1 : k; const t = {}; MONDES.forEach((w, i) => { const x = Math.max(0, 1 - Math.abs(p - i)); if (x <= 0) return; const e = Math.sin(x * Math.PI / 2); t['m-' + w] = e * NM[i] * k; t['a-' + w] = x * x * NA[i] * k; }); regle(t, d);
}
function prepare(i) {
  const v = [i, i + 1, i - 1].filter(j => j >= 0 && j < 8), g = new Set(); v.forEach(j => { g.add('m-' + MONDES[j]); g.add('a-' + MONDES[j]); });
  [...tampons.keys()].forEach(n => { if (/^[ma]-/.test(n) && !g.has(n) && !voies.has(n)) tampons.delete(n); }); return [...g].reduce((q, n) => q.then(() => charge(n)), Promise.resolve());
}
function silence(d) { regle({}, d || .6); }
function met(v) { oui = v; if (!A.app) ecrit(v ? 'oui' : 'non'); if (v) { if (!demarre()) { oui = false; return false; } monte(maitre.gain, 1, .15); const t = tab; voies.clear(); regle(t); } else if (ctx) { monte(maitre.gain, 0, .15); voies.forEach(e => { if (e.src) e.src.stop(ctx.currentTime + .2); }); voies.clear(); } return oui; }
let coupe = false; document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) { if (oui) { coupe = true; ctx.suspend(); } } else if (coupe) { coupe = false; ctx.resume(); } });
function vide() { if (!oui) tampons.clear(); }
window.Son = { charge, met, vide, coup, bande, place, prepare, regle, silence, get oui() { return oui; }, get ctx() { return ctx; }, get maitre() { return maitre; }, get sortie() { return sortie; }, voulu: () => lit() !== 'non', possible: !!(AC && OC), MONDES };
})();
