// Rekent uit de antwoorden: kaart per subdomein, wat er herhaald moet worden en het studieplan.
import { DOMEINEN, SUBS } from './stof.js';
import { DAG, iso, dag, plusDagen, leerweek, hussel } from './hulp.js';
import { volgende, wacht } from './fsrs.js';
import * as opslag from './opslag.js';
import instap from './vragen/instap.js';
import wiskunde from './vragen/wiskunde.js';
import m1 from './vragen/m1-bewegingen.js';
import m2 from './vragen/m2-krachten.js';
import m3 from './vragen/m3-behoud.js';
import m4 from './vragen/m4-vloeistoffen.js';
import e1 from './vragen/e1-lading.js';
import e2 from './vragen/e2-stroom.js';
import e3 from './vragen/e3-magnetisme.js';
import e4 from './vragen/e4-golven.js';
import t1 from './vragen/t1-trillingen.js';
import t2 from './vragen/t2-geluid.js';
import k1 from './vragen/k1-atoom.js';
import k2 from './vragen/k2-kern.js';
import h1 from './vragen/h1-temperatuur.js';
import h2 from './vragen/h2-warmte.js';
import h3 from './vragen/h3-gassen.js';
import o1 from './vragen/o1-lenzen.js';
import o2 from './vragen/o2-golfoptica.js';
import o3 from './vragen/o3-oog.js';
import wm from './vragen/w-mechanica.js';
import warmte from './lessen/warmte.js';
import optica from './lessen/optica.js';
import mechanica from './lessen/mechanica.js';
import elektriciteit from './lessen/elektriciteit.js';
import golven from './lessen/golven.js';
import modern from './lessen/modern.js';

export const GENOEG = 5;      // minder antwoorden dan dit: nog geen kleur
export const VRAGEN = new Map([...instap, ...wiskunde, ...wm, ...m1, ...m2, ...m3, ...m4, ...e1, ...e2, ...e3, ...e4, ...t1, ...t2, ...k1, ...k2, ...h1, ...h2, ...h3, ...o1, ...o2, ...o3].map((v) => [v.id, v]));
export const subVan = (v) => (v.ld[0] === 'W' ? v.ld : v.ld.split('.').slice(0, 2).join('.'));

// Een vraag is te zien als hij niet als twijfel is gemarkeerd of gemeld, of als hij daarna is goedgekeurd.
export function status(v) {
  let st = v.twijfel ? 'twijfel' : 'goed';
  for (const x of opslag.alles()) if (x.k === v.id) { if (x.s === 'meld') st = 'gemeld'; if (x.s === 'oordeel') st = x.w.wat; }
  return st;
}
export const zichtbaar = (v) => status(v) === 'goed';

export const kleur = (goed, n) => (n < GENOEG ? 'grijs' : goed / n >= 0.75 ? 'groen' : goed / n >= 0.5 ? 'oranje' : 'rood');
export const WOORD = { grijs: 'nog te weinig gemeten', groen: 'sterk', oranje: 'redelijk', rood: 'zwak' };

// Per subdomein telt van elke vraag het laatste antwoord. Goed gegokt telt half.
export function kaart() {
  const laatst = new Map();
  for (const x of opslag.antwoorden()) if (VRAGEN.has(x.k)) laatst.set(x.k, x.w);
  const per = {};
  for (const [id, w] of laatst) { const p = per[subVan(VRAGEN.get(id))] ??= { goed: 0, n: 0 }; p.n++; p.goed += w.g ? (w.z === 1 ? 0.5 : 1) : 0; }
  const subs = Object.fromEntries(SUBS.map((s) => { const p = per[s.id] || { goed: 0, n: 0 }; return [s.id, { ...p, kleur: kleur(p.goed, p.n) }]; }));
  const domeinen = Object.fromEntries(DOMEINEN.map((d) => { const p = d.subs.reduce((t, s) => ({ goed: t.goed + subs[s.id].goed, n: t.n + subs[s.id].n }), { goed: 0, n: 0 }); return [d.id, { ...p, kleur: kleur(p.goed, p.n) }]; }));
  return { subs, domeinen, per };
}

// Herhalen: zeker maar fout komt meteen terug, daarna de rest op volgorde van achterstand.
export function herhalen(nu = Date.now()) {
  const k = new Map();
  for (const x of opslag.antwoorden()) {
    if (!VRAGEN.has(x.k)) continue;
    const o = k.get(x.k), cijfer = x.w.g ? { 3: 3, 2: 2, 1: 1 }[x.w.z] : 1;
    const st = volgende(o?.st, cijfer, o ? (x.op - o.op) / DAG : 0);
    const zekerFout = !x.w.g && x.w.z === 3;
    k.set(x.k, { st, op: x.op, zekerFout, tot: x.op + (zekerFout ? 0 : (cijfer === 1 ? 1 : wacht(st.s)) * DAG - DAG / 4) });
  }
  return [...k].filter(([id, x]) => x.tot <= nu && zichtbaar(VRAGEN.get(id))).sort((a, b) => b[1].zekerFout - a[1].zekerFout || a[1].tot - b[1].tot).map(([id]) => VRAGEN.get(id));
}

export const instapKlaar = () => opslag.laatste('inst', 'instapKlaar');
export const instapVragen = () => instap.filter(zichtbaar);
export const wiskundeVragen = () => wiskunde.filter(zichtbaar);

/* ---------- lessen en oefensessies ---------- */
export const LESSEN = [...mechanica, ...warmte, ...golven, ...elektriciteit, ...optica, ...modern];
export const lessenVan = (sub) => LESSEN.filter((l) => l.ld[0].startsWith(sub + '.'));
// Vragen voor een proeftoets en de instaptoets komen nooit als nieuwe vraag in een oefening.
const VAST = new Set(instap.map((v) => v.id));
const OEFEN = [...VRAGEN.values()].filter((v) => !v.proef && !VAST.has(v.id));
const gemaakt = () => new Map(opslag.antwoorden().map((x) => [x.k, x.op]));
export function voortgang(lds) { const g = gemaakt(), l = OEFEN.filter((v) => lds.includes(v.ld)); return { n: l.length, klaar: l.filter((v) => g.has(v.id)).length }; }

// Eén onderwerp oefenen: eerst wat je nog niet had, daarna wat het langst geleden is.
export function onderwerp(lds, n = 10) {
  const g = gemaakt();
  return hussel(OEFEN.filter((v) => lds.includes(v.ld) && zichtbaar(v))).sort((a, b) => (g.get(a.id) || 0) - (g.get(b.id) || 0)).slice(0, n);
}
// Hoeveel vragen in de tijd passen: jouw eigen tempo (middelste van de laatste 40) plus tijd voor de uitleg.
export function aantal(minuten) {
  const t = opslag.antwoorden().slice(-40).map((x) => x.w.t).sort((a, b) => a - b), tempo = t.length < 5 ? 90 : Math.min(180, Math.max(45, t[t.length >> 1]));
  return Math.max(3, Math.round(minuten * 60 / (tempo + 45)));
}
// Nieuwe vragen, verdeeld over de subdomeinen: zwak en zwaarwegend krijgt er meer. Binnen een subdomein eerst het leerdoel met de minste antwoorden.
function nieuw(n) {
  const g = gemaakt(), { subs } = kaart(), per = {}, doel = {};
  for (const v of OEFEN) if (v.ld[0] !== 'W') { if (g.has(v.id)) doel[v.ld] = (doel[v.ld] || 0) + 1; else if (zichtbaar(v)) (per[subVan(v)] ??= []).push(v); }
  const rij = Object.entries(per).map(([id, l]) => { const s = SUBS.find((x) => x.id === id), k = subs[id]; return { l: hussel(l), belang: s.gewicht * (1.2 - (k.goed + 1) / (k.n + 2)), al: 0 }; });
  const uit = [];
  while (uit.length < n) {
    const x = rij.filter((y) => y.l.length).sort((a, b) => b.belang / (b.al + 1) - a.belang / (a.al + 1))[0];
    if (!x) break;
    const v = x.l.reduce((a, b) => ((doel[b.ld] || 0) < (doel[a.ld] || 0) ? b : a));
    x.l.splice(x.l.indexOf(v), 1); x.al++; doel[v.ld] = (doel[v.ld] || 0) + 1; uit.push(v);
  }
  return uit;
}
// Een sessie: hoogstens 60% herhaling zolang er nieuwe vragen zijn. Zeker maar fout staat vooraan, de rest door elkaar.
export function oefensessie(minuten) {
  const n = aantal(minuten), her = herhalen(), vers = nieuw(n - Math.min(her.length, Math.ceil(n * 0.6)));
  const oud = her.slice(0, n - vers.length), laatst = new Map(opslag.antwoorden().map((x) => [x.k, x.w]));
  const eerst = oud.filter((v) => { const w = laatst.get(v.id); return !w.g && w.z === 3; });
  return [...eerst, ...hussel([...oud.filter((v) => !eerst.includes(v)), ...vers])];
}
// Volgende les: het belangrijkste subdomein uit je plan, eerste les waarvan nog geen helft van de vragen is gemaakt.
export function volgendeLes() {
  const orde = plan().werk.map((x) => x.s.id);
  return [...LESSEN].sort((a, b) => plek(orde, a) - plek(orde, b)).find((l) => { const v = voortgang(l.ld); return v.klaar < v.n / 2; });
}
const plek = (orde, l) => { const i = orde.indexOf(l.ld[0].slice(0, 3)); return i < 0 ? 99 : i; };

/* ---------- studieplan ---------- */
const MIN_PER_VRAAG = 70;     // ruwe schatting: studietijd per toetsvraag, inclusief herhalen
export const PROEF_UREN = 10; // drie proeftoetsen met nabespreking
export function plan(nu = new Date()) {
  const klaar = new Set(opslag.alles().filter((x) => x.s === 'proef').map((x) => x.k)).size, proefMin = Math.round(PROEF_UREN * 60 * (3 - klaar) / 3);
  const { subs, domeinen } = kaart(), week = opslag.inst('minuten', 60), toets = opslag.inst('toetsdatum', '');
  const werk = SUBS.map((s) => {
    const d = domeinen[s.domein.id], pd = (d.goed + 1) / (d.n + 2), p = (subs[s.id].goed + 2 * pd) / (subs[s.id].n + 2);
    return { s, zwak: 1 - p, belang: s.gewicht * (1 - p), min: subs[s.id].kleur === 'groen' ? 0 : Math.round(s.gewicht * MIN_PER_VRAAG * (0.5 + 1 - p) / 5) * 5 };
  }).filter((x) => x.min > 0).sort((a, b) => b.belang - a.belang);
  const begin = leerweek(nu), totaal = werk.reduce((t, x) => t + x.min, 0) + proefMin;
  const start = dag(opslag.inst('planStart', iso(begin)));
  const weken = [];
  const rij = [...werk.map((x) => ({ s: x.s, min: x.min })), ...(proefMin ? [{ proef: true, min: proefMin }] : [])];
  for (let i = 0; rij.length && i < 400; i++) {
    const m = plusDagen(begin, 7 * i), sleutel = iso(m), nr = Math.round((m - start) / DAG / 7) + 1;
    const rust = opslag.laatste('rust', sleutel) ?? (nr > 0 && nr % 8 === 0);
    const w = { m, sleutel, rust, delen: [] };
    let over = rust ? 0 : week;
    while (over > 0 && rij.length) { const x = rij[0], n = Math.min(over, x.min); w.delen.push({ ...x, min: n }); x.min -= n; over -= n; if (x.min <= 0) rij.shift(); }
    weken.push(w);
  }
  let past = null;
  if (toets) { const n = weken.filter((w) => w.rust && w.sleutel < toets).length, over = Math.max(0, Math.floor((dag(toets) - begin) / DAG / 7) - n); past = { over, nodig: over ? Math.ceil(totaal / over / 5) * 5 : null, ok: over * week >= totaal }; }
  return { werk, weken, totaal, week, toets, past, eind: plusDagen(weken.at(-1)?.m || begin, 6) };
}
