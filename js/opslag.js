// Alles is een gebeurtenis die alleen wordt toegevoegd. Daardoor kunnen telefoon en laptop elkaar niet overschrijven.
// { id, op (ms), s: 'antw' | 'inst' | 'rust' | 'meld' | 'oordeel' | 'proef' | 'fout', k: sleutel, w: waarde, n: 1 = nog niet verstuurd }
let db = null, lijst = [];
const ids = new Set();
export async function start() {
  try {
    db = await new Promise((ok, fout) => { const r = indexedDB.open('lkt-natuurkunde', 1); r.onupgradeneeded = () => r.result.createObjectStore('g', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => fout(r.error); });
    lijst = await new Promise((ok, fout) => { const r = db.transaction('g').objectStore('g').getAll(); r.onsuccess = () => ok(r.result); r.onerror = () => fout(r.error); });
  } catch { db = null; }
  lijst.forEach((x) => ids.add(x.id)); sorteer();
  navigator.storage?.persist?.().catch(() => {});
  return !!db;
}
const sorteer = () => lijst.sort((a, b) => a.op - b.op || (a.id < b.id ? -1 : 1));
function zet(rijen) {
  if (!db || !rijen.length) return Promise.resolve();
  return new Promise((ok, fout) => { const t = db.transaction('g', 'readwrite'); rijen.forEach((x) => t.objectStore('g').put(x)); t.oncomplete = () => ok(); t.onerror = t.onabort = () => fout(t.error); });
}
export const alles = () => lijst;
export const voegToe = (s, k, w) => voegAllesToe([[s, k, w]]);
// Meer tegelijk gaat in één keer naar de schijf: alles of niets.
export async function voegAllesToe(rijen) {
  const op = Date.now(), nieuw = rijen.map(([s, k, w]) => ({ id: crypto.randomUUID(), op, s, k, w, n: 1 }));
  await zet(nieuw);
  nieuw.forEach((x) => { lijst.push(x); ids.add(x.id); });
  document.dispatchEvent(new Event('gewijzigd'));
  return nieuw;
}
export async function binnen(rijen) {
  const nieuw = rijen.filter((x) => !ids.has(x.id));
  nieuw.forEach((x) => { ids.add(x.id); lijst.push(x); });
  if (nieuw.length) { sorteer(); await zet(nieuw); }
  return nieuw.length;
}
export const ongezonden = () => lijst.filter((x) => x.n);
export async function verstuurd(rijen) { rijen.forEach((x) => { x.n = 0; }); await zet(rijen); }
export async function wis() {
  lijst = []; ids.clear();
  if (db) await new Promise((ok) => { const t = db.transaction('g', 'readwrite'); t.objectStore('g').clear(); t.oncomplete = ok; t.onerror = ok; });
}
export const laatste = (s, k) => { for (let i = lijst.length - 1; i >= 0; i--) if (lijst[i].s === s && lijst[i].k === k) return lijst[i].w; return undefined; };
export const inst = (k, anders) => laatste('inst', k) ?? anders;
export const antwoorden = () => lijst.filter((x) => x.s === 'antw');
