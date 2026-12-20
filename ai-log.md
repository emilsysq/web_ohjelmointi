# AI käyttö
## Käytin tehtävissä Claudea "study mode" -promptilla.
- Pieni osa promptin alusta:
    - Study mode instructions: 
    I'm studying to become a Bachelor of Engineering in Information Technology and want you to act as a tutor, not a solution generator. Please follow these rules in our conversations ...

# E1
- Q: Tiivistä E1 tehtävän sisältö dioista.
    - A: Tiedostot nimetty täsmälleen index.html, about.    html, listing.html, contact.html, sama header, nav ja footer jokaisella sivulla, oma title ja yksi oma h1 jokaisella sivulla, Alt-teksti jokaisessa kuvassa, jos kuvia on & Ei validaattorivirheitä
- Q: Ohita study mode. Tehdään asiakkaalle logo toimeksiannon perusteella, instructions kansiosta. Ota referenssejä muilta tilapuodeilta
    - A: Haen ensin referenssejä tilapuotien ja maatilojen logoista, ja suunnittelen sitten uuden version Satama-väreillä
    - Muutin: Ensimmäinen logo oli viallinen. Pyysin hiomaan paria pientä asiaa ja toinen logo tuli hyvänä ilman virheitä

# E2
-Q: Koko viikko kipeänä, kertaa mitä viikon aikana on tehty luennoilla.

- Q: Sivun Logo näkyy liian tummana tummassa tilassa. Miten saadaan logo valkoisella taustalla.
    - A: AI ehdotti CSS kautta tehtävää ratkaisua, missä lisätään token root:tiin ja sen jälkeen header img sääntöä. 
    - Muutin: Aloin tutkimaan AI ehdottamaa ratkaisua ja otin sen käyttöön.

- Q: Haluan hienosäätää linkkejä enemmän yhteen.
    - A AI ehdotti pystyvälin pienentämistä css.
    - Muutin: Etsin oikean kohdan mistä muuttaa väliä ja kokeilin itse mikä on omaan silmään hyvä.

- Q: Käy läpi tekemäni moodboard. Mitä lisättävää ja korjattavaa.
    - A: Linkit eivät näy oikein, "värit" osio taulukkona, eikä listana. Sekä muita pieniä kirjoitusvirheitä
    - Muutin: Korjasin linkit ja tein värit osion taulukoksi, sekä korjasin kirjoitusvirheet.

# E3
- Q: Tiivistä E3 tehtävän vaatimukset luentomateriaaleista (Luento 5 ja 6, js-base-zipit).
    - A: Yksi JS-tiedosto defer-attribuutilla, ei kirjastoja eikä onclick-attribuutteja, suodatin ja tilarivi, lomake jossa virheiden tarkistus, aria-describedby ja role="status" -viesti, luonnos localStorageen, yksi popover ja kaiken pitää toimia näppäimistöllä.
    - Muutin: Käytin tätä omana tarkistuslistanani.

- Q: Miten tuotelista rakennetaan, että sesonkisuodatin onnistuu?
    - A: Tuotteille data-attribuutti, painikkeille aria-pressed ja tilarivi role="status". AI kysyi, kumpi arvo toimii paremmin: data-season="now" vai data-in-season="true/false".
    - Muutin: Kirjoitin tuotelistan itse ja valitsin yksinkertaisemman data-in-season="true/false", koska se riittää nyt eikä vaadi päivämäärälogiikkaa.

- Q: Kopioin painikkeet ja tilarivin jokaisen tuotteen sisään.
    - A: AI huomautti, että id saa olla sivulla vain kerran. Painikkeet ja tilarivi kuuluvat listan yläpuolelle. Lisäksi li-tageja ei oltu suljettu ja data-attribuutit olivat vanhassa muodossa.
    - Muutin: Siirsin painikkeet ja tilarivin listan ulkopuolelle ja korjasin li-tagit ja otsikkojärjestyksen h1 -> h2 -> h3

- Q: Konsolissa tuli virhe "Cannot read properties of null" contact-sivulla.
    - A: Koska suodatin ja lomake olivat samassa script.js:ssä, suodattimen koodi yritti hakea painikkeita, joita contact.html:ssä ei ole, ja koodi kaatui. Korjaus: kääri molemmat funktioihin (initFilter ja initForm), jotka lopettavat heti, jos elementtiä ei löydy.
    - Muutin: Minulta puuttui tarvittavat osat script.js jotka lisäsin sinne

- Q: auta popoverissa aukioloajoille.
    - A: AI antoi popover-koodin (popovertarget, popover ja ::backdrop). Aukioloajat on keksitty, koska oikeita aikoja ei ole, mutta kesä ja talvi ovat eri kuten Aili toivoi.
    - Muutin: Lisäsin popoverin contact.html:ään ja testasin avaamisen, Esc-näppäimen ja kohdistuksen palautumisen.

# E4
- Q: Tiivistä E4 tehtävän vaatimukset luennoista 7 ja 8.
    - A: Listaus rajapinnasta omalla asiakasnumerolla, aukioloajat /customer-osoitteesta, lataus-, tyhjä- ja virhetila, 429-vastauksen uudelleenyritys, "Näytä lisää" (next) ja E3:n suodatin ladatulle datalle. Koodissa ei saa olla mode- tai simulate-parametreja, ja tagi on e4.
    - Muutin: Käytin tätä omana tarkistuslistanani.

- Q: Miten testaan neljä tilaa ja mitä Networkissa pitäisi näkyä?
    - A: Tekoäly neuvoi vaihtamaan TEST-muuttujan arvoksi slow, empty, 429 ja 500, ja tarkistamaan Network-välilehdeltä pyynnöt (status, cursor-parametri).
    - Muutin: Testasin kaikki tilat sekä listing.html:ssä että contact.html:ssä ja Näytä lisää -painikkeen. Sen jälkeen poistin TEST-muuttujan ja simulate-rivin ja varmistin haulla, ettei niitä jäänyt.

- Q: E3-palaute: lomakkeen kentät olivat 12 px liian leveitä 320 px:llä.
    - A: Syynä oli, että width: 100% ei sisällä paddingia ja reunusta, joten kentät leviävät. Korjaus on box-sizing: border-box.

# E5
- Q: Tiivistä E5:n vaatimukset luennoista 9 ja 10.
    - A: Sisältö ja navigaatio toimivat ilman JS:ää, API-listauksella on varasisältö, kuvissa width, height ja lazy, etusivu alle 1 Mt, prefers-reduced-motion ja performance.md (ennen ja jälkeen). Lisäksi oma title ja description jokaisella sivulla, Open Graph, favicon, robots.txt, sitemap.xml ja 404.html.
    - Muutin: Käytin tätä omana tarkistuslistanani.

- Q: Tee listing.html ja contact.html niin, että ne toimivat ilman JS:ää, ja anna head-tagit ja uudet tiedostot.
    - A: Kun aika oli lopussa, tekoäly antoi valmiit tiedostot: head-tagit (title, description, Open Graph, favicon), no-js-luokan ja inline-skriptin, varasisällöt, loading="lazy", prefers-reduced-motion, robots.txt, sitemap.xml ja 404.html (tyylit sivun sisällä ja täydet linkit). Tekoäly teki myös jakokuvan ja favicon-tiedostot. Ohitin study moden tässä kohdassa.
    - Muutin: Korvasin tiedostot ja testasin, että sivut toimivat ilman JS:ää ja JS:n kanssa.

- Q: Mitä tekoäly ei huomannut?
    - A: Tekoäly ei huomannut, että alatunnisteen Yhteystiedot-otsikon alla ei ollut mitään, eikä että etusivulla ja Meistä-sivulla oli yhä lorem ipsum. Huomasin molemmat itse.
    - Muutin: Lisäsin alatunnisteeseen osoitteen ja linkin yhteystietosivulle jokaiselle sivulle ja korvasin lorem ipsumin oikealla tekstillä.

- Q: Mittaus ennen ja jälkeen.
    - A: Tekoäly neuvoi mittaamaan Network-välilehdellä ja Lighthousella ennen muutoksia ja niiden jälkeen, ja kirjoitti performance.md:n pohjan.
    - Muutin: Mittasin itse ja täytin luvut. Sivu oli jo kevyt, joten luvut eivät juuri muuttuneet. Kirjoitin sen rehellisesti performance.md:hen.

# live - uutiset etusivulle
- Q: Apua live tehtävään.
    - A: katso ensin data, aloita indexin tekeminen, sen jälkeen script.js.
    - Muutin: Sain tehtyä indexin main osaan section news ja linkattua scriptin headiin. Tekoäly auttoi suurimmassa osassa script.js initNews() funktiota. Tarkistin itse toimivuuden ja testaukset

- Q: Miten saan style.css uutiset himmeämmiksi ja niiden ympärille kunnon reunukset
    - A: Tekoäly antoi puolivalmiin pohjan.
    - Muutin: Täytin sopivan näköiset reunat ja himmeyden painikkeen ja testasin toimivuuden

- Q: Mistä löydän &simulate=new ja &simulate=500.
    - A: Muuta script.js:ssä apiUrl('/news') → apiUrl('/news', { simulate: 'new' }).
    - Muutin: Ajoin testit ja molemmat toimi odotetusti

- Q: Lopputestit ja toimivuus
    - A: Console jokaiselta neljältä sivulta ilman virheitä, 320px testi, w3c validator ja voiko uutiset merkitä näppäimistöllä luetuksi.
    - Muutin: Ajoin kaikki testit ja tarkastin sivun toimivuuden muutosten jälkeen. Kaikki toimii odotetusti ja asiakkaan pyynnön mukaisesti.

# E6 - saavutettavuus ja vertaistestit
- Q: Mitä E6 vaatii ja missä järjestyksessä se kannattaa tehdä.
    - A: Tekoäly kävi läpi luennot 11 ja 12 ja a11y-base-1:n ohjeet ja ehdotti järjestyksen: ensin vertaistestit, sitten a11y.md ja lopuksi tagi.
    - Muutin: Noudatin järjestystä. Tein kolme vertaistestiä itse ja kirjoitin muistiinpanot omin sanoin.

- Q: Mitä tehtävät 1-5, vakavuus ja Nielsenin heuristiikat tarkoittavat.
    - A: Tekoäly selitti tehtävät ja asteikon 1-4 sekä heuristiikkataulukon arkikielellä.
    - Muutin: Valitsin vakavuudet ja heuristiikat.

- Q: Tarkista peer-raporttini (gglmxrt8uy, gsf8bp0dcb, xey5mwosow).
    - A: Tekoäly huomautti virheistä: sama löydös kahteen kertaan, väärät heuristiikat (esim. 3, 6 ja 2), puuttuvat ajat ja tulokset, "Korjaus" "Ehdotus":n sijaan ja toisen raportin otsikossa oli väärä koodi.
    - Muutin: Korjasin heuristiikat (10, 1, 9, 8), poistin tuplalöydöksen ja lisäsin ajat, tulokset, ehdotukset ja omat havaintoni. Korjasin tiedoston nimen ja otsikon. Tekoäly ei kirjoittanut raportteja puolestani.

- Q: Miten asennan & käytän axea.
    - A: Tekoäly kertoi asennuksen ja skannauksen vaiheet sekä sen, että tilat pitää skannata erikseen.
    - Muutin: Skannasin kaikki neljä sivua. Axe ei löytänyt WCAG A- tai AA-virheitä.

- Q: Listing-sivun Consolessa 429-virhe ja Permissions-Policy-varoitukset.
    - A: Tekoäly selitti, että varoitukset tulevat GitHub Pagesin otsakkeista ja 429 johtuu liian tiheistä pyynnöistä (axe-skannaukset ja uudelleenlataukset). getWithRetry yrittää uudelleen.
    - Muutin: En muuttanut koodia. Tarkistin, että tuotteet latautuvat.¨

# E8 - loppupalautus
- Q: Mitä pitää tehdä ennen final-tagia.
    - A: Tekoäly kävi läpi viikon 7 luennon vaatimukset: E1–E6 ja live läpi, asiakkaan viikon 5 muutospyyntö tehty ja README:ssä, ei lorem ipsumia, ei innerHTML:ää API-datalle, handover.md, ajantasainen ai-log.md ja tagi final.
    - Muutin: Käytin tätä omana tarkistuslistanani. Tein README.md:n ja tarkistin git grepillä lorem ipsumin, innerHTML:n ja simulate-parametrin. Sivuston tiedostoissa ei ollut yhtäkään.

- Q: Asiakkaan muutospyyntö: loppumassa olevat tuotteet (stock_low). Auta koodissa.
    - A: Tekoäly auttoi makeCard-funktion muutoksessa ja tyylisäännössä.
    - Muutin: Ensimmäinen versio lisäsi "Vähissä"-sanan tietoriville (049aa4f), ja se hukkui muun tekstin joukkoon. Tein siitä oman näkyvän merkin (.card__stock, 36af585). Liittäessä koodista puuttui sulkeva }, jonka lisäsin. Testasin Consolen, axen (vaalea ja tumma) ja ulkoasun.

- Q: Käyttäjätestin löydös: tilarivi näytti "8 / 8" eikä kokonaismäärää.
    - A: Tekoäly ehdotti, että API-vastauksen total otetaan talteen ja tilarivi näyttää "8 / 12".
    - Muutin: Lisäsin muutoksen loadProducts- ja applyFilter-funktioihin (b73abd3) ja testasin Näytä lisää -painikkeella.

- Q: Käyttäjätestin löydös: viestin vähimmäispituus selvisi vasta virheviestistä.
    - A: Tekoäly ehdotti ohjetekstiä kentän yläpuolelle ja aria-describedby-attribuuttiin kahta id:tä (ohje ja virhe).
    - Muutin: Lisäsin ohjetekstin contact.html:ään (8536271) ja tarkistin, ettei script.js ylikirjoita aria-describedbyä.

- Q: Kun painan tabilla "Merkitse luetuksi", fokus katoaa. Mihin lisään korjauksen.
    - A: Tekoäly selitti, että disabled-painike ei ota fokusta. Korjaus: aria-disabled ja päivitetty aria-label (52030f9).
    - Muutin: Löysin ongelman itse näppäimistötestillä. Unohdin ensin lisätä klikkauskuuntelijaan vartijan, jonka lisäsin myöhemmin (ea2169f). Testasin, että fokus pysyy ja painike toimii.

- Q: Ensimmäinen Tab-painallus menee valikkoon, ei ohituslinkkiä.
    - A: Tekoäly antoi ohituslinkin, main-kohteen (id ja tabindex) ja tyylit kaikille neljälle sivulle. Tekoäly oli aiemmin tulkinnut väärin hakutulokseni ja luullut, että linkki oli jo olemassa.
    - Muutin: Lisäsin ne kaikille sivuille (545cb59). Linkin ja main-tagin perään oli lipsahtanut ylimääräinen piste, jonka poistin. Testasin, että linkki ilmestyy Tabilla ja axe ei anna virheitä.

- Q: Miten mittaan kontrastit ja klikkauskohteiden koot.
    - A: Tekoäly neuvoi DevToolsin värivalitsimen ja kohteiden koon mittauksen. DevTools ei antanut "Vähissä"-reunukselle arvoa, joten tekoäly laski sen hex-arvoista (noin 4,65:1 tumma, noin 3,45:1 vaalea).
    - Muutin: Mittasin napit ja linkit itse (pienin 43 px korkea, yli 24 × 24 px) ja kirjasin tulokset a11y.md:hen.

- Q: Auta a11y.md ja handover.md rakenteessa
    - A: tekoäly ehdotti muutamaa eli rakennetta
    - Muutin: Täytin ja kirjoitin itse tekoälyn rakenteiden pohjalta

- Q: W3C-validaattori ei toimi (503 Service Unavailable) 20.12.
    - A: Tekoäly ehdotti kokeilemaan validator.nu-osoitetta ja tarkistamaan muuttuneet kohdat käsin.
    - Muutin: Validaattori ei toiminut millään osoitteella. Edellinen validointi oli live-tehtävässä (0 virhettä). Tarkistin uudet kohdat (ohituslinkki, main-kohde, lomakkeen ohjeteksti, template) käsin ja ajoin axen kaikille sivuille (0 virhettä).