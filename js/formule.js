// Zet tekst met formules om naar HTML. Tussen $...$ staat een klein deel van LaTeX, dat MathML wordt (echte breuken, werkt offline).
// Buiten de formules: 10^5 en m/s^2 krijgen een exponent.
export const veilig = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LETTER = { alpha: 'α', beta: 'β', gamma: 'γ', Delta: 'Δ', varepsilon: 'ε', eta: 'η', theta: 'θ', kappa: 'κ', lambda: 'λ', mu: 'μ', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', varphi: 'φ', Phi: 'Φ', omega: 'ω', infty: '∞' };
const TEKEN = { cdot: '·', times: '×', geq: '≥', leq: '≤', pm: '±', approx: '≈' };
const FUNCTIE = ['sin', 'cos', 'tan', 'log', 'ln'];

function mathml(bron) {
  const t = bron.match(/\\[A-Za-z]+|\d+(?:,\d+)?°?|[^\s]/g) || [];
  let i = 0;
  const rij = (stop) => {
    let uit = '';
    while (i < t.length && t[i] !== stop) uit += metIndex();
    if (stop) { if (t[i] !== stop) throw new Error('haakje ontbreekt in ' + bron); i++; }
    return uit;
  };
  const groep = () => { if (t[i] === '{') { i++; return `<mrow>${rij('}')}</mrow>`; } return basis(); };
  const metIndex = () => {
    const b = basis(); let onder, boven;
    while (t[i] === '_' || t[i] === '^') { const s = t[i++]; const g = groep(); if (s === '_') onder = g; else boven = g; }
    if (onder && boven) return `<msubsup>${b}${onder}${boven}</msubsup>`;
    if (onder) return `<msub>${b}${onder}</msub>`;
    return boven ? `<msup>${b}${boven}</msup>` : b;
  };
  function basis() {
    const x = t[i++];
    if (x === undefined) throw new Error('formule stopt te vroeg: ' + bron);
    if (x === '{') { i--; return groep(); }
    if (x[0] === '\\') {
      const n = x.slice(1);
      if (n === 'frac') { const a = groep(), b = groep(); return `<mfrac>${a}${b}</mfrac>`; }
      if (n === 'sqrt') return `<msqrt>${groep()}</msqrt>`;
      if (n === 'int') return '<mo>∫</mo>';
      if (n === 'left') { const o = t[i++]; let b = ''; while (t[i] !== '\\right') { if (i >= t.length) throw new Error('\\right ontbreekt in ' + bron); b += metIndex(); } i++; const s = t[i++]; return `<mrow><mo stretchy="true">${o}</mo>${b}<mo stretchy="true">${s}</mo></mrow>`; }
      if (LETTER[n]) return `<mi${n === 'infty' ? ' mathvariant="normal"' : ''}>${LETTER[n]}</mi>`;
      if (TEKEN[n]) return `<mo>${TEKEN[n]}</mo>`;
      if (FUNCTIE.includes(n)) return '^_'.includes(t[i] || ' ') ? `<mi>${n}</mi>` : `<mi>${n}</mi><mo>&#x2061;</mo>`;
      throw new Error('onbekend: ' + x);
    }
    if (/^\d/.test(x)) return `<mn>${x}</mn>`;
    if (/[a-zA-Z]/.test(x)) {
      // Woorden in een index (rms, max) als gewone tekst; losse letters cursief.
      if ((t[i - 2] === '{' && t[i - 3] === '_') || t[i - 2] === ',') { let w = x, j = i; while (/^[a-zA-Z]$/.test(t[j] || '')) w += t[j++]; if (w.length > 1) { i = j; return `<mtext>${w}</mtext>`; } }
      return `<mi>${x}</mi>`;
    }
    if (x === '}') throw new Error('haakje te veel in ' + bron);
    if (x === '|') return '<mo stretchy="true" form="prefix">|</mo>';
    return `<mo${'()/,'.includes(x) ? ' stretchy="false"' : ''}>${{ '-': '−', '<': '&lt;', '>': '&gt;', '&': '&amp;' }[x] || x}</mo>`;
  }
  return `<math displaystyle="true">${rij()}</math>`;
}

// Lange formules mogen op een smal scherm afbreken vóór een = of ·, maar nooit binnen accolades of haakjes.
function stukken(f) {
  if (f.length < 30) return [f];
  const uit = []; let diep = 0, start = 0;
  for (let i = 0; i < f.length; i++) {
    if ('{('.includes(f[i])) diep++; else if ('})'.includes(f[i])) diep--;
    else if (!diep && i > start && (f[i] === '=' || (f.startsWith('\\cdot', i) && !f.startsWith('\\cdot 10^', i)))) { uit.push(f.slice(start, i)); start = i; }
  }
  return [...uit, f.slice(start)];
}

export function wis(tekst) {
  const d = String(tekst).split('$');
  if (d.length % 2 === 0) throw new Error('$ ontbreekt in ' + tekst);
  return d.map((x, i) => (i % 2 ? stukken(x).map(mathml).join('<wbr>') : veilig(x).replace(/\^(-?\d+)/g, (_, n) => `<sup>${n.replace('-', '−')}</sup>`)
    .replace(/(\d) (?=(?:m|kg|s|N|J|K|Pa|Hz|V|A|Ω|T|C|W|eV|nm|cm|mm|dB|bar|Bq|dpt|rad|°C|uur)\b|Ω|°C)/g, '$1\u00a0'))).join('');
}
