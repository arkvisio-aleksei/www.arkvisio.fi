// ============================================================
//  REFERENSSIT – Kohteemme-sivu (kohteet.html)
//  Tätä tiedostoa muokkaamalla sivun kohteet päivittyvät.
//
//  nimi       – kohteen nimi
//  paikka     – kaupunki tai kaupunginosa (ei katuosoitetta)
//  vuosi      – valmistumisvuosi (valinnainen)
//  tyyppi     – näkyvä tyyppi, esim. "Uudisrakennus"
//  luokka     – suodatin: asuin, kerros, toimi tai korjaus (nimet alla)
//  palvelut   – mitä teimme (valinnainen)
//  kuvaus     – lyhyt kuvaus
//  kuva       – kuvan polku, esim. "assets/images/kohteet/pakila.jpg" (n. 2000 px leveä).
//               Jos kuvaa ei ole, näytetään piirros (akso = piirroksen valinnat).
//  nosto      – true = näytetään isona sivun alussa (yksi kohde)
// ============================================================

window.REFERENSSILUOKAT = {
  asuin:   "Asuinrakennukset",
  kerros:  "Kerrostalot",
  toimi:   "Liike- ja toimitilat",
  korjaus: "Korjaukset ja laajennukset",
};

window.REFERENSSIT = [
  { nimi: "Saunalahden rinnetalot", paikka: "Saunalahti, Espoo", tyyppi: "Uudisrakennus", luokka: "asuin", nosto: true,
    kuvaus: "Yksikerroksiset talot porrastetuille rinneterasseille. Tummat, yksinkertaiset massat, puulla vuoratut ikkuna-aukot ja suuret lasiseinät pihan puolelle.",
    kuva: "assets/images/kohteet/saunalahti-erillistalot-web.jpg" },
  { nimi: "Hyrylän harjatalot", paikka: "Hyrylä, Tuusula", tyyppi: "Uudisrakennus", luokka: "asuin",
    kuvaus: "Kaksi yksikerroksista harjakattoista taloa ja niiden välissä pilareille nostettu tumma varasto. Lämpimän harmaa pystyverhous ja päätyyn upotettu katettu terassi.",
    kuva: "assets/images/kohteet/hyryla-erillistalo-web.jpg" },
  { nimi: "Villa Kaitaa", paikka: "Kaitaa, Espoo", tyyppi: "Uudisrakennus", luokka: "asuin",
    kuvaus: "Pulpettikattoinen talo, jonka molemmat kerrokset avautuvat suurilla lasiseinillä terassille. Puupintainen räystäs ja parveke, säälevyt näkösuojana.",
    kuva: "assets/images/kohteet/kaitaa-erillistalo-web.jpg" },
  { nimi: "Suurmetsän paritalo", paikka: "Suurmetsä, Helsinki", tyyppi: "Uudisrakennus", luokka: "asuin",
    kuvaus: "Rinnetontille porrastettu paritalo. Puuverhoiltu julkisivu, katettu sisäänkäyntiterassi ja autokatokset alarinteen puolella.",
    kuva: "assets/images/kohteet/suurmetsa-paritalo-web.jpg" },
  { nimi: "Variston tiilitalot", paikka: "Varisto, Vantaa", tyyppi: "Uudisrakennus", luokka: "asuin",
    kuvaus: "Kolmikerroksinen rivitalo, jonka asunnot erottuvat toisistaan tiilen sävyllä: tummanharmaa, punainen ja oranssi. Kattokuistit ja kivikorein rajatut etupihat.",
    kuva: "assets/images/kohteet/varisto-rivitalo-web.jpg" },
  { nimi: "Villa Pakila", paikka: "Länsi-Pakila, Helsinki", tyyppi: "Uudisrakennus", luokka: "asuin",
    kuvaus: "Kaksikerroksinen talo, jota kiertää koko julkisivun levyinen parveke. Kierreportaat, puurima-aitaus ja viherkattoinen katos.",
    kuva: "assets/images/kohteet/lansi-pakila-erillistalo-web.jpg" },
  { nimi: "Kauniaisten rinnetalo", paikka: "Kauniainen", tyyppi: "Muutos ja laajennus", luokka: "korjaus",
    kuvaus: "Rinnetontilla olevan omakotitalon muutos ja laajennus. Kaksikerroksinen lasikuisti, ulkoportaat sisäänkäyntiterassille ja erillinen autokatos tontin alaosassa.",
    kuva: "assets/images/kohteet/kauniainen-omakotitalo-web.jpg" },
  { nimi: "Malmin terassitalo", paikka: "Malmi, Helsinki", tyyppi: "Uudisrakennus", luokka: "kerros",
    kuvaus: "Harjakattoinen pienkerrostalo kattoterasseineen ja siihen liittyvä autokatosrakennus kaupunkimaiseen kortteliin.",
    kuva: "assets/images/kohteet/malmi-pienkerrostalo-web.jpg" },
  { nimi: "Villa Hyrylä", paikka: "Hyrylä, Tuusula", tyyppi: "Uudisrakennus", luokka: "asuin",
    kuvaus: "Rinteeseen sijoittuva talo, jonka yläkerran parveke kattaa alakerran terassin. Vaalea pystypaneeli, puinen räystäs ja kivikorimuuri pihan reunalla.",
    kuva: "assets/images/kohteet/hyryla-omakotitalo-web.jpg" },
  { nimi: "Friisilän pihatalot", paikka: "Friisilä, Espoo", tyyppi: "Uudisrakennus", luokka: "asuin",
    kuvaus: "Kaksi kaksikerroksista taloa porrastetulle pihalle. Valkoinen rappaus ja vaalea vaakaverhous, suuret lasiseinät ja lasitettu kesähuone.",
    kuva: "assets/images/kohteet/friisila-erillistalot-web.jpg" },
  { nimi: "Soukan metsätalot", paikka: "Soukka, Espoo", tyyppi: "Uudisrakennus", luokka: "asuin",
    kuvaus: "Kaksi kaksikerroksista taloa metsän reunaan. Valkoinen vaakaverhous, tummat sisäänkäyntiseinät ja lasitetut kulmaparvekkeet.",
    kuva: "assets/images/kohteet/soukka-erillistalot-web.jpg" },
  { nimi: "Suurmetsän halli", paikka: "Suurmetsä, Helsinki", tyyppi: "Uudisrakennus", luokka: "toimi",
    kuvaus: "Sandwich-elementtirunkoinen halli kuudella nosto-ovella ja katetulla sisäänkäynnillä.",
    kuva: "assets/images/kohteet/suurmetsa-halli-web.jpg" },
  { nimi: "Saunalahden pihapiiri", paikka: "Saunalahti, Espoo", tyyppi: "Uudisrakennus", luokka: "asuin",
    kuvaus: "Rinteeseen sijoittuva paritaloalue. Talot ryhmittyvät yhteisen leikkipaikan ympärille, ja jokaisella asunnolla on lasitettu parveke.",
    kuva: "assets/images/kohteet/saunalahti-paritalot-web.jpg" },
  { nimi: "Viertolan kuistitalot", paikka: "Viertola, Vantaa", tyyppi: "Uudisrakennus", luokka: "asuin",
    kuvaus: "Kaksikerroksinen rivitalo, jonka asunnoilla on yhteinen, lasitettu kuistivyöhyke pihan puolella.",
    kuva: "assets/images/kohteet/viertola-rivitalo-web.jpg" },
  { nimi: "Matinkylän rinnetalot", paikka: "Matinkylä, Espoo", tyyppi: "Uudisrakennus", luokka: "asuin",
    kuvaus: "Rinteeseen porrastuva talorivi. Valkoinen rappaus, tummat verhousosat ja puiset aksentit.",
    kuva: "assets/images/kohteet/matinkyla-erillistalot-web.jpg" },
  { nimi: "Villa Tapaninkylä", paikka: "Tapaninkylä, Helsinki", tyyppi: "Uudisrakennus", luokka: "asuin",
    kuvaus: "Harjakattoinen kaksikerroksinen talo ja siihen liittyvä talousrakennus pienelle kulmatontille. Tumma pystyverhous kehystää vaalean päätyjulkisivun.",
    kuva: "assets/images/kohteet/tapaninkyla-omakotitalo-web.jpg" },
  { nimi: "Porin kulmatalo", paikka: "Pori", tyyppi: "Korjaus ja muutos", luokka: "korjaus",
    kuvaus: "Kaupungin keskustassa sijaitsevan vanhan kulmarakennuksen muutos. Historiallinen julkisivu säilytetään.",
    kuva: "assets/images/kohteet/pori-muutos-web.jpg" },
  { nimi: "Itä-Pakilan terassitalot", paikka: "Itä-Pakila, Helsinki", tyyppi: "Uudisrakennus", luokka: "asuin",
    kuvaus: "Kolme yksikerroksista taloa porrastettuna rinteeseen. Jokaisella talolla on lasitettu terassi.",
    kuva: "assets/images/kohteet/ita-pakila-erillistalot-web.jpg" },
  { nimi: "Uusmäen talopari", paikka: "Uusmäki, Espoo", tyyppi: "Uudisrakennus", luokka: "asuin",
    kuvaus: "Kaksi yksikerroksista harjakattoista taloa korotetulle tontille. Pitkät lasitetut terassit ja luonnonkivillä verhottu luiska kadun puolella.",
    kuva: "assets/images/kohteet/uusmaki-erillistalot-web.jpg" },
  { nimi: "Leppäkorven väritalot", paikka: "Leppäkorpi, Vantaa", tyyppi: "Uudisrakennus", luokka: "asuin",
    kuvaus: "Viiden harjakattoisen talon rivi. Taloilla on yhteinen arkkitehtuuri, ja kullakin on oma tunnusvärinsä.",
    kuva: "assets/images/kohteet/leppakorpi-erillistalot-web.jpg" },
];
