# Reiseatlas

Persönliche Website zur Reiseplanung: wichtige Infos zu Urlaubsländern, beste Reisezeit pro Monat, Reiserouten Tag für Tag sowie Vor- und Nachteile.

## Starten

`index.html` im Browser öffnen – kein Server und kein Build nötig.

## Funktionen

- **Wohin im …?** Monat wählen, passende Länder erscheinen sofort
- **Reisezeit-Kalender** mit allen Ländern und Monaten auf einen Blick
- **Länderliste** mit Suche und Filtern nach Region, Flugzeit, Budget, Strandzielen und Merkliste
- **Länderseite** mit Eckdaten, Reisezeit, Tagesroute (Tage abhakbar), Vor- und Nachteilen, Einreise/Strom/Notruf/Trinkgeld, Highlights und Tipps
- **Merkliste und Notizen** pro Land (werden im Browser über localStorage gespeichert)

## Neues Land hinzufügen

In `js/data.js` ein Objekt an `COUNTRIES` anhängen (am besten ein vorhandenes Land kopieren):

| Feld | Bedeutung |
|------|-----------|
| `id` | eindeutig, nur Kleinbuchstaben/Bindestriche (wird zur URL `#id`) |
| `months` | 12 Werte Jan–Dez: 0 ungünstig, 1 möglich, 2 gut, 3 ideal |
| `flight` | Flugstunden als Zahl (für Filter/Sortierung) |
| `cost` | 1 günstig … 4 sehr teuer |
| `beach` | `true` für Strandziele (Filter „Nur Strandziele“) |
| `facts` | beliebige Schlüssel/Wert-Paare für die Infotabelle |
| `routes` | eine oder mehrere Routen, jeweils `days: [["Ort", "Programm"], …]` |

## Bilder

Jedes Land hat eine gezeichnete SVG-Illustration (`js/scenes.js`), passend zur Landschaft. Eigene Fotos verwenden:

1. Foto in den Ordner `img/` legen, z. B. `img/portugal.jpg` (Querformat, ca. 1200 × 720 px)
2. In `js/data.js` beim Land `photo: "img/portugal.jpg"` ergänzen

Fehlt die Datei, wird automatisch wieder die Illustration angezeigt. Andere Illustration wählen: `scene: "island"` (Szenen siehe Kopf von `js/scenes.js`).

Alle Angaben ohne Gewähr – Einreisebestimmungen vor jeder Reise beim Auswärtigen Amt prüfen.
