# Suorituskyky

## Etusivu (index.html)

Mitattu incognito-ikkunassa, välimuisti pois päältä, Slow 4G, mobiili-Lighthouse.

| | Ennen | Jälkeen |
|---|---|---|
| Siirretty | 3,3 kB | … |
| Pyynnöt | 3 | … |
| Lighthouse perf. | 100 | … |
| LCP | 1,0 s | … |
| CLS | 0 | … |

## Mitä muutin
- Kuville width ja height, jotta sivu ei hypi latautuessa
- Tuotekorttien kuville loading="lazy", koska ne ovat sivun alaosassa
- Tuotelistalle ja aukioloajoille varasisältö, joka näkyy ilman JavaScriptiä
- Suodatinpainikkeet ja lomake näkyvät vain, kun JavaScript toimii (no-js-luokka)
- prefers-reduced-motion huomioitu
- Favicon, jakokuva (share.jpg), robots.txt, sitemap.xml ja 404.html

## Ilman JavaScriptiä
- Tekstit ja valikko toimivat ilman JS:ää, ja jokaiselle sivulle pääsee navigaatiosta
- Tuotteet-sivulla lukee, että lista tarvitsee JS:n, ja kerrotaan myymälän osoite
- Yhteystiedot-sivulla lomakkeen tilalla on osoite ja aukioloajat näkyvät popoverissa

## Mitä kokeilin, joka ei auttanut
- Sivu oli jo ennen muutoksia kevyt (3,3 kB, ei kuvia etusivulla), joten kuvien pienentämisellä ei ollut mitään pienennettävää
- Lighthouse huomautti "Use efficient cache lifetimes" (arvio 2 KiB): GitHub Pages asettaa välimuistin itse 10 minuutiksi, eikä sitä voi säätää
- Lighthouse huomautti "Render-blocking requests": style.css pitää ladata ennen sivun piirtämistä, ja se on pieni, joten jätin sen
- "Network dependency tree" on punainen kolmio, mutta ketjussa on vain HTML ja CSS
- Lighthouse huomautti "Network dependency tree" (punainen kolmio), mutta ketjussa on vain index.html (0,98 KiB, 26 ms) ja style.css (1,31 KiB, 55 ms), eli pisin ketju kestää 55 ms. Ei ole mitään lyhennettävää, ja Lighthouse ei pisteytä sitä