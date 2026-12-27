# LKT Natuurkunde

Oefenapp voor de landelijke kennistoets natuurkunde tweedegraads. Gemaakt door Daniël Brandwijk.

- Gewone HTML en JavaScript, zonder bouwstap. Lokaal: `python -m http.server 8240` in deze map.
- Werkt offline (`sw.js`). Verhoog bij elke uitgave het nummer van `lkt-v..` in `sw.js`.
- Voortgang staat op het toestel en gaat na inloggen naar de database. Persoonlijke gegevens staan nooit in deze code.
- Alle vragen zijn zelf gemaakt. De scores zijn een schatting; de echte cesuur wordt pas na de toets bepaald.

## Een vraag toevoegen

1. Zet de vraag in `js/vragen/`. De schrijfwijze staat bovenaan `js/bron.js`; de berekening staat bij de vraag zelf.
2. Zet bij een rekenvraag de berekening met eenheden én de denkfout achter elk fout antwoord. Voor de vragen in `instap.js` en `wiskunde.js` staan die in `tools/narekenen.mjs`.
   Vragen met `p1`, `p2` of `p3` zijn bewaard voor een proeftoets en komen niet in de oefeningen.
   Lessen staan in `js/lessen/`. De proeftoets zelf staat in `js/proef.js`.
3. Voer `node tools/narekenen.mjs` uit. Er mogen geen fouten zijn.
4. Twijfel je? Zet `twijfel` bij de opties (of `twijfel: true` in `instap.js` en `wiskunde.js`). Dan komt hij alleen in de controlelijst.
