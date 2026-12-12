# 22 – iPad und Monitor: alles untereinander (Wortlaut)

Datum: 12.12.2026

---

## Prompt 58

> mir gings eher darum dass ich nicht mehr die kacheln rechts und links haben will sondern alles übereinander

### Antwort

Claude hat die zwei Spalten auf iPad und Monitor entfernt. Jetzt steht auf allen Geräten alles untereinander wie am Handy, in einer Spalte in der Mitte (höchstens 760 px breit). Das betrifft nur die Test-Version unter `/stromi/v2/`.

- Der Tacho richtet seine Größe nach der Bildschirmhöhe. Damit füllt die Spalte den Bildschirm von oben bis unten, ohne dass man scrollen muss.
- Um Platz zu sparen, stehen auf großen Bildschirmen der Umschalter „bis Uhrzeit / Dauer“ und die Zeit-Eingabe nebeneinander.
- Ist der Bildschirm niedrig (z. B. iPad quer), steht die Stufe („zu hoher Verbrauch“) unter dem Bogen statt darin.
- Getestet: iPhone, iPad hoch und quer, Full-HD-Monitor. Alles passt ohne Scrollen, es gibt keine Fehler. Nur auf dem kleinen iPhone SE muss man weiterhin etwas scrollen.

<img src="../../screenshots/2026-12-12-v0.10-7-ipad-hochkant.png" width="260"> <img src="../../screenshots/2026-12-12-v0.10-8-ipad-quer.png" width="380">

<img src="../../screenshots/2026-12-12-v0.10-9-monitor.png" width="640">
