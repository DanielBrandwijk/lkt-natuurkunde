// Rekent alle rekenvragen na: getal, eenheid en significantie. Gebruik: node tools/narekenen.mjs
// goed: berekening met eenheden. fout: de denkfout achter elk fout antwoord, als los getal in de eenheid van dat antwoord.
// sig: aantal significante cijfers dat uit de gegevens volgt. Met dec telt het aantal decimalen (optellen en aftrekken).
import { readdirSync, readFileSync } from 'node:fs';
import { DOMEINEN, SUBS } from '../js/stof.js';
import { wis } from '../js/formule.js';
import FORMULES from '../js/formules.js';
import { LESSEN } from '../js/stand.js';

/* ---------- rekenen met eenheden: [m, kg, s, A, K] ---------- */
class Q {
  constructor(w, d) { this.w = w; this.d = d; }
  x(b) { b = q(b); return new Q(this.w * b.w, this.d.map((e, i) => e + b.d[i])); }
  div(b) { b = q(b); return new Q(this.w / b.w, this.d.map((e, i) => e - b.d[i])); }
  gelijk(b) { if (this.d.some((e, i) => Math.abs(e - b.d[i]) > 1e-9)) throw new Error('eenheden passen niet bij elkaar: ' + this.d + ' en ' + b.d); }
  plus(b) { b = q(b); this.gelijk(b); return new Q(this.w + b.w, this.d); }
  min(b) { b = q(b); return this.plus(new Q(-b.w, b.d)); }
  tot(n) { return new Q(this.w ** n, this.d.map((e) => e * n)); }
  get getal() { this.gelijk(q(1)); return this.w; }
}
const E = {
  '': [1, 0, 0, 0, 0, 0], '%': [0.01, 0, 0, 0, 0, 0], '°': [Math.PI / 180, 0, 0, 0, 0, 0], rad: [1, 0, 0, 0, 0, 0], dB: [1, 0, 0, 0, 0, 0],
  m: [1, 1, 0, 0, 0, 0], cm: [0.01, 1, 0, 0, 0, 0], nm: [1e-9, 1, 0, 0, 0, 0], 'm^3': [1, 3, 0, 0, 0, 0], 'cm^3': [1e-6, 3, 0, 0, 0, 0], kg: [1, 0, 1, 0, 0, 0], s: [1, 0, 0, 1, 0, 0], uur: [3600, 0, 0, 1, 0, 0],
  'm/s': [1, 1, 0, -1, 0, 0], 'm/s^2': [1, 1, 0, -2, 0, 0], 'kg/m^3': [1, -3, 1, 0, 0, 0], N: [1, 1, 1, -2, 0, 0], 'N/m': [1, 0, 1, -2, 0, 0], J: [1, 2, 1, -2, 0, 0], eV: [1.602176565e-19, 2, 1, -2, 0, 0],
  Pa: [1, -1, 1, -2, 0, 0], bar: [1e5, -1, 1, -2, 0, 0], K: [1, 0, 0, 0, 0, 1], '°C': [1, 0, 0, 0, 0, 1], 'J/(kg·K)': [1, 2, 0, -2, 0, -1], Hz: [1, 0, 0, -1, 0, 0], Bq: [1, 0, 0, -1, 0, 0],
  C: [1, 0, 0, 1, 1, 0], nC: [1e-9, 0, 0, 1, 1, 0], 'μC': [1e-6, 0, 0, 1, 1, 0], F: [1, -2, -1, 4, 2, 0], 'μF': [1e-6, -2, -1, 4, 2, 0], nF: [1e-9, -2, -1, 4, 2, 0], pF: [1e-12, -2, -1, 4, 2, 0],
  'N/C': [1, 1, 1, -3, -1, 0], 'V/m': [1, 1, 1, -3, -1, 0], kV: [1000, 2, 1, -3, -1, 0], mA: [1e-3, 0, 0, 0, 1, 0], S: [1, -2, -1, 3, 2, 0], 'Ω·m': [1, 3, 1, -3, -2, 0], mm: [1e-3, 1, 0, 0, 0, 0], 'mm^2': [1e-6, 2, 0, 0, 0, 0],
  MW: [1e6, 2, 1, -3, 0, 0], mW: [1e-3, 2, 1, -3, 0, 0], 'W/m^2': [1, 0, 1, -3, 0, 0], mT: [1e-3, 0, 1, -2, -1, 0], Wb: [1, 2, 1, -2, -1, 0], MHz: [1e6, 0, 0, -1, 0, 0],
  kHz: [1000, 0, 0, -1, 0, 0], '1/s': [1, 0, 0, -1, 0, 0], 'per seconde': [1, 0, 0, -1, 0, 0], dagen: [86400, 0, 0, 1, 0, 0], '1/uur': [1 / 3600, 0, 0, -1, 0, 0], dag: [86400, 0, 0, 1, 0, 0], jaar: [365.25 * 86400, 0, 0, 1, 0, 0], kBq: [1000, 0, 0, -1, 0, 0],
  u: [1.660538921e-27, 0, 1, 0, 0, 0], MeV: [1.602176565e-13, 2, 1, -2, 0, 0], keV: [1.602176565e-16, 2, 1, -2, 0, 0], mGy: [1e-3, 2, 0, -2, 0, 0], mSv: [1e-3, 2, 0, -2, 0, 0], 'μm': [1e-6, 1, 0, 0, 0, 0], pm: [1e-12, 1, 0, 0, 0, 0],
  'J/kg': [1, 2, 0, -2, 0, 0], 'J/K': [1, 2, 1, -2, 0, -1], kJ: [1000, 2, 1, -2, 0, 0], MJ: [1e6, 2, 1, -2, 0, 0], kPa: [1000, -1, 1, -2, 0, 0], '1/K': [1, 0, 0, 0, 0, -1], 'W/(m·K)': [1, 1, 1, -3, 0, -1], mol: [1, 0, 0, 0, 0, 0], 'g/mol': [1e-3, 0, 1, 0, 0, 0], 'per mm': [1000, -1, 0, 0, 0, 0],
  km: [1000, 1, 0, 0, 0, 0], A: [1, 0, 0, 0, 1, 0], 'km/h': [1 / 3.6, 1, 0, -1, 0, 0], min: [60, 0, 0, 1, 0, 0], ms: [1e-3, 0, 0, 1, 0, 0], g: [1e-3, 0, 1, 0, 0, 0], 'g/cm^3': [1000, -3, 1, 0, 0, 0],
  'rad/s': [1, 0, 0, -1, 0, 0], 'N·m': [1, 2, 1, -2, 0, 0], 'N·s': [1, 1, 1, -1, 0, 0], 'kg·m/s': [1, 1, 1, -1, 0, 0], W: [1, 2, 1, -3, 0, 0], kW: [1000, 2, 1, -3, 0, 0], kWh: [3.6e6, 2, 1, -2, 0, 0],
  'm^2': [1, 2, 0, 0, 0, 0], 'cm^2': [1e-4, 2, 0, 0, 0, 0], L: [1e-3, 3, 0, 0, 0, 0], mL: [1e-6, 3, 0, 0, 0, 0], 'L/min': [1e-3 / 60, 3, 0, -1, 0, 0], 'm^3/s': [1, 3, 0, -1, 0, 0], V: [1, 2, 1, -3, -1, 0], 'Ω': [1, 2, 1, -3, -2, 0], C: [1, 0, 0, 1, 1, 0], T: [1, 0, 1, -2, -1, 0], 'J·s': [1, 2, 1, -1, 0, 0], '1/m': [1, -1, 0, 0, 0, 0], dpt: [1, -1, 0, 0, 0, 0],
};
const q = (w, e = '') => {
  if (w instanceof Q) return w;
  if (!E[e]) throw new Error('onbekende eenheid: ' + e);
  return new Q((e === '°C' ? w + 273.15 : w * E[e][0]), E[e].slice(1));
};
const uit = (x, e) => (e === '°C' ? x.w - 273.15 : x.w / E[e][0]);

/* ---------- constanten uit het formuleboekje, p. 2 ---------- */
const g = q(9.81, 'm/s^2'), p0 = q(1.013e5, 'Pa'), h = q(6.62607e-34, 'J·s'), c = q(2.99792458e8, 'm/s'), e = q(1.602176565e-19, 'C'), RH = q(1.096775834e7, '1/m');
const G = new Q(6.67384e-11, [3, -1, -2, 0, 0]);
const mp = q(1.672621777e-27, 'kg'), me = 9.10938291e-31, sin = (d) => Math.sin(d * Math.PI / 180), cos = (d) => Math.cos(d * Math.PI / 180);
const lijn = (a, b) => q(1).div(RH.x(1 / a ** 2 - 1 / b ** 2)), nm = (a, b) => 1e9 * lijn(a, b).w;

const SOM = {
  i01: { sig: 2, goed: () => q(8, 'm/s').x(q(4, 's')).x(0.5).plus(q(8, 'm/s').x(q(6, 's'))), fout: [8 * 10, 8 * 6, 0.5 * 8 * 10] },
  i02: { sig: 2, goed: () => q(3, 'm/s').x(q(2 * 1.25, 'm').div(g).tot(0.5)), fout: [3 * Math.sqrt(1.25 / 9.81), 3 * 1.25, 3 * 1.25 / 9.81] },
  i03: { sig: 2, goed: () => q(3, 'kg').x(q(2, 'kg').x(g).div(q(5, 'kg'))), fout: [2 * 9.81, 2 * 2 * 9.81 / 5, 3 * 9.81] },
  i05: { sig: 2, goed: () => q(70, 'kg').x(g.min(q(1.5, 'm/s^2'))), fout: [70 * (9.81 + 1.5), 70 * 9.81, 70 * 1.5] },
  i06: { sig: 2, goed: () => q(30, 'kg').x(g).x(q(2.5, 'm')).min(q(0.5 * 30, 'kg').x(q(5, 'm/s').tot(2))), fout: [30 * 9.81 * 2.5, 375, 30 * 9.81 * 2.5 + 375] },
  i07: { sig: 2, goed: () => { const v = q(2, 'kg').x(q(6, 'm/s')).div(q(6, 'kg')); return q(1).min(q(6, 'kg').x(v.tot(2)).div(q(2, 'kg').x(q(6, 'm/s').tot(2)))); }, fout: [100 / 3, 0, 100 * (1 - (2 / 6) ** 2)] },
  i08: { sig: 2, goed: () => q(600, 'kg/m^3').div(q(800, 'kg/m^3')), fout: [60, 25, 80] },
  i09: { sig: 2, goed: () => p0.plus(q(1000, 'kg/m^3').x(g).x(q(15, 'm'))), fout: [1000 * 9.81 * 15, 1.013e5 + 1000 * 15, 1000 * 9.81 * 15 - 1.013e5] },
  i10: { sig: 2, goed: () => { const k = q(0.5, 'kg').x(q(385, 'J/(kg·K)')), w = q(0.4, 'kg').x(q(4180, 'J/(kg·K)')); return k.x(q(100, '°C')).plus(w.x(q(20, '°C'))).div(k.plus(w)); }, fout: [60, (0.5 * 100 + 0.4 * 20) / 0.9, (192.5 * 20 + 1672 * 100) / 1864.5] },
  i11: { sig: 2, goed: () => q(3, 'bar').x(q(87, '°C')).div(q(27, '°C')), fout: [3 * 87 / 27, 3 * 300.15 / 360.15, 3] },
  i12: { sig: 2, goed: () => q(1).min(q(27, '°C').div(q(327, '°C'))), fout: [100 * (1 - 27 / 327), 100 * 27 / 327, 100] },
  i14: { sig: 2, goed: () => q(3 * 343, 'm/s').div(q(4 * 0.5, 'm')), fout: [2 * 343 / 2, 343 / 2, 2 * 343 / (2 * 0.5)] },
  i15: { dec: 0, goed: () => q(80 + 10 * Math.log10(4), 'dB'), fout: [320, 84, 80 + 20 * Math.log10(4)] },
  i16: { sig: 3, goed: () => q(600, 'Hz').x(q(343, 'm/s')).div(q(343, 'm/s').min(q(34.3, 'm/s'))), fout: [600 * 343 / (343 + 34.3), 600] },
  i20: { sig: 2, goed: () => { const Rp = q(1).div(q(1).div(q(6, 'Ω')).plus(q(1).div(q(12, 'Ω')))); return q(12, 'V').div(q(4, 'Ω').plus(Rp)).x(Rp).div(q(6, 'Ω')); }, fout: [12 / 6, 12 / 8, 6 / 12] },
  i21: { sig: 2, goed: () => mp.x(q(3e6, 'm/s')).div(e.x(q(0.2, 'T'))), fout: [me * 3e6 / (e.w * 0.2), mp.w * 3e6 * 0.2 / e.w, e.w * 0.2 / (mp.w * 3e6)] },
  i23: { sig: 3, goed: () => q(0.5 * cos(60) ** 2), fout: [100 * cos(60) ** 2, 50, 50 * sin(60) ** 2] },
  i24: { sig: 2, goed: () => { const v = q(15, 'cm'), f = q(10, 'cm'), b = q(1).div(q(1).div(f).min(q(1).div(v))); if (b.w <= 0) throw new Error('beeld is niet reëel'); return b.div(v); }, fout: [2, 0.5, 2] },
  i25: { sig: 3, goed: () => q(Math.asin(q(2 * 550, 'nm').x(q(500 / 1e-3, '1/m')).getal), 'rad'), fout: [Math.asin(0.275) * 180 / Math.PI, Math.asin(0.275 / 2) * 180 / Math.PI, 55] },
  i26: { sig: 2, goed: () => q(-1).div(q(0.5, 'm')), fout: [2, -0.5, 0.5] },
  i27: { sig: 3, goed: () => lijn(2, 3), fout: [nm(1, 2), nm(1, 3), nm(3, 4)] },
  i28: { sig: 2, goed: () => q(800, 'Bq').x(0.5 ** q(24, 'uur').div(q(6, 'uur')).getal), fout: [200, 800 / 8, 0] },
  i30: { dec: 1, goed: () => h.x(c).div(q(400, 'nm')).min(q(2.3, 'eV')), fout: [h.w * c.w / 4e-7 / e.w + 2.3, h.w * c.w / 4e-7 / e.w, 2.3] },
  w02: { dec: 0, goed: () => q(20 / 5), fout: [12, 10, 20] },
  w03: { sig: 2, goed: () => q(30, 'N').tot(2).plus(q(40, 'N').tot(2)).tot(0.5), fout: [70, 10, 35] },
  w04: { sig: 2, goed: () => q(100, 'N').x(sin(30)), fout: [100 * cos(30), 100 * sin(30) / cos(30), 100] },
  w05: { sig: 3, goed: () => q(60, '°'), fout: [1 / 3, 2 * Math.PI / 3, Math.PI / 6] },
  w06: { sig: 1, goed: () => q(10 ** (60 / 10)), fout: [1e60, 6, 1e5] },
  w07: { sig: 2, goed: () => q(Math.exp(-0.1 * 20)), fout: [0.5, 0.25, 1 - Math.exp(-2)] },
  w08: { dec: 0, goed: () => { const s = (t) => 3 * t * t + 2 * t, d = 1e-5; return q((s(2 + d) - s(2 - d)) / (2 * d), 'm/s'); }, fout: [16, 12, 8] },
  w09: { dec: 0, goed: () => { let W = q(0, 'J'); const n = 3000; for (let i = 0; i < n; i++) W = W.plus(q(4 * (i + 0.5) * 3 / n, 'N').x(q(3 / n, 'm'))); return W; }, fout: [36, 12, 4] },
  w10: { sig: 2, goed: () => q(5, 'cm^3'), fout: [5e-2, 5e-4, 5e-3] },
};
// Rekenvraag zonder getal als antwoord: met willekeurige getallen getest.
const LOS = {
  w01: () => { const m = 3, v = 7, E0 = 0.5 * m * v * v; const a = [Math.sqrt(2 * E0 / m), 2 * E0 / m, Math.sqrt(E0 / (2 * m)), Math.sqrt(2 * E0) / m]; return Math.abs(a[0] - v) < 1e-9 && a.slice(1).every((x) => Math.abs(x - v) > 0.1); },
};
// Inzichtvragen met een getal in het antwoord: ook nagerekend.
const INZICHT = {
  i13: () => Math.sqrt(4) === 2 && Math.abs(Math.sqrt(8) - 2.8) < 0.05,
  i17: () => 2 * 2 / 2 ** 2 === 1,
  i19: () => { const C = 1 / 2; return 1 / C === 2; },
  j07: () => Math.abs(2.99792458e8 / 2.45e9 - 0.122) < 0.0005,
  s17: () => Math.floor(1e-3 / 300 / 650e-9) === 5,
  t22: () => 1 - 280 / 600 > 1 - 300 / 620,
  u02: () => Math.abs(313.15 / 293.15 - 1.07) < 0.005,
  o28: () => Math.abs(Math.asin(1 / 1.33) * 180 / Math.PI - 49) < 0.5,
  i29: () => { const a = (238 - 206) / 4; return a === 8 && 82 - (92 - 2 * a) === 6; },
};

/* ---------- berekeningen als tekst, zoals 5[N]*2[m]*cos(30) ---------- */
// Hoeken in sin, cos en tan zijn in graden. Bij een denkfout komt een hoek als getal in graden uit atan, asin en acos.
function reken(tekst, graden) {
  const t = tekst.match(/\d+(?:\.\d+)?(?:e-?\d+)?|[a-zA-Z]+|\[[^\]]+\]|[-+*/^()]|\S/g); let i = 0;
  const pak = (x) => { if (t[i] !== x) throw new Error(`${x} verwacht in ${tekst}`); i++; };
  const som = () => { let a = keer(); while (t[i] === '+' || t[i] === '-') a = t[i++] === '+' ? a.plus(keer()) : a.min(keer()); return a; };
  const keer = () => { let a = macht(); while (t[i] === '*' || t[i] === '/') a = t[i++] === '*' ? a.x(macht()) : a.div(macht()); return a; };
  const macht = () => { if (t[i] === '-') { i++; return q(-1).x(macht()); } const a = atoom(); if (t[i] === '^') { i++; return a.tot(macht().getal); } return a; };
  const boog = (w) => q(graden ? w * 180 / Math.PI : w);
  const VAST = { R: new Q(8.3144621, [2, 1, -2, 0, -1]), kb: new Q(1.3806488e-23, [2, 1, -2, 0, -1]), sb: new Q(5.670373e-8, [0, 1, -3, 0, -4]), h, RH, kw: new Q(2.8977721e-3, [1, 0, 0, 0, 1]), g, G, c, mp, qe: e, me: q(me, 'kg'), k: new Q(8.99e9, [3, 1, -4, -2, 0]), eps: new Q(8.854187817e-12, [-3, -1, 4, 2, 0]), mu: new Q(4e-7 * Math.PI, [1, 1, -2, -2, 0]), pi: q(Math.PI) };
  const F = { log: (x) => q(Math.log10(x.getal)), ln: (x) => q(Math.log(x.getal)), sqrt: (x) => x.tot(0.5), sin: (x) => q(sin(x.getal)), cos: (x) => q(cos(x.getal)), tan: (x) => q(sin(x.getal) / cos(x.getal)), asin: (x) => boog(Math.asin(x.getal)), acos: (x) => boog(Math.acos(x.getal)), atan: (x) => boog(Math.atan(x.getal)) };
  const atoom = () => {
    const x = t[i++];
    if (x === '(') { const a = som(); pak(')'); return a; }
    if (/^\d/.test(x || '')) return t[i]?.[0] === '[' ? q(Number(x), t[i++].slice(1, -1)) : q(Number(x));
    if (F[x]) { pak('('); const a = som(); pak(')'); return F[x](a); }
    if (VAST[x]) return VAST[x];
    throw new Error(`onbekend in berekening: ${x}`);
  };
  const a = som(); if (i !== t.length) throw new Error('berekening niet helemaal gelezen: ' + tekst); return a;
}

/* ---------- een antwoord uit de tekst lezen ---------- */
function lees(t) {
  const m = t.replace(/^.* en (?=[\d,]+ keer)/, '').replace(/ keer zo groot$/, '').match(/^([+−-]?)(\d+(?:,\d+)?)(?:·10\^(-?\d+))?\s*(.*)$/);
  if (!m) throw new Error('kan antwoord niet lezen: ' + t);
  const cijfers = m[2].replace(',', '').replace(/^0+(?=\d)/, '');
  return { w: (m[1] && m[1] !== '+' ? -1 : 1) * Number(m[2].replace(',', '.')) * 10 ** Number(m[3] || 0), sig: cijfers.length, stap: 10 ** (Number(m[3] || 0) - (m[2].split(',')[1] || '').length), dec: m[3] ? null : (m[2].split(',')[1] || '').length, e: m[4] };
}
const past = (a, x) => Math.abs(a.w - x) <= a.stap * 0.5 * (1 + 1e-6);

/* ---------- alle vragen langslopen ---------- */
const perDoel = {}, proef = {};
const fouten = [], gezien = new Set(), telling = {};
let nagerekend = 0;
const doelen = new Set(SUBS.flatMap((s) => s.doelen.map((_, i) => `${s.id}.${i + 1}`)));
for (const b of readdirSync(new URL('../js/vragen/', import.meta.url))) {
  const { default: lijst } = await import('../js/vragen/' + b);
  for (const v of lijst) {
    const mis = (t) => fouten.push(`${v.id}: ${t}`);
    if (gezien.has(v.id)) mis('dubbele id'); gezien.add(v.id);
    if (!/^W([1-9]|10)$/.test(v.ld) && !doelen.has(v.ld)) mis('onbekend leerdoel ' + v.ld);
    if (![3, 4].includes(v.o.length)) mis('geen 3 of 4 antwoorden');
    if (v.f.length !== v.o.length - 1) mis('niet bij elk fout antwoord een uitleg');
    if (new Set(v.o).size !== v.o.length) mis('twee gelijke antwoorden');
    if (!v.u || !v.b) mis('uitleg of bron ontbreekt');
    for (const t of [v.v, v.u, v.b, ...v.o, ...v.f]) { try { wis(t); } catch (err) { mis('formule: ' + err.message); } }
    if (b === 'instap.js') telling[v.ld[0]] = (telling[v.ld[0]] || 0) + 1;
    if (v.proef) (proef[v.proef] ??= {})[v.ld.slice(0, 3)] = (proef[v.proef][v.ld.slice(0, 3)] || 0) + 1; else if (b !== 'instap.js') perDoel[v.ld] = (perDoel[v.ld] || 0) + 1;
    if (v.s !== 'r') { if (INZICHT[v.id] && !INZICHT[v.id]()) mis('inzichtvraag klopt niet'); continue; }
    if (LOS[v.id]) { if (!LOS[v.id]()) mis('losse controle klopt niet'); nagerekend++; continue; }
    const som = v.som ? { sig: v.sig, dec: v.dec, goed: () => reken(v.som[0]), fout: v.som.slice(1).map((x) => reken(x, true).getal) } : SOM[v.id];
    if (!som) { mis('rekenvraag zonder berekening'); continue; }
    try {
      const a = v.o.map(lees), goed = som.goed();
      goed.gelijk(q(1, a[0].e));
      const x = uit(goed, a[0].e);
      if (!past(a[0], x)) mis(`antwoord ${v.o[0]} maar berekend ${x}`);
      if (som.sig ? a[0].sig !== som.sig : a[0].dec !== som.dec) mis(`significantie van ${v.o[0]} klopt niet`);
      som.fout.forEach((y, i) => { if (!past(a[i + 1], y)) mis(`fout antwoord ${v.o[i + 1]} maar de denkfout geeft ${y}`); });
      if (v.id !== 'i24') a.forEach((y, i) => { if (y.e !== a[0].e) mis('antwoorden met verschillende eenheden'); if (i && y.e !== 'dB' && Math.abs(y.w - a[0].w) < 0.03 * Math.abs(a[0].w)) mis('fout antwoord ligt te dicht bij het goede'); });
      if (som.fout.length !== v.f.length) mis('aantal denkfouten klopt niet');
      nagerekend++;
    } catch (err) { mis(err.message); }
  }
}
for (const [d, n] of Object.entries({ 1: 9, 2: 3, 3: 4, 4: 7, 5: 3, 6: 4 })) if (telling[d] !== n) fouten.push(`instaptoets: domein ${d} heeft ${telling[d]} vragen in plaats van ${n}`);
if (DOMEINEN.reduce((t, d) => t + d.vragen, 0) !== 60 || doelen.size !== 176) fouten.push('toetsmatrijs klopt niet');
for (const f of FORMULES) { if (!SUBS.some((s) => s.id === f[4])) fouten.push('formule bij onbekend subdomein: ' + f[0]); try { wis(`$${f[1]}$`); } catch (err) { fouten.push(`formule ${f[0]}: ${err.message}`); } }
const inLes = new Set(LESSEN.flatMap((l) => l.ld));
for (const l of LESSEN) {
  const mis = (t) => fouten.push(`les ${l.id}: ${t}`);
  for (const t of [...l.kern, l.vb.v, ...l.vb.stap, l.fout, l.diep, l.vmbo]) try { wis(t); } catch (err) { mis(err.message); }
  for (const f of l.formules) if (!FORMULES.some((x) => x[0] === f)) mis('onbekende formule ' + f);
  for (const [t, som] of l.vb.som) try { const a = lees(t), y = reken(som); y.gelijk(q(1, a.e)); if (!past(a, uit(y, a.e))) mis(`voorbeeld geeft ${t}, berekend ${uit(y, a.e)}`); } catch (err) { mis(err.message); }
}
for (const d of [...doelen].filter((x) => LESSEN.some((l) => l.ld[0][0] === x[0]))) if (!inLes.has(d)) fouten.push(`leerdoel ${d} heeft geen les`); else if ((perDoel[d] || 0) < 3) fouten.push(`leerdoel ${d} heeft maar ${perDoel[d] || 0} oefenvragen`);
const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
for (const m of ['js/', 'js/lessen/', 'js/vragen/']) for (const b of readdirSync(new URL('../' + m, import.meta.url))) if (b.endsWith('.js') && !sw.includes(`'./${m}${b}'`)) fouten.push(`${m}${b} ontbreekt in sw.js, dus niet offline`);

console.log(`${gezien.size} vragen, ${nagerekend} nagerekend, ${FORMULES.length} formules, ${fouten.length} fouten`);
console.log('voor proeftoetsen bewaard:', JSON.stringify(proef));
fouten.forEach((f) => console.log('- ' + f));
process.exitCode = fouten.length ? 1 : 0;
