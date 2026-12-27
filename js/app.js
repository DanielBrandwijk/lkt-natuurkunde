// Schermen van de app.
import { DOMEINEN, SUBS, WISKUNDE } from './stof.js';
import FORMULES from './formules.js';
import { wis, veilig } from './formule.js';
import { lees, bewaar, iso, dag, leerweek, plusDagen, kort, lang, hussel } from './hulp.js';
import * as opslag from './opslag.js';
import * as sync from './sync.js';
import * as stand from './stand.js';
import * as proef from './proef.js';

const $ = (s, o = document) => o.querySelector(s);
const scherm = $('#scherm'), tabs = $('#tabs'), venster = $('#venster');
const OS = 'https://openstax.org/details/books/university-physics-volume-';
const FB = 'https://lkt.10voordeleraar.nl/s/formuleboekje_tweedegraads_natuurkunde.pdf';
const TABS = [['vandaag', 'Vandaag', 'M4 11l8-7 8 7v9h-5v-6H9v6H4z'], ['kaart', 'Kaart', 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'], ['plan', 'Plan', 'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4'], ['formules', 'Formules', 'M17 5H7l6 7-6 7h10'], ['meer', 'Meer', 'M5 7h14M5 12h14M5 17h14']];
const ICOON = { groen: '✓', oranje: '~', rood: '!', grijs: '?' };
let tab = 'vandaag', sessie = null, zoek = '';

function melding(t) { const m = $('#melding'); m.textContent = t; m.classList.add('aan'); clearTimeout(melding.k); melding.k = setTimeout(() => m.classList.remove('aan'), 4000); }
function toon(html, boven = true) { scherm.innerHTML = html; if (boven) scrollTo(0, 0); }
function menu() {
  const vol = !!sessie || proef.actief();
  tabs.hidden = vol;
  document.body.classList.toggle('sessie', vol);
  tabs.innerHTML = TABS.map(([id, naam, pad]) => `<button data-tab="${id}"${id === tab ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${pad}"/></svg>${naam}</button>`).join('');
}
function teken(boven = true) { menu(); if (proef.actief()) return proef.teken(boven); if (sessie) return tekenVraag(); ({ vandaag, kaart, plan, formules, meer })[tab](boven); }
const merk = (k) => `<span class="merk ${k}"><b aria-hidden="true">${ICOON[k]}</b> ${stand.WOORD[k]}</span>`;
const getal = (x) => String(Math.round(x * 10) / 10).replace('.', ',');
const uren = (m) => `${getal(m / 60)} uur`;

/* ---------- vandaag ---------- */
function vandaag(boven) {
  const klaar = stand.instapKlaar(), open = lees('bezig'), her = stand.herhalen().length, les = stand.volgendeLes(), wisk = opslag.laatste('inst', 'wiskundeKlaar');
  const blok = [], loopt = proef.lopend();
  if (loopt) blok.push(proef.kaartje());
  if (open) blok.push(`<section class="kaartje hoofd"><h2>Verder met de ${open.soort === 'instap' ? 'instaptoets' : 'wiskundecheck'}</h2><p>Je bent bij vraag ${open.i + 1} van ${open.ids.length}.</p><button class="knop" data-doe="verder">Verder</button></section>`);
  if (!klaar && open?.soort !== 'instap') blok.push(`<section class="kaartje hoofd"><h2>Instaptoets</h2><p>30 vragen, verdeeld zoals de echte toets. Reken op ongeveer 75 minuten. Je kunt tussendoor stoppen.</p><p>Leg klaar: een niet-grafische rekenmachine, pen en papier. Het formuleoverzicht zit in de app.</p><button class="knop" data-doe="instap">Start de instaptoets</button></section>`);
  blok.push(`<section class="kaartje${klaar ? ' hoofd' : ''}"><h2>Oefenen</h2><p>${her ? `${her} ${her === 1 ? 'herhaling staat' : 'herhalingen staan'} klaar, aangevuld met nieuwe vragen.` : 'Nieuwe vragen, onderwerpen door elkaar.'} Kies hoeveel tijd je hebt.</p><div class="knoppen drie">${[10, 25, 60].map((m) => `<button class="knop${klaar ? '' : ' tweede'}" data-doe="oefen" data-min="${m}">${m} min</button>`).join('')}</div></section>`);
  blok.push(`<section class="kaartje"><h2>Leren</h2>${les ? `<p>Volgende les: <b>${veilig(les.titel)}</b></p><button class="knop tweede" data-doe="les" data-id="${les.id}">Open de les</button>` : '<p>Je hebt van elke les minstens de helft van de vragen gemaakt.</p>'}<button class="regel" data-doe="lessen">Alle lessen</button></section>`);
  if (!wisk && open?.soort !== 'wiskunde') blok.push(`<section class="kaartje"><h2>Wiskundecheck</h2><p>10 korte vragen over het rekenwerk dat je nodig hebt. Ongeveer 15 minuten, los van de instaptoets.</p><button class="knop tweede" data-doe="wiskunde">Start de wiskundecheck</button></section>`);
  if (!loopt) blok.push(proef.kaartje());
  if (klaar) {
    const w = stand.plan().weken[0];
    blok.push(`<section class="kaartje"><h2>In je plan: week van ${w ? kort(w.m) : 'nu'}</h2>${weekDelen(w)}<p class="klein">Bewaar de proeftoetsen tot je de meeste onderwerpen hebt geoefend.</p></section>`);
    blok.push(`<section class="kaartje"><h2>Uitslagen</h2><button class="regel" data-doe="uitslag" data-soort="instap">Instaptoets bekijken</button>${wisk ? '<button class="regel" data-doe="uitslag" data-soort="wiskunde">Wiskundecheck bekijken</button>' : ''}</section>`);
  } else if (wisk) blok.push('<section class="kaartje"><h2>Uitslagen</h2><button class="regel" data-doe="uitslag" data-soort="wiskunde">Wiskundecheck bekijken</button></section>');
  toon(`<h1>LKT Natuurkunde</h1>${blok.join('')}`, boven);
}
const weekDelen = (w) => (!w ? '<p>Alles is op groen. Blijf herhalen.</p>' : w.rust ? '<p>Rustweek. Herhalen mag, het hoeft niet.</p>' : `<ul class="delen">${w.delen.map((d) => `<li><span>${d.proef ? 'Proeftoetsen maken en nabespreken' : `${d.s.id} ${veilig(d.s.naam)}`}</span><span>${d.min} min</span></li>`).join('')}</ul>`);

/* ---------- kaart ---------- */
function kaart(boven) {
  const k = stand.kaart();
  toon(`<h1>Kaart</h1><p>Een onderwerp krijgt pas een kleur na ${stand.GENOEG} verschillende vragen. Goed gegokt telt half.</p>
    <p class="legenda">${['groen', 'oranje', 'rood', 'grijs'].map(merk).join(' ')}</p>
    ${DOMEINEN.map((d) => `<section class="kaartje"><h2>${d.id}. ${d.naam}</h2><p class="klein">${d.vragen} van de 60 toetsvragen. ${k.domeinen[d.id].n ? `${getal(k.domeinen[d.id].goed)} van ${k.domeinen[d.id].n} goed. ` : ''}${merk(k.domeinen[d.id].kleur)}</p>
      <ul class="tegels">${d.subs.map((s) => { const p = k.subs[s.id]; return `<li><button class="tegel ${p.kleur}" data-doe="sub" data-id="${s.id}"><span class="teken" aria-hidden="true">${ICOON[p.kleur]}</span><span><b>${s.id} ${veilig(s.naam)}</b><small>${p.n ? `${getal(p.goed)} van ${p.n} goed` : 'nog geen vragen gemaakt'}${p.kleur === 'grijs' ? '' : ', ' + stand.WOORD[p.kleur]}</small></span></button></li>`; }).join('')}</ul></section>`).join('')}
    <section class="kaartje"><h2>Wiskunde</h2><p class="klein">Geen toetsonderdeel, wel gereedschap. Tik op een onderdeel om te oefenen.</p><ul class="tegels">${WISKUNDE.map((n, i) => { const p = k.per['W' + (i + 1)]; const d = p ? p.goed / p.n : 0, t = stand.voortgang(['W' + (i + 1)]); return `<li><button class="tegel ${p ? '' : 'grijs'}" data-doe="wisk" data-id="W${i + 1}"><span class="teken" aria-hidden="true">${p ? (d >= 0.75 ? '✓' : d >= 0.5 ? '~' : '!') : '?'}</span><span><b>${n}</b><small>${p ? `${getal(p.goed)} van ${p.n} goed` : 'nog niet gemeten'}, ${t.n} ${t.n === 1 ? 'vraag' : 'vragen'}</small></span></button></li>`; }).join('')}</ul></section>`, boven);
}
function subVenster(id) {
  const s = SUBS.find((x) => x.id === id), f = FORMULES.filter((x) => x[4] === id);
  const l = stand.lessenVan(id);
  open(`${s.id} ${s.naam}`, `${l.length ? `<h3>Lessen</h3>${l.map(lesRegel).join('')}<div class="knoppen"><button class="knop" data-doe="sub10" data-id="${id}">Oefen 10 vragen</button></div>` : '<p>Lessen en oefenvragen voor dit onderwerp volgen nog.</p>'}<p class="klein">Toetsgids p. ${s.tg}</p><h3>Leerdoelen</h3><ol class="doelen">${s.doelen.map(([o, d]) => `<li><b>${veilig(o)}</b><br>${veilig(d)}</li>`).join('')}</ol>${f.length ? `<h3>Formules</h3>${f.map(formule).join('')}` : ''}`);
}

/* ---------- lessen ---------- */
const lesRegel = (l) => { const v = stand.voortgang(l.ld); return `<button class="regel" data-doe="les" data-id="${l.id}">${veilig(l.titel)}<small>${v.klaar} van ${v.n} vragen gemaakt</small></button>`; };
function lessen() { open('Lessen', SUBS.filter((s) => stand.lessenVan(s.id).length).map((s) => `<section class="kaartje"><h3>${s.id} ${veilig(s.naam)}</h3>${stand.lessenVan(s.id).map(lesRegel).join('')}</section>`).join('')); }
function lesVenster(id) {
  const l = stand.LESSEN.find((x) => x.id === id), s = SUBS.find((x) => l.ld[0].startsWith(x.id + '.')), v = stand.voortgang(l.ld);
  open(l.titel, `<section class="kaartje hoofd"><h3>De kern</h3><ul>${l.kern.map((t) => `<li>${wis(t)}</li>`).join('')}</ul></section>${l.fig || ''}
    ${l.formules.length ? '<h3>Formules</h3>' : ''}${l.formules.map((n) => formule(FORMULES.find((f) => f[0] === n))).join('')}
    <section class="kaartje"><h3>Uitgewerkt voorbeeld</h3><p>${wis(l.vb.v)}</p><details><summary>Toon de uitwerking</summary><ol>${l.vb.stap.map((t) => `<li>${wis(t)}</li>`).join('')}</ol></details></section>
    <section class="kaartje let"><h3>Veelgemaakte fout</h3><p>${wis(l.fout)}</p></section>
    <details class="kaartje"><summary>Waarom is dat zo? (verdieping)</summary><p>${wis(l.diep)}</p></details>
    <details class="kaartje"><summary>Zo leg je het uit op het vmbo</summary><p>${wis(l.vmbo)}</p></details>
    <div class="knoppen"><button class="knop" data-doe="lesOefen" data-id="${l.id}">Oefen dit onderwerp</button></div><p class="klein">${v.klaar} van ${v.n} vragen gemaakt</p>
    ${l.wis.length ? '<h3>Wiskunde die je hier nodig hebt</h3>' : ''}${l.wis.map((w) => `<button class="regel" data-doe="wisk" data-id="${w}">${WISKUNDE[w.slice(1) - 1]}</button>`).join('')}
    <p class="bron">Bron: toetsgids p. ${s.tg}, leerdoelen ${l.ld.join(', ')}. Verder lezen (gratis, Engels): <a href="${OS}${l.deel || 1}" target="_blank" rel="noopener">OpenStax University Physics ${l.deel || 1}</a>, hoofdstuk ${veilig(l.os)}.</p>`);
}

/* ---------- plan ---------- */
function plan(boven) {
  if (!stand.instapKlaar()) return toon('<h1>Plan</h1><section class="kaartje"><p>Maak eerst de instaptoets. Daarna zet de app zwakke onderwerpen die zwaar meetellen vooraan.</p><button class="knop" data-doe="naar" data-naar="vandaag">Naar de instaptoets</button></section>', boven);
  const p = stand.plan(), alle = opslag.inst('heelPlan', false) || plan.alles;
  const lijst = alle ? p.weken : p.weken.slice(0, 12);
  let bericht = `Met ${uren(p.week)} per week ben je klaar rond <b>${lang(p.eind)}</b>.`;
  if (p.toets) bericht += p.past.ok ? ` Dat past voor je toets op ${lang(dag(p.toets))}.` : p.past.nodig ? ` <b>Dat past niet</b> voor je toets op ${lang(dag(p.toets))}. Daarvoor is ongeveer ${uren(p.past.nodig)} per week nodig.` : ` <b>Je toets op ${lang(dag(p.toets))} is te dichtbij</b> voor dit plan.`;
  toon(`<h1>Plan</h1>
    <section class="kaartje"><p>${bericht}</p><p class="klein">Er is ongeveer ${Math.round(p.totaal / 60)} uur werk over. Dat is een ruwe schatting, die bijstelt als je vragen maakt.</p>
      <label>Tijd per week<select data-inst="minuten">${[30, 60, 90, 120, 180, 240, 300, 420].map((m) => `<option value="${m}"${m === p.week ? ' selected' : ''}>${uren(m)}</option>`).join('')}</select></label>
      <label>Toetsdatum (mag leeg blijven)<input type="date" data-inst="toetsdatum" value="${p.toets}" min="${iso(new Date())}"></label></section>
    <h2>Week voor week</h2><p>Zwak en zwaarwegend staat vooraan. Elke achtste week is een rustweek; je kunt elke week zelf omzetten.</p>
    <ol class="weken">${lijst.map((w) => `<li class="kaartje${w.rust ? ' rust' : ''}"><div class="kop"><h3>${kort(w.m)} t/m ${kort(plusDagen(w.m, 6))}</h3><button class="klein-knop" data-doe="rust" data-week="${w.sleutel}" data-aan="${w.rust ? '' : 1}">${w.rust ? 'Toch leren' : 'Maak rustweek'}</button></div>${weekDelen(w)}</li>`).join('')}</ol>
    ${!alle && p.weken.length > 12 ? `<button class="knop tweede" data-doe="heel">Toon alle ${p.weken.length} weken</button>` : ''}`, boven);
}

/* ---------- formules ---------- */
const formule = ([naam, f, uitleg, p]) => `<div class="formule"><b>${veilig(naam)}</b><div class="f">${wis(`$${f}$`)}</div><small>${veilig(uitleg)}</small><small class="bron">${p ? `Formuleboekje p. ${p}` : '<strong>Zelf kennen:</strong> staat niet als formule in het boekje'}</small></div>`;
function formuleLijst(z) {
  const q = z.trim().toLowerCase(), past = (x) => !q || [x[0], x[2], SUBS.find((s) => s.id === x[4]).naam].join(' ').toLowerCase().includes(q) || (q === 'zelf kennen' && !x[3]);
  const mag = (x) => !proef.actief() || x[3]; // in een proeftoets alleen wat in het boekje staat
  const h = DOMEINEN.map((d) => { const f = FORMULES.filter((x) => x[4][0] === d.id && mag(x) && past(x)); return f.length ? `<h2>${d.naam}</h2>${f.map(formule).join('')}` : ''; }).join('');
  return h || '<p>Niets gevonden. Zoek op een naam, zoals "arbeid" of "lens".</p>';
}
const formuleHtml = () => `<p>Eigen overzicht met de paginanummers van het officiële boekje. Op de toets krijg je <a href="${FB}" target="_blank" rel="noopener">het origineel (pdf)</a>, dus oefen ook daarmee.</p>
  <label>Zoeken<input type="search" class="zoek" value="${veilig(zoek)}" placeholder="bijvoorbeeld arbeid"></label>${proef.actief() ? '' : '<button class="klein-knop" data-doe="zelf">Alleen wat je zelf moet kennen</button>'}<div class="lijst">${formuleLijst(zoek)}</div>`;
function formules(boven) { toon(`<h1>Formules</h1>${formuleHtml()}`, boven); }

/* ---------- meer ---------- */
function meer(boven) {
  const n = controleLijst().length, laatst = lees('laatsteSync');
  toon(`<h1>Meer</h1>
    <section class="kaartje"><h2>Vragen controleren</h2><p>${n ? `${n} ${n === 1 ? 'vraag wacht' : 'vragen wachten'} op jouw oordeel. Tot die tijd zijn ze niet te zien in de oefeningen.` : 'Er wachten geen vragen op je oordeel.'}</p>${n ? '<button class="knop" data-doe="controle">Bekijk de lijst</button>' : ''}</section>
    <section class="kaartje"><h2>Synchroniseren</h2>${sync.ingelogd() ? `<p>Ingelogd als ${veilig(sync.mijnMail())}. ${laatst ? `Laatst bijgewerkt: ${new Date(laatst).toLocaleString('nl-NL', { dateStyle: 'medium', timeStyle: 'short' })}.` : ''} ${opslag.ongezonden().length ? `${opslag.ongezonden().length} wijzigingen wachten op verzending.` : ''}</p><button class="knop" data-doe="sync">Nu bijwerken</button> <button class="knop tweede" data-doe="uit">Uitloggen</button>`
    : `<p>Log op telefoon en laptop in met hetzelfde account als je Marathontracker. Zonder inloggen blijft je voortgang op dit toestel.</p><form id="login"><label>E-mailadres<input name="mail" type="email" autocomplete="username" required></label><label>Wachtwoord<input name="ww" type="password" autocomplete="current-password" required></label><p class="fout" role="alert"></p><button class="knop">Inloggen</button></form>`}</section>
    <section class="kaartje"><h2>Over de toets</h2><ul><li>60 meerkeuzevragen in 2,5 uur, dus gemiddeld 2,5 minuut per vraag.</li><li>Een fout antwoord kost geen punten. Vul dus altijd iets in.</li><li>Alle scores hier zijn een schatting. De echte cesuur wordt pas na de toets bepaald.</li></ul>
      <p><a href="https://lkt.10voordeleraar.nl/tweedegraads/natuurkunde" target="_blank" rel="noopener">Officiële pagina van de toets</a><br><a href="https://lkt.10voordeleraar.nl/kalender" target="_blank" rel="noopener">Toetskalender</a></p></section>
    <p class="klein">Eigenaar: Daniël Brandwijk. Alle vragen zijn zelf gemaakt; er zijn geen echte toetsvragen gebruikt.</p>`, boven);
}
const controleLijst = () => [...stand.VRAGEN.values()].filter((v) => ['twijfel', 'gemeld', 'aanpassen'].includes(stand.status(v)));
function controle() {
  const l = controleLijst();
  if (!l.length) { venster.close(); melding('Alles is beoordeeld.'); return teken(false); }
  open('Vragen controleren', l.map((v) => {
    const m = opslag.laatste('meld', v.id), o = opslag.laatste('oordeel', v.id);
    return `<article class="kaartje" data-vraag="${v.id}"><p class="klein">Vraag ${v.id}, ${stand.status(v) === 'aanpassen' ? 'wacht op aanpassing' : stand.status(v) === 'gemeld' ? 'door jou gemeld' : 'twijfel over de inhoud'}</p>${m?.t ? `<p><b>Melding:</b> ${veilig(m.t)}</p>` : ''}${v.twijfel && v.twijfel !== true ? `<p><b>Twijfel:</b> ${veilig(v.twijfel)}</p>` : ''}${v.fig || ''}<p>${wis(v.v)}</p>${uitleg(v)}
      <label>Opmerking<textarea rows="2">${veilig(o?.t || '')}</textarea></label><div class="knoppen"><button class="knop" data-doe="oordeel" data-wat="goed">Goedkeuren</button><button class="knop tweede" data-doe="oordeel" data-wat="aanpassen">Aanpassen</button><button class="knop tweede" data-doe="oordeel" data-wat="weg">Weggooien</button></div></article>`;
  }).join(''));
}

/* ---------- vragen maken ---------- */
const volgorde = (v) => { const g = v.o.map((t) => { const m = t.match(/^([−-]?)(\d+(?:,\d+)?)(?:·10\^(-?\d+))?(?=\s|%|°|$)/); return m ? (m[1] ? -1 : 1) * Number(m[2].replace(',', '.')) * 10 ** Number(m[3] || 0) : null; }); const i = v.o.map((_, n) => n); return g.every((x) => x !== null) ? i.sort((a, b) => g[a] - g[b]) : hussel(i); };
function begin(soort, vragen, titel) {
  if (!vragen.length) return melding('Er zijn hier nu geen vragen beschikbaar.');
  if (venster.open) venster.close();
  sessie = { soort, titel, res: [], ids: vragen.map((v) => v.id), i: 0, volg: Object.fromEntries(vragen.map((v) => [v.id, volgorde(v)])), t: 0 };
  bewaarSessie(); start();
}
const bewaarSessie = () => { if (sessie.soort !== 'oefen') bewaar('bezig', { soort: sessie.soort, ids: sessie.ids, i: sessie.i, volg: sessie.volg, t: sessie.t }); };
function start() { sessie.keuze = null; sessie.na = null; sessie.sinds = Date.now(); history.pushState({ sessie: 1 }, ''); teken(); }
const huidig = () => stand.VRAGEN.get(sessie.ids[sessie.i]);
// Tijd per vraag; de klok staat stil als de app niet in beeld is.
const pauze = () => { if (sessie?.sinds) { sessie.t += Date.now() - sessie.sinds; sessie.sinds = null; bewaarSessie(); } };
document.addEventListener('visibilitychange', () => { if (document.hidden) pauze(); else { if (sessie && !sessie.na) sessie.sinds = Date.now(); if (!sessie && !proef.actief() && proef.lopend() && !proef.opTijd() && tab === 'vandaag' && !venster.open && !scherm.querySelector('#fouten')) teken(false); sync.sync().catch(() => {}); } });

function tekenVraag(boven = true) {
  const v = huidig(), n = sessie.ids.length, na = sessie.na;
  const naam = { instap: 'Instaptoets', wiskunde: 'Wiskundecheck', oefen: sessie.titel }[sessie.soort];
  toon(`<header class="kopbalk"><button class="klein-knop" data-doe="stop">Stoppen</button><span>${naam}: ${sessie.i + 1} van ${n}</span><button class="klein-knop" data-doe="formulevenster">Formules</button></header>
    <progress max="${n}" value="${sessie.i + (na ? 1 : 0)}" aria-label="Voortgang"></progress>
    <h1 class="vraag">${wis(v.v)}</h1>${v.fig || ''}
    <div class="opties" role="radiogroup" aria-label="Antwoorden">${sessie.volg[v.id].map((o, i) => `<button role="radio" aria-checked="${sessie.keuze === o}" class="optie${na ? (o === 0 ? ' goed' : o === sessie.keuze ? ' mis' : '') : ''}" data-doe="kies" data-o="${o}"${na ? ' disabled' : ''}><span class="letter">${'ABCD'[i]}</span><span>${wis(v.o[o])}${na && o === 0 ? ' <b>(goed)</b>' : na && o === sessie.keuze ? ' <b>(jouw antwoord)</b>' : ''}</span></button>`).join('')}</div>
    ${na ? `<section class="kaartje" id="uitleg" tabindex="-1"><h2>${na.g ? (na.z === 1 ? 'Goed gegokt' : 'Goed') : na.z === 3 ? 'Fout, terwijl je zeker was' : 'Fout'}</h2>${uitleg(v)}</section><div class="knoppen"><button class="knop" data-doe="volgende">${sessie.i + 1 < n ? 'Volgende' : 'Klaar'}</button><button class="knop tweede" data-doe="meld" data-id="${v.id}">Deze vraag klopt niet</button></div>`
    : `<section class="zeker"><h2>Hoe zeker ben je?</h2><p class="klein">${sessie.keuze === null ? 'Kies eerst een antwoord.' : 'Hiermee geef je je antwoord definitief.'}</p><div class="knoppen drie">${[[3, 'Zeker'], [2, 'Twijfel'], [1, 'Gok']].map(([z, t]) => `<button class="knop${z === 3 ? '' : ' tweede'}" data-doe="zeker" data-z="${z}"${sessie.keuze === null ? ' disabled' : ''}>${t}</button>`).join('')}</div></section>`}`, boven);
}
const uitleg = (v) => `<p><b>Antwoord: ${wis(v.o[0])}</b></p><p>${wis(v.u)}</p><h3>Waarom de andere antwoorden fout zijn</h3><ul class="waarom">${v.f.map((t, i) => `<li><b>${wis(v.o[i + 1])}</b><br>${wis(t)}</li>`).join('')}</ul><p class="bron">Bron: ${wis(v.b)}</p>`;

async function antwoord(z) {
  if (sessie.keuze === null || sessie.na) return;
  const v = huidig(), g = sessie.keuze === 0 ? 1 : 0;
  sessie.t += sessie.sinds ? Date.now() - sessie.sinds : 0; sessie.sinds = null;
  const w = { g, z, o: sessie.keuze, t: Math.round(sessie.t / 1000), m: sessie.soort };
  sessie.na = w; sessie.res?.push({ id: v.id, w });
  await opslag.voegToe('antw', v.id, w);
  if (sessie.soort === 'oefen') { tekenVraag(false); $('#uitleg').focus(); } else volgende();
}
async function volgende() {
  sessie.t = 0; sessie.keuze = null; sessie.na = null;
  if (sessie.i + 1 < sessie.ids.length) { sessie.i++; sessie.sinds = Date.now(); bewaarSessie(); return tekenVraag(); }
  const s = sessie.soort, res = sessie.res; sessie = null;
  if (s === 'oefen') { if (history.state?.sessie) history.back(); menu(); return klaarMet(res); }
  bewaar('bezig', null);
  if (s === 'instap') await opslag.voegToe('inst', 'planStart', iso(leerweek(new Date())));
  await opslag.voegToe('inst', s + 'Klaar', iso(new Date()));
  if (history.state?.sessie) history.back();
  menu(); uitslag(s);
}
function stop() { if (!sessie) return; pauze(); melding(sessie.soort === 'oefen' ? 'Gestopt. Je antwoorden zijn bewaard.' : 'Bewaard. Je kunt later verder.'); sessie = null; if (venster.open) venster.close(); teken(); }
addEventListener('popstate', () => { if (proef.actief()) { if (venster.open) venster.close(); proef.pauze(); } else if (sessie) stop(); });

function klaarMet(res) {
  const goed = res.filter((x) => x.w.g).length, zf = res.filter((x) => !x.w.g && x.w.z === 3).length, mis = res.filter((x) => !x.w.g);
  const lds = new Set(mis.map((x) => stand.VRAGEN.get(x.id).ld)), les = stand.LESSEN.filter((l) => l.ld.some((d) => lds.has(d)));
  toon(`<h1>Klaar</h1><section class="kaartje hoofd"><p class="groot">${goed} van ${res.length} goed</p><p>${zf ? `${zf} keer was je zeker, maar was het fout. Die ${zf === 1 ? 'vraag staat' : 'vragen staan'} in je volgende sessie vooraan.` : 'Je was nergens zeker en toch fout.'}</p></section>
    ${les.length ? `<section class="kaartje"><h2>Lees deze lessen nog eens</h2>${les.map(lesRegel).join('')}</section>` : ''}<div class="knoppen"><button class="knop" data-doe="naar" data-naar="vandaag">Naar vandaag</button><button class="knop tweede" data-doe="naar" data-naar="kaart">Bekijk de kaart</button></div>`);
}
function uitslag(soort) {
  const eerste = new Map();
  for (const x of opslag.antwoorden()) if (x.w.m === soort && stand.VRAGEN.has(x.k)) eerste.set(x.k, x.w);
  const rij = [...stand.VRAGEN.values()].filter((v) => eerste.has(v.id)).map((v) => ({ v, w: eerste.get(v.id) }));
  const goed = rij.filter((x) => x.w.g).length, tijd = rij.reduce((t, x) => t + x.w.t, 0), fout = rij.filter((x) => !x.w.g && x.w.z === 3), gok = rij.filter((x) => x.w.g && x.w.z === 1).length;
  const per = soort === 'instap' ? `<h2>Per domein</h2><ul class="delen">${DOMEINEN.map((d) => { const r = rij.filter((x) => x.v.ld[0] === d.id); return `<li><span>${d.naam}</span><span>${r.filter((x) => x.w.g).length} van ${r.length}</span></li>`; }).join('')}</ul>` : '';
  toon(`<h1>${soort === 'instap' ? 'Uitslag instaptoets' : 'Uitslag wiskundecheck'}</h1>
    <section class="kaartje hoofd"><p class="groot">${goed} van ${rij.length} goed</p><p>${soort === 'instap' ? 'Dit is een schatting van je niveau, geen voorspelling van je cijfer. De echte cesuur wordt pas na de toets bepaald.' : 'Wat hier fout ging, oefen je bij de onderwerpen waar je het nodig hebt.'}</p></section>
    <section class="kaartje"><ul class="delen"><li><span>Gemiddelde tijd per vraag (toets: 2,5 min)</span><span>${getal(tijd / 60 / (rij.length || 1))} min</span></li><li><span>Zeker, maar fout</span><span>${fout.length}</span></li><li><span>Goed gegokt</span><span>${gok}</span></li></ul>${per}</section>
    <div class="knoppen">${soort === 'instap' ? '<button class="knop" data-doe="naar" data-naar="plan">Bekijk je plan</button>' : ''}<button class="knop tweede" data-doe="naar" data-naar="kaart">Bekijk de kaart</button></div>
    <h2>Alle vragen met uitleg</h2>${rij.map(({ v, w }, i) => `<details class="kaartje"><summary><span class="teken ${w.g ? 'groen' : 'rood'}" aria-hidden="true">${w.g ? '✓' : '!'}</span><span>${i + 1}. ${wis(v.v)}<small>${w.g ? 'Goed' : 'Fout'}, ${{ 3: 'zeker', 2: 'twijfel', 1: 'gok' }[w.z]}, ${w.t} s</small></span></summary>${v.fig || ''}<p>Jouw antwoord: ${wis(v.o[w.o])}</p>${uitleg(v)}<button class="klein-knop" data-doe="meld" data-id="${v.id}">Deze vraag klopt niet</button></details>`).join('')}`);
}

/* ---------- venster en knoppen ---------- */
function open(titel, html) { venster.innerHTML = `<header class="kopbalk"><h2>${veilig(titel)}</h2><button class="klein-knop" data-doe="sluit">Sluiten</button></header><div class="inhoud">${html}</div>`; if (!venster.open) venster.showModal(); venster.scrollTop = 0; }
const DOE = {
  verder: () => { const b = lees('bezig'); sessie = b; start(); },
  instap: () => begin('instap', hussel(stand.instapVragen())),
  wiskunde: () => begin('wiskunde', stand.wiskundeVragen()),
  oefen: (b) => begin('oefen', stand.oefensessie(Number(b.dataset.min)), 'Oefenen'),
  les: (b) => lesVenster(b.dataset.id), lessen,
  lesOefen: (b) => { const l = stand.LESSEN.find((x) => x.id === b.dataset.id); begin('oefen', stand.onderwerp(l.ld), l.titel); },
  sub10: (b) => { const s = SUBS.find((x) => x.id === b.dataset.id); begin('oefen', stand.onderwerp(s.doelen.map((_, i) => `${s.id}.${i + 1}`)), s.naam); },
  wisk: (b) => begin('oefen', stand.onderwerp([b.dataset.id]), WISKUNDE[b.dataset.id.slice(1) - 1]),
  kies: (b) => { sessie.keuze = Number(b.dataset.o); tekenVraag(false); $(`[data-o="${b.dataset.o}"]`).focus({ preventScroll: true }); },
  zeker: (b) => antwoord(Number(b.dataset.z)), volgende, stop: () => history.back(),
  pinfo: (b) => proef.info(Number(b.dataset.nr)), pbegin: (b) => { if (proef.lopend()) return melding('Er is al een proeftoets bezig.'); venster.close(); proef.begin(Number(b.dataset.nr)); }, pverder: () => proef.verder(), pweg: () => proef.wegVraag(), pwegja: () => { proef.weg(); venster.close(); melding('De toets is weggegooid.'); teken(); },
  ppauze: () => history.back(), pkies: (b) => proef.kies(Number(b.dataset.o)), pmark: () => proef.markeer(), pstap: (b) => proef.stap(Number(b.dataset.d)), pga: (b) => { venster.close(); proef.ga(Number(b.dataset.i)); },
  poverzicht: () => proef.overzicht(), plever: () => proef.inleveren(), puitslag: (b) => { venster.close(); proef.uitslag(b.dataset.id); }, psoort: (b) => proef.kiesSoort(b),
  sub: (b) => subVenster(b.dataset.id), sluit: () => venster.close(), formulevenster: () => open('Formules', formuleHtml()),
  naar: (b) => { tab = b.dataset.naar; teken(); }, uitslag: (b) => uitslag(b.dataset.soort),
  rust: async (b) => { await opslag.voegToe('rust', b.dataset.week, !!b.dataset.aan); plan(false); }, heel: () => { plan.alles = true; plan(false); },
  zelf: (b) => { zoek = 'zelf kennen'; const p = b.parentElement; $('.zoek', p).value = zoek; $('.lijst', p).innerHTML = formuleLijst(zoek); },
  meld: (b) => open('Deze vraag klopt niet', `<form id="melden" data-id="${b.dataset.id}"><p>De vraag verdwijnt uit het oefenen en komt in je controlelijst bij Meer.</p><label>Wat klopt er niet? (mag leeg blijven)<textarea name="t" rows="3" maxlength="1000"></textarea></label><button class="knop">Melden</button></form>`),
  controle, oordeel: async (b) => { const a = b.closest('[data-vraag]'); await opslag.voegToe('oordeel', a.dataset.vraag, { wat: b.dataset.wat, t: $('textarea', a).value.trim().slice(0, 1000) }); melding(b.dataset.wat === 'aanpassen' ? 'Opgeslagen. De vraag blijft verborgen tot hij is aangepast.' : 'Opgeslagen.'); if (b.dataset.wat === 'aanpassen') { venster.close(); teken(false); } else controle(); },
  sync: async () => { try { await sync.sync(); melding('Bijgewerkt.'); } catch (e) { melding(e.message); } teken(false); },
  uit: async () => { await sync.uitloggen(); teken(false); },
};
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-tab]'); if (t) { tab = t.dataset.tab; return teken(); }
  const b = e.target.closest('[data-doe]'); if (b && !b.disabled) DOE[b.dataset.doe](b);
});
document.addEventListener('input', (e) => { if (e.target.matches('.zoek')) { zoek = e.target.value; $('.lijst', e.target.closest('main, dialog')).innerHTML = formuleLijst(zoek); } });
document.addEventListener('change', async (e) => { const k = e.target.dataset?.inst; if (k) { await opslag.voegToe('inst', k, k === 'minuten' ? Number(e.target.value) : e.target.value); plan(false); } });
document.addEventListener('submit', async (e) => {
  e.preventDefault(); const f = e.target;
  if (f.id === 'melden') { await opslag.voegToe('meld', f.dataset.id, { t: f.t.value.trim() }); venster.close(); melding('Gemeld. De vraag staat in je controlelijst.'); }
  if (f.id === 'login') { const k = $('button', f); k.disabled = true; $('.fout', f).textContent = ''; try { await sync.inloggen(f.mail.value.trim(), f.ww.value); await sync.sync(); melding('Ingelogd en bijgewerkt.'); teken(); } catch (err) { if (sync.ingelogd()) { melding(err.message); teken(); } else { $('.fout', f).textContent = err.message; k.disabled = false; } } }
});
document.addEventListener('keydown', (e) => {
  if (!(sessie || proef.actief()) || venster.open || e.ctrlKey || e.metaKey || e.altKey) return;
  const i = 'abcd'.indexOf(e.key.toLowerCase()); const o = i >= 0 && scherm.querySelectorAll('.optie')[i]; if (o && !o.disabled) o.click();
});
document.addEventListener('gewijzigd', sync.straks);
document.addEventListener('binnen', () => { if (!sessie && !proef.actief() && !scherm.querySelector('#fouten') && !venster.open && !scherm.contains(document.activeElement)) teken(false); });
addEventListener('online', () => sync.sync().catch(() => {}));

// Na inleveren: venster dicht en de extra stap in de geschiedenis weg.
proef.koppel({ toon, open, melding, teken, volgorde, uitleg, lesRegel, magNu: () => !sessie, leegZoek: () => { zoek = ''; }, klaar: () => { if (venster.open) venster.close(); if (history.state?.sessie) history.back(); menu(); } });
if (!await opslag.start()) melding('Deze browser kan niets bewaren. Je voortgang gaat verloren als je sluit.');
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
if (history.state?.sessie) history.replaceState(null, '');
history.scrollRestoration = 'manual';
teken();
proef.opTijd();
sync.sync().catch(() => {});
