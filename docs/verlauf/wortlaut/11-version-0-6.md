# 11 – Version 0.6: eco Hilfe mit Spartipps und Quiz (Wortlaut)

Datum: 10.12.2026

---

## Prompt 32

> Ja, Schritt 5

### Antwort (gekürzt)

Claude hat einen Vorschlag für die eco Hilfe gemacht – kein allgemeiner Text, sondern passend zu den eigenen Geräten und mit echten Zahlen:

1. **Tipps zu deinen Geräten** mit ausgerechneter Einsparung (z. B. Wasserkocher: nur so viel Wasser wie nötig → ca. 6 € im Jahr)
2. **Wochenvergleich** aus dem Verlauf („8 % weniger als letzte Woche 🌱“)
3. **Zum Vergleich:** Verbrauch umgerechnet in Handy-Ladungen, Stunden Fernsehen, km mit dem E-Auto
4. **Allgemeine Tipps** (Standby, LED, Energielabel)

Fragen: 1. Eigene Spartipps? 2. Passen die Vergleiche? 3. Sollen Tipps etwas in der App ändern? 4. Ein kleines Quiz?

---

## Prompt 33

> 1. keine eigenen spartipps. da darfst du kreativ sein
> 2. punkt 3 passt
> 3. nein Eco Hilfe soll nur tipps anzeigen
> 4. quiz klingt gut

### Antwort

Claude hat die eco Hilfe gebaut:

- **7 Spartipps** (einer pro Gerätekategorie). Es erscheinen die Tipps zu den Geräten, die laufen oder diese Woche im Verlauf sind. Die Einsparung pro Jahr wird mit der Watt-Zahl des eigenen Geräts und dem eigenen Strompreis ausgerechnet
- **Wochenvergleich:** diese Woche (inkl. der Berechnungen) gegen den gleichen Zeitraum letzte Woche, in Prozent
- **Zum Vergleich:** Handy-Ladungen, Stunden Fernsehen, km mit dem E-Auto
- **4 allgemeine Tipps**
- **Strom-Quiz** mit 5 Fragen („Was verbraucht mehr?“, „Was kostet das?“, „Wie lange mit 1 kWh?“). Nach jeder Antwort sieht man die Rechnung. Die richtigen Antworten werden mit den aktuellen Watt-Zahlen ausgerechnet
- Alle Annahmen und Rechenwege stehen in [docs/eco-tipps.md](../../eco-tipps.md)

**Beim Testen gefunden und behoben:**
- Direkt nach „berechnen“ zeigte der Wochenvergleich 0 kWh, weil nur „bis jetzt“ gezählt wurde. Jetzt zählt die berechnete Zeit mit – so passt der Wert zum Diagramm
- Ohne Daten aus der letzten Woche stand „ungefähr gleich viel“ – jetzt wird dann nicht bewertet

**Nachgerechnet:** Wasserkocher Bosch 2.400 W × 6 min × 365 = 87,6 kWh = 33,29 € ✔️ · Mikrowelle 63,87 kWh = 24,27 € ✔️ · 12,7 kWh ÷ 0,015 = 847 Handy-Ladungen ✔️ · Quiz: alle 5 richtigen Antworten passen zur Rechnung ✔️

### Screenshots

<img src="../../screenshots/2026-12-10-v0.6-1-iphone-eco-tipps.png" width="200">
<img src="../../screenshots/2026-12-10-v0.6-2-iphone-eco-woche-vergleich.png" width="200">
<img src="../../screenshots/2026-12-10-v0.6-3-iphone-eco-allgemein-quiz.png" width="200">
<img src="../../screenshots/2026-12-10-v0.6-4-iphone-quiz-frage.png" width="200">
<img src="../../screenshots/2026-12-10-v0.6-5-iphone-quiz-antwort.png" width="200">
<img src="../../screenshots/2026-12-10-v0.6-6-iphone-quiz-ergebnis.png" width="200">
<img src="../../screenshots/2026-12-10-v0.6-8-iphone-eco-arabisch.png" width="200">
<img src="../../screenshots/2026-12-10-v0.6-9-iphone-eco-dunkel-englisch.png" width="200">
<img src="../../screenshots/2026-12-10-v0.6-7-ipad-eco.png" width="420">
