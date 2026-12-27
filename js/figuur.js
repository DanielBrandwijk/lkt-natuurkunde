import { veilig } from './formule.js';
// Eenvoudige grafieken als SVG. x en y: [van, tot, stap]; p: punten van de lijn.
// Vorm in plaats van punten: sin A T, exp A T (halveringstijd) of staaf x,y x,y (spectrum).
// Punten als x,y:A krijgen een stip met letter. *x,y:A is een losse letter naast de lijn.
export function grafiek({ x, y, p, xl, yl, vorm }) {
  let lab = p;
  const los = p.filter((q) => q.los); p = lab = p.filter((q) => !q.los);
  const naam = (q) => `(${q[0]}; ${q[1]})${q[2] ? ` ${q[2]}` : ''}`;
  if (vorm === 'sin' || vorm === 'exp') {
    const [[A, T]] = p, f = vorm === 'sin' ? (t) => A * Math.sin(2 * Math.PI * t / T) : (t) => A * 0.5 ** (t / T), rond = (v) => Number(v.toFixed(3)) + 0;
    const rij = (d) => Array.from({ length: Math.floor((x[1] - x[0]) / d + 1e-9) + 1 }, (_, i) => [rond(x[0] + i * d), rond(f(x[0] + i * d))]);
    lab = rij(vorm === 'sin' ? T / 4 : T); p = rij((x[1] - x[0]) / 100);
  }
  const B = 320, H = 210, l = 40, o = 34, b = 22, re = 14;
  const X = (v) => l + (v - x[0]) / (x[1] - x[0]) * (B - l - re), Y = (v) => H - o - (v - y[0]) / (y[1] - y[0]) * (H - o - b);
  const min = (v) => String(Number(v.toFixed(6))).replace('-', '−').replace('.', ',');
  const reeks = ([a, z, s]) => Array.from({ length: Math.round((z - a) / s) + 1 }, (_, i) => a + i * s);
  return `<svg class="fig" viewBox="0 0 ${B} ${H}" role="img" aria-label="Grafiek van ${yl} tegen ${xl}, ${vorm === 'staaf' ? 'met pieken bij' : vorm === 'sin' ? 'sinusvormig door de punten' : vorm === 'exp' ? 'dalende kromme door de punten' : 'door de punten'} ${lab.map(naam).join(', ')}${los.length ? '. Letters in het vlak: ' + los.map(naam).join(', ') : ''}">`
    + reeks(x).map((v) => `<line class="rooster" x1="${X(v)}" x2="${X(v)}" y1="${Y(y[0])}" y2="${Y(y[1])}"/><text x="${X(v)}" y="${H - o + 14}" text-anchor="middle">${min(v)}</text>`).join('')
    + reeks(y).map((v) => `<line class="rooster" x1="${X(x[0])}" x2="${X(x[1])}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${l - 6}" y="${Y(v) + 4}" text-anchor="end">${min(v)}</text>`).join('')
    + (y[0] < 0 ? `<line class="nul" x1="${X(x[0])}" x2="${X(x[1])}" y1="${Y(0)}" y2="${Y(0)}"/>` : '')
    + (vorm === 'staaf' ? p.map(([a, c]) => `<line class="lijn" x1="${X(a)}" x2="${X(a)}" y1="${Y(0)}" y2="${Y(c)}"/>`).join('') : `<polyline class="lijn" points="${p.map(([a, c]) => `${X(a)},${Y(c)}`).join(' ')}"/>`)
    + [...p, ...los].filter((q) => q[2]).map((q) => `${q.los ? '' : `<circle class="stip" cx="${X(q[0])}" cy="${Y(q[1])}" r="4"/>`}<text class="let-op" x="${X(q[0]) + (q.los ? 0 : 8)}" y="${Y(q[1]) - (q.los ? -4 : 7)}">${q[2]}</text>`).join('')
    + `<text x="${B - re}" y="${H - 4}" text-anchor="end">${xl}</text><text x="4" y="12">${yl}</text></svg>`;
}

// Losse tekening: 'breedte hoogte / onderdelen met ; ertussen / beschrijving'. y loopt omhoog.
//   as x,y x,y      dunne lijn          l x,y x,y ...   dikke lijn (voorwerp, wand)
//   s x,y x,y ...   stippellijn         r x,y x,y ...   lichtstraal met pijlpunt
//   p x,y x,y       pijl (voorwerp of beeld)            v x,y x,y ...   gevuld vlak (k: donkerder)
//   bol x,y1 y2     bolle lens          hol x,y1 y2     holle lens
//   d x,y           stip                t x,y tekst     tekst
export function tekening(bron) {
  const [maat, delen, tekst] = bron.split(' / ').map((x) => x.trim()), [w, h] = maat.split(/\s+/).map(Number), k = 320 / w, H = h * k;
  const P = (q) => { const [x, y] = q.split(',').map(Number); if (!Number.isFinite(x) || !Number.isFinite(y)) throw new Error('punt klopt niet: ' + q); return [x * k, H - y * k]; };
  const pt = (l) => l.map((q) => q.map((v) => Number(v.toFixed(1))).join(',')).join(' ');
  const punt = ([a, b], [c, d], s) => { const u = Math.atan2(d - b, c - a); return `<polygon class="${s}" points="${pt([[c, d], [c - 9 * Math.cos(u - 0.4), d - 9 * Math.sin(u - 0.4)], [c - 9 * Math.cos(u + 0.4), d - 9 * Math.sin(u + 0.4)]])}"/>`; };
  const uit = delen.split(';').map((o) => {
    const [wat, ...a] = o.trim().split(/\s+/);
    if (wat === 't') { const [x, y] = P(a[0]); return `<text x="${x}" y="${y}">${veilig(a.slice(1).join(' '))}</text>`; }
    if (wat === 'd') { const [x, y] = P(a[0]); return `<circle class="stip" cx="${x}" cy="${y}" r="3.5"/>`; }
    if (wat === 'bol' || wat === 'hol') {
      const [x, y1] = P(a[0]), y2 = H - Number(a[1]) * k, m = (y1 + y2) / 2, b = 9;
      return wat === 'bol' ? `<path class="lens" d="M${x} ${y1}Q${x + 2 * b} ${m} ${x} ${y2}Q${x - 2 * b} ${m} ${x} ${y1}Z"/>` : `<path class="lens" d="M${x - b} ${y1}H${x + b}Q${x - b + 2} ${m} ${x + b} ${y2}H${x - b}Q${x + b - 2} ${m} ${x - b} ${y1}Z"/>`;
    }
    const l = a.map(P), n = l.length;
    if (wat === 'v' || wat === 'k') return `<polygon class="vlakje${wat === 'k' ? ' kern' : ''}" points="${pt(l)}"/>`;
    const soort = { as: 'nul', l: 'dik', s: 'stippel', r: 'straal', p: 'dik' }[wat];
    if (!soort || n < 2) throw new Error('onbekend in tekening: ' + o);
    return `<polyline class="${soort}" points="${pt(l)}"/>${wat === 'r' ? punt(l[n - 2], l[n - 1], 'kop-r') : wat === 'p' ? punt(l[n - 2], l[n - 1], 'kop-p') : ''}`;
  });
  if (!tekst) throw new Error('tekening zonder beschrijving');
  return `<svg class="fig" viewBox="0 0 320 ${Number(H.toFixed(1))}" role="img" aria-label="${veilig(tekst)}">${uit.join('')}</svg>`;
}
