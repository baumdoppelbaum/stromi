# 04 – Version 0.1: erster Rechner (Wortlaut)

Datum: 10.12.2026

---

## Prompt 15

> geräte haben wir schon einige vorbereitet da kriegst ne word datei nachher
> leg mal erst mit 5 dummy geräten los

*[Claude hat das Projekt mit Vite und PWA-Plugin angelegt, Gerätelisten-, Rechen- und Anzeige-Code geschrieben, App-Icons erzeugt, den GitHub-Pages-Workflow angelegt, gebaut und im Browser getestet.]*

## Prompt 16 (während der Arbeit)

> mach bitte immer wieder nach zwischenständen screenshots der app und leg die im repo mit ab

*[Claude hat sich das gemerkt, ein Screenshot-Skript geschrieben und die ersten drei Screenshots in `docs/screenshots/` abgelegt.]*

### Antwort

Die erste Version von Stromi ist fertig und läuft lokal. Committet ist noch nichts, weil mir Name und E-Mail für Git fehlen.

**Was funktioniert:**
- 5 Platzhalter-Geräte in `src/geraete.js`: Fernseher, Laptop, Wasserkocher, Föhn, Spielkonsole
- Dauer in Stunden und Minuten eingeben, Vorschau der Kosten vor dem Hinzufügen
- Strompreis einstellbar, Standard 0,38 €/kWh
- Liste mit Löschen-Knopf und Gesamtsumme
- Daten bleiben gespeichert, App läuft auch offline
- iOS-Look mit hellem und dunklem Modus, App-Icon mit Blitz

**Getestet:** 3 h Spielkonsole, 6 min Wasserkocher und 2,5 h Fernseher → 0,9 kWh und 0,34 €.

**Screenshots:** Ab jetzt nach jedem Zwischenstand in `docs/screenshots/`.

**Bevor ich pushen kann:** Name und E-Mail, Pages auf „GitHub Actions“ stellen, im Token **Workflows: Read and write** ergänzen.

### Screenshots

<img src="../../screenshots/2026-12-10-v0.1-mit-eintraegen-hell.png" width="260">
