# 41 – Neue Geräte: Lampe, Kühlschrank, Waschmaschine, Trockner (Wortlaut)

Datum: 13.12.2026

---

## Prompt 135

> Ok merge das jetzt bitte auf main

### Antwort

main lag direkt hinter weiterentwicklung. Deshalb ging es als Fast-Forward ohne Konflikte, mit 26 Commits. Die Hauptversion unter /stromi/ ist neu veröffentlicht, alle 6 Themes laufen dort fehlerfrei.

---

## Prompt 136

> gib nochmal die hinterlegte geräteliste aus

### Antwort

Die Liste aus `src/geraete.js`: 7 Kategorien mit je 5 Marken und je einem Eintrag „andere Marke“, zusammen 42 Geräte (siehe [Geräteliste](../../geraeteliste.md)).

---

## Prompt 137

> also die neue noch nicht hinzugefügte

### Antwort

Eine fertige Liste gab es noch nicht, nur Richtwerte aus der ersten Recherche: LED-Lampe 6–7 W, Kühlschrank ca. 104–119 kWh im Jahr, Waschmaschine (Eco 40-60) ca. 0,34–0,39 kWh pro Wäsche, Trockner mit Wärmepumpe ca. 1,3–2,5 kWh pro Durchgang.

---

## Prompt 138

> Such selbst welche raus

### Antwort

Je 5 Marken pro Kategorie, meist aus Herstellerdatenblättern oder dem EU-Energielabel. Weil diese Geräte nicht gleichmäßig Strom ziehen, steht in der App die mittlere Leistung (Strom pro Durchgang ÷ Laufzeit):

- 💡 **Lampe:** Philips 7 W, Osram 7 W, IKEA 5 W, Paulmann 7 W, Müller-Licht 9 W
- 🧊 **Kühlschrank:** Bosch 18 W, Liebherr 23 W, Samsung 15 W, AEG 20 W, Beko 19 W
- 🫧 **Waschmaschine (Eco 40-60):** Bosch 120 W, Miele 130 W, Samsung 115 W, AEG 105 W, LG 130 W
- 🌀 **Trockner:** Bosch 490 W, Miele 650 W, Samsung 420 W, AEG 500 W, Beko 500 W

Alle Werte mit Geräten und Quellen stehen in der [Geräteliste](../../geraeteliste.md).

---

## Prompt 139

> Passt, baus ein

### Antwort

Eingebaut. Die App hat jetzt 11 Kategorien und 66 Geräte. Die neuen Geräte stehen auch bei allen, die die App schon benutzen, automatisch in der Liste. Die Beispieldaten im Verlauf enthalten jetzt auch die neuen Geräte, zum Beispiel einen Kühlschrank, der den ganzen Tag läuft.
Für die neuen Kategorien gibt es noch keine eigenen Spartipps in der eco Hilfe.

<img src="../../screenshots/2026-12-13-v0.29-3-neue-geraete.png" width="700">
