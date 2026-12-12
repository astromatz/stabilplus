# Stabil+

Offline-Spickzettel für Ersthelfer. Läuft im Handy-Browser, braucht nach dem ersten Laden kein Internet und keine KI.

**Live:** https://astromatz.github.io/stabilplus/

## Inhalt

- Reanimation (Erwachsene, Kind, Säugling) mit Metronom (110/min)
- Bewusstlosigkeit und stabile Seitenlage
- Starke Blutung und Druckverband
- Ersticken (Erwachsene, Kind, Säugling)
- Herzinfarkt, Schlaganfall (BE-FAST), schwere Allergie, Schock
- Lage-Check und Notruf-Schema
- Fester Button „112 anrufen“ oben auf jeder Seite
- Schritte lassen sich antippen und abhaken

## Auf dem Handy installieren

1. Seite im Browser öffnen.
2. iPhone (Safari): Teilen → „Zum Home-Bildschirm“. Android (Chrome): Menü → „App installieren“.
3. Danach startet Stabil+ wie eine App und funktioniert offline.

## Veröffentlichen (GitHub Pages)

1. Alle Dateien im Hauptverzeichnis des Repositorys ablegen.
2. Settings → Pages → Branch `main`, Ordner `/ (root)` → Save.
3. Nach einer Änderung in `index.html` den Cache-Namen in `sw.js` hochzählen (z. B. `stabilplus-v2`), damit Geräte die neue Version laden.

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | App (Inhalte, Layout, Logik) |
| `manifest.webmanifest` | Name und Icon für die Installation |
| `sw.js` | Service Worker für den Offline-Betrieb |
| `icon.svg` | App-Icon |

Die Protokolle stehen als Daten (`const P`) am Anfang des Skripts in `index.html` und lassen sich dort direkt bearbeiten.

## Quellen und Hinweis

Eigene Kurzfassung nach DGUV Information 204-008 „Handbuch zur Ersten Hilfe in Bildungs- und Betreuungseinrichtungen für Kinder“ (03/2023) und den ERC-Leitlinien 2021.

Stabil+ ist eine Gedächtnisstütze und ersetzt keinen Erste-Hilfe-Kurs. Alle Angaben ohne Gewähr. Die Inhalte wurden nicht von medizinischem Fachpersonal geprüft: Werte vor dem Einsatz mit den aktuellen Leitlinien (ERC/GRC) abgleichen.
