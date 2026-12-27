# LKT Natuurkunde

Oefenapp voor de landelijke kennistoets natuurkunde tweedegraads. Gemaakt door Daniël Brandwijk.

- Gewone HTML en JavaScript, zonder bouwstap. Lokaal: `python -m http.server 8240` in deze map.
- Werkt offline (`sw.js`). Verhoog bij elke uitgave `lkt-v1` in `sw.js`.
- Voortgang staat op het toestel en gaat na inloggen naar de database. Persoonlijke gegevens staan nooit in deze code.
- Alle vragen zijn zelf gemaakt. De scores zijn een schatting; de echte cesuur wordt pas na de toets bepaald.

## Een vraag toevoegen

1. Zet de vraag in `js/vragen/`. De opbouw staat bovenaan `instap.js`. Het eerste antwoord is het goede.
2. Zet bij een rekenvraag de berekening met eenheden én de denkfout achter elk fout antwoord in `tools/narekenen.mjs`.
3. Voer `node tools/narekenen.mjs` uit. Er mogen geen fouten zijn.
4. Twijfel je? Zet `twijfel: true` bij de vraag. Dan komt hij alleen in de controlelijst.
