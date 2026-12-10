# 10 – Version 0.5: Verlauf mit Säulendiagramm (Wortlaut)

Datum: 10.12.2026

---

## Prompt 30

> Ja, Schritt 4

### Antwort (gekürzt)

Claude hat die Skizze 2 noch einmal beschrieben (Umschalter Tag/Woche, farbige Säulen mit kWh, Zeitraum in Blau, Legende mit 5 Farben) und Fragen zum Abstimmen gestellt:

1. **Wann landet etwas im Verlauf?** Vorschlag: ein eigener Knopf „In Verlauf speichern“; über Mitternacht wird auf beide Tage aufgeteilt
2. **Farben der Säulen:** eigene kWh-Grenzen pro Tag (sparsam < 1, normal 1–3, mittel 3–5, hoch 5–8, zu hoch ≥ 8 kWh), Woche × 7. Hinweis: Die Zahlen auf der Skizze (2241 kWh pro Tag) wären unrealistisch hoch
3. **Wochenverbrauch:** die letzten 6 Kalenderwochen
4. **Zurückblättern** mit ‹ ›
5. **Unter dem Diagramm:** Summe in kWh und €; Säule antippen zeigt die Einträge, die man auch löschen kann
6. **Beispieldaten** für Screenshots und Präsentation
7. **iPad/Monitor:** Diagramm groß, Details daneben

---

## Prompt 31

> im verlauf wenn man auf berechnen drückt
>
> die zahlen auf der skizze sind egal, die berechneten werte müssen passen
>
> punkt 6 ist gut
> passt soweit sonst

### Antwort

Claude hat den Verlauf gebaut:

**Speichern beim „berechnen“**
- Jedes „berechnen“ speichert automatisch einen Eintrag („✓ Im Verlauf gespeichert“)
- Tippt man nochmal auf „berechnen“, ersetzt die neue Rechnung den noch laufenden Rest der alten. Der Teil bis jetzt bleibt erhalten, nichts wird doppelt gezählt
- Läuft etwas über Mitternacht, wird der Verbrauch auf beide Tage aufgeteilt

**Diagramm (wie Skizze 2)**
- Umschalter Tagesverbrauch / Wochenverbrauch
- Farbige Säulen mit kWh darüber, Wochentage bzw. Kalenderwochen darunter
- Zeitraum in Blau mit ‹ › zum Blättern, darunter die Summe in kWh und €
- Legende „Bedeutung der Farben“ mit den kWh-Grenzen
- Säule antippen zeigt darunter alle Einträge des Tages bzw. der Woche (Uhrzeit, Geräte, kWh, €), mit ✕ zum Löschen

**Einstellungen → Verlauf:** Beispieldaten laden/entfernen (die letzten 6 Wochen), ganzen Verlauf löschen

**Geprüft, dass die Werte passen:**

| Test | Ergebnis | im Diagramm |
|---|---|---|
| Mikrowelle Bosch 1.250 W, 89 min | 1,85 kWh · 0,70 € | Do 1,85 kWh · 0,70 € ✔️ |
| 3× „berechnen“ hintereinander | – | 1 Eintrag ✔️ |
| Gleiches Gerät 21:57 bis 01:00 (183 min) | 3,79 kWh | Do 2,54 + Fr 1,25 = 3,79 kWh ✔️ |
| Nach 60 min iPhone dazu, neu berechnen | 3,84 kWh | alter Eintrag auf 60 min gekürzt (1,25 kWh) + neuer Eintrag ✔️ |
| Fernseher Samsung + Airfryer Philips, 60 min | 2,08 kWh · 0,79 € | 2,08 kWh · 0,79 € ✔️ |
| Summe der 7 Tage letzte Woche | 10,20 kWh | Säule KW 49: 10,2 kWh ✔️ |

Außerdem: Der „Löschen“-Knopf war versehentlich orange statt rot – korrigiert. Auf Arabisch läuft das Diagramm von rechts nach links.

### Screenshots

<img src="../../screenshots/2026-12-10-v0.5-1-iphone-tag.png" width="200">
<img src="../../screenshots/2026-12-10-v0.5-2-iphone-woche.png" width="200">
<img src="../../screenshots/2026-12-10-v0.5-3-iphone-letzte-woche-montag.png" width="200">
<img src="../../screenshots/2026-12-10-v0.5-4-iphone-einstellungen-verlauf.png" width="200">
<img src="../../screenshots/2026-12-10-v0.5-7-iphone-arabisch.png" width="200">
<img src="../../screenshots/2026-12-10-v0.5-5-ipad-quer.png" width="420">
<img src="../../screenshots/2026-12-10-v0.5-6-monitor-dunkel.png" width="420">
