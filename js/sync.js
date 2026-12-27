// Inloggen en voortgang delen tussen telefoon en laptop. Zonder internet of account blijft alles werken.
import { lees, bewaar } from './hulp.js';
import * as opslag from './opslag.js';
const { url, key } = window.LKT_CONFIG;
let sessie = lees('sessie');
export const ingelogd = () => !!sessie?.refresh;
export const mijnMail = () => sessie?.mail || '';
function zetSessie(j) {
  sessie = j && { token: j.access_token, refresh: j.refresh_token, tot: Date.now() + (Number(j.expires_in) || 3600) * 1000, id: j.user.id, mail: j.user.email };
  bewaar('sessie', sessie);
}
async function vraag(pad, { method = 'GET', body, headers = {}, token } = {}) {
  const h = { apikey: key, ...headers };
  if (body !== undefined) h['Content-Type'] = 'application/json';
  if (token) h.Authorization = 'Bearer ' + token;
  let res;
  try { res = await fetch(url + pad, { method, headers: h, body: body === undefined ? undefined : JSON.stringify(body) }); } catch { throw Object.assign(new Error('Geen internetverbinding.'), { offline: true }); }
  const tekst = await res.text();
  let data = null;
  try { data = tekst ? JSON.parse(tekst) : null; } catch { /* geen json */ }
  if (!res.ok) throw Object.assign(new Error(data?.msg || data?.message || `Er ging iets mis (${res.status}).`), { status: res.status, code: data?.error_code || data?.code });
  return data;
}
let vernieuwen = null;
async function token() {
  if (!sessie) throw new Error('Log eerst in.');
  if (sessie.tot - Date.now() > 60000) return sessie.token;
  vernieuwen ??= vraag('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: sessie.refresh } }).then(zetSessie)
    .catch((e) => { if (e.status >= 400 && e.status < 500 && e.status !== 429) { zetSessie(null); e.message = 'Log opnieuw in om te synchroniseren.'; } throw e; })
    .finally(() => { vernieuwen = null; });
  await vernieuwen;
  return sessie.token;
}
export async function inloggen(mail, wachtwoord) {
  try { zetSessie(await vraag('/auth/v1/token?grant_type=password', { method: 'POST', body: { email: mail, password: wachtwoord } })); } catch (e) {
    if (e.code === 'invalid_credentials') e.message = 'E-mailadres of wachtwoord klopt niet.';
    else if (e.status === 429) e.message = 'Te vaak geprobeerd. Wacht een paar minuten.';
    throw e;
  }
  // Logt iemand anders in, dan mag de voortgang van de vorige gebruiker niet meegaan.
  const vorige = lees('gebruiker');
  if (vorige && vorige !== sessie.id) { await opslag.wis(); bewaar('bezig', null); bewaar('proef', null); }
  if (vorige !== sessie.id) bewaar('gezien', null);
  bewaar('gebruiker', sessie.id);
}
export async function uitloggen() {
  try { await vraag('/auth/v1/logout?scope=local', { method: 'POST', token: await token() }); } catch { /* lokaal uitloggen is genoeg */ }
  zetSessie(null);
}
let bezig = null, nogEens = false;
export function sync() {
  if (!ingelogd()) return Promise.resolve(false);
  if (bezig) { nogEens = true; return bezig; }
  bezig = (async () => { do { nogEens = false; await eenKeer(); } while (nogEens); return true; })().finally(() => { bezig = null; });
  return bezig;
}
async function eenKeer() {
  const op = opslag.ongezonden();
  for (let i = 0; i < op.length; i += 500) {
    const deel = op.slice(i, i + 500);
    await vraag('/rest/v1/nk_gebeurtenis?on_conflict=id', { method: 'POST', token: await token(), headers: { Prefer: 'return=minimal,resolution=ignore-duplicates' },
      body: deel.map((x) => ({ id: x.id, op: new Date(x.op).toISOString(), soort: x.s, sleutel: x.k, waarde: x.w })) });
    await opslag.verstuurd(deel);
  }
  // Met wat overlap ophalen: twee toestellen kunnen tegelijk hebben geschreven.
  let vanaf = Math.max(0, lees('gezien', 0) - 200), nieuw = 0;
  for (;;) {
    const r = await vraag(`/rest/v1/nk_gebeurtenis?select=id,op,soort,sleutel,waarde,nr&nr=gt.${vanaf}&order=nr&limit=1000`, { token: await token() });
    nieuw += await opslag.binnen(r.map((x) => ({ id: x.id, op: Date.parse(x.op), s: x.soort, k: x.sleutel, w: x.waarde, n: 0 })));
    if (r.length) { vanaf = r.at(-1).nr; bewaar('gezien', vanaf); }
    if (r.length < 1000) break;
  }
  bewaar('laatsteSync', Date.now());
  if (nieuw) document.dispatchEvent(new Event('binnen'));
}
let klok;
export const straks = () => { clearTimeout(klok); klok = setTimeout(() => sync().catch(() => {}), 2500); };
