# Suorituskyky

## Etusivu (index.html)

Mitattu incognito-ikkunassa, välimuisti pois päältä, Slow 4G (Network) ja mobiili-Lighthouse.

| | Ennen | Jälkeen |
|---|---|---|
| Siirretty | 3,3 kB | 4,4 kB |
| Pyynnöt | 3 | 4 |
| Lighthouse perf. | 100 | 100 |
| LCP | 1,0 s | 0,8 s |
| CLS | 0 | 0 |

## Mitä muutin
- Kuville width ja height, jotta sivu ei hypi latautuessa
- Tuotekorttien kuville loading="lazy", koska ne ovat sivun alaosassa
- Tuotelistalle ja aukioloajoille varasisältö, joka näkyy ilman JavaScriptiä
- Suodatinpainikkeet ja lomake näkyvät vain, kun JS toimii (no-js-luokka)
- prefers-reduced-motion huomioitu
- Favicon, jakokuva (share.jpg), robots.txt, sitemap.xml ja 404.html
- Etusivun ja Meistä-sivun lorem ipsum vaihdettu oikeaan tekstiin ja alatunnisteeseen lisätty osoite
- Etusivun siirtomäärä kasvoi 3,3 kB:sta 4,4 kB:iin ja pyyntöjä tuli yksi lisää: selain hakee nyt faviconin, ja etusivulla on enemmän tekstiä. Muutos on pieni, ja sivu on yhä selvästi alle 1 Mt:n rajan

## Ilman JavaScriptiä
- Tekstit ja valikko toimivat ilman JS:ää, ja jokaiselle sivulle pääsee navigaatiosta
- Tuotteet-sivulla lukee, että lista tulee, kun sivu on latautunut, ja kerrotaan myymälän osoite sekä viitataan aukioloaikoihin
- Yhteystiedot-sivulla lomakkeen tilalla on osoite, ja aukioloajat näkyvät popoverissa (varasisältö)

## Mitä kokeilin, joka ei auttanut
- Sivu oli jo ennen muutoksia kevyt (3,3 kB, ei kuvia etusivulla), joten kuvien pienentämisellä ei ollut mitään pienennettävää
- Lighthouse-pisteet ja CLS pysyivät samoina (100 ja 0). LCP parani 1,0 s:sta 0,8 s:iin, mutta Lighthouse sanoo, että arvot ovat arvioita ja vaihtelevat, joten pidän eron mittauskohinana
- Lighthouse huomautti "Use efficient cache lifetimes" (arvio 2 KiB): GitHub Pages asettaa välimuistin itse 10 minuutiksi, eikä sitä voi säätää
- Lighthouse huomautti "Render-blocking requests": style.css pitää ladata ennen sivun piirtämistä, ja se on pieni, joten jätin sen
- Lighthouse huomautti "Network dependency tree" (punainen kolmio), mutta ketjussa on vain index.html (0,98 KiB, 26 ms) ja style.css (1,31 KiB, 55 ms), eli pisin ketju kestää 55 ms. Ei ole mitään lyhennettävää, ja Lighthouse ei pisteytä sitä