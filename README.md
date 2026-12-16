# Stabil+

Offline-Spickzettel für Ersthelfer. Läuft im Handy-Browser, braucht nach dem ersten Laden kein Internet und keine KI.

**Live:** https://astromatz.github.io/stabilplus/

## Inhalt

- Reanimation (Erwachsene, Kind, Säugling) mit Takt (110/min), Zähler 1–30, Beatmungspause (30:2) oder „Nur drücken“, Laufzeit und Hinweis zum Helferwechsel alle 2 Min.
- Bewusstlosigkeit mit Entscheidung „Atmet normal / atmet nicht normal“
- Stabile Seitenlage Schritt für Schritt, mit Bild zu jedem Schritt (Ansicht von oben, bewegtes Körperteil rot)
- Starke Blutung und Druckverband
- Ersticken (Erwachsene, Kind, Säugling)
- Herzinfarkt, Schlaganfall (BE-FAST), schwere Allergie, Schock
- Lage-Check und Notruf-Schema mit Standortanzeige (per GPS auch offline möglich; in Gebäuden oder ohne Netz kann sie ungenau sein oder ausfallen)
- Fester Button „112 anrufen“ oben auf jeder Seite
- Schritte lassen sich antippen und abhaken

## Auf dem Handy installieren

1. Seite im Browser öffnen.
2. iPhone (Safari): Teilen → „Zum Home-Bildschirm“. Android (Chrome): Menü → „App installieren“.
3. Danach startet Stabil+ wie eine App und funktioniert offline.

## Veröffentlichen (GitHub Pages)

1. Alle Dateien im Hauptverzeichnis des Repositorys ablegen.
2. Settings → Pages → Branch `main`, Ordner `/ (root)` → Save.
3. Nach einer Änderung den Cache-Namen in `sw.js` hochzählen (aktuell `stabilplus-v4`, nächste Änderung `stabilplus-v5`). Die Seite selbst lädt der Service Worker bei Internet immer frisch, die übrigen Dateien nur nach dem Hochzählen.

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | App (Inhalte, Layout, Logik) |
| `manifest.webmanifest` | Name und Icon für die Installation |
| `sw.js` | Service Worker für den Offline-Betrieb |
| `icon.svg` | App-Icon |
| `icon-180.png`, `icon-192.png`, `icon-512.png` | App-Icon als PNG für iPhone-Homescreen und Android-Installation |

Die Protokolle stehen als Daten (`const P`) am Anfang des Skripts in `index.html` und lassen sich dort direkt bearbeiten. Die Bilder der Seitenlage erzeugt `FIG` direkt darunter, Tempo und Beatmungspause der Reanimation stehen in `BPM` und `BREATH`.

## Datenschutz

- Beim Öffnen spricht die App keinen fremden Server an: keine Web-Schriften, keine externen Bibliotheken, keine Analyse, keine Cookies (geprüft am 16.12.2026 in Chromium).
- Häkchen und Standort werden weder gespeichert noch versendet.
- Den Standort ermittelt das Gerät erst nach Antippen von „Meinen Standort anzeigen“ und nach Erlaubnis. Je nach Gerät und Browser kann dessen Ortungsdienst (z. B. von Apple oder Google) dabei Daten über das Internet abfragen.
- Der Hoster GitHub Pages sieht beim Laden technisch bedingt die IP-Adresse.

Derselbe Hinweis steht in der App unten unter „Datenschutz“.

## Offene Punkte

- Inhalte mit den ERC-Leitlinien 2025 abgleichen (u. a. Technik der Herzdruckmassage beim Säugling).
- Seitenlage-Text und -Bilder wurden neu erstellt und sind nicht fachlich geprüft.
- Bilder der Seitenlage durch eigene Fotos ersetzen (gleiche Perspektive, Einverständnis der abgebildeten Person).

## Quellen und Hinweis

Eigene Kurzfassung nach DGUV Information 204-008 „Handbuch zur Ersten Hilfe in Bildungs- und Betreuungseinrichtungen für Kinder“ (03/2023) und den ERC-Leitlinien 2021.

Stabil+ ist eine Gedächtnisstütze und ersetzt keinen Erste-Hilfe-Kurs. Alle Angaben ohne Gewähr. Die Inhalte wurden nicht von medizinischem Fachpersonal geprüft: Werte vor dem Einsatz mit den aktuellen Leitlinien (ERC/GRC) abgleichen.
