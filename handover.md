# Luovutus: Mäkelän Tilapuoti

Vastaanottaja: Aili Mäkelä
Sivusto: https://emilsysq.github.io/web_ohjelmointi/
Github: https://github.com/emilsysq/web_ohjelmointi
Päivämäärä: 20.12.2026

## Mikä muuttui suunnitelmasta
- **Aukioloajat:** suunnitelmassa ne olivat yhteystietosivulla omassa lohkossaan. Nyt ne ovat napin takana, koska ajat ovat pitkät ja kesällä erilaiset. Osoite näkyy sivulla suoraan.
- **Osoite jokaisella sivulla:** suunnitelman mukaan osoitteen piti näkyä joka sivulla. Käyttäjätesti paljasti, että alatunniste oli tyhjä. Nyt alatunnisteessa on osoite ja linkki yhteystietoihin.
- **Uutisosio etusivulla:** sitä ei ollut suunnitelmassa. Se lisättiin myöhemmin, ja siinä on "Merkitse luetuksi" -painike, joka muistaa luetut.
- **"Vähissä"-merkintä:** viikolla 5 pyysitte näkymään, mitkä tuotteet ovat loppumassa. Tuotekortissa on nyt oma "Vähissä"-merkintä.
- **Korallinpunainen:** suunnitelmassa se oli vain koriste. Käytin sitä "Vähissä"-merkinnän reunuksena. Merkinnässä on aina myös teksti, joten väri ei ole ainoa tieto.
- **Täyteteksti:** suunnitelmassa käytettiin täytetekstiä, kunnes saan teidän aineistonne. Käyttäjätesti löysi lorem ipsumia, ja ne on korvattu oikeilla teksteillä.
- **Testaus:** suunnitelmassa testaajiksi toivottiin ikäihmisiä. Testasi kurssikaveri, ei ikäihminen.

## Mitä käyttäjätesti näytti
Kurssikaveri testasi sivuston ja löysi kuusi asiaa:

1. **Etusivulla ja Meistä-sivulla oli lorem ipsumia** (vakavuus 3). Korjattu: sivuilla on nyt oikeat tekstit (commitit `a451289`, `4266a68`).
2. **Saatavuus näkyi vain osalla tuotteista** (2). En muuttanut tätä. Pyysitte nimenomaan merkintää loppumassa oleville tuotteille, ja "Saatavilla" jokaiselle kortille lisäisi toistuvaa tekstiä, mikä rasittaisi ikäihmisiä. "Vähissä"-merkintä on nyt selkeä oma merkintä (`36af585`).
3. **Tilarivi näytti aluksi "8 / 8" eikä kokonaismäärää** (2). Korjattu: nyt lukee "8 / 12" (`b73abd3`).
4. **Alatunnisteen Yhteystiedot-otsikon alla ei ollut mitään** (2). Korjattu: jokaisella sivulla on osoite ja linkki yhteystietosivulle (`054ee5f`, `49c60a1`).
5. **Viestin vähimmäispituus selvisi vasta virheviestistä** (2). Korjattu: kentän yläpuolella lukee "Vähintään 10 merkkiä." (`8536271`).
6. **Aukioloajat ovat painikkeen takana** (1). En muuttanut tätä. Ajat ovat pitkät ja eri kesällä ja talvella, joten ne mahtuvat siististi napin taakse. Osoite näkyy sivulla suoraan.

Käytin korjauksissa yhtä käyttäjätestiraporttia. Toinen testaaja oli sotkenut raporttien koodit, joten toinen raportti koski toista sivustoa. Opettaja lähetti oikean toisen raportin vasta 20.12., kun korjaukset oli jo tehty, enkä ehtinyt käsitellä sitä erikseen. Katsoin sen läpi: sen kolme löydöstä (lorem ipsum, saatavuus, aukioloajat ja osoite linkkien takana) ovat samoja kuin yllä, eikä siinä ollut uusia.

Tein myös oman saavutettavuuskatselmuksen (`a11y.md`). Siinä löytyi ja korjattiin ohituslinkin puuttuminen (`545cb59`) ja "Luettu"-painikkeen fokuksen katoaminen (`52030f9`, `ea2169f`).

## Tunnetut ongelmat ja jatko
- Lomake ei vielä lähetä viestiä. IT-kumppanisi pitää liittää se sähköpostiin, ja tarvitsen tiedon osoitteesta, johon viestit lähetetään.
- Suunnitelmassa kysyin, tallennetaanko lomakkeen tietoja ja tarvitaanko tietosuojaseloste. Siihen en ole saanut vastausta, joten selostetta ei ole.
- Ruudunlukijatestaus (NVDA) jäi tekemättä.
- Tuotesuodatin koskee vain jo ladattuja tuotteita, eli ennen "Näytä lisää" -painikkeen painamista kaikkia tuotteita ei käydä läpi.
- Jatko: omat tuotekuvat, testaus ikäihmisillä ja ruudunlukijalla sekä tietosuojaselosteen tarve.