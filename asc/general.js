
'use strict';
(() => {
const A = window.Asc, $ = s => A.racine.querySelector(s), scene = A.scene, calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
const lerp = (a, b, t) => a + (b - a) * t, borne = (x, a, b) => x < a ? a : x > b ? b : x, ss = (a, b, x) => { const t = borne((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, mod = (a, b) => (a % b + b) % b;
const FM = !!A.fem, LU = FM ? [] : A.plan.couches, D = A.plan, L0 = D.L, H0 = D.H, NUES = D.nues, R = D.rangs, C = A.trace, chemin = C.at;
let CAMP = A.camp, YCAMP = 0;
const yCamp = v => { const i = Math.min(7, Math.floor(v + .002)); return i >= 7 || v - i < .004 ? R[i][6] : Math.round(borne(chemin(v)[1] - 421, R[i + 1][6] + 60, R[i][6] - 60)); };
const vue = $('#vue'), def = $('#defile'), toile = $('#toile'), air = $('#air'), c = air.getContext('2d'), camps = $('#camps'), cap = $('#cap'), pied = $('#pied'), ech = $('#ech'), aide = $('#aide'), revient = $('#revient'), altM = $('#m'), altG = $('#g');
const pc = (v, t) => (v / t * 100).toFixed(4) + '%';
toile.innerHTML = '<div id="fond">' + D.tuiles.map(([n, y, h]) => `<img id="${n}" data-src="${A.base}g/${n}.webp" alt="" decoding="async" style="top:${pc(y, H0)};height:calc(${pc(h, H0)} + 1px)">`).join('') + LU.map(([n, x, y, w, h]) => `<img class="lu" id="${n}" data-src="${A.base}g/${n}.webp" alt="" decoding="async" style="left:${pc(x, L0)};top:${pc(y, H0)};width:${pc(w, L0)};height:${pc(h, H0)}">`).join('') + '</div>'
  + NUES.map(([n, y, w, d, p], i) => `<div class="nu" style="top:${pc(y, H0)};width:${w}%;left:${(100 - w) / 2}%;--p:${p}%"><img data-src="${A.base}g/${n}.webp" alt="" decoding="async" style="animation-duration:${d}s;animation-delay:-${7 + 11 * i}s"></div>`).join('')
  + '<svg id="route" viewBox="0 0 ' + L0 + ' ' + H0 + '" preserveAspectRatio="none" aria-hidden="true"><path class="r1"/><path class="r2"/><path class="r3"/></svg><canvas id="flm" aria-hidden="true"></canvas>';
const encre = i => FM ? A.mondes[i].c : R[i][3];
camps.innerHTML = R.map((r, i) => `<button class="et" data-monde="${i}" style="--c:${encre(i)}" aria-label="${r[0]}, ${r[1]}, ${r[2]}. Ouvrir ce monde"><img src="${A.rond(r[8])}" alt="" width="44" height="44"><span><b>${r[0]}</b><i>${r[1]}</i></span></button>`).join('') + '<button class="moi" id="moi"><b>Ton camp</b><span></span></button>';
ech.innerHTML = '<i></i><s></s><u></u>' + R.map((r, i) => `<button data-etage="${i}" style="top:${(100 - i / 7 * 100).toFixed(2)}%" aria-label="Aller à : ${r[0]}, ${r[1]}"></button>`).join('');
toile.append(camps);
const et = [...camps.querySelectorAll('.et')], moi = $('#moi'), curs = ech.querySelector('u'), flm = $('#flm'), fc = flm.getContext('2d'), lum = {};
LU.forEach(([n, , y, , h]) => { lum[n] = { e: $('#' + n), a: y, b: y + h, o: -1, v: 1 }; });
const entre2 = (N, a, b, v) => { let i = 0; while (i < N.length - 2 && (N[i + 1][a] - v) * (N[1][a] - N[0][a]) < 0) i++; const A = N[i], B = N[i + 1]; return lerp(A[b], B[b], borne((v - A[a]) / (B[a] - A[a]), 0, 1)); };
const YE = R.map((r, i) => [chemin(i)[1], i]), surChemin = y => entre2(YE, 0, 1, y);
let VUES = []; const place = y => entre2(VUES, 0, 1, y), hauteur = p => entre2(VUES, 1, 0, p);
function regleVues(m) {
  VUES = R.map((r, i) => [i === 0 ? Math.min(r[6], H0 - m) : i === 7 ? Math.max(r[6], m) : r[6], i]); YCAMP = yCamp(CAMP); const i = Math.floor(CAMP);
  if (CAMP - i > .004 && i < 7) { YCAMP = Math.round(borne(YCAMP, VUES[i + 1][0] + 40, VUES[i][0] - 40)); VUES.splice(i + 1, 0, [YCAMP, CAMP]); }
}
function camp(v) { CAMP = v; prog = v; marque(); regleVues(H / 2 / k0 || 1000); traceFixe(); if (vue.clientWidth) mesure(); }
function marque() { et.forEach((e, i) => e.classList.toggle('fait', i <= CAMP + .002)); moi.dataset.monde = Math.min(7, Math.floor(CAMP + .002)); moi.lastChild.textContent = A.nom + (A.part ? ', ' + A.part : ''); ech.querySelector('s').style.top = (100 - CAMP / 7 * 100).toFixed(1) + '%'; }
let W = 0, H = 0, k0 = 1, HT = 0, dpr = 1, cam = { x: 585, y: 9900, s: 1 }, prog = CAMP, secoue = 0, ouverte = !A.app, film = null; const tr = { k: 1, x: 0, y: 0, W: 0, H: 0 };
const maxi = () => Math.max(0, HT - H), centre = () => (def.scrollTop + H / 2) / k0, versHaut = y => borne(y * k0 - H / 2, 0, maxi());
const LF = 110, HF = 170, PF = 40;                     
function mesure() {
  const y = W ? centre() : 0; W = vue.clientWidth; H = vue.clientHeight; k0 = W / L0; HT = H0 * k0; tr.W = W; tr.H = H; regleVues(H / 2 / k0); dpr = Math.min(devicePixelRatio || 1, 1.75); air.width = Math.round(W * dpr); air.height = Math.round(H * dpr); toile.style.height = HT.toFixed(2) + 'px'; toile.style.width = W + 'px';
  const df = Math.min(devicePixelRatio || 1, 2); flm.width = LF * df; flm.height = HF * df; flm.style.width = LF + 'px'; flm.style.height = HF + 'px'; const [fx, fy] = chemin(CAMP); flm.style.transform = `translate(${(fx * k0 - LF / 2).toFixed(1)}px,${(fy * k0 - HF + PF).toFixed(1)}px)`;
  et.forEach((e, i) => { const w = e.offsetWidth; e.style.transform = `translate(${borne(R[i][4] * k0, 6, W - w - 30).toFixed(1)}px,${(R[i][5] * k0 - e.offsetHeight / 2).toFixed(1)}px)`; });
  const w = moi.offsetWidth; const mx = W - w - 34, serre = fx * k0 + 22 > mx; moi.style.transform = `translate(${(serre ? mx : fx * k0 + 22).toFixed(1)}px,${(fy * k0 + (serre ? 16 : -14)).toFixed(1)}px)`; if (y) def.scrollTop = versHaut(y);
}
function repose() { const y = def.scrollTop; toile.style.transform = ''; tr.k = k0; tr.x = 0; tr.y = -y; cam = { x: 585, y: (y + H / 2) / k0, s: 1 }; }
function pose(v, libre) {
  const s = Math.max(1, v.s), k = k0 * s, lx = W / 2 / k, ly = H / 2 / k, x = borne(v.x, lx, L0 - lx), y = borne(v.y, ly, H0 - ly), t = performance.now() / 1000, a = secoue;
  if (!libre) { const but = Math.round(versHaut(y)); if (Math.abs(def.scrollTop - but) >= 1) def.scrollTop = but; } const re = def.scrollTop, X0 = W / 2 - x * k, Y0 = H / 2 - y * k;
  cam = { x, y, s }; tr.k = k; tr.x = borne(X0 + a * Math.sin(t * 61), W - L0 * k, 0); tr.y = borne(Y0 + a * Math.cos(t * 53), H - H0 * k, 0); toile.style.transform = `translate3d(${tr.x.toFixed(2)}px,${(tr.y + re).toFixed(2)}px,0) scale(${s.toFixed(4)})`;
}
const repos = () => ({ x: 585, y: YCAMP, s: 1 }), melange = (a, b, t) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), s: Math.exp(lerp(Math.log(a.s), Math.log(b.s), t)) });
const cadre = i => ({ x: lerp(585, chemin(i)[0], .55), y: R[i][6], s: R[i][7] });
function suit(p) { const i = Math.min(6, Math.floor(p)), f = p - i, v = melange(cadre(i), cadre(i + 1), f); v.s *= 1 - .14 * Math.sin(Math.PI * f); return v; }
let divO = 0, gloO = 0, onde = -9, choc = -9, proch = FM ? 1e12 : 5, frap = -9, frapK = 1, qui = 'l-ecl', coups = 0;
const pose1 = (n, o) => { const l = lum[n]; if (!l) return; const on = o > .004 && l.a * tr.k + tr.y < H + 40 && l.b * tr.k + tr.y > -40; if (on !== l.v) { l.v = on; l.e.style.display = on ? '' : 'none'; } if (on && Math.abs(o - l.o) > .004) { l.o = o; l.e.style.opacity = o.toFixed(3); } };
function lumieres(t) {
  Peintre.lueurs(t, pose1);
  const o = frapK * Peintre.eclair(t - frap); pose1('l-ecl', qui === 'l-ecl' ? o : 0); pose1('l-ecl2', qui === 'l-ecl2' ? o : 0);
  pose1('l-gloire', Math.min(1, .13 + .07 * Math.sin(t * .7) + gloO)); pose1('l-divin', divO);
}
function frappe(t, k, son) { if (FM) return;  frap = t; frapK = k || 1; qui = qui === 'l-ecl' ? 'l-ecl2' : 'l-ecl'; proch = t + 6.5 + 6 * Math.random(); if (son && window.Son) Son.coup('tonnerre' + (1 + coups++ % 3), son, .18, .92 + .16 * Math.random()); }
const { X, Y, vu, pt, pose: posee, meteo, orage, oiseaux } = Peintre(c, tr), { V1, V4, V5, VB, VR, VJ, PETALES, tire, flamme: flammeA } = Peintre;
const rayons = (n, g) => { const e = document.createElement('canvas'); e.width = e.height = 512; const q = e.getContext('2d'); q.translate(256, 256); for (const [a, b, d] of tire(n, g)) { const u = a * 6.283, l = .012 + .05 * b * b, r = 150 + 106 * d, f = q.createRadialGradient(0, 0, 60, 0, 0, r); f.addColorStop(0, FM ? 'rgba(255,255,255,0)' : 'rgba(255,214,130,0)'); f.addColorStop(.30, FM ? 'rgba(255,255,255,.40)' : 'rgba(255,202,110,.13)'); f.addColorStop(1, FM ? 'rgba(255,238,190,0)' : 'rgba(255,176,70,0)'); q.fillStyle = f; q.beginPath(); q.moveTo(0, 0); q.lineTo(r * Math.cos(u - l), r * Math.sin(u - l)); q.lineTo(r * Math.cos(u + l), r * Math.sin(u + l)); q.fill(); } return e; };
let RA = null; const SX = FM ? 700 : 585, SY = FM ? 500 : 590;
const VOL = FM ? tire(96, 131) : [];
function gloireF(t) {
  const s = Math.sqrt(Math.min(2.2, tr.k / .352)), x = X(SX), y = Y(SY);
  if (gloO > .02) { RA = RA || [rayons(46, 101), rayons(34, 211)]; const l = 1080 * tr.k; if (vu(x, y, l)) RA.forEach((e, i) => { c.save(); c.globalAlpha = Math.min(1, gloO * (i ? .7 : .85)); c.translate(x, y); c.rotate(t * (i ? -.035 : .045)); c.drawImage(e, -l, -l, 2 * l, 2 * l); c.restore(); }); }
  if (choc > 0 && choc < 1) { const l = (160 + 1900 * (1 - Math.pow(1 - choc, 2.4))) * tr.k, a = Math.pow(1 - choc, 1.4); for (const [w, o, q] of [[120, .16, '#FFFFFF'], [44, .40, '#FFD9E6'], [12, .90, '#FFFFFF']]) { c.globalAlpha = o * a; c.lineWidth = w * tr.k; c.strokeStyle = q; c.beginPath(); c.arc(x, y, l, 0, 6.29); c.stroke(); } }
  if (choc > 0 && choc < 3.6) { const u = choc / 3.6, e = 1 - Math.pow(1 - Math.min(1, u * 1.5), 2.6); for (const [a, b, d, f, h] of VOL) { const n = a * 6.283, r = (110 + 980 * b) * e; posee(PETALES[Math.floor(h * 4.99)], SX + r * Math.cos(n) + 40 * Math.sin(t * 1.3 + f * 9) * u, SY + .92 * r * Math.sin(n) + 620 * u * u * (.5 + d), (4.6 + 4.6 * d) * s, ss(0, .05, u) * ss(1, .72, u), t * (1 + 2 * f) + a * 20, .3 + .7 * Math.abs(Math.cos(t * (1.4 + f) + b * 20))); } }
  if (onde > -2) { for (let j = 0; j < 26; j++) { const u = onde + j * .012; if (u < 0 || u > 7) continue; const [px, py] = chemin(u); pt(j < 3 ? VB : VR, px, py, (11 - .32 * j) * s, .95 * (1 - j / 26)); } for (let i = 0; i < 8; i++) { const d = onde - i, g = d > 0 ? Math.exp(-((d / .16) ** 2)) : Math.exp(d / .5); if (g > .03) { const [px, py] = chemin(i); pt(VJ, px, py, 190 * tr.k, .7 * g); pt(VB, px, py, 90 * tr.k, .9 * g); } } }
}
function gloire(t) {
  if (FM) return gloireF(t);
  if (gloO > .02) { RA = RA || [rayons(70, 101), rayons(54, 211)]; const x = X(SX), y = Y(SY), l = 1080 * tr.k; if (vu(x, y, l)) RA.forEach((e, i) => { c.save(); c.globalAlpha = Math.min(1, gloO * (i ? .85 : 1)); c.translate(x, y); c.rotate(t * (i ? -.045 : .06)); c.drawImage(e, -l, -l, 2 * l, 2 * l); c.restore(); }); }
  if (choc > 0 && choc < 1) { const l = (160 + 2300 * (1 - Math.pow(1 - choc, 2.4))) * tr.k, a = Math.pow(1 - choc, 1.6); c.strokeStyle = '#FFE9B8'; for (const [w, o] of [[230, .035], [150, .05], [84, .08], [36, .11], [13, .12]]) { c.globalAlpha = o * a; c.lineWidth = w * tr.k; c.beginPath(); c.arc(X(SX), Y(SY), l, 0, 6.29); c.stroke(); } }
  if (onde > -2) { const e = Math.sqrt(tr.k / .352) * 1.5; for (let j = 0; j < 26; j++) { const u = onde + j * .012; if (u < 0 || u > 7) continue; const [x, y] = chemin(u); pt(j < 3 ? V5 : V1, x, y, (7.5 - .22 * j) * e, .95 * (1 - j / 26)); } for (let i = 0; i < 8; i++) { const d = onde - i, g = d > 0 ? Math.exp(-((d / .16) ** 2)) : Math.exp(d / .5); if (g > .03) { const [x, y] = chemin(i); pt(V4, x, y, 210 * tr.k, .85 * g); pt(V5, x, y, 84 * tr.k, .8 * g); } } }
}
let trace = 1; const rt = toile.querySelectorAll('#route path');
function traceFixe() { const { P, q } = C, d = L => L.map(([x, y], i) => (i ? 'L' : 'M') + x.toFixed(0) + ' ' + y.toFixed(0)).join(''), n = q.findIndex(x => x >= CAMP), f = chemin(CAMP), a = d([...P.slice(0, n), f]); rt[0].setAttribute('d', d([f, ...P.slice(n)])); rt[1].setAttribute('d', a); rt[2].setAttribute('d', a); }
function route(p, a) {
  if (a < .02) return; const { P, q } = C, n = P.length, e = Math.sqrt(tr.k / .352); c.lineJoin = c.lineCap = 'round'; const [fx, fy] = chemin(p); c.beginPath(); let d = 0;
  for (let i = 0; i < n && q[i] < p; i++) { const x = X(P[i][0]), y = Y(P[i][1]); if (!vu(x, y, 200)) { d = 0; continue; } d ? c.lineTo(x, y) : c.moveTo(x, y); d = 1; } if (d) c.lineTo(X(fx), Y(fy));
  if (!FM) c.globalCompositeOperation = 'lighter'; for (const [l, s, o] of FM ? [[9, '#FFFFFF', .62], [4.6, '#FF8FA6', .62], [2, '#D9507A', .95]] : [[8, '#C2701A', .20], [3.6, '#E7A23C', .42], [1.5, '#FFE7AE', .95]]) { c.globalAlpha = o * a; c.lineWidth = l * e; c.strokeStyle = s; c.stroke(); }
}
function dessine(t) {
  c.setTransform(dpr, 0, 0, dpr, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, W, H); const enFilm = vue.classList.contains('film');
  oiseaux(t); if (enFilm) route(prog, trace); if (!FM) c.globalCompositeOperation = 'lighter'; if (gloO > .02 || onde > -2 || choc > 0) gloire(t); if (!calme) meteo(t, gloO);
  const [x, y] = chemin(prog); if (enFilm) { if (vu(X(x), Y(y), 160)) flammeA(c, X(x), Y(y), 1.25 * Math.sqrt(tr.k / .352), t); }
  else if (vu(X(x), Y(y), 200)) { const df = flm.width / LF; fc.setTransform(df, 0, 0, df, 0, 0); fc.globalCompositeOperation = 'source-over'; fc.globalAlpha = 1; fc.clearRect(0, 0, LF, HF); flammeA(fc, LF / 2, HF - PF, 1.25, t); }
  c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
}
const nf = n => { const c = R.find(r => Math.abs(r[9] - n) < 12); return Math.abs(c ? c[9] : Math.round(n / 10) * 10).toLocaleString('fr-FR'); }; let surE = null, etageV = -1, pv = 0, ditA = '', ditG = '', sonP = -9, sonI = -1, sonT = 0;
function situe(ms) {
  const y = cam.y, p = place(y); pv = p; if (surE && scene.dataset.mode === 'repos' && Math.round(p) !== etageV) surE(etageV = Math.round(p)); const i = Math.min(6, Math.floor(p)), a = lerp(R[i][9], R[i + 1][9], p - i), m2 = p >= 6.5 ? 'Hors carte' : (a < -5 ? '−' : '') + nf(a) + ' m', ici = Math.abs(prog - CAMP) < .05 && Math.abs(y - YCAMP) < 30, G = ici ? 'Ton camp' : R[Math.round(p)][1]; if (scene.dataset.mode !== 'monde') { const N = ici ? A.alt : m2; if (N !== ditA) altM.textContent = ditA = N; if (G !== ditG) altG.textContent = ditG = G; }
  curs.style.top = (100 - p / 7 * 100).toFixed(2) + '%'; const [, fy] = chemin(CAMP), d = Y(fy); const m = scene.dataset.mode === 'repos', loin = m && (d < 40 || d > H - 80); revient.classList.toggle('la', loin); aide.classList.toggle('haut', loin); if (loin) revient.dataset.sens = d < 40 ? 'haut' : 'bas';
  if (Son.oui && m && ms - sonT > 280) { sonT = ms; if (Math.abs(p - sonP) > .03) { sonP = p; Son.place(p, .6, .5); } const r = Math.round(p); if (r !== sonI) { sonI = r; Son.prepare(r); } }
}
let rq = 0, act = 0, pair = 0;
function tour(ms) {
  const t = ms / 1000; if (!ouverte || document.hidden) { rq = 0; return; } rq = requestAnimationFrame(tour);
  if (film) film(t); else { if (pair ^= 1) return; if (ms - act > 60000) { cancelAnimationFrame(rq); rq = 0; vue.classList.add('dort'); return; } repose(); if (t > proch) { const o = orage(); if (o > .22) frappe(t, .95, Son.oui ? .10 + .16 * o : 0); else proch = t + 1; } divO *= .9; gloO *= .97; }
  lumieres(t); dessine(t); situe(ms);
}
function reveille() { act = performance.now(); vue.classList.remove('dort'); if (!rq && ouverte && !calme) rq = requestAnimationFrame(tour); }
function fixe() { divO = gloO = 0; onde = choc = -9; repose(); lumieres(3); dessine(3); situe(performance.now()); }
let ditI = -1; function dit(i) { if (i === ditI) return; ditI = i; if (i < 0) { cap.classList.remove('la'); return; } const r = R[i]; cap.classList.remove('la'); cap.classList.toggle('dieu', i === 7); void cap.offsetWidth; cap.style.setProperty('--c', encre(i)); cap.innerHTML = `<b>${r[0]}</b><span>${r[1]}, ${r[2]}</span>`; cap.classList.add('la'); }
const mode = m => { scene.dataset.mode = m; sonP = -9; }, enFilm = o => vue.classList.toggle('film', o);
let fin = null, horloge = null, gel = null;
async function plan(nom, duree, image) {
  if (fin) fin(true); mode('plan'); enFilm(true); const s = Son.oui ? await Son.bande('x-' + nom, 1) : null, t0 = performance.now(); if (Son.oui) Son.regle({}, .8); let clos = false; act = t0;
  return new Promise(ok => {
    fin = passe => { if (clos) return; clos = true; film = null; fin = null; horloge = null; secoue = 0; choc = -9; dit(-1); if (s && passe) s.fin(.5); ok(passe); };
    horloge = () => gel !== null ? gel : s && s.vif() ? s.t() : (performance.now() - t0) / 1000;
    let av = 0; film = t => { let u = horloge(); if (u < av - .25) u = av; av = u; image(Math.min(u, duree), t); if (u >= duree && fin) fin(false); }; if (!rq) rq = requestAnimationFrame(tour);
  });
}
const attend = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]);
const etape = (t, L) => { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; if (i === L.length - 1) return L[i][1]; const [a, x] = L[i], [b, y] = L[i + 1]; return lerp(x, y, ss(a, b, t)); };
function detend(ms) { const a = { ...cam }, t0 = performance.now(), f = () => { const u = ss(0, ms || 320, performance.now() - t0); if (u >= 1) { if (film === f) { film = null; enFilm(false); repose(); } return; } pose({ x: lerp(a.x, 585, u), y: centre(), s: Math.exp(lerp(Math.log(a.s), 0, u)) }, true); }; film = f; reveille(); }
async function ouverture() {
  if (calme) { def.scrollTop = versHaut(YCAMP); mode('repos'); fixe(); return; }
  let tonne = false; const P = [[0, 0], [1.75, 0], [2.85, 1], [3.05, 1], [3.95, 2], [4.65, 2], [6.0, CAMP], [9, CAMP]], b = repos(), d = { ...cam };
  const passe = await plan('ouverture', 8.6, (u, t) => {
    prog = etape(u, P); const q = etape(u - .05, P); let v = q <= 2 ? suit(q) : melange(cadre(2), { x: 610, y: 5830, s: 1.32 }, (q - 2) / (CAMP - 2)); v.s *= 1 + .05 * Math.sin(u * .9); v = melange(d, v, ss(0, 1.5, u)); const f = ss(5.7, 8.4, u); if (f > 0) v = melange(v, b, f); trace = Math.max(.55, f); pose(v);
    if (u > 3.72 && !tonne) { tonne = true; frappe(t, 1.1); } dit(u > .6 && u < 2.0 ? 0 : u >= 2.35 && u < 3.3 ? 1 : u >= 3.6 && u < 5.2 ? 2 : -1); if (u > 7.6 && scene.dataset.mode === 'plan') mode('repos');
  });
  trace = 1; prog = CAMP; mode('repos'); if (passe) detend(); else { enFilm(false); repose(); } guide(); ambiance();
}
async function toute() {
  if (calme) return; if (fin) fin(true); mode('plan'); if (Son.oui) Son.regle({}, 1.2); await attend(tuiles, 2500); await plonge(); if (scene.dataset.mode !== 'plan') return;
  const P = [[0, 0]]; for (let i = 0; i < 7; i++) { P.push([1.5 * i + .92, i], [1.5 * i + 1.78, i + 1]); } P.splice(P.length - 1, 1, [10.35, 6], [11.75, 7], [22, 7]); const d = { ...cam }, faits = {}, fois = (k, f) => { if (!faits[k]) { faits[k] = 1; f(); } }, b = repos(), y0 = d.y;
  const passe = await plan('toute', 21, (u, t) => {
    prog = etape(u, P); const q = etape(u - .05, P), e = ss(0, .8, u); let v = suit(q); v.s *= 1 + .04 * Math.sin(u * 1.4); if (e < 1) v = melange(d, v, e);
    const w = u - 12; if (w > 0) { v = { x: 585, y: 760, s: 1.05 + .09 * ss(0, 3.4, w) }; const g = ss(3.9, 7.7, w); if (g > 0) { const y = lerp(760, b.y, g); v = { x: 585, y, s: lerp(1.14, 1, g) }; } } else if (u > 10.35) v = melange(v, { x: 585, y: 760, s: 1.05 }, ss(10.6, 11.9, u));
    trace = 1; secoue = FM ? 0 : u > 12 ? 13 * Math.exp(-(u - 12) * 2.8) : u > 9.15 && u < 10.4 ? 3.2 * Math.exp(-(u - 9.15) * 2.6) : 0; pose(v); if (u > 3.32) fois('o', () => frappe(t, 1.1));
    gloO = w < 0 ? .30 * ss(10.4, 11.55, u) * (1 - .9 * ss(11.65, 11.95, u)) : ss(.10, .62, w) * lerp(1, .82, ss(.8, 3, w)) * (1 - ss(5.4, 8.0, w)); choc = w > 0 ? w / 1.5 : -9;
    divO = w < 0 ? 0 : Math.min(1, Math.max(w < .16 ? w / .03 : w < .24 ? 1 - (w - .16) / .08 * .55 : w < .30 ? .45 + (w - .24) / .06 * .5 : .95 * Math.exp(-(w - .30) / .48), w > 2.25 ? .85 * Math.exp(-(w - 2.25) / .4) : 0));
    if (w > 3.6) { const g = ss(3.7, 7.5, w); prog = surChemin(lerp(YE[7][0], chemin(CAMP)[1], g)); onde = prog; } else onde = -9;
    dit(u > 16.4 ? -1 : u >= 12.3 ? (u < 15.7 ? 7 : -1) : u > 11 ? -1 : u > .55 ? Math.min(6, Math.floor((u + .22) / 1.5)) : -1); if (u > 19.6 && scene.dataset.mode === 'plan') mode('repos');
  });
  onde = -9; prog = CAMP; mode('repos'); if (passe) { divO = 0; gloO = Math.min(gloO, .4); detend(); } else { enFilm(false); repose(); } ambiance();
}
function plonge() { const b = cadre(0), d = Math.abs(cam.y - b.y); return new Promise(ok => { const f0 = 700 + Math.min(1100, d * .16); glisse(b, f0, () => ok()); film.lache = () => { film = null; mode('repos'); ok(); }; }); }
function glisse(b, ms, apres) { const a = { ...cam }, t0 = performance.now(), f = () => { const u = Math.min(1, (performance.now() - t0) / ms), e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; pose(melange(a, b, e)); act = performance.now(); if (u >= 1 && film === f) { film = null; if (b.s === 1) { enFilm(false); repose(); } if (apres) apres(); } }; enFilm(true); film = f; reveille(); }
function va(p) { const y = p === 'camp' ? YCAMP : p === 0 ? H0 : p === 7 ? 0 : R[p][6], but = borne(y, H / 2 / k0, H0 - H / 2 / k0); trace = 1; prog = CAMP; if (calme) { def.scrollTop = versHaut(but); fixe(); return; } glisse({ x: 585, y: but, s: 1 }, 620 + Math.min(1500, Math.abs(but - cam.y) * .30)); }
function ambiance() { sonP = -9; sonI = -1; if (Son.oui) situe(performance.now() + 9999); }
let guideT = 0; function guide() { clearTimeout(guideT); aide.classList.add('la'); guideT = setTimeout(() => aide.classList.remove('la'), 7000); }
const compris = () => { if (aide.classList.contains('la')) { clearTimeout(guideT); aide.classList.remove('la'); } };
function versMonde(i) {
  if (fin) fin(true); const [x, y] = chemin(i); mode('entre'); Son.prepare(i);
  if (calme) { ferme(); Monde.ouvre(i); mode('monde'); return; }
  glisse({ x, y: y - 20, s: 3.4 }, 780, ferme); setTimeout(() => { Monde.ouvre(i); mode('monde'); }, 420);
}
function ferme() { ouverte = false; vue.classList.add('cachee'); }
function rouvre() { ouverte = true; vue.classList.remove('cachee'); film = null; ditA = ditG = ''; Monde.ferme(); mesure(); }
function retour(p) {
  rouvre(); prog = CAMP; const i = Math.round(borne(p, 0, 7)), [x, y] = chemin(i), b = { x: 585, y: i === 7 ? 0 : R[i][6], s: 1 };
  if (calme) { def.scrollTop = versHaut(b.y); mode('repos'); fixe(); return; } pose({ x, y, s: 2.8 }); mode('entre'); glisse(b, 950, () => mode('repos')); ambiance();
}
function apresPassage(p) {
  rouvre(); if (calme) { def.scrollTop = versHaut(p === 7 ? 0 : R[p][6]); mode('repos'); fixe(); return; }
  const [x, y] = chemin(p), v0 = p === 7 ? { x: 585, y: 700, s: 1.35 } : { x, y, s: 1.9 }, v1 = { x: 585, y: p === 7 ? 0 : R[p][6], s: 1 }, a = p === Math.floor(CAMP) + 1 ? CAMP : p === 7 ? 6.6 : p - .45, t0 = performance.now(); prog = a; enFilm(true); trace = 1; pose(v0); mode('entre'); et[p].classList.add('fait'); divO = 0; gloO = p === 7 ? .9 : 0; if (Son.oui) { Son.place(p, .7, .8); Son.prepare(p); }
  const rend = () => { film = null; onde = -9; if (p > CAMP + .002) et[p].classList.remove('fait'); prog = CAMP; mode('repos'); };
  const f = () => { const u = (performance.now() - t0) / 1000; prog = lerp(a, p, ss(.2, 1.7, u)); gloO = p === 7 ? .9 * (1 - ss(3, 5.6, u)) : 0; pose(melange(v0, v1, ss(.7, 2.9, u))); act = performance.now(); if (u > 2.6 && scene.dataset.mode === 'entre') mode('demo'); if (u > 6.4 && film === f) { rend(); glisse(repos(), p === 7 ? 2600 : 900); ambiance(); } };
  f.lache = rend; film = f; reveille();
}
def.addEventListener('pointerdown', e => {
  reveille(); compris(); if (e.target.closest('button') && !fin) return; if (!film) return; const m = scene.dataset.mode; if (m === 'entre') return;
  if (film.lache) { film.lache(); detend(); ambiance(); } else if (fin) fin(true); else { const s = cam.s; film = null; if (s > 1.001) detend(); else { enFilm(false); repose(); } }
}, { passive: true });
def.addEventListener('wheel', () => { reveille(); compris(); if (film && scene.dataset.mode !== 'entre') { if (film.lache) { film.lache(); detend(); } else if (fin) fin(true); else detend(200); } }, { passive: true });
def.addEventListener('scroll', () => { act = performance.now(); if (calme) fixe(); else if (!rq) reveille(); if (!film && scene.dataset.mode === 'seuil' && prete && Math.abs(def.scrollTop - maxi()) > 60) { mode('repos'); } }, { passive: true });
let tire0 = null, tireF = false; const surEch = e => { const r = ech.getBoundingClientRect(); return borne(7 * (1 - (e.clientY - r.top) / r.height), 0, 7); };
ech.addEventListener('pointerdown', e => { tire0 = e.clientY; tireF = false; reveille(); compris(); try { ech.setPointerCapture(e.pointerId); } catch (x) {  } });
ech.addEventListener('pointermove', e => { if (tire0 === null) return; if (!tireF && Math.abs(e.clientY - tire0) < 7) return; tireF = true; film = null; enFilm(false); def.scrollTop = versHaut(hauteur(surEch(e))); reveille(); if (calme) fixe(); });
const lache = e => { if (tire0 === null) return; tire0 = null; if (e.type === 'pointerup' && !tireF) va(Math.round(surEch(e))); }; ech.addEventListener('pointerup', lache); ech.addEventListener('pointercancel', lache);
ech.addEventListener('click', e => { const b = e.target.closest('button'); if (b && e.detail === 0) va(+b.dataset.etage); }); revient.addEventListener('click', () => va('camp'));
let prete = false; addEventListener('resize', () => { if (!ouverte) return; const m = scene.dataset.mode; mesure(); if (m === 'seuil') def.scrollTop = maxi(); if (!film) repose(); if (calme) fixe(); else reveille(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) reveille(); });
const montre = i => { if (i.dataset.src) { i.src = i.dataset.src; delete i.dataset.src; } return i.decode ? i.decode().catch(() => {}) : Promise.resolve(); }, lit = n => montre($('#' + n));
let pret = null, trajet = null, tuiles = null;
function charge() {
  if (tuiles) return pret;
  const suite = () => Promise.all([...toile.querySelectorAll('img[data-src]')].map(montre));
  if (A.app) { const L = D.tuiles.map(([n, y, h]) => [n, Math.abs(y + h / 2 - YCAMP)]).sort((a, b) => a[1] - b[1]).map(x => x[0]); pret = Promise.all(L.slice(0, 3).map(lit)); trajet = tuiles = pret.then(() => Promise.all(L.slice(3).map(lit))).then(suite); }
  else { pret = Promise.all([lit('t9'), lit('t8')]); trajet = pret.then(() => Promise.all(['t7', 't6', 't5', 't4'].map(lit))); tuiles = trajet.then(() => Promise.all(['t3', 't2', 't1', 't0', 'l-divin', 'l-gloire'].map(lit))).then(suite); }
  return pret;
}
marque(); regleVues(1000); traceFixe();
if (!A.app) { charge(); mesure(); def.scrollTop = maxi(); repose(); }
(document.fonts && document.fonts.ready || Promise.resolve()).then(() => { if (!ouverte) return; mesure(); if (scene.dataset.mode === 'seuil') def.scrollTop = maxi(); repose(); dessine(3); requestAnimationFrame(() => { prete = true; }); });
function entre(y, ey) {
  charge(); rouvre(); prog = CAMP; divO = gloO = 0; trace = 1; if (calme || y === undefined) { def.scrollTop = versHaut(YCAMP); mode('repos'); if (calme) fixe(); else { repose(); reveille(); } ambiance(); return; }
  def.scrollTop = borne(y * k0 - ey, 0, maxi()); repose(); mode('entre'); reveille(); glisse(repos(), 760, () => { mode('repos'); guide(); }); ambiance();
}
window.Vue = { surEtage: f => { surE = f; etageV = -1; }, ouverture, toute, versMonde, retour, apresPassage, reveille, fixe, ambiance, va, camp, charge, entre, get pret() { return pret; }, get trajet() { return trajet; }, halte: () => { if (fin) fin(true); }, stop: () => { ouverte = false; if (fin) fin(true); film = null; }, calme, heure: () => horloge ? horloge() : null, gele: u => { gel = u; }, etat: () => ({ prog, cam, tr, YCAMP, CAMP, film: !!film, divO, rq: !!rq, pv, haut: def.scrollTop, max: maxi() }) };
})();
