
'use strict';
(() => {
const A = window.Asc, $ = s => A.racine.querySelector(s), scene = A.scene, { charge } = window.Insignes, Passage = A.Passage || window.Insignes.Passage, PLAN = A.plans || window.Insignes.PLAN, calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
const plan = n => PLAN[n] || PLAN.monde;
const P = {
  humain: { ombre: '#5E7378', y: .57, t: .42, cote: 'haut', monde: 0, im: 'fosse', vers: 'Humain I', lieu: 'La Fosse, −10 935 m' },
  initie: { ombre: '#8E8F8C', a: 2, b: 3, y: .2406, t: .34, ya: .335, ta: .40, cote: 'bas', sol: 2, fin: 18, monde: 1, im: 'port', film: 'port', de: 'Humain III', vers: 'Initié I', lieu: 'Le Rivage, 0 m', mot: "L'air, enfin.", suit: [[10.2, .374, .490], [10.6, .369, .500], [11, .363, .500], [11.4, .353, .500], [11.8, .339, .500], [12, .334, .500]], feu: [.5401, .608, .15] },
  guerrier: { ombre: '#8D9190', a: 5, b: 6, y: .346, t: .56, ya: .2406, ta: .34, cote: 'bas', sol: 1, fin: 18, monde: 2, im: 'phalange', film: 'phalange', de: 'Initié III', vers: 'Guerrier I', lieu: 'Le Défilé, 1 770 m', mot: "Ils ont levé leurs boucliers pour toi.", sous: .25, feu: [.5427, .5874, .15] },
  champion: { ombre: '#B09A78', a: 8, b: 9, y: .2135, t: .40, ya: .346, ta: .56, cote: 'bas', sol: 1, fin: 18, monde: 3, im: 'arene', film: 'arene', de: 'Guerrier III', vers: 'Champion I', lieu: 'Le Stade, 3 540 m', mot: "L'orage est resté en dessous.", suit: [[10.2, .289, .545], [10.6, .331, .515], [11, .391, .493], [11.4, .435, .493], [11.8, .463, .498], [12, .477, .5]], feu: [.5384, .5942, .15] },
  heros: { ombre: '#C79A50', a: 11, b: 12, y: .315, t: .52, ya: .2135, ta: .40, cote: 'bas', sol: 1, fin: 18, monde: 4, im: 'bles', film: 'bles', de: 'Champion III', vers: 'Héros I', lieu: 'Les Champs Élysées, 5 310 m', mot: "Aucune tempête ne monte jusqu'ici.", suit: [[10.2, .412, .500], [10.6, .420, .500], [11, .455, .500], [11.4, .480, .500], [11.8, .491, .500], [12, .498, .500]], feu: [.5431, .6029, .15] },
  demidieu: { ombre: '#7F8C98', a: 14, b: 15, y: .333, t: .44, ya: .315, ta: .52, cote: 'bas', sol: 2, fin: 18, monde: 5, im: 'nef', film: 'nef', de: 'Héros III', vers: 'Demi-dieu I', lieu: 'La Voûte étoilée, 7 080 m', mot: "Deux étoiles gardent le passage.", suit: [[10.2, .507, .500], [10.6, .500, .500], [11, .491, .500], [11.4, .487, .500], [11.8, .488, .500], [12, .497, .500]], feu: [.5431, .5995, .15] },
  titan: { ombre: '#A8683A', a: 17, b: 18, y: .36, t: .56, ya: .333, ta: .44, cote: 'haut', fin: 18, monde: 6, im: 'cratere', film: 'fosse', de: 'Demi-dieu III', vers: 'Titan I', lieu: 'Le Cratère, 8 849 m', mot: "Les chaînes ont cédé." },
  dieu: { a: 20, b: 21, y: .205, t: .52, cote: 'bas', fin: 19.5, monde: 7, im: 'assemblee', film: 'olympe', de: 'Titan III', vers: 'Dieu I', lieu: "L'Olympe", mot: "Ils t'attendaient.", suit: [[11.5, .235, .37], [12.2, .245, .36], [12.6, .272, .36], [12.9, .283, .355], [13.2, .277, .35], [13.5, .27, .34]], feu: [.5633, .5, .15] }
}, ORDRE = ['', 'initie', 'guerrier', 'champion', 'heros', 'demidieu', 'titan', 'dieu'], NOMS = ['humain', ...ORDRE.slice(1)], PAL = ['I', 'II', 'III'],
  RG = A.rangs || ['Humain', 'Initié', 'Guerrier', 'Champion', 'Héros', 'Demi-dieu', 'Titan', 'Dieu'], nomG = g => RG[Math.floor(g / 3)] + ' ' + PAL[g % 3];
if (A.cine) for (const k in A.cine) P[k] = A.cine[k];
const COUPS = A.coups || [1.68, 1.45, 1.26, 1.2, 1.17, 1.67, 1.25, 2.01], motif = r => A.app ? 'palier-' + NOMS[r] : 'palier', frappeA = r => A.app ? COUPS[r] : 1.2;
function sonne(r, impact, deja) { const e = frappeA(r) - impact + (deja || 0); Son.coup(motif(r), .9, Math.max(0, -e), 1, Math.max(0, e)); }
const boite = $('#cine'), toile = $('#ct'), ctx = toile.getContext('2d'), titre = $('#cti'), choix = $('#cch'), faits = $('#cfa'), films = {}, vues = {}, paires = {}, garde = [];
let vif = 0, id = 0, h = 0, av = 0, courant = null, Q = null, bref = 0, tb = 0, pas = null, gel = 0, o = {}, vibre = 0, saut = 0, net = Math.min(devicePixelRatio || 1, 2), lent = 0, vus = 0, avant = null;
const image = s => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ko(new Error(s)); i.src = s; }), mondeDe = q => [A.base + 'a/' + q.im + '.webp', A.base + 'a/' + q.im + '-feu.webp'];
function prepare(n, a, b) {
  if (!P[n] || !P[n].fin) return null; const k = garde.indexOf(n); if (k >= 0) garde.splice(k, 1); garde.push(n); while (garde.length > 2) { const v = garde[0] === courant ? garde.splice(1, 1)[0] : garde.shift(); if (films[v]) { films[v].pause(); films[v].removeAttribute('src'); films[v].load(); delete films[v]; } delete vues[v]; }
  if (!films[n] && !calme) { const v = document.createElement('video'); v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.src = A.base + 'c/' + (P[n].film || n) + '.mp4'; films[n] = v; v.load(); }
  const p = [a === undefined ? P[n].a : a, b === undefined ? P[n].b : b]; if (vues[n] && paires[n] !== p.join()) delete vues[n]; paires[n] = p.join();
  if (!vues[n]) { const v = vues[n] = Promise.all(p.map(g => charge(g, true))); v.catch(() => { if (vues[n] === v) delete vues[n]; }); } return vues[n];
}
const oublie = n => { if (!films[n] || films[n].error || films[n].readyState < 2) { delete films[n]; delete vues[n]; const k = garde.indexOf(n); if (k >= 0) garde.splice(k, 1); } };
function prevoit(a, b, tout) {
  const r = Math.floor(b / 3), q = P[NOMS[r]], rien = () => {}, rang = r > Math.floor(a / 3); if (rang && tout) { prepare(NOMS[r], a, b).catch(rien); return; }
  charge(a, true).catch(rien); charge(b, true).catch(rien); if (!rang) { mondeDe(q).forEach(s => image(s).catch(rien)); if (Son.oui) Son.charge(motif(r)); }
}
const pretV = v => new Promise(ok => { if (v.readyState >= 3) return ok(true); let f = x => { f = () => {}; ok(x); }; v.addEventListener('canplay', () => f(true), { once: true }); v.addEventListener('error', () => f(false), { once: true }); setTimeout(() => f(v.readyState >= 2), A.app ? 6000 : 9000); });
function cadre(q, l0, h0) {
  const W = boite.clientWidth, H = boite.clientHeight, l = (h0 || 1440) * Math.max((W + 26) / (l0 || 720), (H + 26) / (h0 || 1440));
  const S = Math.min(W * q.t, H * .32), Sa = q.ya ? Math.min(W * q.ta, H * .32) : S, haut = q.cote === 'haut' ? (H - l) * .62 : Math.min(0, Math.max((H - l) * .62, S * .40 + 14 - q.y * l)), cy = q.cote === 'haut' ? Math.max(haut + q.y * l, 182 + S * .40) : haut + q.y * l; return { W, H, l, d: net, haut, cy, S, Sa, cya: q.ya ? Math.max(haut + q.ya * l, Sa * .40 + 14) : cy };
}
const suis = t => { if (!pas || !pas.film) return; const s = Q && Q.suit, p = plan(courant), v = Math.max(0, Math.min(1, (t - p.eclat - .3) / 1.2)); pas.glisse(v * v * (3 - 2 * v)); if (!s || (pas.la0 && t < p.eclat + 1.5)) return; let y = pas.y0, x = pas.W / 2; if (t < p.impact && t > s[0][0] - 1) { let i = 0; while (i < s.length - 2 && t > s[i + 1][0]) i++; const [a, b] = [s[i], s[i + 1]], u = Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))), m = j => a[j] + (b[j] - a[j]) * u; y = pas.haut + m(1) * pas.l; x += (m(2) - .5) * pas.l / 2; } pas.cx = x; pas.cy = y; };
const dims = c => { toile.width = Math.round(c.W * c.d); toile.height = Math.round(c.H * c.d); };
function ancien() { const q = Q; faits.className = ''; titre.style.cssText = ''; titre.innerHTML = `<p class="de">${q.de}</p>`; if (q.cote === 'bas') { const c = cadre(q); titre.style.cssText = `top:${Math.round(c.cya + c.Sa * (.5 + (q.sous || 0)))}px;bottom:auto`; } }
function patiente(q, g) { enleve(); const c = cadre(q); avant = new Image(); avant.className = 'avant'; avant.alt = ''; avant.src = window.Insignes.dossier() + window.Insignes.nomDe(g) + (A.app ? '-m' : '') + '.webp'; avant.style.cssText = `width:${c.Sa}px;height:${c.Sa}px;left:${(c.W - c.Sa) / 2}px;top:${c.cya - c.Sa / 2}px`; boite.prepend(avant); }
function enleve() { if (avant) avant.remove(); avant = null; }
async function monte(n) {
  const [X, B] = await vues[n], q = Q, ok = !calme && films[n].readyState >= 2;  if (!ok) delete q.ya; const c = cadre(q); dims(c);
  pas = new Passage(ctx, X, B, c.W, c.H, c.d, { plan: plan(n), clair: true, ombre: q.ombre, film: ok ? films[n] : null, cy: c.cy, S: c.S, cya: q.ya ? c.cya : 0, Sa: c.Sa, cote: q.cote, sol: q.sol }); pas.haut = c.haut; pas.la = true; pas.l = c.l; pas.y0 = c.cy;
  if (!ok) { const p = pas, [f, l] = await Promise.all([image(mondeDe(q)[0]), image(mondeDe(q)[1]).catch(() => null)]); peintMonde(p, q, f, l, c); }
  return ok;
}
function peintMonde(p, q, f, l, { W, H, haut: Y }) {
  if (A.peintMonde) { A.peintMonde(p, q, f, l, { W, H, haut: Y }, ctx); return; }
  const e0 = Math.max((W + 26) / f.width, (H + 26) / f.height), L = f.width * e0, h0 = f.height * e0, X = (W - L) / 2, I = p.p.impact, [ux, uy, us] = q.feu || [.5, .739, 0], fx = X + ux * L, fy = Y + uy * h0; p.img = f;
  p.decorClair = t => {
    const ti = t - I, z = 1 + .055 * Math.min(1, t / 7) + .03 * Math.exp(-Math.abs(ti) * 3), x = X + .5 * L * (1 - z), y = Y + .739 * h0 * (1 - z), px = x + ux * L * z, py = y + uy * h0 * z, v = .88 + .12 * Math.sin(t * 9.1) * Math.sin(t * 5.3 + 1), m = t < I ? (t / I) ** 2 : 0, k = ti > 0 ? Math.exp(-ti * 1.5) : m; ctx.globalAlpha = 1; ctx.drawImage(f, x, y, L * z, h0 * z);
    if (l) { ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = Math.min(1, .78 * v + .22 * k); ctx.drawImage(l, x, y, L * z, h0 * z); if (k > .02) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = k * .75; ctx.drawImage(l, x, y, L * z, h0 * z); } }
    ctx.globalCompositeOperation = 'source-over'; const F = Monde.forme(q.monde); Monde.flambe(ctx, px, py, L / 412, t, (us || F.s) * (.96 + .06 * Math.sin(t * 3.1)) * (1 + .75 * Math.max(0, m) + (ti > 0 ? .9 * Math.exp(-ti * 1.9) : 0)), F.c, 1);
    if (t < I + .15) for (let j = 0; j < 22; j++) { const u = (t - I * .35) / (I * .65) - j * .022; if (u < 0 || u > 1) continue; const e = u * u * (1.4 - .4 * u); ctx.globalCompositeOperation = 'lighter'; p.boule('#FF9A3C', fx + (W / 2 - fx) * e + Math.sin(u * 7 + j) * 5 * (1 - u), fy + (p.cy - fy) * e, (16 - j * .5) * (.6 + .6 * u), .5 * (1 - j / 22)); } ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = q.ombre ? .85 : .55; if (q.ombre) ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(p.omb, -20, -20, W + 40, H + 40); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = .85 * Math.min(1, Math.max(0, ti / .8)); ctx.drawImage(p.bas, -20, 0, W + 40, H + 14); ctx.globalAlpha = 1;
  };
}
function ouvre(cote, silence) { scene.dataset.mode = 'cine'; boite.className = 'la noir ' + cote; titre.innerHTML = ''; titre.className = faits.className = ''; delete titre.dataset.n; choix.hidden = true; vibre = 0; saut = 0; lent = 0; vus = 0; net = Math.min(devicePixelRatio || 1, 2); Vue.stop(); Monde.ferme(); Son.silence(silence); }
async function joue(n, opts) {
  o = opts || {}; const moi = ++id; pas = null; courant = n; vif = 1; bref = 0; Q = { ...P[n] }; if (o.a !== undefined) { Q.a = o.a; Q.de = nomG(o.a); } if (o.b !== undefined) { Q.b = o.b; Q.vers = nomG(o.b); }
  ouvre(Q.cote + (Q.sol ? ' sol' : '') + (Q.sol > 1 ? ' nuit' : ''), .5); ancien(); if (A.app) patiente(Q, Q.a); prepare(n, Q.a, Q.b); const v = films[n]; await Promise.all([v && pretV(v), vues[n].catch(() => null), new Promise(r => setTimeout(r, 320))]); if (moi !== id) return;
  let film; try { film = await monte(n); } catch (e) { if (moi === id) { oublie(n); const f = o.rate; o.rate = null; ferme(); if (f) f(); else suite(); } return; } if (moi !== id) return;
  if (calme) { boite.classList.remove('noir'); enleve(); pas.dessine(plan(n).fin + 1); nomme(); propose(); return; }
  await lance(0); if (moi !== id) return; boite.classList.remove('noir'); setTimeout(enleve, 420); if (!film) { oublie(n); if (Son.oui) sonne(P[n].monde, plan(n).impact); } requestAnimationFrame(boucle);
}
async function lance(t) {
  const v = films[courant]; av = t; h = performance.now() - t * 1000; choix.hidden = true; if (t < 1) ancien(); else titre.innerHTML = ''; titre.className = faits.className = ''; if (!v || v.readyState < 1) return; v.muted = !Son.oui; try { v.currentTime = t; await v.play(); } catch (e) { v.muted = true; try { await v.play(); } catch (f) {  } } h = performance.now() - t * 1000;
}
function heure() { const v = films[courant]; let t = (performance.now() - h) / 1000; if (v && !v.paused && !v.ended && v.readyState > 2) { const e = v.currentTime - t; if (Math.abs(e) > .18) { h -= e * 1000; t += e; } else { h -= e * 60; t += e * .06; } } if (t < av && av - t < .4) t = av; av = t; return t; }
const ligne = (c, x) => { const e = document.createElement(c === 'h2' ? c : 'p'); e.className = c === 'h2' ? (x.length > 10 ? 'long' : '') : c; e.textContent = x; return e; };
function nomme() {
  const q = bref || Q, bas = q.cote === 'bas'; if (titre.dataset.n === q.vers && titre.classList.contains('la')) return; titre.dataset.n = q.vers; titre.style.cssText = '';
  titre.replaceChildren(...[o.tete && ligne('tete', o.tete), ligne('h2', q.vers), ligne('lieu', q.lieu), q.mot && !(q.sol && o.mot) && ligne('mot', q.mot), bas && o.mot && ligne('faits', o.mot)].filter(Boolean)); faits.textContent = bas ? '' : o.mot || ''; void titre.offsetWidth; titre.className = 'la'; faits.className = faits.textContent ? 'la' : '';
}
function propose() { choix.hidden = false; if (A.app) $('#cco').focus({ preventScroll: true }); }
let der = 0; function suit(ms, t, impact) { const dt = ms - der; der = ms; if (++vus > 12) { lent = lent * .9 + (dt > 30 ? .1 : 0); if (lent > .55 && net > 1) { net = Math.max(1, net * .72); pas.dpr = net; dims({ W: boite.clientWidth, H: boite.clientHeight, d: net }); lent = 0; vus = 0; } } if (!vibre && t >= impact) { vibre = 1; if (A.vibre && !saut) A.vibre(!bref); } }
function boucle(ms) {
  if (!vif || bref || gel) return; requestAnimationFrame(boucle); if (document.hidden || !pas) return; const t = heure(), p = plan(courant); suit(ms, t, p.impact); suis(t); pas.dessine(t);
  if (t > 1.9 && t < p.impact && titre.firstChild) titre.className = 'part'; if (t >= p.titre) nomme(); if (t >= p.fin && choix.hidden) propose();
}
function ferme() { id++; vif = 0; const v = courant && films[courant]; if (v) v.pause(); enleve(); boite.className = ''; titre.innerHTML = ''; titre.className = faits.className = ''; titre.style.cssText = ''; delete titre.dataset.n; choix.hidden = true; pas = null; }
function suite() { const b = bref, n = courant, f = o.apres; bref = 0; courant = null; o = {}; Son.silence(.6); if (f) f(); else if (b) { scene.dataset.mode = 'monde'; Monde.ouvre(b.monde); } else Vue.apresPassage(P[n].monde); }
function fin() { ferme(); suite(); }
function passe() {
  if (!vif || calme) return; if (bref) { if (pas) saut = 1; return; } if (!pas) return;
  const I = plan(courant).impact; if (av < I - .6) { const v = films[courant]; if (!v || !v.seekable.length) { h -= (I - .35 - av) * 1000; return; } if (v.seekable.end(0) > I) lance(I - .35); } else if (av > I + .8) { nomme(); propose(); }
}
$('#cco').addEventListener('click', e => { e.stopPropagation(); fin(); }); $('#cre').addEventListener('click', e => { e.stopPropagation(); titre.className = ''; if (bref) { delete titre.dataset.n; court(bref.b, o); } else if (films[courant]) { delete titre.dataset.n; vibre = 0; lance(0); } else joue(courant, o); });
boite.addEventListener('click', e => { if (!e.target.closest('button')) passe(); });
addEventListener('resize', () => { if (!vif) return; if (bref) { if (pas && !choix.hidden) court(bref.b, Object.assign({ fini: 1 }, o)); return; } if (courant && pas) monte(courant).then(() => { if (calme && pas) pas.dessine(plan(courant).fin + 1); }).catch(() => {}); });
document.addEventListener('visibilitychange', () => { if (!courant || !films[courant]) return; const v = films[courant]; if (document.hidden) v.pause(); else if (vif && av < P[courant].fin && !calme) { h = performance.now() - av * 1000; const p = v.play(); if (p && p.catch) p.catch(() => {}); } });
async function court(b, opts) {
  o = opts || {}; const r = Math.floor(b / 3), q = { ...P[NOMS[r]], ya: 0 }, de = o.a === undefined ? b - 1 : o.a, moi = ++id; pas = null; tb = 0; bref = { ...q, a: de, b, vers: nomG(b), mot: '' }; courant = null; vif = 1; ouvre(q.cote + (q.sol ? ' sol' : '') + (q.sol > 1 ? ' nuit' : ''), .8); if (A.app && !o.fini) patiente(q, de);
  let X, B, f, l; try { [X, B, f, l] = await Promise.all([charge(de, true), charge(b, true), image(mondeDe(q)[0]), image(mondeDe(q)[1]).catch(() => null), Son.oui && !o.fini ? Promise.race([Son.charge(motif(r)), new Promise(z => setTimeout(z, 1200))]) : 0]); } catch (e) { if (moi === id) { const g = o.rate; o.rate = null; ferme(); if (g) g(); else suite(); } return; } if (moi !== id) return;
  const c = cadre(q, f.width, f.height); dims(c); pas = new Passage(ctx, X, B, c.W, c.H, c.d, { clair: true, ombre: q.ombre, cy: c.cy, S: c.S, cote: q.cote, sol: q.sol }); pas.la = !!avant; peintMonde(pas, q, f, l, c);
  boite.classList.remove('noir'); setTimeout(enleve, 420); if (calme || o.fini) { enleve(); pas.dessine(PLAN.palier.fin + (o.fini ? 1 : 0)); nomme(); propose(); return; } if (Son.oui) sonne(r, PLAN.palier.impact); let t0 = performance.now();
  requestAnimationFrame(function f2(ms) { if (moi !== id || !vif || gel) return; requestAnimationFrame(f2); if (document.hidden) return; let t = (ms - t0) / 1000; if (saut === 1) { saut = 2; vibre = 1; if (t < PLAN.palier.fin) { t0 -= (PLAN.palier.fin - t) * 1000; t = PLAN.palier.fin; } } tb = t; suit(ms, t, PLAN.palier.impact); pas.dessine(Math.max(0, t)); if (t >= PLAN.palier.titre) nomme(); if (t >= PLAN.palier.fin + (saut ? 0 : .5) && choix.hidden) propose(); });
}
async function gele(t) { gel = 1; if (bref) { pas.dessine(t); if (t >= PLAN.palier.titre) nomme(); choix.hidden = t < PLAN.palier.fin; return; } const v = films[courant]; v.pause(); await new Promise(r => { v.addEventListener('seeked', r, { once: true }); v.currentTime = t; setTimeout(r, 4000); }); await new Promise(r => setTimeout(r, 60)); suis(t); pas.dessine(t); if (t < 1.9) { titre.className = ''; ancien(); } else if (t < plan(courant).titre) titre.innerHTML = ''; else nomme(); choix.hidden = t < plan(courant).fin; }
window.Cine = { gele, joue, court, ORDRE, prepare, prevoit, passe, fin, get pret() { return !choix.hidden; }, get vif() { return !!vif; }, coupe: () => { if (vif) { ferme(); bref = 0; courant = null; o = {}; Son.silence(.4); } }, 
  muet: m => { if (courant && films[courant]) films[courant].muted = m; if (!m && vif && bref && !saut && tb < PLAN.palier.fin) sonne(bref.monde, PLAN.palier.impact, tb); }, etat: () => ({ courant, bref: bref ? bref.b : 0, t: av, film: courant && films[courant] ? films[courant].readyState : -1, net }), va: t => lance(t) };
})();
