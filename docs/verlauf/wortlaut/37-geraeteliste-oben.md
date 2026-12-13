# 37 – Geräteliste oben auf der Verbrauch-Seite (Wortlaut)

Datum: 13.12.2026

---

## Prompt 112

> Ich will dass auf der verbrauch seite oben die ausgewählten geräte untereinander angezeigt werden. Dabei soll das feld oben nur so groß werden dass die verbrauch berechnen kachel darunter nie so tief sinkt dass sie hinter den 3er switch rutscht. Davor soll die geräteliste in der kachel scrollbar werden

### Antwort

Vorher sah man oben nur „3 Geräte ausgewählt“. Die Liste ging erst auf, wenn man darauf getippt hat.
Jetzt stehen die ausgewählten Geräte immer untereinander in einer eigenen Kachel unter dem Knopf.
Mit jedem Gerät wird die Kachel höher und schiebt den Tacho nach unten.
Sobald die Verbrauch-Kachel kurz über dem 3er-Switch ankommt, wächst die Liste nicht mehr weiter. Ab da kann man in ihr scrollen.

---

## Prompt 113

> ausklappbar soll es immer noch bleiben wenn man auf geräte drückt. dann soll die liste nur vergrößert werden und das verbrauchs tacho überlagern. ohne draufdrücken soll die kachel pro gerät wachsen und das tacho runterschieben solange bis es über dem 3er switch ist. danach soll die kachel mit den geräte nicht mehr wachsen sondern scrollbar werden. wenn man aber auf "Geräte" drückt, soll die liste wachsen und das tacho überlagern

### Antwort

Ein Tipp auf „Geräte“ macht die Liste groß. Sie legt sich dann über den Tacho, der Tacho selbst bleibt an seinem Platz.
Ein Tipp daneben oder noch einmal auf den Knopf macht sie wieder klein.
Wird ein Gerät hinzugefügt, springt die kleine Liste zum neuesten Gerät, damit man es sofort sieht.

---

## Prompt 114

> Der geräte hibzufugen butten soll aber nur zu sehen sein wenn man auf "geräte" klickt und es ausklappt

### Antwort

Das ＋ zum Hinzufügen und die Überschrift „Laufende Geräte“ sind in der kleinen Liste jetzt ausgeblendet. Sie erscheinen erst in der aufgeklappten Liste.

---

## Prompt 115

> Die verbrauch berechnen kachel darf bisst weiter runter, dass der abstand nicht so groß ist zum 3er switch

### Antwort

Unten hielt die Seite Platz für die Leiste frei, und die Karte hatte zusätzlich einen Rand. Zusammen ergab das 38 Pixel Abstand.
Auf der Verbrauch-Seite ist dieser Platz jetzt genau so groß wie nötig. Die Kachel endet nun 12 Pixel über dem 3er-Switch.
Verlauf, eco und Einstellungen bleiben unverändert.

---

## Prompt 116

> Wenn die verbrauch kachel wegen anderer button wächst soll die geräteliste entsprechend schrumpfen dass alles auf ein screen passt

### Antwort

Die Verbrauch-Kachel wird nach „berechnen“ höher, weil dann die Kacheln für Kosten und kWh und „✓ Im Verlauf gespeichert“ dazukommen.
Um genau so viel wird jetzt die Geräteliste kleiner, sodass alles auf einen Bildschirm passt.
Mindestens 1½ Geräte bleiben sichtbar, damit man erkennt, dass die Liste weitergeht.
Auf dem Monitor wird der Tacho etwas kleiner, sobald Geräte ausgewählt sind.

---

## Prompt 117

> Auf meinem handy ist die tachoanzeige etwas klein.
> Machs bissl größer

### Antwort

Der Tacho wurde am Handy größer, zum Beispiel 274 statt 226 Pixel auf einem normalen iPhone.

---

## Prompt 118

> Noch größer

### Antwort

Der Tacho wurde noch einmal größer, auf 299 Pixel. Dafür zeigte die Liste nach „berechnen“ nur noch ein Gerät und ein Stück vom nächsten.

---

## Prompt 119

> Ok ich glaub in der demo ansicht sieht es nicht realistisch aus.
> Mach mal die 2 vergeößerungen rückgängig

### Antwort

Beide Vergrößerungen wurden zurückgenommen. Die Demo läuft in einem Rahmen, der kleiner ist als der Handybildschirm, deshalb wirkt der Tacho dort anders als in der echten App.

---

## Prompt 120

> So bauen

### Antwort

Die Geräteliste ist jetzt eingebaut, mit dem Tacho in seiner alten Größe.
**Prüfung:** Getestet auf iPhone, großem iPhone, iPad und Monitor, hell und dunkel, jeweils mit 8 Geräten.
- Die Verbrauch-Kachel bleibt immer 12 Pixel über dem 3er-Switch.
- Die Seite scrollt nicht, auch nicht nach „berechnen“.
- Die große Liste liegt über dem Tacho, ohne ihn zu verschieben.

Ausnahmen: Auf dem kleinen iPhone SE und im Querformat scrollt die Seite weiterhin ein Stück, weil dort selbst 1½ Geräte nicht mehr ganz passen.

<img src="../../screenshots/2026-12-13-v0.25-1-geraeteliste-handy.png" width="300"> <img src="../../screenshots/2026-12-13-v0.25-2-berechnet-handy.png" width="300"> <img src="../../screenshots/2026-12-13-v0.25-3-liste-ausgeklappt.png" width="300">

<img src="../../screenshots/2026-12-13-v0.25-4-monitor-dunkel.png" width="700">
