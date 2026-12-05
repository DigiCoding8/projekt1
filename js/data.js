/*
  Länderdaten des Reiseatlas.
  Neues Land hinzufügen: ein Objekt nach dem gleichen Schema an COUNTRIES anhängen.
  months: 12 Werte (Jan–Dez) – 0 = ungünstig, 1 = möglich, 2 = gut, 3 = ideal
  cost: 1 = günstig … 4 = sehr teuer
  Alle Angaben ohne Gewähr – Einreise immer bei auswaertiges-amt.de prüfen.
*/
const COUNTRIES = [
  {
    id: "portugal", name: "Portugal", code: "PT", region: "Europa", color: "#0b6e4f", beach: true,
    intro: "Atlantikküste, Kachelfassaden und Portwein: kompakt, sicher und ideal für Städte plus Strand.",
    flight: 3, flightText: "ca. 3 h", cost: 2, budget: "70–120 € pro Tag",
    months: [1,1,2,3,3,3,2,2,3,3,1,1],
    bestNote: "April bis Juni und September/Oktober: warm, aber nicht heiß, Strände leerer. Juli/August voll und teuer an der Algarve, der Atlantik bleibt mit 18–21 °C frisch. Winter mild, aber regnerisch im Norden.",
    facts: {
      Hauptstadt: "Lissabon", Sprache: "Portugiesisch", Währung: "Euro (EUR)",
      Zeitverschiebung: "−1 h zu Deutschland", Einreise: "Personalausweis oder Reisepass (EU)",
      Strom: "Typ C/F, 230 V – kein Adapter nötig", Notruf: "112", Trinkgeld: "5–10 %, Aufrunden üblich",
      Verkehr: "Rechtsverkehr, Autobahnen teils mit elektronischer Maut", Gesundheit: "Keine besonderen Impfungen; EHIC-Karte mitnehmen"
    },
    highlights: ["Alfama & Tram 28 in Lissabon", "Märchenschlösser von Sintra", "Ribeira-Viertel in Porto", "Weinterrassen im Douro-Tal", "Felsküste der Algarve bei Lagos"],
    pros: ["Kurzer Flug, keine Zeitverschiebung von Bedeutung", "Sehr sicher und gastfreundlich", "Gutes Preis-Leistungs-Verhältnis beim Essen", "Städte, Natur und Strand auf engem Raum", "Gute Zugverbindung Lissabon–Porto"],
    cons: ["Atlantik auch im Sommer kühl", "Lissabon und Porto im Sommer überlaufen", "Unterkünfte in Lissabon deutlich teurer geworden", "Steile Gassen – anstrengend mit Gepäck", "Waldbrandgefahr im Hochsommer"],
    tips: ["Lisboa Card lohnt sich bei vielen Museen und Öffis", "Sintra unter der Woche und früh morgens besuchen", "Für die Algarve einen Mietwagen nehmen, Lissabon/Porto ohne Auto"],
    routes: [{
      title: "Klassiker Nord bis Süd", days: [
        ["Lissabon", "Ankunft, Alfama, Miradouro da Senhora do Monte, Abendessen mit Fado"],
        ["Lissabon", "Belém (Hieronymus-Kloster, Pastéis de Belém), LX Factory, Sonnenuntergang am Tejo"],
        ["Sintra & Cabo da Roca", "Palácio da Pena, Quinta da Regaleira, westlichster Punkt Europas"],
        ["Óbidos & Nazaré", "Mittelalterliches Óbidos, Riesenwellen-Aussicht in Nazaré, weiter nach Coimbra"],
        ["Coimbra → Porto", "Alte Universität und Biblioteca Joanina, nachmittags Zug nach Porto"],
        ["Porto", "Ribeira, Ponte Dom Luís I, Portweinkellereien in Vila Nova de Gaia"],
        ["Douro-Tal", "Tagesausflug mit Zug nach Pinhão oder Bootstour, Weingut-Besuch"],
        ["Porto → Lagos", "Zug über Lissabon an die Algarve (ca. 6 h) oder Inlandsflug nach Faro"],
        ["Lagos", "Ponta da Piedade per Kajak, Strand Praia do Camilo"],
        ["Benagil & Abreise", "Bootstour zur Benagil-Höhle, Rückflug ab Faro"]
      ]
    }]
  },
  {
    id: "italien", name: "Italien", code: "IT", region: "Europa", color: "#1d6e3a",
    intro: "Kunst, Küche und Kulturlandschaft: von den Ruinen Roms bis zu den Kanälen Venedigs.",
    flight: 2, flightText: "ca. 1,5–2 h (oder Auto/Zug)", cost: 3, budget: "100–160 € pro Tag",
    months: [1,1,2,3,3,2,1,1,3,3,1,1],
    bestNote: "April bis Anfang Juni und September/Oktober sind ideal. Juli/August heiß (oft über 35 °C) und voll, um Ferragosto (15. August) haben viele Lokale geschlossen. Winter gut für Städte ohne Andrang.",
    facts: {
      Hauptstadt: "Rom", Sprache: "Italienisch", Währung: "Euro (EUR)",
      Zeitverschiebung: "keine", Einreise: "Personalausweis oder Reisepass (EU)",
      Strom: "Typ C/F/L, 230 V – Typ L passt nicht für Schuko-Stecker", Notruf: "112", Trinkgeld: "Coperto oft auf der Rechnung, sonst aufrunden",
      Verkehr: "Rechtsverkehr, Autobahnmaut; ZTL-Zonen in Altstädten meiden", Gesundheit: "Keine besonderen Impfungen; EHIC-Karte mitnehmen"
    },
    highlights: ["Kolosseum & Forum Romanum", "Vatikanische Museen", "Uffizien und Dom in Florenz", "Toskana-Dörfer Siena & San Gimignano", "Markusplatz und Kanäle in Venedig"],
    pros: ["Unvergleichliche Dichte an Kultur", "Hervorragendes Essen überall", "Schnelle Hochgeschwindigkeitszüge (Frecciarossa, Italo)", "Auch per Auto oder Nachtzug erreichbar", "Für jede Jahreszeit eine passende Region"],
    cons: ["Große Sehenswürdigkeiten nur mit Vorab-Ticket entspannt", "Sommer sehr heiß und überlaufen", "Bußgelder bei Einfahrt in ZTL-Zonen", "Hohe Preise in Venedig und an der Küste", "Taschendiebstahl in Touristenzentren"],
    tips: ["Tickets für Vatikan, Uffizien und Abendmahl Wochen vorher buchen", "Venedig erhebt an bestimmten Tagen eine Eintrittsgebühr für Tagesbesucher", "Zugtickets früh kaufen – Sparpreise sind deutlich günstiger"],
    routes: [{
      title: "Rom, Toskana und Venedig", days: [
        ["Rom", "Ankunft, Pantheon, Trevi-Brunnen, Spanische Treppe, Trastevere am Abend"],
        ["Rom", "Kolosseum, Forum Romanum und Palatin am Vormittag, Monti-Viertel"],
        ["Rom", "Vatikanische Museen, Sixtinische Kapelle, Petersdom, Engelsburg"],
        ["Florenz", "Zug (1,5 h), Dom und Kuppel, Ponte Vecchio, Piazzale Michelangelo zum Sonnenuntergang"],
        ["Florenz", "Uffizien, David in der Accademia, Mercato Centrale"],
        ["Toskana", "Mietwagen oder Bus: Siena, San Gimignano, Weinprobe im Chianti"],
        ["Bologna", "Zug, Arkaden, Torre degli Asinelli, Mortadella und Tagliatelle"],
        ["Venedig", "Zug (1,5 h), Canal Grande per Vaporetto, Markusplatz, Dogenpalast"],
        ["Venedig", "Burano und Murano, abends Cicchetti in Cannaregio"],
        ["Abreise", "Rialto-Markt am Morgen, Abflug ab Venedig"]
      ]
    }]
  },
  {
    id: "griechenland", name: "Griechenland", code: "GR", region: "Europa", color: "#1f5fa8", beach: true,
    intro: "Antike Stätten, Inselhopping und Tavernen am Meer – ein Klassiker für den Sommer.",
    flight: 3, flightText: "ca. 3 h", cost: 2, budget: "80–140 € pro Tag",
    months: [0,0,1,2,3,3,2,2,3,2,1,0],
    bestNote: "Mai/Juni und September sind ideal: Meer warm, Inseln nicht überlaufen. Juli/August heiß, teuer, mit starkem Meltemi-Wind auf den Kykladen. Im Winter fahren viele Fähren selten, Inselhotels haben geschlossen.",
    facts: {
      Hauptstadt: "Athen", Sprache: "Griechisch", Währung: "Euro (EUR)",
      Zeitverschiebung: "+1 h zu Deutschland", Einreise: "Personalausweis oder Reisepass (EU)",
      Strom: "Typ C/F, 230 V – kein Adapter nötig", Notruf: "112", Trinkgeld: "5–10 % in Restaurants",
      Verkehr: "Rechtsverkehr; Fähren über ferryhopper o. Ä. buchen", Gesundheit: "Keine besonderen Impfungen; Sonnenschutz ernst nehmen"
    },
    highlights: ["Akropolis und Akropolis-Museum", "Bergdörfer und Strände von Naxos", "Caldera-Blick auf Santorini", "Tempel von Kap Sounion", "Meteora-Klöster (Festland)"],
    pros: ["Sehr lange Badesaison", "Riesige Auswahl an Inseln für jeden Geschmack", "Antike Kultur und Strand kombinierbar", "Gute, günstige Küche", "Dichtes Fährnetz im Sommer"],
    cons: ["Hitzewellen im Juli/August", "Santorini und Mykonos überlaufen und teuer", "Fährpläne im Winter stark ausgedünnt", "Meltemi kann Fähren ausfallen lassen", "Waldbrandgefahr im Sommer"],
    tips: ["Akropolis direkt zur Öffnung oder am späten Nachmittag besuchen", "Fähren in der Hochsaison früh reservieren", "Kleinere Inseln wie Naxos, Milos oder Sifnos als Alternative zu Santorini"],
    routes: [{
      title: "Athen und Kykladen", days: [
        ["Athen", "Ankunft, Plaka und Anafiotika, Abendessen mit Akropolis-Blick"],
        ["Athen", "Akropolis früh am Morgen, Akropolis-Museum, Monastiraki-Markt"],
        ["Fähre nach Naxos", "Morgens ab Piräus (ca. 4–5 h), Portara und Altstadt von Chora"],
        ["Naxos", "Strände Agios Prokopios und Plaka"],
        ["Naxos", "Mietwagen: Bergdörfer Apiranthos und Halki, Kouros-Statuen"],
        ["Fähre nach Santorini", "Ankunft, Fira, Kraterwanderung nach Imerovigli"],
        ["Santorini", "Wanderweg Fira–Oia (ca. 10 km), Sonnenuntergang in Oia"],
        ["Santorini", "Ausgrabung Akrotiri, Roter Strand, Weinprobe"],
        ["Zurück nach Athen", "Fähre oder kurzer Flug, Abend in Koukaki"],
        ["Kap Sounion & Abreise", "Poseidon-Tempel an der Küste, Abflug Athen"]
      ]
    }]
  },
  {
    id: "kroatien", name: "Kroatien", code: "HR", region: "Europa", color: "#1b4f8c", beach: true,
    intro: "Kristallklares Meer, Inseln und Nationalparks – mit dem Auto gut erreichbar.",
    flight: 2, flightText: "ca. 1,5 h (oder 8–12 h mit dem Auto)", cost: 2, budget: "80–130 € pro Tag",
    months: [0,0,1,2,3,3,2,2,3,2,0,0],
    bestNote: "Juni und September sind ideal: warmes Meer, weniger Gedränge. Juli/August Hochsaison mit Staus und hohen Preisen. Von November bis März sind viele Küstenorte verschlafen.",
    facts: {
      Hauptstadt: "Zagreb", Sprache: "Kroatisch", Währung: "Euro (EUR) seit 2023",
      Zeitverschiebung: "keine", Einreise: "Personalausweis oder Reisepass (EU, Schengen)",
      Strom: "Typ C/F, 230 V – kein Adapter nötig", Notruf: "112", Trinkgeld: "ca. 10 % in Restaurants",
      Verkehr: "Rechtsverkehr, Autobahnmaut; Abblendlicht im Winter auch tagsüber", Gesundheit: "Keine besonderen Impfungen; Badeschuhe wegen Seeigeln"
    },
    highlights: ["Plitvicer Seen", "Meeresorgel in Zadar", "Wasserfälle im Krka-Nationalpark", "Diokletianpalast in Split", "Stadtmauer von Dubrovnik"],
    pros: ["Mit dem Auto aus Deutschland erreichbar", "Sehr sauberes Meer", "Kein Geldwechsel nötig", "Sicher und unkompliziert", "Viele Inseln per Fähre erreichbar"],
    cons: ["Preise in den letzten Jahren stark gestiegen", "Viele Kies- und Felsstrände", "Dubrovnik und Split im Sommer überlaufen", "Lange Staus an der Küste im Hochsommer", "Nebensaison sehr ruhig, vieles geschlossen"],
    tips: ["Tickets für die Plitvicer Seen im Sommer online mit Zeitfenster buchen", "Autofähren (Jadrolinija) in der Hochsaison reservieren", "Dubrovnik früh morgens besuchen, bevor Kreuzfahrtgäste kommen"],
    routes: [{
      title: "Von Zagreb nach Dubrovnik", days: [
        ["Zagreb", "Ankunft, Oberstadt, Markt Dolac, Museum der zerbrochenen Beziehungen"],
        ["Plitvicer Seen", "Rundweg durch den Nationalpark (4–6 h), Übernachtung in der Nähe"],
        ["Zadar", "Altstadt, Meeresorgel und Gruß an die Sonne zum Sonnenuntergang"],
        ["Krka & Šibenik", "Wasserfälle im Krka-Nationalpark, Kathedrale von Šibenik"],
        ["Split", "Diokletianpalast, Riva-Promenade, Marjan-Hügel"],
        ["Hvar", "Katamaran ab Split, Festung Hvar, Badebuchten"],
        ["Hvar", "Bootstour zu den Pakleni-Inseln"],
        ["Ston & Pelješac", "Fähre zurück, Fahrt über die Pelješac-Brücke, Austern in Ston"],
        ["Dubrovnik", "Stadtmauer am Morgen, Altstadt, Seilbahn auf den Srđ"],
        ["Abreise", "Insel Lokrum am Vormittag, Abflug ab Dubrovnik"]
      ]
    }]
  },
  {
    id: "island", name: "Island", code: "IS", region: "Europa", color: "#24566e",
    intro: "Gletscher, Vulkane und Wasserfälle: Natur in extremer Form, im Sommer mit Mitternachtssonne.",
    flight: 4, flightText: "ca. 3,5–4 h", cost: 4, budget: "180–280 € pro Tag",
    months: [1,2,2,1,2,3,3,3,2,1,1,1],
    bestNote: "Juni bis August: lange Tage, alle Straßen offen, Hochlandpisten (F-Straßen) meist ab Ende Juni befahrbar. September bis März ist Polarlicht-Saison, dann aber kurze Tage und Straßensperrungen möglich. Die Ringstraße im Winter nur mit Erfahrung fahren.",
    facts: {
      Hauptstadt: "Reykjavík", Sprache: "Isländisch, Englisch weit verbreitet", Währung: "Isländische Krone (ISK) – fast überall Kartenzahlung",
      Zeitverschiebung: "−1 h (Winter), −2 h (Sommer)", Einreise: "Personalausweis oder Reisepass (Schengen)",
      Strom: "Typ C/F, 230 V – kein Adapter nötig", Notruf: "112", Trinkgeld: "Nicht üblich, Service im Preis",
      Verkehr: "Rechtsverkehr; Offroad-Fahren streng verboten", Gesundheit: "Keine besonderen Impfungen; Wetter-Apps beachten"
    },
    highlights: ["Golden Circle mit Geysir und Gullfoss", "Seljalandsfoss und Skógafoss", "Gletscherlagune Jökulsárlón", "Mývatn-Region", "Halbinsel Snæfellsnes"],
    pros: ["Einzigartige Landschaften", "Sehr sicher", "Polarlichter im Winter, Mitternachtssonne im Sommer", "Ringstraße gut für Roadtrips", "Kurzer Flug für so viel Abenteuer"],
    cons: ["Eines der teuersten Reiseländer", "Wetter schlägt schnell um, auch im Sommer", "Mietwagen fast unverzichtbar", "Beliebte Spots am Golden Circle überlaufen", "Im Winter nur 4–5 Stunden Tageslicht"],
    tips: ["Straßenzustand auf umferdin.is und Warnungen auf safetravel.is prüfen", "Autotüren bei Wind gut festhalten – häufiger Mietwagenschaden", "Lebensmittel im Supermarkt (Bónus, Krónan) kaufen spart viel Geld"],
    routes: [{
      title: "Ringstraße in 10 Tagen (Sommer)", days: [
        ["Reykjavík", "Ankunft Keflavík, Hallgrímskirkja, Hafen, Abend im Thermalbad"],
        ["Golden Circle", "Þingvellir, Geysir, Gullfoss, Übernachtung an der Südküste"],
        ["Südküste", "Seljalandsfoss, Skógafoss, schwarzer Strand Reynisfjara, Vík"],
        ["Skaftafell & Jökulsárlón", "Gletscherwanderung, Gletscherlagune und Diamond Beach"],
        ["Ostfjorde", "Fahrt durch die Fjorde, Seyðisfjörður, Übernachtung in Egilsstaðir"],
        ["Dettifoss → Mývatn", "Europas mächtigster Wasserfall, Mývatn Nature Baths"],
        ["Mývatn & Húsavík", "Hverir-Solfataren, Lavafelder, Walbeobachtung in Húsavík"],
        ["Akureyri", "Goðafoss, Bummel durch Akureyri"],
        ["Snæfellsnes", "Lange Fahrt nach Westen, Kirkjufell, Fischerdörfer"],
        ["Snæfellsnes → Abreise", "Arnarstapi, Basaltküste, Rückfahrt nach Keflavík"]
      ]
    }]
  },
  {
    id: "marokko", name: "Marokko", code: "MA", region: "Afrika", color: "#b5352a",
    intro: "Märkte, Wüste und Gebirge: orientalisches Lebensgefühl nur einen kurzen Flug entfernt.",
    flight: 4, flightText: "ca. 3,5–4 h", cost: 1, budget: "50–100 € pro Tag",
    months: [1,2,3,3,3,1,0,0,2,3,2,1],
    bestNote: "März bis Mai und Oktober/November sind ideal für Städte und Wüste. Im Sommer im Inland oft über 40 °C – dann eher an die Atlantikküste (Essaouira). Wüstennächte im Winter frostig. Im Ramadan sind viele Restaurants tagsüber geschlossen.",
    facts: {
      Hauptstadt: "Rabat", Sprache: "Arabisch, Tamazight; Französisch verbreitet", Währung: "Dirham (MAD) – Ein- und Ausfuhr begrenzt",
      Zeitverschiebung: "Winter keine, Sommer −1 h (im Ramadan abweichend)", Einreise: "Reisepass, visumfrei bis 90 Tage",
      Strom: "Typ C/E, 220 V – kein Adapter nötig", Notruf: "Polizei 19, Rettung/Feuerwehr 15", Trinkgeld: "ca. 10 %, auch für kleine Dienste erwartet",
      Verkehr: "Rechtsverkehr; lange Fahrzeiten im Gebirge", Gesundheit: "Hepatitis A empfohlen; nur abgefülltes Wasser trinken"
    },
    highlights: ["Djemaa el-Fna in Marrakesch", "Lehmburg Aït-Ben-Haddou", "Sanddünen von Merzouga", "Medina von Fès", "Blaue Stadt Chefchaouen"],
    pros: ["Sehr günstig vor Ort", "Exotik ohne Langstreckenflug", "Riads: stimmungsvolle Unterkünfte", "Großartige Küche", "Wüste, Gebirge und Meer in einem Land"],
    cons: ["Aufdringliche Händler und selbsternannte Führer", "Lange Fahrten zwischen den Highlights", "Alkohol nur eingeschränkt erhältlich", "Hitze im Sommer", "Drohnen dürfen nicht eingeführt werden"],
    tips: ["Preise auf den Märkten immer verhandeln", "Für die Medina in Fès einen offiziellen Guide nehmen", "Konservative Kleidung erleichtert vieles, besonders auf dem Land"],
    routes: [{
      title: "Königsstädte und Wüste", days: [
        ["Marrakesch", "Ankunft, Riad beziehen, abends Djemaa el-Fna"],
        ["Marrakesch", "Souks, Bahia-Palast, Jardin Majorelle"],
        ["Hoher Atlas", "Über den Tizi-n-Tichka-Pass nach Aït-Ben-Haddou"],
        ["Dadès & Todra", "Straße der Kasbahs, Dadès-Schlucht, Todra-Schlucht"],
        ["Merzouga", "Kamelritt in den Erg Chebbi, Nacht im Wüstencamp"],
        ["Merzouga → Midelt", "Sonnenaufgang auf den Dünen, Fahrt durch das Ziz-Tal"],
        ["Fès", "Fahrt über Ifrane (Zedernwald, Berberaffen) nach Fès"],
        ["Fès", "Medina Fès el-Bali, Gerbereien, Medersa Bou Inania"],
        ["Chefchaouen", "Blaue Gassen, Wanderung zur Spanischen Moschee"],
        ["Abreise", "Rückfahrt nach Fès oder weiter nach Tanger, Abflug"]
      ]
    }]
  },
  {
    id: "japan", name: "Japan", code: "JP", region: "Asien", color: "#bc002d",
    intro: "Hightech-Metropolen, Tempel und perfekte Organisation – faszinierend in jeder Jahreszeit.",
    flight: 13, flightText: "ca. 13–14 h (Direktflug)", cost: 3, budget: "110–180 € pro Tag",
    months: [1,1,2,3,2,1,1,1,1,3,3,1],
    bestNote: "Ende März/Anfang April (Kirschblüte) und Oktober/November (Herbstlaub) sind ideal, aber stark gefragt – früh buchen. Juni/Juli Regenzeit, Juli/August schwülheiß, August/September Taifun-Saison. Golden Week (ca. 29. April–5. Mai) meiden.",
    facts: {
      Hauptstadt: "Tokio", Sprache: "Japanisch", Währung: "Yen (JPY) – Bargeld noch wichtig",
      Zeitverschiebung: "+8 h (Winter), +7 h (Sommer)", Einreise: "Reisepass, visumfrei bis 90 Tage",
      Strom: "Typ A/B, 100 V – Adapter nötig", Notruf: "Polizei 110, Rettung/Feuerwehr 119", Trinkgeld: "Unüblich, kann sogar irritieren",
      Verkehr: "Linksverkehr; Mietwagen nur mit japanischer Übersetzung des Führerscheins (JAF)", Gesundheit: "Keine besonderen Impfungen; Medikamente vorab prüfen (manche verboten)"
    },
    highlights: ["Shibuya, Shinjuku und Asakusa in Tokio", "Fuji-Blick aus Hakone", "Tempel und Gion-Viertel in Kyoto", "Hirsche und Tōdai-ji in Nara", "Itsukushima-Schrein auf Miyajima"],
    pros: ["Extrem sicher und sauber", "Pünktliche Züge, Shinkansen", "Hervorragendes Essen in jeder Preisklasse", "Schwacher Yen macht Japan günstiger als früher", "Einzigartige Mischung aus Tradition und Moderne"],
    cons: ["Langer Flug und große Zeitverschiebung", "Kyoto zu Spitzenzeiten massiv überlaufen", "Sprachbarriere abseits der Städte", "Hotelzimmer oft sehr klein", "Japan Rail Pass seit 2023 deutlich teurer – lohnt nicht immer"],
    tips: ["IC-Karte (Suica/Pasmo) im Handy-Wallet für Bahn und Kombini", "Gepäck per Takkyubin zum nächsten Hotel schicken", "Ob der JR Pass sich lohnt, mit einem Online-Rechner prüfen"],
    routes: [{
      title: "Goldene Route in 14 Tagen", days: [
        ["Tokio", "Ankunft, Shinjuku, Aussicht vom Rathaus, Omoide Yokocho"],
        ["Tokio", "Asakusa und Senso-ji, Ueno, Akihabara"],
        ["Tokio", "Meiji-Schrein, Harajuku, Shibuya Crossing und Shibuya Sky"],
        ["Nikkō", "Tagesausflug: Tōshō-gū-Schrein, Kegon-Wasserfall"],
        ["Hakone", "Ropeway, Ashi-See mit Fuji-Blick, Übernachtung im Ryokan mit Onsen"],
        ["Kyoto", "Shinkansen, Fushimi Inari am Nachmittag"],
        ["Kyoto", "Kiyomizu-dera, Higashiyama, abends Gion"],
        ["Kyoto", "Bambuswald Arashiyama früh morgens, Kinkaku-ji"],
        ["Nara", "Tagesausflug: Tōdai-ji, Hirschpark, Kasuga-Taisha"],
        ["Osaka", "Osaka-Burg, Dotonbori und Streetfood am Abend"],
        ["Himeji → Hiroshima", "Burg Himeji, weiter nach Hiroshima"],
        ["Hiroshima & Miyajima", "Friedenspark und Museum, Fähre nach Miyajima"],
        ["Zurück nach Tokio", "Shinkansen (ca. 4 h), letzte Einkäufe in Ginza"],
        ["Abreise", "Tsukiji-Außenmarkt zum Frühstück, Abflug"]
      ]
    }]
  },
  {
    id: "thailand", name: "Thailand", code: "TH", region: "Asien", color: "#2d2a6e", beach: true,
    intro: "Tempel, Streetfood und Traumstrände – der Einstieg in Südostasien schlechthin.",
    flight: 11, flightText: "ca. 10,5–11 h (Direktflug)", cost: 1, budget: "40–90 € pro Tag",
    months: [3,3,2,1,1,1,1,1,1,1,2,3],
    bestNote: "November bis Februar: trocken und angenehm warm, ideal für Bangkok, den Norden und die Andamanensee (Phuket, Krabi). März bis Mai sehr heiß, Juni bis Oktober Regenzeit. Ausnahme Golf von Thailand (Koh Samui): dort Regen von Oktober bis Dezember, dafür gut bis in den Sommer.",
    facts: {
      Hauptstadt: "Bangkok", Sprache: "Thai", Währung: "Baht (THB)",
      Zeitverschiebung: "+6 h (Winter), +5 h (Sommer)", Einreise: "Reisepass (6 Monate gültig), visumfrei; Online-Einreisekarte TDAC vorab ausfüllen – Aufenthaltsdauer aktuell prüfen",
      Strom: "Typ A/B/C/O, 220 V – Eurostecker passen meist", Notruf: "Touristenpolizei 1155, Polizei 191, Rettung 1669", Trinkgeld: "Kleine Beträge willkommen, nicht verpflichtend",
      Verkehr: "Linksverkehr; Roller nur mit Führerschein und Helm", Gesundheit: "Hepatitis A empfohlen, Mückenschutz (Dengue)"
    },
    highlights: ["Großer Palast und Wat Pho in Bangkok", "Ruinenstadt Ayutthaya", "Tempel und Nachtmärkte in Chiang Mai", "Railay Beach bei Krabi", "Inseln der Andamanensee"],
    pros: ["Sehr günstig vor Ort", "Hervorragendes Streetfood", "Touristisch bestens erschlossen", "Strand und Kultur leicht kombinierbar", "Günstige Inlandsflüge"],
    cons: ["Langer Flug", "Massentourismus an bekannten Stränden", "Hitze und hohe Luftfeuchtigkeit", "Tierschutzprobleme bei vielen Elefanten-Angeboten", "E-Zigaretten verboten – hohe Strafen"],
    tips: ["Grab- oder Bolt-App statt Taxi mit Verhandlung", "Tempel nur mit bedeckten Schultern und Knien betreten", "Elefanten nur in echten Schutzstationen ohne Reiten besuchen"],
    routes: [{
      title: "Bangkok, Norden und Andamanensee", days: [
        ["Bangkok", "Ankunft, Chinatown (Yaowarat) und Streetfood am Abend"],
        ["Bangkok", "Großer Palast, Wat Pho, Fähre zum Wat Arun"],
        ["Bangkok", "Chatuchak-Markt (Wochenende) oder Jim-Thompson-Haus, Rooftop-Bar"],
        ["Ayutthaya", "Tagesausflug in die alte Königsstadt, abends Nachtzug nach Chiang Mai"],
        ["Chiang Mai", "Altstadttempel, Kochkurs"],
        ["Chiang Mai", "Doi Suthep, Elefanten-Schutzstation, Sonntags-Nachtmarkt"],
        ["Chiang Rai", "Tagesausflug: Weißer Tempel, Blauer Tempel"],
        ["Krabi", "Flug in den Süden, Ao Nang"],
        ["Railay", "Longtail-Boot nach Railay, Klettern oder Strand"],
        ["Krabi", "4-Island-Tour per Boot"],
        ["Koh Lanta", "Fähre, entspannter Inseltag"],
        ["Koh Lanta", "Schnorcheltour zu Koh Rok oder Roller-Tour über die Insel"],
        ["Phuket", "Fähre, Altstadt Phuket Town"],
        ["Abreise", "Abflug ab Phuket"]
      ]
    }]
  },
  {
    id: "vietnam", name: "Vietnam", code: "VN", region: "Asien", color: "#b8241c",
    intro: "Von Nord nach Süd: Karstberge, Laternenstädte und das Mekong-Delta – lebendig und sehr günstig.",
    flight: 12, flightText: "ca. 11–12 h (Direktflug)", cost: 1, budget: "35–80 € pro Tag",
    months: [2,3,3,3,2,1,1,1,1,1,2,2],
    bestNote: "Februar bis April passt für das ganze Land. Der Norden ist von Dezember bis Februar kühl und neblig, die Mitte (Huế, Hội An) hat von September bis Dezember Regen und Taifune, der Süden ist von Dezember bis April trocken.",
    facts: {
      Hauptstadt: "Hanoi", Sprache: "Vietnamesisch", Währung: "Dong (VND)",
      Zeitverschiebung: "+6 h (Winter), +5 h (Sommer)", Einreise: "Reisepass, visumfrei bis 45 Tage; E-Visum bis 90 Tage",
      Strom: "Typ A/C/F, 220 V – Eurostecker passen meist", Notruf: "Polizei 113, Feuerwehr 114, Rettung 115", Trinkgeld: "Nicht üblich, aber gern gesehen",
      Verkehr: "Rechtsverkehr; dichter Rollerverkehr, Straße langsam und gleichmäßig überqueren", Gesundheit: "Hepatitis A empfohlen, Mückenschutz (Dengue)"
    },
    highlights: ["Altstadt von Hanoi", "Ha-Long- und Lan-Ha-Bucht", "Karstlandschaft von Ninh Bình", "Laternenstadt Hội An", "Mekong-Delta"],
    pros: ["Eines der günstigsten Reiseländer", "Hervorragende Küche (Phở, Bánh mì)", "Enorme landschaftliche Vielfalt", "Visumfrei für Kurzreisen", "Gute Inlandsflüge und Nachtzüge"],
    cons: ["Langer Flug", "Klima je nach Region sehr unterschiedlich", "Lärm und Verkehr in den Städten", "Lange Wege zwischen Nord und Süd", "Touristenfallen bei Ha-Long-Touren"],
    tips: ["Grab-App für Taxi und Roller-Taxi nutzen", "Ha-Long-Bootstouren mit Übernachtung bei seriösen Anbietern buchen", "Für Hội An Maßschneider früh am Aufenthalt beauftragen"],
    routes: [{
      title: "Nord nach Süd in 14 Tagen", days: [
        ["Hanoi", "Ankunft, Hoàn-Kiếm-See, Altstadt, Phở zum Abendessen"],
        ["Hanoi", "Literaturtempel, Train Street, Wasserpuppentheater"],
        ["Lan-Ha-Bucht", "Bootstour mit Übernachtung, Kajakfahren zwischen Kalkfelsen"],
        ["Lan-Ha-Bucht → Ninh Bình", "Sonnenaufgang auf dem Boot, Fahrt nach Ninh Bình"],
        ["Ninh Bình", "Bootsfahrt in Tràng An, Aussichtspunkt Hang Múa"],
        ["Huế", "Nachtzug oder Flug, Abend am Parfümfluss"],
        ["Huế", "Kaiserstadt, Kaisergräber"],
        ["Wolkenpass → Hội An", "Fahrt über den Hải-Vân-Pass, Laternen am Abend"],
        ["Hội An", "Altstadt, Japanische Brücke, Kochkurs"],
        ["Hội An", "Fahrradtour durch Reisfelder, Strand An Bàng"],
        ["Ho-Chi-Minh-Stadt", "Flug, Kriegsrestemuseum, Ben-Thanh-Markt"],
        ["Củ Chi", "Tunnelsystem am Vormittag, abends Distrikt 1"],
        ["Mekong-Delta", "Bootsfahrt, Schwimmende Märkte, Obstgärten"],
        ["Abreise", "Abflug ab Ho-Chi-Minh-Stadt"]
      ]
    }]
  },
  {
    id: "usa-suedwesten", name: "USA Südwesten", code: "US", region: "Amerika", color: "#a8481e",
    intro: "Roadtrip durch Canyons, Wüsten und Nationalparks – endlose Straßen und riesige Landschaften.",
    flight: 12, flightText: "ca. 11–12 h nach Los Angeles", cost: 4, budget: "180–260 € pro Tag",
    months: [1,1,2,3,3,2,1,1,3,3,2,1],
    bestNote: "April/Mai und September/Oktober sind ideal. Im Hochsommer extreme Hitze in Death Valley und Las Vegas (über 45 °C) und volle Parks. Im Winter kann am Grand Canyon und in Bryce Schnee liegen.",
    facts: {
      Hauptstadt: "Washington, D.C.", Sprache: "Englisch", Währung: "US-Dollar (USD)",
      Zeitverschiebung: "−9 h (Westküste), Arizona ohne Sommerzeit", Einreise: "Elektronischer Reisepass + ESTA vor Abflug beantragen",
      Strom: "Typ A/B, 120 V – Adapter nötig", Notruf: "911", Trinkgeld: "18–20 % im Restaurant erwartet",
      Verkehr: "Rechtsverkehr; Rechtsabbiegen bei Rot meist erlaubt", Gesundheit: "Auslandskrankenversicherung zwingend – Behandlungen sehr teuer"
    },
    highlights: ["Grand Canyon South Rim", "Horseshoe Bend & Antelope Canyon", "Monument Valley", "Bryce Canyon und Zion", "Death Valley"],
    pros: ["Spektakuläre Nationalparks", "Ideal für Roadtrips, gute Straßen", "Große Auswahl an Motels", "Englisch als Verkehrssprache", "Sehr abwechslungsreiche Landschaften"],
    cons: ["Hohe Kosten für Hotels, Essen und Mietwagen", "Sehr lange Fahrtstrecken", "Extreme Hitze im Sommer", "Nationalparks für Nicht-US-Bürger seit 2026 teurer", "Einreisebestimmungen können sich kurzfristig ändern"],
    tips: ["Parkeintritte und Jahrespass aktuell auf nps.gov prüfen", "Antelope Canyon nur mit Navajo-Führung – früh buchen", "Unterkünfte in Parknähe Monate im Voraus reservieren"],
    routes: [{
      title: "Canyon-Rundreise ab Los Angeles", days: [
        ["Los Angeles", "Ankunft, Santa Monica Pier, Venice Beach"],
        ["Los Angeles", "Griffith Observatory, Hollywood, Getty Center"],
        ["Joshua Tree", "Fahrt in die Wüste, Wanderungen zwischen Felsen"],
        ["Route 66", "Über Oatman und die Route 66 nach Williams"],
        ["Grand Canyon", "South Rim, Desert View Drive, Sonnenuntergang am Hopi Point"],
        ["Page", "Horseshoe Bend, geführte Tour Antelope Canyon"],
        ["Monument Valley", "Valley Drive, Übernachtung mit Blick auf die Buttes"],
        ["Bryce Canyon", "Fahrt durch Utah, abends Sunset Point"],
        ["Bryce → Zion", "Navajo Loop am Morgen, Fahrt nach Zion"],
        ["Zion", "Wanderung durch The Narrows oder zum Scout Lookout"],
        ["Las Vegas", "Fahrt nach Las Vegas, Strip am Abend"],
        ["Death Valley", "Zabriskie Point, Badwater Basin, Mesquite Dunes"],
        ["Zurück nach LA", "Fahrt durch die Mojave-Wüste, Abend in Malibu"],
        ["Abreise", "Abflug ab Los Angeles"]
      ]
    }]
  },

  /* ---------- Strandziele ---------- */
  {
    id: "kanaren", name: "Kanarische Inseln", code: "IC", region: "Europa", color: "#c27a12", beach: true,
    intro: "Ewiger Frühling vor Afrikas Küste: Vulkane, Lorbeerwälder und Strände – auch im Winter warm.",
    flight: 5, flightText: "ca. 4,5 h", cost: 2, budget: "80–130 € pro Tag",
    months: [2,2,3,3,3,2,2,2,3,3,3,2],
    bestNote: "Ganzjährig möglich, ideal im Frühjahr und Herbst. Im Winter 20–23 °C an Land – das klassische Winter-Sonnenziel. Das Meer bleibt mit 18–23 °C eher frisch. Im Sommer starker Passatwind, vor allem auf Fuerteventura.",
    facts: {
      Hauptstadt: "Madrid (Spanien); Inselhauptstädte Santa Cruz und Las Palmas", Sprache: "Spanisch", Währung: "Euro (EUR)",
      Zeitverschiebung: "−1 h zu Deutschland", Einreise: "Personalausweis oder Reisepass (EU)",
      Strom: "Typ C/F, 230 V – kein Adapter nötig", Notruf: "112", Trinkgeld: "5–10 %, Aufrunden üblich",
      Verkehr: "Rechtsverkehr; Mietwagen günstig", Baden: "Wasser 18–23 °C; an der Nordküste starke Strömungen",
      Gesundheit: "Keine besonderen Impfungen; starke UV-Strahlung"
    },
    highlights: ["Teide-Nationalpark auf Teneriffa", "Masca-Schlucht", "Anaga-Gebirge", "Lorbeerwald Garajonay auf La Gomera", "Naturpools an der Nordküste"],
    pros: ["Auch im Winter warm", "Keine Zeitverschiebung von Bedeutung", "Strand und Wandern ideal kombinierbar", "Sieben Inseln mit sehr unterschiedlichem Charakter", "Viele Direktflüge ab Deutschland"],
    cons: ["Meer kühler als im Mittelmeer im Sommer", "Viele dunkle Lavastrände", "Touristenhochburgen im Süden verbaut", "Wind und Wolken an der Nordseite", "Zunehmende Proteste gegen Massentourismus"],
    tips: ["Teide-Gipfel nur mit kostenloser Genehmigung (vorab online)", "Masca-Wanderung mit Reservierung", "Wolkenstimmung? Einfach die Inselseite wechseln – das Wetter ist oft ganz anders"],
    routes: [{
      title: "Teneriffa und La Gomera", days: [
        ["Teneriffa Süd", "Ankunft, Unterkunft an der Westküste (Los Gigantes), Sonnenuntergang"],
        ["Los Gigantes", "Bootstour zu Delfinen und Walen vor den Klippen, Strandnachmittag"],
        ["Masca", "Wanderung durch die Masca-Schlucht, Abend in Garachico"],
        ["Teide", "Seilbahn auf den Teide, Wanderung in der Mondlandschaft"],
        ["La Gomera", "Fähre ab Los Cristianos, Valle Gran Rey"],
        ["La Gomera", "Lorbeerwald im Nationalpark Garajonay, Aussicht am Mirador de Abrante"],
        ["Puerto de la Cruz", "Fähre zurück, Lago Martiánez, Naturpools"],
        ["Anaga", "Wanderung im Anaga-Gebirge, Strand Playa de las Teresitas"],
        ["La Laguna", "Altstadt (UNESCO), Tapas in Santa Cruz"],
        ["Abreise", "Morgens Strand El Médano, Abflug"]
      ]
    }]
  },
  {
    id: "tuerkei", name: "Türkei – Lykische Küste", code: "TR", region: "Europa", color: "#c8102e", beach: true,
    intro: "Türkisblaue Buchten, antike Ruinen am Strand und herzliche Gastfreundschaft an der Südküste.",
    flight: 4, flightText: "ca. 3,5 h nach Antalya", cost: 2, budget: "60–110 € pro Tag",
    months: [0,0,1,2,3,3,2,2,3,3,1,0],
    bestNote: "Mai/Juni und September/Oktober sind ideal: warmes Meer (bis 27 °C), angenehme Temperaturen. Juli/August oft über 35 °C und voll. Von Dezember bis März regnerisch, Badeorte im Winterschlaf.",
    facts: {
      Hauptstadt: "Ankara", Sprache: "Türkisch", Währung: "Türkische Lira (TRY) – Kurs schwankt stark",
      Zeitverschiebung: "+2 h (Winter), +1 h (Sommer)", Einreise: "Reisepass oder Personalausweis, visumfrei bis 90 Tage",
      Strom: "Typ C/F, 230 V – kein Adapter nötig", Notruf: "112", Trinkgeld: "5–10 % in Restaurants",
      Verkehr: "Rechtsverkehr; Küstenstraße D400 kurvig", Baden: "Wasser bis 27 °C, sehr klar",
      Gesundheit: "Keine besonderen Impfungen"
    },
    highlights: ["Altstadt Kaleiçi in Antalya", "Versunkene Stadt Kekova", "Strand Kaputaş", "Lagune von Ölüdeniz", "Antike Stadt und Dünenstrand von Patara"],
    pros: ["Sehr warmes, klares Meer", "Antike und Strand direkt nebeneinander", "Viele Direktflüge, kurze Anreise", "Hervorragende Küche", "Pauschal und individuell gleich gut"],
    cons: ["Große Hotelburgen um Antalya und Side", "Preise vor Ort durch Inflation unberechenbar", "Hochsommer sehr heiß", "Lange Fahrten auf der Küstenstraße", "Beliebte Buchten im Sommer voll"],
    tips: ["Mietwagen lohnt sich für die Lykische Küste", "Bootstouren in Kaş statt in großen Badeorten buchen", "Kartenzahlung meist möglich, für Märkte Bargeld in Lira"],
    routes: [{
      title: "Von Antalya nach Fethiye", days: [
        ["Antalya", "Ankunft, Altstadt Kaleiçi, Hadrianstor, Hafen"],
        ["Antalya", "Antike Stadt Perge, Düden-Wasserfälle, Strand Konyaaltı"],
        ["Çıralı & Olympos", "Ruinen am Strand, abends die ewigen Flammen der Chimaira"],
        ["Kaş", "Fahrt über die Küstenstraße, Altstadt und Hafen von Kaş"],
        ["Kekova", "Bootstour über die versunkene Stadt, Burg von Simena"],
        ["Kaputaş", "Badetag an der Traumbucht, Abend in Kaş"],
        ["Patara", "Antike Stadt und 18 km Dünenstrand"],
        ["Saklıkent → Fethiye", "Wanderung durch die Schlucht, weiter nach Fethiye"],
        ["Ölüdeniz", "Blaue Lagune, Paragliding vom Babadağ (optional)"],
        ["Abreise", "Felsengräber von Fethiye, Abflug ab Dalaman"]
      ]
    }]
  },
  {
    id: "zypern", name: "Zypern", code: "CY", region: "Europa", color: "#c26a1e", beach: true,
    intro: "Sonneninsel mit der längsten Badesaison im Mittelmeer, Bergklöstern und antiken Mosaiken.",
    flight: 4, flightText: "ca. 3,5–4 h", cost: 2, budget: "80–130 € pro Tag",
    months: [1,1,2,3,3,3,2,2,3,3,2,1],
    bestNote: "April bis Juni und September bis Anfang November sind ideal – das Meer ist bis in den November warm genug zum Baden. Juli/August heiß (oft 35–40 °C im Inland). Im Winter mild, aber zum Baden zu kalt.",
    facts: {
      Hauptstadt: "Nikosia", Sprache: "Griechisch, Türkisch; Englisch weit verbreitet", Währung: "Euro (EUR) im Süden",
      Zeitverschiebung: "+1 h zu Deutschland", Einreise: "Personalausweis oder Reisepass (EU); Grenzübertritt in den Norden mit Ausweis",
      Strom: "Typ G, 240 V – Adapter nötig", Notruf: "112", Trinkgeld: "ca. 10 %, wenn kein Service enthalten",
      Verkehr: "Linksverkehr; Mietwagenversicherung gilt oft nicht im Norden", Baden: "Wasser bis 28 °C, Saison bis November",
      Gesundheit: "Keine besonderen Impfungen"
    },
    highlights: ["Mosaiken im Archäologischen Park Paphos", "Felsen der Aphrodite", "Blaue Lagune auf der Akamas-Halbinsel", "Kloster Kykkos im Troodos-Gebirge", "Kap Greco und Strände von Ayia Napa"],
    pros: ["Sehr lange Badesaison", "Viele Sonnentage", "Englisch wird überall verstanden", "Kultur, Berge und Strand auf kleiner Fläche", "Euro und EU-Standards"],
    cons: ["Linksverkehr und Adapter nötig", "Hochsommer sehr heiß", "Ayia Napa im Sommer laut und partylastig", "Wenig ÖPNV – Mietwagen fast Pflicht", "Teilung der Insel macht Planung komplexer"],
    tips: ["Für Fahrten in den Norden eine Zusatzversicherung an der Grenze abschließen", "Troodos-Gebirge an heißen Tagen als Abkühlung nutzen", "Halloumi und Meze in Dorftavernen probieren"],
    routes: [{
      title: "Rundreise in 9 Tagen", days: [
        ["Larnaka", "Ankunft, Promenade Finikoudes, Kirche Agios Lazaros"],
        ["Kap Greco", "Meereshöhlen, Strände Konnos und Fig Tree Bay"],
        ["Nikosia", "Altstadt, Grenzübergang Ledra Street, Büyük Han im Norden"],
        ["Troodos", "Bergdörfer, Kloster Kykkos, Wanderung zum Caledonia-Wasserfall"],
        ["Paphos", "Archäologischer Park mit Mosaiken, Königsgräber"],
        ["Akamas", "Bootstour zur Blauen Lagune, Bad der Aphrodite"],
        ["Paphos", "Badetag an der Coral Bay, Sonnenuntergang am Hafen"],
        ["Aphrodite-Felsen", "Petra tou Romiou, antikes Kourion über dem Meer"],
        ["Abreise", "Salzsee von Larnaka mit Flamingos (im Winter), Abflug"]
      ]
    }]
  },
  {
    id: "aegypten", name: "Ägypten – Rotes Meer", code: "EG", region: "Afrika", color: "#a8742a", beach: true,
    intro: "Korallenriffe, Wintersonne und die Tempel von Luxor – günstig und nur gut vier Flugstunden entfernt.",
    flight: 5, flightText: "ca. 4,5 h nach Hurghada", cost: 1, budget: "50–100 € pro Tag",
    months: [2,2,3,3,2,1,1,1,2,3,3,2],
    bestNote: "Oktober/November und März/April sind ideal: warm, aber nicht heiß, Wasser 23–27 °C. Im Winter tagsüber angenehm, abends kühl und windig. Im Sommer über 40 °C – nur für Hitzefeste, für Luxor ungeeignet.",
    facts: {
      Hauptstadt: "Kairo", Sprache: "Arabisch; Englisch in Urlaubsorten", Währung: "Ägyptisches Pfund (EGP); Euro/Dollar oft akzeptiert",
      Zeitverschiebung: "+1 h zu Deutschland", Einreise: "Reisepass (oder Personalausweis mit Passbild), Visum bei Ankunft oder als E-Visum",
      Strom: "Typ C/F, 220 V – kein Adapter nötig", Notruf: "Polizei 122, Rettung 123, Touristenpolizei 126", Trinkgeld: "Bakschisch für fast jeden Dienst erwartet",
      Verkehr: "Rechtsverkehr; besser Transfer oder Taxi statt Mietwagen", Baden: "Wasser 22–29 °C, Riffschuhe sinnvoll",
      Gesundheit: "Hepatitis A empfohlen; nur abgefülltes Wasser, Vorsicht bei Rohkost"
    },
    highlights: ["Hausriffe und Giftun-Inseln", "Tauchen im Roten Meer", "Karnak- und Luxor-Tempel", "Tal der Könige", "Lagunenstadt El Gouna"],
    pros: ["Warm im Winter", "Eines der besten Schnorchel- und Tauchreviere", "Sehr günstige Pauschalangebote", "Weltkulturerbe Luxor als Ausflug", "Kurzer Flug für so viel Sonne"],
    cons: ["Ständiges Bakschisch und Verkaufsdruck", "Hotelanlagen oft abgeschottet vom Land", "Hitze im Sommer", "Magen-Darm-Probleme häufig", "Reise- und Sicherheitshinweise beachten (z. B. Nordsinai)"],
    tips: ["Kleine Scheine für Trinkgelder bereithalten", "Hotel mit gutem Hausriff wählen – das spart Bootstouren", "Für Luxor früh starten, Tal der Könige vor der Mittagshitze"],
    routes: [{
      title: "Riff und Pharaonen", days: [
        ["Hurghada", "Ankunft, Hotel am Hausriff, erster Schnorchelgang"],
        ["Hausriff", "Strandtag, Schnorcheln, abends Marina"],
        ["Giftun-Inseln", "Bootstour mit Schnorchelstopps, Delfine mit Glück"],
        ["Luxor Ostufer", "Transfer (ca. 4 h), Karnak-Tempel, abends Luxor-Tempel beleuchtet"],
        ["Luxor Westufer", "Heißluftballon zum Sonnenaufgang (optional), Tal der Könige, Hatschepsut-Tempel"],
        ["Zurück ans Meer", "Memnonkolosse, Rückfahrt nach Hurghada"],
        ["Tauchen", "Schnuppertauchen oder Tauchgang an einem Riff"],
        ["Wüste", "Quad- oder Jeeptour in die Wüste, Abend im Beduinendorf"],
        ["El Gouna", "Lagunen, Altstadt Kafr, Kitesurfen ausprobieren"],
        ["Abreise", "Letztes Schnorcheln, Abflug ab Hurghada"]
      ]
    }]
  },
  {
    id: "kapverden", name: "Kap Verde", code: "CV", region: "Afrika", color: "#1a5aa3", beach: true,
    intro: "Weiße Strände, Wind und Wanderinseln im Atlantik – ganzjährig warm, mit kaum Zeitverschiebung.",
    flight: 6, flightText: "ca. 6 h", cost: 2, budget: "70–120 € pro Tag",
    months: [2,2,3,3,3,3,2,1,1,3,3,2],
    bestNote: "Ganzjährig 25–30 °C. Ideal von März bis Juni und Oktober/November. Von Dezember bis März viel Wind (perfekt für Kitesurfer), von August bis Oktober Regenzeit mit schwülen Tagen.",
    facts: {
      Hauptstadt: "Praia", Sprache: "Portugiesisch, Kreolisch", Währung: "Escudo (CVE), fest an den Euro gebunden",
      Zeitverschiebung: "−2 h (Winter), −3 h (Sommer)", Einreise: "Reisepass, visumfrei; vorab online registrieren und Flughafengebühr (EASE) zahlen",
      Strom: "Typ C/F, 220 V – kein Adapter nötig", Notruf: "Polizei 132, Rettung 130", Trinkgeld: "ca. 10 % in Restaurants",
      Verkehr: "Rechtsverkehr; Sammeltaxis (Aluguer) günstig", Baden: "Wasser 21–27 °C, teils starke Brandung",
      Gesundheit: "Keine Pflichtimpfungen; Mückenschutz (Dengue)"
    },
    highlights: ["Strand von Santa Maria auf Sal", "Salzsee im Vulkankrater Pedra de Lume", "Musikstadt Mindelo", "Wanderungen auf Santo Antão", "Dünen von Boa Vista"],
    pros: ["Ganzjährig warm", "Kaum Zeitverschiebung", "Weltklasse-Revier für Kite- und Windsurfer", "Entspannte, sichere Atmosphäre", "Jede Insel anders"],
    cons: ["Inselhopping durch seltene Flüge und Fähren aufwendig", "Starker Wind im Winter", "Sal und Boa Vista stark auf All-inclusive ausgerichtet", "Wenig Schatten an den Stränden", "Infrastruktur teils einfach"],
    tips: ["EASE-Registrierung mindestens 5 Tage vor Abreise erledigen", "Inlandsflüge und Fähren früh buchen und Puffer einplanen", "Für Santo Antão feste Wanderschuhe mitnehmen"],
    routes: [{
      title: "Strand und Wanderinseln", days: [
        ["Sal", "Ankunft, Santa Maria, Pier und Strand"],
        ["Sal", "Salzsee Pedra de Lume, Floating im Kratersee, Blue Eye"],
        ["Sal", "Kitesurf-Schnupperkurs oder Strandtag, Haie in Shark Bay (barfuß im flachen Wasser)"],
        ["São Vicente", "Inlandsflug, Mindelo mit Livemusik am Abend"],
        ["São Vicente", "Monte Verde, Strand Baía das Gatas"],
        ["Santo Antão", "Fähre (1 h), Fahrt über die Bergstraße nach Ribeira Grande"],
        ["Santo Antão", "Wanderung durch das Tal von Paúl"],
        ["Santo Antão", "Küstenwanderung Ponta do Sol – Fontainhas"],
        ["Mindelo", "Fähre zurück, Fischmarkt, letzter Abend in der Musikbar"],
        ["Abreise", "Flug über Sal nach Deutschland"]
      ]
    }]
  },
  {
    id: "malediven", name: "Malediven", code: "MV", region: "Asien", color: "#0a8fa3", beach: true,
    intro: "Puderzuckerstrände, Lagunen in allen Blautönen und Riffe voller Leben – Inseltraum pur.",
    flight: 10, flightText: "ca. 10 h (meist mit Umstieg)", cost: 4, budget: "120 € (Lokalinsel) bis 600 €+ (Resort) pro Tag",
    months: [3,3,3,3,1,1,1,1,1,2,2,3],
    bestNote: "Dezember bis April: Trockenzeit mit ruhigem Meer und bester Sicht unter Wasser. Mai bis Oktober Südwestmonsun mit Schauern, dafür günstigere Preise und Mantas/Walhaie an manchen Atollen. Wasser ganzjährig 27–30 °C.",
    facts: {
      Hauptstadt: "Malé", Sprache: "Dhivehi; Englisch verbreitet", Währung: "Rufiyaa (MVR); US-Dollar überall akzeptiert",
      Zeitverschiebung: "+4 h (Winter), +3 h (Sommer)", Einreise: "Reisepass, kostenloses Visum bei Ankunft (30 Tage); Online-Formular IMUGA vor Abflug",
      Strom: "Typ G (teils D), 230 V – Adapter nötig", Notruf: "Polizei 119, Rettung 102", Trinkgeld: "Servicegebühr meist enthalten, zusätzlich üblich",
      Verkehr: "Transfer per Speedboot oder Wasserflugzeug", Baden: "Wasser 27–30 °C ganzjährig",
      Gesundheit: "Keine Pflichtimpfungen; Riff-sichere Sonnencreme"
    },
    highlights: ["Hausriff-Schnorcheln mit Schildkröten", "Sandbänke mitten im Ozean", "Mantas und Walhaie", "Wasserbungalow im Resort", "Biolumineszenz am Strand (mit Glück)"],
    pros: ["Einige der schönsten Strände der Welt", "Spektakuläre Unterwasserwelt", "Perfekt zum Abschalten", "Lokalinseln als günstigere Alternative", "Sehr sicher"],
    cons: ["Resorts extrem teuer", "Wenig Kultur und Abwechslung", "Alkohol nur in Resorts und auf Safaribooten", "Auf Lokalinseln Bikini nur am Touristenstrand", "Stark vom Klimawandel bedroht"],
    tips: ["Lokalinsel und Resort kombinieren spart viel Geld", "Resort nach Qualität des Hausriffs auswählen", "Wasserflugzeug-Transfers nur tagsüber – Ankunftszeit beachten"],
    routes: [{
      title: "Lokalinsel und Resort", days: [
        ["Malé", "Ankunft, Speedboot zur Lokalinsel (z. B. Maafushi oder Thulusdhoo)"],
        ["Lokalinsel", "Bikini-Strand, Schnorcheln am Riff"],
        ["Sandbank", "Ausflug zur Sandbank mit Picknick, Delfin-Tour am Abend"],
        ["Schnorcheltour", "Schildkröten, Ammenhaie und Rochen"],
        ["Lokalinsel", "Tauchgang oder Surfen, Inselleben kennenlernen"],
        ["Resort", "Transfer per Wasserflugzeug, Wasserbungalow beziehen"],
        ["Resort", "Hausriff, Spa, Sonnenuntergang auf dem Steg"],
        ["Resort", "Mantas oder Walhai-Ausflug (je nach Atoll und Saison)"],
        ["Resort", "Kajak, Stand-up-Paddling, Abendessen am Strand"],
        ["Abreise", "Transfer nach Malé, Abflug"]
      ]
    }]
  },
  {
    id: "mexiko-yucatan", name: "Mexiko – Yucatán", code: "MX", region: "Amerika", color: "#00796b", beach: true,
    intro: "Karibikstrände, Maya-Pyramiden und kristallklare Cenoten – Strandurlaub mit Abenteuer.",
    flight: 12, flightText: "ca. 11–12 h nach Cancún", cost: 2, budget: "70–140 € pro Tag",
    months: [3,3,3,3,2,1,1,1,0,1,2,3],
    bestNote: "Dezember bis April: trocken, sonnig, angenehm warm. Juni bis November Hurrikansaison mit Höhepunkt im September/Oktober. Von etwa April bis August kann Sargassum-Seegras an die Karibikstrände treiben.",
    facts: {
      Hauptstadt: "Mexiko-Stadt", Sprache: "Spanisch; Englisch in Urlaubsorten", Währung: "Mexikanischer Peso (MXN)",
      Zeitverschiebung: "−6 h (Winter), −7 h (Sommer) in Quintana Roo", Einreise: "Reisepass, visumfrei als Tourist",
      Strom: "Typ A/B, 127 V – Adapter nötig", Notruf: "911", Trinkgeld: "10–15 % im Restaurant",
      Verkehr: "Rechtsverkehr; Bodenschwellen (Topes) überall, nachts nicht fahren", Baden: "Wasser 26–29 °C; Sargassum-Prognosen beachten",
      Gesundheit: "Hepatitis A empfohlen, Mückenschutz (Dengue)"
    },
    highlights: ["Ruinen von Tulum über dem Meer", "Chichén Itzá", "Cenoten wie Dos Ojos und Ik Kil", "Lagune der sieben Farben in Bacalar", "Isla Holbox"],
    pros: ["Karibikstrände und Kultur kombiniert", "Einzigartige Cenoten zum Schwimmen", "Gute Straßen, ideal für Mietwagen", "Großartige Küche", "Viele Direktflüge nach Cancún"],
    cons: ["Langer Flug", "Sargassum-Seegras im Sommer", "Hurrikansaison", "Tulum und Playa del Carmen teuer geworden", "Sicherheitslage regional beachten"],
    tips: ["Biologisch abbaubare Sonnencreme für Cenoten verwenden", "In Pesos zahlen – Dollarpreise sind meist schlechter", "Chichén Itzá direkt zur Öffnung besuchen"],
    routes: [{
      title: "Karibik und Maya-Welt", days: [
        ["Playa del Carmen", "Ankunft Cancún, Transfer, Quinta Avenida"],
        ["Cozumel", "Fähre, Schnorcheln an den Riffen"],
        ["Tulum", "Maya-Ruinen über dem Meer, Strand Playa Paraíso"],
        ["Cenoten", "Dos Ojos und Gran Cenote schnorcheln"],
        ["Bacalar", "Fahrt in den Süden, Lagune der sieben Farben"],
        ["Bacalar", "Bootstour oder Kajak auf der Lagune"],
        ["Valladolid", "Lange Fahrt, Kolonialstädtchen, Cenote Suytun"],
        ["Chichén Itzá", "Pyramide El Castillo früh am Morgen, Cenote Ik Kil"],
        ["Mérida", "Plaza Grande, Märkte, yucatekische Küche"],
        ["Uxmal", "Tagesausflug zu den Puuc-Ruinen"],
        ["Holbox", "Fahrt nach Chiquilá, Fähre nach Holbox"],
        ["Holbox", "Strand, Flamingos, Walhaie (Juni bis September)"],
        ["Holbox", "Fahrradtour, Sonnenuntergang an der Punta Coco"],
        ["Abreise", "Zurück nach Cancún, Abflug"]
      ]
    }]
  },
  {
    id: "bali", name: "Bali (Indonesien)", code: "ID", region: "Asien", color: "#2f7d32", beach: true,
    intro: "Reisterrassen, Tempel und Surfstrände – die Insel der Götter verbindet Spiritualität und Strandleben.",
    flight: 16, flightText: "ca. 15–17 h mit Umstieg", cost: 1, budget: "45–100 € pro Tag",
    months: [1,1,1,2,3,3,3,3,3,2,1,1],
    bestNote: "Mai bis September ist Trockenzeit: sonnig, weniger schwül, ideal für Strand und Vulkanwanderungen. Juli/August Hochsaison. Von November bis März Regenzeit mit kräftigen Schauern, oft mit Müll an den Stränden.",
    facts: {
      Hauptstadt: "Jakarta", Sprache: "Indonesisch, Balinesisch; Englisch in Touristenorten", Währung: "Rupiah (IDR)",
      Zeitverschiebung: "+7 h (Winter), +6 h (Sommer)", Einreise: "Reisepass (6 Monate gültig), Visum bei Ankunft oder E-Visum (30 Tage, verlängerbar); Bali-Touristenabgabe",
      Strom: "Typ C/F, 230 V – kein Adapter nötig", Notruf: "112 (Polizei 110, Rettung 118)", Trinkgeld: "5–10 % gern gesehen",
      Verkehr: "Linksverkehr; Roller nur mit internationalem Führerschein", Baden: "Wasser 27–29 °C; an Surfstränden starke Strömungen",
      Gesundheit: "Hepatitis A empfohlen, Mückenschutz (Dengue); Vorsicht vor Methanol in gepanschtem Alkohol"
    },
    highlights: ["Reisterrassen von Tegallalang und Jatiluwih", "Klippentempel Uluwatu", "Sonnenaufgang auf dem Mount Batur", "Wrack in Tulamben", "Klippen und Mantas auf Nusa Penida"],
    pros: ["Günstig vor Ort", "Kultur, Natur und Strand auf einer Insel", "Freundliche Menschen", "Gute Unterkünfte in jeder Preisklasse", "Top zum Surfen, Tauchen und für Yoga"],
    cons: ["Sehr lange Anreise", "Stau und Übertourismus im Süden", "Strände im Süden in der Regenzeit vermüllt", "Magen-Darm-Probleme (Bali Belly)", "Nusa Penida mit holprigen Straßen"],
    tips: ["Fahrer für Tagestouren mieten statt selbst Roller fahren", "Touristenabgabe vorab online zahlen", "Tempel nur mit Sarong betreten (wird oft verliehen)"],
    routes: [{
      title: "Strand, Reisterrassen und Inseln", days: [
        ["Canggu", "Ankunft, Strand und Sonnenuntergang im Beachclub"],
        ["Canggu", "Surfkurs, Tempel Tanah Lot zum Sonnenuntergang"],
        ["Uluwatu", "Klippenstrände Padang Padang, Tempel und Kecak-Tanz"],
        ["Ubud", "Fahrt ins Landesinnere, Affenwald, Palast"],
        ["Ubud", "Reisterrassen Tegallalang, Wassertempel Tirta Empul"],
        ["Ubud", "Kochkurs oder Wanderung über den Campuhan Ridge"],
        ["Mount Batur", "Nächtlicher Aufstieg zum Sonnenaufgang, heiße Quellen"],
        ["Norden", "Wasserfälle Sekumpul, Tempel Ulun Danu Bratan"],
        ["Amed", "Fahrt an die Ostküste, Schnorcheln am Riff"],
        ["Tulamben", "Tauchen oder Schnorcheln am Wrack der USAT Liberty"],
        ["Nusa Penida", "Speedboot ab Sanur, Kelingking-Klippe"],
        ["Nusa Penida", "Schnorcheln mit Mantas, Crystal Bay"],
        ["Sanur", "Zurück, entspannter Strandtag"],
        ["Abreise", "Abflug ab Denpasar"]
      ]
    }]
  }
];

const MONTHS = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
const MONTHS_LONG = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const RATING = ["ungünstig", "möglich", "gut", "ideal"];
