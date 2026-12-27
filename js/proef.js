// Proeftoets: 60 vragen in 2,5 uur, vrij bladeren en markeren zoals in de echte toets, daarna een analyse.
// Tijdens de toets staat alles in lkt.proef; bij het inleveren wordt het één gebeurtenis 'proef' plus 60 antwoorden.
import { DOMEINEN, SUBS } from './stof.js';
import { wis, veilig } from './formule.js';
import { lees, bewaar, kort, lang, hussel } from './hulp.js';
import * as opslag from './opslag.js';
import * as stand from './stand.js';

export const DUUR = 150 * 60000;
export const SOORTEN = { kennis: ['Kennis', 'Je kende de formule, het begrip of het feit niet.', 'Lees de les nog eens en leer de formules die niet in het boekje staan.'],
  inzicht: ['Inzicht', 'Je kende het wel, maar koos de verkeerde aanpak of redenering.', 'Maak meer vragen zonder berekening en leg na elke vraag hardop uit waarom de andere antwoorden fout zijn.'],
  rekenen: ['Rekenen', 'De aanpak klopte, maar het ging mis bij eenheden, omzetten of de rekenmachine.', 'Schrijf bij elke rekenvraag de eenheden mee en schat vooraf hoe groot het antwoord ongeveer is.'],
  lezen: ['Lezen', 'Je zag een woord, gegeven of grafiek over het hoofd.', 'Onderstreep op je kladpapier wat er gevraagd wordt en lees de vraag nog één keer voordat je kiest.'] };
const vragenVan = (nr) => [...stand.VRAGEN.values()].filter((v) => v.proef === nr && stand.zichtbaar(v));
export const uitslagen = (nr) => opslag.alles().filter((x) => x.s === 'proef' && (!nr || x.k === String(nr)));
export const lopend = () => lees('proef');

/* ---------- klok en antwoorden ---------- */
let p = null, klok = null, gezien = null, h = null;
export const actief = () => !!p;
export function koppel(hulp) { h = hulp; }
const gebruikt = (q) => Math.min(DUUR, q.gebruikt + (q.sinds ? Math.max(0, Date.now() - q.sinds) : 0));
export const over = (q) => DUUR - gebruikt(q);
export const tijd = (ms) => { const m = Math.ceil(ms / 60000); return ms < 5 * 60000 ? `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}` : m >= 60 ? `${Math.floor(m / 60)} u ${m % 60} min` : `${m} min`; };
// Staat de toets in twee vensters open, dan geldt alleen het laatst geopende. Zo kan hij niet dubbel worden ingeleverd.
function mijn() {
  if (!p) return false;
  if (lopend()?.venster === p.venster) return true;
  sluit(); h.klaar(); h.teken(); h.melding('Deze toets gaat in een ander venster verder.');
  return false;
}
const vast = () => { if (!mijn()) return false; if (!bewaar('proef', p)) h.melding('Let op: dit toestel kan je antwoorden niet bewaren. Sluit de app niet.'); return true; };
addEventListener('storage', (e) => { if (e.key === 'lkt.proef') mijn(); });
// Tijd per vraag telt alleen als de vraag in beeld is.
function boek() { if (p && gezien) { const id = p.ids[p.i]; p.t[id] = (p.t[id] || 0) + Date.now() - gezien; gezien = document.hidden ? null : Date.now(); vast(); } }
document.addEventListener('visibilitychange', () => { if (!p) return; if (document.hidden) boek(); else { gezien = Date.now(); tik(); } });

export function begin(nr) {
  const v = vragenVan(nr);
  if (!v.length) return h.melding('Deze proeftoets is nu niet beschikbaar.');
  const ids = DOMEINEN.flatMap((d) => hussel(v.filter((x) => x.ld[0] === d.id))).map((x) => x.id);
  const ok = bewaar('proef', { nr, ids, volg: Object.fromEntries(ids.map((id) => [id, h.volgorde(stand.VRAGEN.get(id))])), i: 0, ant: {}, mark: {}, t: {}, gebruikt: 0, sinds: null, pauzes: 0, start: Date.now() });
  if (!ok) return h.melding('Dit toestel kan de toets niet bewaren. Maak ruimte vrij en probeer het opnieuw.');
  verder();
}
export function verder() {
  p = lopend(); if (!p) return;
  const waar = p.ids[p.i];
  p.ids = p.ids.filter((id) => stand.VRAGEN.has(id)); p.i = Math.max(0, p.ids.indexOf(waar)); // een update kan een vraag hebben weggehaald
  p.venster = crypto.randomUUID(); bewaar('proef', p); h.leegZoek();
  if (over(p) <= 0) return inleveren(true);
  p.sinds ??= Date.now(); gezien = Date.now(); vast();
  clearInterval(klok); klok = setInterval(tik, 1000);
  history.pushState({ sessie: 1 }, ''); h.teken();
}
function tik() {
  if (!p) return;
  if (over(p) <= 0) return inleveren(true);
  const k = document.querySelector('#klok'); if (k) k.textContent = `nog ${tijd(over(p))}`;
}
// Was de app dicht toen de tijd om was, dan wordt de toets bij het openen ingeleverd.
export function opTijd() { const q = lopend(); if (p || !q || over(q) > 0 || !h.magNu()) return false; verder(); return true; }
export function pauze() {
  if (!p) return;
  boek(); if (!mijn()) return;
  p.gebruikt = gebruikt(p); p.sinds = null; p.pauzes++; vast(); sluit();
  h.melding('Gepauzeerd. De klok staat stil.'); h.teken();
}
function sluit() { clearInterval(klok); p = null; gezien = null; }
export function kies(o) { p.ant[p.ids[p.i]] = o; if (!vast()) return; teken(false); document.querySelector(`[data-o="${o}"]`)?.focus({ preventScroll: true }); }
export function markeer() { const id = p.ids[p.i]; if (p.mark[id]) delete p.mark[id]; else p.mark[id] = 1; if (!vast()) return; teken(false); document.querySelector('[data-doe=pmark]')?.focus({ preventScroll: true }); }
export function ga(i) { if (i < 0 || i >= p.ids.length) return; boek(); if (!p) return; p.i = i; if (vast()) teken(); }
export const stap = (d) => ga(p.i + d);

let bezig = false;
export async function inleveren(tijdOp = false) {
  if (bezig || !mijn()) return;
  bezig = true;
  let x;
  try {
    boek();
    const q = p, r = q.ids.map((id) => [id, q.ant[id] ?? -1, Math.round((q.t[id] || 0) / 1000), q.mark[id] ? 1 : 0]);
    [x] = await opslag.voegAllesToe([['proef', String(q.nr), { start: q.start, duur: Math.round(gebruikt(q) / 1000), pauzes: q.pauzes, op: tijdOp ? 1 : 0, r }],
      ...r.map(([id, o, t]) => ['antw', id, { g: o === 0 ? 1 : 0, z: 2, o: o < 0 ? null : o, t, m: 'proef' + q.nr }])]);
    bewaar('proef', null); sluit();
  } catch {
    if (p && over(p) <= 0) { sluit(); h.klaar(); h.teken(); }
    return h.melding('Bewaren lukt niet. Je antwoorden staan nog klaar; probeer het opnieuw.');
  } finally { bezig = false; }
  h.klaar(); uitslag(x.id);
  h.melding(tijdOp ? 'De tijd is voorbij. Je toets is ingeleverd.' : 'Ingeleverd.');
}

/* ---------- toetsscherm ---------- */
export function teken(boven = true) {
  const id = p.ids[p.i], v = stand.VRAGEN.get(id), n = p.ids.length, d = DOMEINEN.find((x) => x.id === v.ld[0]);
  h.toon(`<header class="kopbalk"><button class="klein-knop" data-doe="ppauze">Pauze</button><span id="klok">nog ${tijd(over(p))}</span><button class="klein-knop" data-doe="formulevenster">Formules</button></header>
    <progress max="${n}" value="${Object.keys(p.ant).length}" aria-label="Beantwoorde vragen"></progress>
    <p class="klein">Vraag ${p.i + 1} van ${n}. ${veilig(d.naam)}</p>
    <h1 class="vraag">${wis(v.v)}</h1>${v.fig || ''}
    <div class="opties" role="radiogroup" aria-label="Antwoorden">${p.volg[id].map((o, i) => `<button role="radio" aria-checked="${p.ant[id] === o}" class="optie" data-doe="pkies" data-o="${o}"><span class="letter">${'ABCD'[i]}</span><span>${wis(v.o[o])}</span></button>`).join('')}</div>
    <div class="knoppen"><button class="klein-knop" data-doe="pmark" aria-pressed="${!!p.mark[id]}">${p.mark[id] ? '⚑ Gemarkeerd' : '⚐ Markeren'}</button><button class="klein-knop" data-doe="poverzicht">Overzicht en inleveren</button></div>
    <div class="knoppen drie"><button class="knop tweede" data-doe="pstap" data-d="-1"${p.i ? '' : ' disabled'}>Vorige</button>${p.i + 1 < n ? '<button class="knop" data-doe="pstap" data-d="1">Volgende</button>' : '<button class="knop" data-doe="poverzicht">Naar het overzicht</button>'}</div>`, boven);
}
export function overzicht() {
  const open = p.ids.filter((id) => p.ant[id] === undefined).length, m = Object.keys(p.mark).length;
  h.open('Overzicht', `<p>${open ? `<b>${open} ${open === 1 ? 'vraag is' : 'vragen zijn'} nog open.</b> Een fout antwoord kost geen punten, dus vul altijd iets in.` : 'Alle vragen zijn beantwoord.'}${m ? ` ${m} gemarkeerd (⚑).` : ''}</p>
    ${DOMEINEN.map((d) => { const l = p.ids.map((id, i) => [id, i]).filter(([id]) => stand.VRAGEN.get(id).ld[0] === d.id); return l.length ? `<h3>${veilig(d.naam)}</h3><div class="nummers">${l.map(([id, i]) => { const b = p.ant[id] !== undefined; return `<button data-doe="pga" data-i="${i}" class="${b ? 'vol' : ''}"${i === p.i ? ' aria-current="true"' : ''} aria-label="Vraag ${i + 1}, ${b ? 'beantwoord' : 'open'}${p.mark[id] ? ', gemarkeerd' : ''}">${i + 1}${p.mark[id] ? '<sup>⚑</sup>' : ''}</button>`; }).join('')}</div>` : ''; }).join('')}
    <p class="klein">Een gevuld nummer is beantwoord, een leeg nummer is nog open.</p>
    <details class="kaartje"><summary>Inleveren</summary><p>Na het inleveren kun je niets meer veranderen.${open ? ` Er ${open === 1 ? 'staat nog 1 vraag' : `staan nog ${open} vragen`} open.` : ''}</p><button class="knop" data-doe="plever">Definitief inleveren</button></details>`);
}

/* ---------- begin ---------- */
export function kaartje() {
  const q = lopend();
  if (q) { const nog = over(q); return `<section class="kaartje hoofd"><h2>Proeftoets ${q.nr} is bezig</h2><p>${nog <= 0 ? 'De tijd is voorbij.' : `Nog ${tijd(nog)}. ${q.sinds ? 'De klok loopt door.' : 'De klok staat stil.'}`} ${Object.keys(q.ant).length} van ${q.ids.length} beantwoord.</p><button class="knop" data-doe="pverder">${nog <= 0 ? 'Naar de uitslag' : 'Verder'}</button><button class="regel" data-doe="pweg">Toets weggooien</button></section>`; }
  return `<section class="kaartje"><h2>Proeftoetsen</h2><p>Drie volledige toetsen: 60 vragen in 2,5 uur, verdeeld zoals de echte toets.</p>${[1, 2, 3].map((nr) => { const u = uitslagen(nr).at(-1); return `<button class="regel" data-doe="pinfo" data-nr="${nr}">Proeftoets ${nr}<small>${u ? `${goed(u)} van ${rijen(u).length} goed op ${kort(new Date(u.op))}` : 'nog niet gemaakt'}</small></button>`; }).join('')}</section>`;
}
export const weg = () => bewaar('proef', null);
export const wegVraag = () => h.open('Toets weggooien', `<p>Je antwoorden van deze toets verdwijnen en tellen nergens mee. Dit kun je niet terugdraaien. De vragen heb je dan wel al gezien.</p><button class="knop" data-doe="pwegja">Ja, weggooien</button>`);
export function info(nr) {
  const l = uitslagen(nr), n = vragenVan(nr).length;
  h.open(`Proeftoets ${nr}`, `${l.length ? `<h3>Je uitslagen</h3>${l.map((u) => `<button class="regel" data-doe="puitslag" data-id="${u.id}">${goed(u)} van ${rijen(u).length} goed<small>${lang(new Date(u.op))}</small></button>`).reverse().join('')}<p class="kaartje let">Je hebt deze vragen al gezien. Een nieuwe score valt daardoor waarschijnlijk te hoog uit.</p>` : `<p class="kaartje let">Een proeftoets geeft maar één keer een eerlijke meting. Bewaar hem tot je de meeste onderwerpen hebt geoefend.</p>`}
    <ul><li>${n} vragen in 2,5 uur, met 3 of 4 antwoorden. Plan er een rustig dagdeel voor.${n < 60 ? ' Vragen die je hebt gemeld, doen niet mee.' : ''}</li><li>Leg klaar: een niet-grafische rekenmachine, geodriehoek, pen en kladpapier. Bij Formules zie je alleen wat in het officiële boekje staat.</li><li>Je kunt vrij bladeren en vragen markeren. De uitleg komt pas na het inleveren.</li><li>De klok loopt door als je de app sluit. Met Pauze staat hij stil, maar in de echte toets kan dat niet.</li><li>Maak de toets af op dit toestel. Na het inleveren zie je de uitslag ook op je andere toestel, als je bent ingelogd.</li></ul>
    <button class="knop" data-doe="pbegin" data-nr="${nr}">${l.length ? 'Maak hem opnieuw' : 'Start de proeftoets'}</button>`);
}

/* ---------- uitslag ---------- */
const rijen = (u) => u.w.r.filter((x) => stand.VRAGEN.has(x[0]));
const goed = (u) => rijen(u).filter((x) => x[1] === 0).length;
const min = (s) => String((s / 60).toFixed(1)).replace('.', ',') + ' min';
const voorstel = (v, o, t) => (t < 20 ? 'lezen' : { r: 'rekenen', i: 'inzicht', k: 'kennis' }[v.s]);
const gekozen = (uid, id) => opslag.laatste('fout', `${uid}:${id}`);
function foutBlok(u) {
  const mis = rijen(u).filter((x) => x[1] > 0), tel = {};
  for (const [id] of mis) { const k = gekozen(u.id, id); if (k) tel[k] = (tel[k] || 0) + 1; }
  const n = Object.values(tel).reduce((a, b) => a + b, 0), top = Math.max(0, ...Object.values(tel)), veel = Object.keys(SOORTEN).filter((k) => tel[k] === top && top);
  if (!mis.length) return '<h2>Soort fout</h2><p>Je had geen foute antwoorden.</p>';
  return `<h2>Soort fout</h2><p>${n < mis.length ? `Kies hieronder bij elke foute vraag wat er misging. Nog ${mis.length - n} van ${mis.length} te kiezen.` : 'Je hebt alle fouten ingedeeld.'}</p><ul class="delen">${Object.entries(SOORTEN).map(([k, [naam]]) => `<li><span>${naam}</span><span>${tel[k] || 0}</span></li>`).join('')}</ul>${n >= Math.min(5, mis.length) ? veel.map((k) => `<p><b>${SOORTEN[k][0]}:</b> ${SOORTEN[k][2]}</p>`).join('') : ''}`;
}
const soortKnoppen = (u, v, o, t) => { const k = gekozen(u.id, v.id), s = voorstel(v, o, t); return `<div class="soort" data-vid="${v.id}"><p><b>Wat ging er mis?</b></p><div class="knoppen">${Object.entries(SOORTEN).map(([id, [naam, uit]]) => `<button class="klein-knop" data-doe="psoort" data-u="${u.id}" data-id="${v.id}" data-w="${id}" aria-pressed="${k === id}" title="${uit}">${naam}${!k && s === id ? ' (voorstel)' : ''}</button>`).join('')}</div></div>`; };
export async function kiesSoort(b) {
  const { u: uid, id, w } = b.dataset;
  await opslag.voegToe('fout', `${uid}:${id}`, w);
  const u = uitslagen().find((x) => x.id === uid), r = u.w.r.find((x) => x[0] === id);
  document.querySelector('#fouten').innerHTML = foutBlok(u);
  const vak = b.closest('.soort'); vak.outerHTML = soortKnoppen(u, stand.VRAGEN.get(id), r[1], r[2]);
  document.querySelector(`.soort[data-vid="${id}"] [data-w="${w}"]`)?.focus({ preventScroll: true });
}
export function uitslag(uid) {
  const u = uitslagen().find((x) => x.id === uid); if (!u) return;
  const rij = u.w.r.map(([id, o, t, m], i) => ({ nr: i + 1, v: stand.VRAGEN.get(id), o, t, m })).filter((x) => x.v);
  const g = rij.filter((x) => x.o === 0).length, open = rij.filter((x) => x.o < 0).length, tel = (l) => l.reduce((s, x) => s + x.t, 0) / (l.length || 1);
  const eerder = uitslagen(u.k).filter((x) => x.op < u.op).length;
  const subs = SUBS.map((s) => ({ s, mis: rij.filter((x) => x.o !== 0 && stand.subVan(x.v) === s.id) })).filter((x) => x.mis.length).sort((a, b) => b.mis.length - a.mis.length || b.s.gewicht - a.s.gewicht).slice(0, 3);
  const traag = [...rij].sort((a, b) => b.t - a.t).slice(0, 5).filter((x) => x.t > 150);
  h.toon(`<h1>Uitslag proeftoets ${u.k}</h1>
    <section class="kaartje hoofd"><p class="groot">${g} van ${rij.length} goed</p><p>Dit is een schatting. De echte cesuur wordt pas na de toets bepaald, dus de app kan niet zeggen of dit genoeg is.</p>${eerder ? '<p>Je had deze proeftoets al eerder gemaakt. De score valt daardoor waarschijnlijk te hoog uit.</p>' : ''}</section>
    <section class="kaartje"><h2>Per domein</h2><ul class="delen">${DOMEINEN.map((d) => { const l = rij.filter((x) => x.v.ld[0] === d.id); return l.length ? `<li><span>${veilig(d.naam)}<small class="blok">${min(tel(l))} per vraag</small></span><span>${l.filter((x) => x.o === 0).length} van ${l.length}</span></li>` : ''; }).join('')}</ul></section>
    <section class="kaartje"><h2>Tijd</h2><ul class="delen"><li><span>Gebruikt van de 150 min</span><span>${Math.round(u.w.duur / 60)} min</span></li><li><span>Per vraag (toets: 2,5 min)</span><span>${min(tel(rij))}</span></li><li><span>Goede vragen</span><span>${min(tel(rij.filter((x) => x.o === 0)))}</span></li><li><span>Foute vragen</span><span>${min(tel(rij.filter((x) => x.o > 0)))}</span></li><li><span>Opengelaten</span><span>${open}</span></li>${u.w.pauzes ? `<li><span>Pauzes</span><span>${u.w.pauzes}</span></li>` : ''}</ul>${traag.length ? `<p>Hier zat de meeste tijd in: ${traag.map((x) => `vraag ${x.nr} (${min(x.t)}, ${x.o === 0 ? 'goed' : 'niet goed'})`).join(', ')}.</p>` : ''}</section>
    <section class="kaartje" id="fouten">${foutBlok(u)}</section>
    ${subs.length ? `<section class="kaartje"><h2>Hier win je het meest</h2>${subs.map(({ s, mis }) => { const lds = new Set(mis.map((x) => x.v.ld)); return `<h3>${s.id} ${veilig(s.naam)}: ${mis.length} niet goed</h3>${stand.LESSEN.filter((l) => l.ld.some((d) => lds.has(d))).map(h.lesRegel).join('')}`; }).join('')}</section>` : ''}
    <div class="knoppen"><button class="knop" data-doe="naar" data-naar="vandaag">Naar vandaag</button><button class="knop tweede" data-doe="naar" data-naar="kaart">Bekijk de kaart</button></div>
    <h2>Alle vragen met uitleg</h2><details class="kaartje"><summary>Wat betekenen de vier soorten fouten?</summary><ul>${Object.values(SOORTEN).map(([n, t]) => `<li><b>${n}:</b> ${t}</li>`).join('')}</ul><p>Het voorstel van de app kijkt alleen naar het soort vraag en je tijd. Kende je een formule of begrip niet, kies dan zelf Kennis: dat kan de app niet zien. Vragen die je openliet, tellen hier niet mee.</p></details>
    ${rij.map(({ nr, v, o, t, m }) => `<details class="kaartje"><summary><span class="teken ${o === 0 ? 'groen' : 'rood'}" aria-hidden="true">${o === 0 ? '✓' : '!'}</span><span>${nr}. ${wis(v.v)}<small>${o === 0 ? 'Goed' : o < 0 ? 'Niet beantwoord' : 'Fout'}, ${min(t)}${m ? ', gemarkeerd' : ''}</small></span></summary>${v.fig || ''}${o >= 0 ? `<p>Jouw antwoord: ${wis(v.o[o])}</p>` : ''}${o <= 0 ? '' : soortKnoppen(u, v, o, t)}${h.uitleg(v)}<button class="klein-knop" data-doe="meld" data-id="${v.id}">Deze vraag klopt niet</button></details>`).join('')}`);
}
