# 13 – Version 0.7: Auswertung aus deinen Daten und Zeiteingabe als Dauer (Wortlaut)

Datum: 10.12.2026

---

## Prompt 36

> ist es möglich in der webapp die eco hilfe anhand der gespeicherten und berechneten daten zu generieren?

### Antwort (gekürzt)

Ja, teilweise passiert das schon: Welche Tipps erscheinen, die Einsparungen und der Wochenvergleich kommen aus den eigenen Daten. Die Tipp-Texte sind aber fest. Zwei Möglichkeiten:

1. **Mehr Auswertung der gespeicherten Daten (ohne KI):** größte Stromfresser, wie oft und wie lange Geräte laufen, Trend, Wochentag, Tipps nach größter Ersparnis sortiert. Läuft komplett auf dem Gerät, offline, in allen 16 Sprachen
2. **Echte KI-Texte:** bräuchte einen KI-Dienst mit API-Schlüssel. Auf GitHub Pages wäre der Schlüssel für alle sichtbar, sicher ginge es nur mit eigenem Server. Außerdem würden Verbrauchsdaten verschickt und es kostet Geld

Vorschlag: Möglichkeit 1.

---

## Prompt 37

> lokal auf dem gerät bitte

### Antwort (gekürzt)

Vorschlag „Deine Auswertung“ (letzte 4 Wochen): 1. größte Stromfresser, 2. wie oft/wie lange, 3. Spartipps nach echter Nutzung und nach Ersparnis sortiert, 4. Trend, 5. wann am meisten verbraucht wird, 6. Auffälligkeiten. Bei zu wenig Daten ein Hinweis.

Fragen: 1. Zeitraum fest oder umschaltbar? 2. Tageszeit und Auffälligkeiten dabei? 3. Text oder kleine Balken? 4. Fehlt etwas?

---

## Prompt 38

> 1. umschalten
> 2. kann mit rein
> 3. kleine Balken
> 4. ne mach mal so.
>
> bau außerdem noch ein dass man beim berechnen angeben kann bis wann die geräte laufen oder wie lang die geräte laufen

### Rückfrage von Claude

> Heute gibt es beim Berechnen eine Uhrzeit „bis“, die für alle laufenden Geräte gemeinsam gilt. Wie soll die neue Eingabe „bis wann / wie lange“ funktionieren? – Pro Gerät / Gemeinsam für alle

**Antwort:** Gemeinsam für alle

### Antwort

Claude hat Version 0.7 gebaut:

**Deine Auswertung** (oben im eco-Fenster, umschaltbar: diese Woche / 4 Wochen / alles)
- Zeitraum mit Gesamtverbrauch und Kosten
- **Größte Stromfresser** mit kleinen Balken: Anteil, kWh, €, wie oft genutzt, wie lange im Schnitt, wie oft pro Woche
- **Wann du am meisten verbrauchst:** Wochentag und Tageszeit
- **Auffällig:** Einsätze, die mindestens 3× so lange liefen wie sonst
- **Trend:** die letzten 4 Wochen als Balken, Hinweis wenn es 2 Wochen hintereinander weniger oder mehr wird
- **Spartipps** rechnen jetzt mit der echten Nutzung (z. B. „Du kochst ca. 2,8× pro Woche Wasser …“) und sind nach der größten Ersparnis sortiert
- Weniger als 3 Tage Daten → Hinweis statt Auswertung
- Alles wird auf dem Gerät gerechnet, nichts wird verschickt

**Zeiteingabe beim Berechnen:** Umschalter „bis Uhrzeit“ / „Dauer“. Bei „Dauer“ gibt man Stunden und Minuten ein, daneben steht, bis wann die Geräte dann laufen. Die Auswahl wird gespeichert.

**Nachgerechnet:** Dauer 1 h 30 min mit Wasserkocher Bosch + Fernseher Samsung = 2.479 W × 90 min = 3,7185 kWh → 3,72 kWh / 1,41 € ✔️ · Stromfresser, Anteile, Anzahl und Durchschnittsdauer mit einer unabhängigen Rechnung verglichen ✔️ · Spartipps mit echter Nutzung (Airfryer 154,7 kWh, Mikrowelle 50,05 kWh, Wasserkocher 8,58 kWh, Vape 0,876 kWh) ✔️ · Trend-Balken KW 50 = Wochenvergleich ✔️

Die Rechenwege stehen in [docs/eco-tipps.md](../../eco-tipps.md).

### Screenshots

<img src="../../screenshots/2026-12-10-v0.7-1-iphone-dauer-eingabe.png" width="200">
<img src="../../screenshots/2026-12-10-v0.7-2-iphone-auswertung.png" width="200">
<img src="../../screenshots/2026-12-10-v0.7-3-iphone-wann-auffaellig.png" width="200">
<img src="../../screenshots/2026-12-10-v0.7-4-iphone-trend.png" width="200">
<img src="../../screenshots/2026-12-10-v0.7-5-iphone-tipps-echte-nutzung.png" width="200">
<img src="../../screenshots/2026-12-10-v0.7-6-iphone-auswertung-diese-woche.png" width="200">
<img src="../../screenshots/2026-12-10-v0.7-8-iphone-auswertung-arabisch.png" width="200">
<img src="../../screenshots/2026-12-10-v0.7-9-iphone-auswertung-dunkel-englisch.png" width="200">
<img src="../../screenshots/2026-12-10-v0.7-7-ipad-auswertung.png" width="420">
