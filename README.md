# Vereinswebsite

Website-Grundgerüst für einen kleinen Sportverein: Trainingsplan, Termine, Beiträge, Vorstand und Kontakt.
Der „TV Brunnfeld“ ist erfunden, ebenso alle Personen, Termine und Preise.

**Technik:** HTML, CSS und JavaScript ohne Framework und ohne Build-Schritt.

## Was die Seite kann

- **Nächstes Training:** Die Startseite zeigt, was heute noch in der Halle läuft. An freien Tagen und in den Ferien
  springt sie zum nächsten Trainingstag.
- **Trainingsplan mit Filter** nach Sportart und Alter. Die Auswahl steht in der Adresse und lässt sich als Link
  verschicken, zum Beispiel `sport.html?sport=volleyball&alter=jugend`.
- **Termine:** Vergangene verschwinden von selbst.
- **Keine fremden Server:** keine Cookies, kein Tracking, keine Google Fonts.
- Für Handy und Desktop, mit der Tastatur bedienbar.

## Starten

`index.html` im Browser öffnen. Oder mit einem kleinen lokalen Server:

```bash
python -m http.server 8000
```

Danach läuft die Seite unter http://localhost:8000.

## Aufbau

| Datei                                                              | Inhalt                                             |
| ------------------------------------------------------------------ | -------------------------------------------------- |
| `js/daten.js`                                                      | Trainingszeiten, Termine und Ferien                |
| `js/main.js`                                                       | Menü, nächstes Training, Termine, Filter           |
| `css/style.css`                                                    | Gestaltung, Farben ganz oben als Variablen         |
| `img/`                                                             | Logo, Parkett, Hallenboden und Spielfelder als SVG |
| `index`, `sport`, `termine`, `verein`, `mitglied`, `kontakt.html`  | Seiten                                             |
| `impressum.html`, `datenschutz.html`                               | Mustertexte, vor echtem Einsatz ersetzen           |

## Für einen echten Verein anpassen

1. Name, Adresse, E-Mail und Telefon in allen HTML-Dateien ersetzen.
2. `js/daten.js` mit eigenen Zeiten und Terminen füllen.
3. Farben in `css/style.css` ändern. Die Linienfarben stehen auch in den Dateien `img/feld-*.svg`.
4. Impressum und Datenschutz durch geprüfte Texte ersetzen und den Hinweis in der Fußzeile entfernen.

## Gestaltung

Ausgangspunkt ist der Hallenboden: Ahornparkett als Grundfarbe, und jede Sportart hat die Farbe ihrer
Spielfeldlinien. Die Felder sind maßstabsgetreu gezeichnet (1 Einheit = 10 cm).
