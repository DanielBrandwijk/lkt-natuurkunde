// Kleine hulpjes. Alles op dit adres deelt dezelfde opslag met andere apps, daarom het voorvoegsel.
const V = 'lkt.';
export const lees = (k, anders = null) => { try { const x = localStorage.getItem(V + k); return x === null ? anders : JSON.parse(x); } catch { return anders; } };
export const bewaar = (k, w) => { try { if (w === null || w === undefined) localStorage.removeItem(V + k); else localStorage.setItem(V + k, JSON.stringify(w)); return true; } catch { return false; /* opslag vol of dicht */ } };
export const DAG = 864e5;
export const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const dag = (t) => { const [j, m, d] = t.split('-').map(Number); return new Date(j, m - 1, d); };
export const plusDagen = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const maandag = (d) => plusDagen(d, -((d.getDay() + 6) % 7));
export const leerweek = (d) => maandag(plusDagen(d, 2)); // in het weekend telt de week die komt
export const kort = (d) => d.toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' });
export const lang = (d) => d.toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
export function hussel(lijst) { const a = [...lijst]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
