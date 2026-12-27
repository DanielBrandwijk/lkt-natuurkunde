// Leest vragen uit gewone tekst. Eén vraag:
//   #id leerdoel soort [opties]   soort: r rekenen, i inzicht, k kennis
//                                 opties: p1 p2 p3 = bewaard voor proeftoets 1, 2 of 3
//                                         s3 = 3 significante cijfers (anders 2), d1 = 1 decimaal in plaats van significantie
//                                         twijfel = alleen in de controlelijst
//   V vraag
//   G van tot stap / van tot stap / x,y x,y ... / naam x-as / naam y-as      (alleen bij een grafiek)
//                                 in plaats van punten: sin A T, exp A halveringstijd, of staaf x,y x,y ...
//                                 punten mogen een letter krijgen: x,y:A op de lijn, *x,y:A los in het vlak
//   T breedte hoogte / onderdelen / beschrijving                          (losse tekening, zie figuur.js)
//   = goed antwoord | berekening                                             (berekening alleen bij r)
//   x fout antwoord | berekening van de denkfout | waarom het fout is        (bij i en k zonder berekening)
//   U uitleg
//   B bladzijde in het formuleboekje, 0 = staat er niet in
// De berekeningen worden nagerekend door tools/narekenen.mjs.
import { SUBS, WISKUNDE } from './stof.js';
import { grafiek, tekening } from './figuur.js';

const nr = (t) => t.trim().split(/\s+/).map(Number);
function herkomst(ld, blz) {
  if (ld[0] === 'W') return `eigen uitleg bij wiskunde, onderdeel ${WISKUNDE[ld.slice(1) - 1].toLowerCase()}`;
  const s = SUBS.find((x) => ld.startsWith(x.id + '.'));
  return `toetsgids p. ${s.tg}, leerdoel ${ld}; ${blz && blz !== '0' ? `formuleboekje p. ${blz}` : 'staat niet als formule in het formuleboekje'}`;
}
export function bron(tekst) {
  return tekst.trim().split(/\n\s*\n(?=#)/).map((blok) => {
    const [kop, ...regels] = blok.trim().split('\n');
    const [id, ld, s, ...opties] = kop.slice(1).split(/\s+/);
    const v = { id, ld, s, v: '', o: [], f: [], u: '', b: '' };
    if (s === 'r') { v.som = []; v.sig = 2; }
    for (const x of opties) { if (x === 'twijfel') { v.twijfel = true; continue; } const n = Number(x.slice(1)); if (x[0] === 'p') v.proef = n; else if (x[0] === 's') v.sig = n; else if (x[0] === 'd') { v.dec = n; delete v.sig; } else throw new Error(`${id}: onbekende optie ${x}`); }
    let blz = '0';
    for (const r of regels) {
      const t = r.slice(2).trim(), d = t.split(' | ');
      if (r[0] === 'V') v.v = t;
      else if (r[0] === 'U') v.u = t;
      else if (r[0] === 'B') blz = t;
      else if (r[0] === 'G') { const [x, y, p, xl, yl] = t.split(' / '); const w = p.trim().split(/\s+/), vorm = /^[a-z]/.test(w[0]) ? w.shift() : undefined; v.fig = grafiek({ x: nr(x), y: nr(y), p: vorm === 'sin' || vorm === 'exp' ? [w.map(Number)] : w.map((q) => { const [, ster, a, b, , l] = q.match(/^(\*?)([-\d.]+),([-\d.]+)(:(\S+))?$/), u = [Number(a), Number(b)]; if (l) u.push(l); if (ster) u.los = true; return u; }), xl, yl, vorm }); }
      else if (r[0] === 'T') v.fig = tekening(t);
      else if (r[0] === '=' || r[0] === 'x') {
        if (d.length !== (r[0] === '=' ? 1 : 2) + (s === 'r' ? 1 : 0)) throw new Error(`${id}: regel klopt niet: ${r}`);
        v.o.push(d[0]); if (s === 'r') v.som.push(d[1]); if (r[0] === 'x') v.f.push(d.at(-1));
      } else throw new Error(`${id}: onbekende regel: ${r}`);
    }
    v.b = herkomst(ld, blz);
    return v;
  });
}
