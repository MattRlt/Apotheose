
'use strict';
(() => {
const A = window.Asc, { peint } = window.Insignes, TAU = Math.PI * 2;
const borne = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lisse = (x, a, b) => { x = borne((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mi = (a, b, t) => a + (b - a) * t, sort = (x, k = 3) => 1 - Math.pow(1 - borne(x), k);
const alea = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const toile = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h || w)); return c; };
const PLAN = { monde: { eclat: 2, rassemble: 9.9, impact: 12, titre: 12.6, balai: 13.6, fin: 15.6 }, dieu: { eclat: 2, rassemble: 12.35, impact: 14, titre: 14.7, balai: 15.8, fin: 17.8 }, palier: { eclat: .4, rassemble: .55, impact: 1.8, titre: 2.1, balai: 2.7, fin: 3.9 } };
PLAN.rang = PLAN.palier;
const TON = [['#FF9DB6', '#FFE0E8', '#E2647A'], ['#7FD8CD', '#DDF6F2', '#FF9A85'], ['#8FB8F4', '#E2EEFF', '#F29BC0'], ['#FFA590', '#FFE6DE', '#F5BE4B'], ['#FFCF66', '#FFF3D2', '#FF8E93'], ['#C9A6F2', '#F1E6FD', '#F5C04E'], ['#FFA45C', '#FFEBD2', '#FFC94A'], ['#FFB7C9', '#FFF0F3', '#8FDCD2']];
const petale = (g, l, w) => { g.beginPath(); g.moveTo(0, l * .5); g.bezierCurveTo(-w * .78, l * .20, -w * .66, -l * .44, -w * .13, -l * .5); g.quadraticCurveTo(0, -l * .40, w * .13, -l * .5); g.bezierCurveTo(w * .66, -l * .44, w * .78, l * .20, 0, l * .5); g.closePath(); };
const N = 64, C = 76, LO = 33, LA = 20;                      
const PLACE = Array.from({ length: N }, (_, i) => { const r = 68 * Math.sqrt((i + .5) / N), a = i * 2.39996; return { r, a, x: Math.cos(a) * r, y: Math.sin(a) * r }; });
function decoupe(im, ton) {
  const k = 2, c = toile(C * 8), g = c.getContext('2d'), m = toile(40), q = m.getContext('2d'); let D = null;
  try { q.drawImage(im, 0, 0, 40, 40); D = q.getImageData(0, 0, 40, 40).data; } catch (e) { D = null; }
  c.la = PLACE.map((p, i) => {
    const vu = !D || D[(Math.round(borne((80 + p.y) / 4, 0, 39)) * 40 + Math.round(borne((80 + p.x) / 4, 0, 39))) * 4 + 3] > 90; if (!vu) return false;
    const X = (i % 8 + .5) * C, Y = (Math.floor(i / 8) + .5) * C, f = p.a + Math.PI / 2; g.save(); g.translate(X, Y); petale(g, LO * k, LA * k); g.save(); g.clip(); g.fillStyle = ton[1]; g.fillRect(-C, -C, 2 * C, 2 * C);
    g.save(); g.rotate(-f); g.drawImage(im, (-80 - p.x) * k, (-80 - p.y) * k, 160 * k, 160 * k); g.restore();
    const d = g.createLinearGradient(0, LO, 0, -LO); d.addColorStop(0, 'rgba(255,255,255,0)'); d.addColorStop(1, 'rgba(255,255,255,.42)'); g.fillStyle = d; g.fillRect(-C, -C, 2 * C, 2 * C); g.restore();
    petale(g, LO * k, LA * k); g.lineWidth = 1.6; g.strokeStyle = 'rgba(255,255,255,.92)'; g.stroke(); g.restore(); return true;
  });
  return c;
}
function papillon(g, x, y, s, f, rot, c1, c2, op = 1) {
  if (op < .01) return; g.save(); g.globalAlpha = op; g.translate(x, y); g.rotate(rot); g.lineWidth = Math.max(.6, s * .07); g.lineJoin = 'round'; g.strokeStyle = '#7A2F58';
  for (const q of [-1, 1]) { g.save(); g.scale(q * f, 1);
    g.beginPath(); g.moveTo(0, .06 * s); g.bezierCurveTo(.5 * s, .02 * s, .82 * s, .26 * s, .62 * s, .56 * s); g.bezierCurveTo(.45 * s, .82 * s, .12 * s, .56 * s, 0, .10 * s); g.fillStyle = c2; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(0, .02 * s); g.bezierCurveTo(.12 * s, -.56 * s, .72 * s, -.92 * s, .96 * s, -.58 * s); g.bezierCurveTo(1.08 * s, -.26 * s, .56 * s, .06 * s, 0, .06 * s); g.fillStyle = c1; g.fill(); g.stroke();
    g.beginPath(); g.arc(.62 * s, -.44 * s, .12 * s, 0, TAU); g.fillStyle = '#FFFFFF'; g.fill(); g.restore(); }
  g.beginPath(); g.ellipse(0, 0, .06 * s, .30 * s, 0, 0, TAU); g.fillStyle = '#6B2A50'; g.fill(); g.restore();
}
const LUEUR = {};
function lueur(c) { if (LUEUR[c]) return LUEUR[c]; const t = toile(128), g = t.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64), n = parseInt(c.slice(1), 16), v = a => `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; q.addColorStop(0, v(1)); q.addColorStop(.35, v(.62)); q.addColorStop(.7, v(.16)); q.addColorStop(1, v(0)); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return LUEUR[c] = t; }
class PassageF {
  constructor(ctx, X, B, W, H, dpr, fond) {
    fond = fond || {}; Object.assign(this, { ctx, A: X, B, W, H, dpr, film: fond.film || null, img: fond.img || null }); this.rang = Math.floor(X.g / 3) !== Math.floor(B.g / 3); this.p = fond.plan || PLAN.palier;
    this.S = fond.S || Math.min(W * .84, H * .42, 380); this.cx = W / 2; this.cy = fond.cy || H * .385; this.la0 = fond.cya ? { cy: fond.cya, S: fond.Sa } : null; this.ici = { cy: this.cy, S: this.S }; this.u = this.S / 160;
    this.ta = TON[Math.floor(X.g / 3)]; this.tb = TON[Math.floor(B.g / 3)]; this.pa = decoupe(X.base, this.ta); this.pb = decoupe(B.base, this.tb); const r = alea(X.g * 31 + B.g * 7 + 5);
    this.L = PLACE.map((q, i) => ({ i, ...q, D: 46 + q.r * .9 + r() * 74, up: 16 + r() * 46, sw: 6 + r() * 16, w: 1.6 + r() * 2.4, f: r() * TAU, ro: (r() - .5) * 2.6, fl: (r() < .5 ? -1 : 1) * (1.6 + r() * 2.2), dt: (1 - q.r / 70) * .32 + r() * .10, z: .8 + r() * .6, R0: 130 + r() * 120, da: 1.5 + r() * 1.5, dg: (1 - q.r / 70) * .20 + r() * .16 })).sort((a, b) => b.r - a.r);
    this.pap = Array.from({ length: 5 }, (_, i) => ({ a: -2.6 + i * .52 + r() * .3, v: .62 + r() * .5, s: 7 + r() * 6, f: r() * TAU, w: 9 + r() * 4, c: [['#FF9DB6', '#FFD3DE'], ['#7FD8CD', '#CFF3EE'], ['#FFCF66', '#FFF0C4'], ['#C9A6F2', '#EBDCFB'], ['#8FB8F4', '#DCE9FD']][i] }));
    this.et = Array.from({ length: 16 }, () => ({ a: r() * TAU, d: .52 + r() * .62, s: 3 + r() * 6.5, t: .1 + r() * 2.2, p: 1.1 + r() * 1.1 }));
    this.pl = Array.from({ length: this.film ? 0 : 60 }, () => ({ a: r() * TAU, v: .5 + r() * 1.3, s: 5 + r() * 7, ro: (r() - .5) * 5, fl: 2 + r() * 3, f: r() * TAU, d: 1.5 + r() * 1.5, c: Math.floor(r() * 3) }));
    const h = Math.round(H / 2), b = this.bas = toile(8, h), g = b.getContext('2d'), q = g.createLinearGradient(0, h * .60, 0, h * .92); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(.55, 'rgba(255,250,248,.80)'); q.addColorStop(1, 'rgba(255,248,246,.96)'); g.fillStyle = q; g.fillRect(0, 0, 8, h);
    this.omb = toile(1);
  }
  glisse(e) { const a = this.la0, b = this.ici; if (!a) return; this.cy = a.cy + (b.cy - a.cy) * e; this.S = a.S + (b.S - a.S) * e; this.u = this.S / 160; }
  boule(c, x, y, R, a) { if (a < .008) return; const g = this.ctx; g.globalAlpha = Math.min(1, a); g.drawImage(lueur(c), x - R, y - R, 2 * R, 2 * R); g.globalAlpha = 1; }
  pose(im, i, x, y, k, rot, f, a) { if (a < .01 || !im.la[i]) return; const g = this.ctx, w = C / 2 * k; g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot); g.scale(Math.abs(f) < .16 ? .16 * Math.sign(f || 1) : f, 1); g.drawImage(im, i % 8 * C, Math.floor(i / 8) * C, C, C, -w / 2, -w / 2, w, w); g.restore(); }
  dessine(t) {
    const { ctx, W, H, dpr, p } = this, ti = t - p.impact, te = t - p.eclat, o0 = this.la0 || this.ici; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.fillStyle = '#FFF6F3'; ctx.fillRect(0, 0, W * dpr, H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.decorClair(t);
    if (te < 2.4 && ti < 0) this.ouvre(t, te, o0);
    if (t > p.rassemble) { if (ti < .9) this.bouton(t, ti); if (ti > -.05) this.eclot(t, ti); }
    if (this.dessus) this.dessus();
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  }
  decorClair(t) {
    const { ctx, W, H, p } = this, ti = t - p.impact, f = this.film || this.img; ctx.globalAlpha = 1;
    if (f) { const w = f.videoWidth || f.width || 864, h = f.videoHeight || f.height || 1728, e = Math.max((W + 26) / w, (H + 26) / h), L = w * e, l = h * e; ctx.drawImage(f, (W - L) / 2, this.haut ?? (H - l) * .62, L, l); }
    this.voile(ti);
  }
  voile(ti) { const { ctx, W, H } = this; ctx.globalAlpha = lisse(ti, .2, 1.1); if (ctx.globalAlpha > .01) ctx.drawImage(this.bas, 0, 0, W, H); ctx.globalAlpha = 1; }
  ouvre(t, te, { cy, S }) {
    const { ctx, cx, W, H, p, A: X } = this, u = S / 160, a0 = this.la ? 1 : lisse(t, 0, .3), rep = lisse(te, -.55, -.12) * (1 - lisse(te, -.12, .1)), z = (this.film ? 1 + .045 * lisse(t, 0, 2) : 1) * (1 - .05 * rep), s = S * z, dec = this.film && te > 0 ? (this.l || H) * 1.4 * Math.pow(te / 2.2, 2.3) : 0;
    this.boule('#FFFFFF', cx, cy + dec * .5, S * (.62 + .5 * lisse(te, -.8, .2)), .75 * lisse(te, -.9, 0) * (1 - lisse(te, .3, 1.1)));
    const v = a0 * (1 - lisse(te, .02, .36)); if (v > .01) { ctx.globalAlpha = v; peint(ctx, X, cx - s / 2, cy - s / 2, s, { lave: Infinity, lum: te > -1.5 && te < 0 ? (te + 1.5) / 1.5 : null, force: .8 }); ctx.globalAlpha = 1; }
    if (te < -.05) return;
    for (const e of this.L) { const q = Math.max(0, te - e.dt), l = 1 - Math.exp(-2.3 * q), x = e.x + Math.cos(e.a) * e.D * l + e.sw * Math.sin(e.w * q + e.f) * l, y = e.y + Math.sin(e.a) * e.D * .85 * l - e.up * q + 13 * q * q; this.pose(this.pa, e.i, cx + x * u, cy + y * u + dec, u * z * (1 + (e.z - 1) * l), e.a + Math.PI / 2 + e.ro * q, Math.cos(e.fl * q * l), lisse(te, -.05, .08) * (1 - lisse(q, .9, this.film ? 1.6 : 1.25))); }
    for (const b of this.pap) { const q = te - .12; if (q < 0) continue; const l = 1 - Math.exp(-1.1 * q), x = cx + Math.cos(b.a) * S * 1.1 * b.v * l + 9 * Math.sin(q * 3 + b.f), y = cy + Math.sin(b.a) * S * 1.25 * b.v * l - 26 * q + 7 * Math.sin(q * 4.1 + b.f) + dec * .55; papillon(ctx, x, y, b.s * (.4 + .6 * lisse(q, 0, .5)), .28 + .72 * Math.abs(Math.sin(q * b.w + b.f)), Math.cos(b.a) * .5, b.c[0], b.c[1], lisse(q, 0, .2) * (1 - lisse(q, 1.2, 2.2))); }
  }
  bouton(t, ti) {
    const { cx, p, ici: { cy, S } } = this, u = S / 160, T = p.impact - .20 - p.rassemble, ou = lisse(ti, -.14, .34), at = lisse(t, p.rassemble, p.impact); this.boule('#FFFFFF', cx, cy, S * mi(.35, .72, at), .70 * at * (1 - lisse(ti, .1, .8)));
    for (const e of this.L) { const g0 = borne((t - p.rassemble - e.dg * T * .9) / (T * (1 - e.dg * .9))), g = g0 * g0 * (3 - 2 * g0), r = mi(mi(e.R0, e.r * .40 + 2, g), e.r * 1.34 + 12, ou), a = e.a + (1 - g) * e.da + ou * .22, x = Math.cos(a) * r, y = Math.sin(a) * r * mi(.8, 1, g) - (1 - g) * 26; this.pose(this.pb, e.i, cx + x * u, cy + y * u, u * mi(1.05, 1.18, ou), a + Math.PI / 2 + (1 - g) * e.ro * 1.6, mi(Math.cos((1 - g) * e.fl * 2.4), 1, g), lisse(g0, 0, .16) * (1 - lisse(ti, .16, .62))); }
  }
  eclot(t, ti) {
    const { ctx, cx, W, p, B, tb, ici: { cy, S } } = this, doux = this.film ? .75 : 1, o = sort(ti / .75), ta = ti - (p.balai - p.impact);
    this.boule('#FFFFFF', cx, cy, S * mi(.7, 1.25, o), .82 * Math.exp(-.55 * Math.max(0, ti)) * lisse(ti, -.05, .2) + .22);
    for (const [n, l, w, d, c0, c1, r0] of [[12, .76, .40, 0, tb[1], tb[0], .16], [12, .61, .33, .06, '#FFFFFF', tb[1], .02]]) { const e = sort((ti - d) / .85), a1 = 1 - lisse(ti, .9 + d, 2.1); if (e <= 0 || a1 < .01) continue;
      for (let i = 0; i < n; i++) { const a = i / n * TAU + r0 + .16 * e; ctx.save(); ctx.globalAlpha = a1 * .92; ctx.translate(cx, cy); ctx.rotate(a); ctx.translate(0, -S * l * .5 * e - S * .10 * (1 - a1)); ctx.scale(mi(.35, 1, e), mi(.25, 1, e)); petale(ctx, S * l, S * w); const q = ctx.createLinearGradient(0, S * l * .5, 0, -S * l * .5); q.addColorStop(0, c0); q.addColorStop(1, c1); ctx.fillStyle = q; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.stroke(); ctx.restore(); } }
    [[0, tb[2], 1], [.14, tb[0], .82], [.30, '#FFFFFF', .66]].forEach(([d, c, f]) => { const q = (ti - d) / 1.5; if (q <= 0 || q >= 1) return; ctx.globalAlpha = Math.pow(1 - q, 1.6) * .85 * doux; ctx.lineWidth = mi(5, 1, q); ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(cx, cy, S * .35 + W * .62 * f * sort(q), 0, TAU); ctx.stroke(); });
    for (const b of this.pl) { const q = ti / b.d; if (q <= 0 || q >= 1) continue; const l = 1 - Math.exp(-2.2 * ti), x = cx + Math.cos(b.a) * S * b.v * l + 8 * Math.sin(ti * 2.4 + b.f), y = cy + Math.sin(b.a) * S * b.v * .9 * l + 26 * ti * ti; ctx.save(); ctx.globalAlpha = 1 - lisse(q, .55, 1); ctx.translate(x, y); ctx.rotate(b.f + b.ro * ti); ctx.scale(.3 + .7 * Math.abs(Math.cos(b.fl * ti)), 1); petale(ctx, b.s * 2, b.s * 1.3); ctx.fillStyle = [tb[0], tb[1], tb[2]][b.c]; ctx.fill(); ctx.lineWidth = .7; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.stroke(); ctx.restore(); }
    const reb = 1 + .11 * Math.exp(-3.2 * Math.max(0, ti)) * Math.sin(ti * 7.5), s = S * mi(.30, 1, sort(ti / .42, 2)) * reb, lum = ta > 0 && ta < 1.4 ? ta / 1.4 : ta > 2.4 ? .5 - .5 * Math.cos((ta - 2.4) * .7) : null; ctx.globalAlpha = lisse(ti, -.02, .22); peint(ctx, B, cx - s / 2, cy - s / 2, s, { lave: Infinity, lum, force: ta > 2.4 ? .5 * lisse(ta, 2.4, 3.6) : 1 }); ctx.globalAlpha = 1;
    for (const e of this.et) { const q = ((ti - e.t) / e.p) % 1.9; if (ti < e.t || q > 1) continue; const v = Math.sin(q * Math.PI), x = cx + Math.cos(e.a) * S * e.d, y = cy + Math.sin(e.a) * S * e.d, r = e.s * v; ctx.globalAlpha = .95 * v; ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, k = i % 2 ? r * .24 : r; ctx.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k); } ctx.closePath(); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = .9; ctx.strokeStyle = '#F2B441'; ctx.stroke(); }
    ctx.globalAlpha = 1;
  }
}
function peintMonde(p, q, f, l, { W, H, haut: Y }, ctx) {
  const e0 = Math.max((W + 26) / f.width, (H + 26) / f.height), L = f.width * e0, h0 = f.height * e0, X = (W - L) / 2, I = p.p.impact, [ux, uy, us] = q.feu || [.5, .74, 0]; p.img = f;
  p.decorClair = t => {
    const ti = t - I, z = 1 + .045 * Math.min(1, t / 7), x = X + .5 * L * (1 - z), y = Y + .74 * h0 * (1 - z); ctx.globalAlpha = 1; ctx.drawImage(f, x, y, L * z, h0 * z);
    if (l) { ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .55 + .15 * Math.sin(t * 1.9); ctx.drawImage(l, x, y, L * z, h0 * z); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; }
    p.voile(ti);
    p.dessus = !us ? null : () => { const c = lisse(t, .12, I + .22), v = 1 - lisse(ti, .1, .7), x0 = x + ux * L * z, y0 = y + uy * h0 * z, x1 = p.cx + p.S * .33, y1 = p.cy - p.S * .37, k = W / 412;
      papillon(ctx, mi(x0, x1, c) + Math.sin(c * 6.3) * 34 * k * (1 - c), mi(y0, y1, c) - 38 * k * Math.sin(c * Math.PI) + 2.5 * Math.sin(t * 8) * v, k * mi(12, 19, c), v > .5 ? .28 + .72 * Math.abs(Math.sin(t * 10)) : .46 + .48 * Math.sin(ti * 2.1 + .6), mi(.35, -.42, c), '#FF8FAE', '#FFD98A'); };
  };
}
Object.assign(A, { Passage: PassageF, plans: PLAN, peintMonde, coups: Array(8).fill(1.5) });
})();
