// Eenvoudige grafieken als SVG. x en y: [van, tot, stap]; p: punten van de lijn.
// Vorm in plaats van punten: sin A T, exp A T (halveringstijd) of staaf x,y x,y (spectrum).
export function grafiek({ x, y, p, xl, yl, vorm }) {
  let lab = p;
  if (vorm === 'sin' || vorm === 'exp') {
    const [[A, T]] = p, f = vorm === 'sin' ? (t) => A * Math.sin(2 * Math.PI * t / T) : (t) => A * 0.5 ** (t / T), rond = (v) => Number(v.toFixed(3)) + 0;
    const rij = (d) => Array.from({ length: Math.floor((x[1] - x[0]) / d + 1e-9) + 1 }, (_, i) => [rond(x[0] + i * d), rond(f(x[0] + i * d))]);
    lab = rij(vorm === 'sin' ? T / 4 : T); p = rij((x[1] - x[0]) / 100);
  }
  const B = 320, H = 210, l = 40, o = 34, b = 22, re = 14;
  const X = (v) => l + (v - x[0]) / (x[1] - x[0]) * (B - l - re), Y = (v) => H - o - (v - y[0]) / (y[1] - y[0]) * (H - o - b);
  const min = (v) => String(Number(v.toFixed(6))).replace('-', '−').replace('.', ',');
  const reeks = ([a, z, s]) => Array.from({ length: Math.round((z - a) / s) + 1 }, (_, i) => a + i * s);
  return `<svg class="fig" viewBox="0 0 ${B} ${H}" role="img" aria-label="Grafiek van ${yl} tegen ${xl}, ${vorm === 'staaf' ? 'met pieken bij' : vorm === 'sin' ? 'sinusvormig door de punten' : vorm === 'exp' ? 'dalende kromme door de punten' : 'door de punten'} ${lab.map((q) => `(${q.join('; ')})`).join(', ')}">`
    + reeks(x).map((v) => `<line class="rooster" x1="${X(v)}" x2="${X(v)}" y1="${Y(y[0])}" y2="${Y(y[1])}"/><text x="${X(v)}" y="${H - o + 14}" text-anchor="middle">${min(v)}</text>`).join('')
    + reeks(y).map((v) => `<line class="rooster" x1="${X(x[0])}" x2="${X(x[1])}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${l - 6}" y="${Y(v) + 4}" text-anchor="end">${min(v)}</text>`).join('')
    + (y[0] < 0 ? `<line class="nul" x1="${X(x[0])}" x2="${X(x[1])}" y1="${Y(0)}" y2="${Y(0)}"/>` : '')
    + (vorm === 'staaf' ? p.map(([a, c]) => `<line class="lijn" x1="${X(a)}" x2="${X(a)}" y1="${Y(0)}" y2="${Y(c)}"/>`).join('') : `<polyline class="lijn" points="${p.map(([a, c]) => `${X(a)},${Y(c)}`).join(' ')}"/>`)
    + `<text x="${B - re}" y="${H - 4}" text-anchor="end">${xl}</text><text x="4" y="12">${yl}</text></svg>`;
}
