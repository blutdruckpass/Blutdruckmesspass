# Blutdruckpass

Kostenlose Web-App für Blutdruck, Puls, Gewicht, Zucker und Medikamentenlisten auf iPhone und iPad. Alle Einträge bleiben auf dem Gerät. Die App braucht keinen Server und keinen Build-Schritt.

Voraussetzung: Safari auf iOS oder iPadOS 16.4 oder neuer.

## 1. Auf GitHub Pages veröffentlichen

1. Auf [github.com](https://github.com) anmelden oder ein kostenloses Konto anlegen.
2. Oben rechts auf **+** und **New repository** klicken.
3. Einen Namen eingeben, zum Beispiel `blutdruckpass`. **Public** auswählen, denn im kostenlosen Tarif funktioniert GitHub Pages nur mit öffentlichen Repositorys. Auf **Create repository** klicken.
4. Auf **uploading an existing file** klicken.
5. Den Ordner `Blutdruckpass` im Finder öffnen, **den gesamten Inhalt** markieren (Cmd + A) und in das Browserfenster ziehen. Die Unterordner `icons` und `tesseract` müssen dabei sein, und `index.html` muss auf der obersten Ebene liegen.
6. Warten, bis alle Dateien hochgeladen sind, und auf **Commit changes** klicken.
7. **Settings** und dann **Pages** öffnen. Bei **Source** „Deploy from a branch“ wählen, bei **Branch** `main` und `/ (root)`. Auf **Save** klicken.
8. Nach ein bis zwei Minuten die Seite neu laden. Oben steht dann die Adresse, zum Beispiel `https://DEIN-NAME.github.io/blutdruckpass/`.

**Achtung, öffentlich:** Jeder, der die Adresse kennt, kann die leere App sehen. Die eingetragenen Werte und den Namen sieht niemand, denn sie bleiben auf dem Gerät. Lade niemals exportierte CSV-Dateien oder Fotos in dieses Repository hoch.

## 2. In Safari öffnen und installieren

Auf iPhone und iPad jeweils:

1. Die Adresse aus Schritt 1 in **Safari** öffnen.
2. Auf **Teilen** tippen (Quadrat mit Pfeil nach oben, je nach iOS-Version hinter der Taste mit den drei Punkten).
3. **Zum Home-Bildschirm** wählen und auf **Hinzufügen** tippen.
4. Die App über das neue Symbol öffnen, solange das Gerät online ist.
5. Unter **Sicherung** warten, bis dort steht, dass die App vollständig geladen ist. Danach funktioniert sie offline.

Werte erst in der installierten App eintragen. Safari und die installierte App haben getrennte Speicher.

Die ausführliche Bedienungsanleitung steht in `anleitung.html` und ist auch in der App unter **Sicherung** verlinkt.

## Dateien

| Datei | Zweck |
| --- | --- |
| `index.html` | Die App mit CSS und JavaScript |
| `anleitung.html` | Bedienungsanleitung |
| `sw.js` | Speichert die App-Dateien für die Offline-Nutzung |
| `manifest.webmanifest` | Name und Symbol für den Home-Bildschirm |
| `icons/` | App-Symbole |
| `tesseract/` | Texterkennung mit deutschen Sprachdaten |

## App ändern

Nach jeder Änderung in `sw.js` die Nummer in `VERSION` erhöhen (`blutdruckpass-1`, `blutdruckpass-2` und so weiter) und die geänderten Dateien hochladen. Das iPhone lädt die neue Fassung beim nächsten Öffnen im Hintergrund und zeigt sie beim übernächsten Öffnen. Die Einträge bleiben erhalten.

## Verwendete Software

- [Tesseract.js](https://github.com/naptha/tesseract.js) 7.0.0 und tesseract.js-core 7.0.0, Apache-Lizenz 2.0 (siehe `tesseract/LICENSE.md`)
- Deutsche Sprachdaten: `@tesseract.js-data/deu` 1.0.0
