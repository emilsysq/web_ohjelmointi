# Mäkelän Tilapuoti

Verkkosivusto perheen tilapuodille Ilmajoella (kurssityö, Web ohjelmoinnin perusteet).
Julkaistu: https://emilsysq.github.io/web_ohjelmointi/

Sivut: etusivu (`index.html`), tuotteet (`listing.html`), yhteystiedot (`contact.html`) ja meistä (`about.html`).
Tuotteet ja yhteystiedot haetaan kurssin rajapinnasta (asiakasnumero 1).

## Asiakkaan muutospyyntö (viikko 5): loppumassa olevat tuotteet

Aili Mäkelä pyysi, että ostajat näkevät mitkä tuotteet ovat loppumassa. Rajapinnan tuotteissa on kenttä `stock_low`.

Toteutus:
- `script.js`, funktio `makeCard`: kun `stock_low` on tosi, kortilla näkyy oma "Vähissä"-merkintä (`.card__stock`). Kenttä puuttuu tai on epätosi, jolloin merkintää ei näytetä.
- `listing.html`: `.card__stock`-elementti tuotekortin mallissa (`product-template`).
- `style.css`: merkinnän tyyli (lihavointi ja korallinpunainen reunus, teksti aina mukana, ei pelkkää väriä).

Commitit: `049aa4f` (ensimmäinen versio, tekstinä tietorivillä) ja `36af585` (selkeämpi oma merkintä).

## Muuta
- Vertaistestiraportit: `peer/`
- Saavutettavuus: `a11y.md`
- Suorituskyky: `performance.md`
- Tekoälyn käyttö: `ai-log.md`