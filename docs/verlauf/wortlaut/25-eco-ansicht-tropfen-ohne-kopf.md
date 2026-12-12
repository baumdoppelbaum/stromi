# 25 – eco als Ansicht, Tropfen-Animation, kein Kopf mehr (Wortlaut)

Datum: 12.12.2026

---

## Prompt 61

> * der 3er switch soll auch auf eco zu sehen sein. der button soll auch rüberwechseln.
> * bau eine animation auf allen switchen ein. der button soll zu tropfenartig nach rechts bzw links sliden. soll bissl liquid wirken.
> * Appnamen, datum entfernen. Einstellungsbutton unten rechts neben den 3er switch platzieren so dann die app hochrutschen kann

### Antwort

Claude hat alle drei Punkte in der Test-Version (`/stromi/v2/`) umgesetzt.

**eco als eigene Ansicht**
- Die eco Hilfe ist kein Fenster mehr, sondern eine eigene Seite wie „Jetzt“ und „Verlauf“.
- Die Leiste unten bleibt dabei sichtbar, und der aktive Knopf wechselt auf „eco“.

**Tropfen-Animation**
- Alle Umschalter haben jetzt einen „Tropfen“ hinter dem aktiven Knopf: die Leiste unten, „bis Uhrzeit / Dauer“, „Tagesverbrauch / Wochenverbrauch“ und „Diese Woche / 4 Wochen / Alles“ in der eco Hilfe.
- Beim Wechsel zieht sich der Tropfen in Bewegungsrichtung lang und wird dabei etwas flacher. Dann gleitet er rüber und federt am Ziel kurz nach. Das dauert gut eine halbe Sekunde.
- Wer in den iPhone-Einstellungen „Bewegung reduzieren“ eingeschaltet hat, sieht keine Animation.
- Der Code steckt in der neuen Datei `src/tropfen.js`.

**Kein Kopf mehr**
- Der App-Name „Stromi“ und das Datum oben sind weg. Für Screenreader bleibt der Name unsichtbar erhalten.
- Das Zahnrad (Einstellungen) sitzt jetzt unten rechts neben der Leiste.
- Dadurch rutscht alles nach oben, und der Tacho wird etwas größer.
- Damit die Leiste samt Zahnrad auf das iPhone passt, zeigt am Handy nur der aktive Knopf seinen Namen. Die anderen zeigen nur ihr Symbol, so wird nichts mehr abgeschnitten.

Getestet wurden iPhone hell und dunkel, iPhone in Französisch, iPad hoch und quer und ein Monitor, ohne Fehler. Die Hauptansicht passt überall ohne Scrollen, nur auf dem kleinen iPhone SE nicht. Die Bewegung des Tropfens wurde Bild für Bild nachgemessen.

<img src="../../screenshots/2026-12-12-v0.13-1-iphone-start-hell.png" width="200"> <img src="../../screenshots/2026-12-12-v0.13-2-iphone-verlauf-hell.png" width="200"> <img src="../../screenshots/2026-12-12-v0.13-3-iphone-eco-dunkel.png" width="200">

<img src="../../screenshots/2026-12-12-v0.13-6-monitor.png" width="640">
