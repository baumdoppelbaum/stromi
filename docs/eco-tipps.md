# eco Hilfe – Annahmen und Rechenwege

Die Spartipps wurden von Claude (KI) geschrieben. Die Einsparungen rechnet die App mit der Watt-Zahl
**deines** Geräts und **deinem** Strompreis aus (Code: [`src/eco.js`](../src/eco.js)).

Grundformel wie überall in Stromi: `kWh = Watt × Minuten ÷ 60 ÷ 1000`, `€ = kWh × Strompreis`

## Spartipps je Gerät

| Gerät | Tipp | Annahme für die Einsparung | Beispiel (0,38 €/kWh) |
|---|---|---|---|
| 🫖 Wasserkocher | nur so viel Wasser kochen wie nötig | 4× am Tag je 1,5 min kürzer | Bosch 2.400 W: 2.400 × 6 ÷ 60 ÷ 1000 × 365 = **87,6 kWh = 33,29 €/Jahr** |
| 📺 Fernseher | ganz ausschalten, Helligkeit runter | 1 Stunde weniger pro Tag | Samsung 79 W: 79 × 60 ÷ 60 ÷ 1000 × 365 = **28,84 kWh = 10,96 €/Jahr** |
| 📱 Handy | Ladegerät ausstecken, wenn voll | Ladegerät zieht im Leerlauf ca. 0,3 W, 20 h am Tag ausgesteckt | 0,3 × 1200 ÷ 60 ÷ 1000 × 365 = **2,19 kWh = 0,83 €/Jahr** |
| 🍲 Mikrowelle | kleine Portionen in der Mikrowelle statt auf dem Herd | 1× am Tag 3 min Mikrowelle statt 10 min Herdplatte (1.500 W) | Panasonic 1.500 W: (1.500 × 10 − 1.500 × 3) ÷ 60 ÷ 1000 × 365 = **63,87 kWh = 24,27 €/Jahr** |
| 🧹 Staubsauger | Beutel/Filter wechseln → schneller fertig | 10 min weniger pro Woche | Miele 890 W: 890 × 10 ÷ 60 ÷ 1000 × 52 = **7,71 kWh = 2,93 €/Jahr** |
| 💨 Vape | nicht ewig am Ladekabel lassen (und am besten gar nicht dampfen) | 1 Stunde weniger laden pro Tag | Elf Bar 5 W: 5 × 60 ÷ 60 ÷ 1000 × 365 = **1,83 kWh = 0,69 €/Jahr** |
| 🍟 Airfryer | Airfryer statt Backofen für kleine Portionen | 3× pro Woche 20 min Airfryer statt 30 min Backofen (3.000 W, mit Vorheizen) | Ninja 2.400 W: (3.000 × 30 − 2.400 × 20) ÷ 60 ÷ 1000 × 156 = **109,2 kWh = 41,50 €/Jahr** |
| 💡 Lampe (ab v0.30) | Licht aus, wenn man den Raum verlässt | 2 Stunden weniger Licht pro Tag | andere Marke 7 W: 7 × 120 ÷ 60 ÷ 1000 × 365 = **5,11 kWh = 1,94 €/Jahr** |
| 🧊 Kühlschrank (ab v0.30) | 7 °C statt 5 °C, Tür nicht lange offen, nichts Warmes hinein | jedes Grad kälter ca. 6 % mehr Strom → 2 Grad wärmer = 12 % weniger | andere Marke 19 W: 19 × 8.760 ÷ 1000 × 0,12 = **19,97 kWh = 7,59 €/Jahr** |
| 🫧 Waschmaschine (ab v0.30) | Programm Eco 40-60 nehmen | 3× pro Woche Eco 40-60 (W × 3:40 h) statt normal 60 °C (ca. 1 kWh) | andere Marke 120 W: (1 − 120 × 220 ÷ 60 ÷ 1000) × 156 = **87,36 kWh = 33,20 €/Jahr** |
| 🌀 Trockner (ab v0.30) | bei gutem Wetter auf die Leine, vorher hoch schleudern | 1× pro Woche Leine statt 3 h Trockner | andere Marke 512 W: 512 × 180 ÷ 60 ÷ 1000 × 52 = **79,87 kWh = 30,35 €/Jahr** |

**Welche Tipps erscheinen?** Die zu den Geräten, die gerade laufen oder im gewählten Zeitraum im Verlauf
vorkommen. Pro Kategorie zählt das Gerät mit der höchsten Leistung. Gibt es keine, erscheinen alle 11 Tipps mit
„andere Marke“ (Durchschnitt). Die Tipps sind nach der größten Einsparung sortiert.

### Mit deiner echten Nutzung (ab v0.7)

Gibt es im gewählten Zeitraum Verlaufsdaten für die Kategorie, rechnet der Tipp mit **deiner** Nutzung statt mit
der festen Annahme oben. `mal pro Woche = Anzahl ÷ Tage × 7`, `Minuten pro Tag = Laufzeit ÷ Tage`.

| Gerät | Rechnung mit echter Nutzung | Beispiel |
|---|---|---|
| 🫖 Wasserkocher | jedes Mal 1,5 min kürzer: W × 1,5 min × mal/Woche × 52 | 2.400 W, 2,75×/Woche: 0,06 kWh × 2,75 × 52 = **8,58 kWh** |
| 📺 Fernseher | halb so lange, höchstens 1 h weniger am Tag: W × weniger × 365 | 79 W, 2 h 15 min/Tag → 1 h weniger: **28,84 kWh** |
| 🍲 Mikrowelle | was du schon sparst: (1.500 W × 10 min − W × 3 min) × mal/Woche × 52 | 1.500 W, 5,5×/Woche: 0,175 kWh × 5,5 × 52 = **50,05 kWh** |
| 🧹 Staubsauger | halb so lange, höchstens 10 min weniger pro Woche: W × weniger × 52 | 890 W, 2 h 25 min/Woche → 10 min: **7,71 kWh** |
| 💨 Vape | halb so lange, höchstens 1 h weniger am Tag: W × weniger × 365 | 12 W, 24 min/Tag → 12 min: **0,876 kWh** |
| 🍟 Airfryer | was du schon sparst: (3.000 W × 30 min − W × 20 min) × mal/Woche × 52 | 2.400 W, 4,25×/Woche: 0,7 kWh × 4,25 × 52 = **154,7 kWh** |
| 📱 Handy | bleibt bei der festen Annahme (Standby hängt nicht von der Ladezeit ab) | |
| 💡 Lampe | halb so lange, höchstens 2 h weniger am Tag: W × weniger × 365 | 9 W, 42 min/Tag → 21 min: **1,15 kWh** |
| 🫧 Waschmaschine | was du schon sparst: (1 kWh − W × 220 min) × mal/Woche × 52 | 130 W, 2,8×/Woche: 0,52 kWh × 2,8 × 52 = **74,8 kWh** |
| 🌀 Trockner | die Hälfte der Trocknerzeit auf die Leine: W × (Minuten pro Woche ÷ 2) × 52 | 650 W, 10 h/Woche → 5 h: **168,4 kWh** |
| 🧊 Kühlschrank | bleibt bei der festen Annahme (läuft sowieso rund um die Uhr) | |

**Quellen zu den neuen Tipps (ab v0.30)**
- Kühlschrank: 7 °C reichen, jedes Grad kälter braucht ca. 6 % mehr Strom ([Verbraucherzentrale](https://www.verbraucherzentrale.de/wissen/umwelt-haushalt/wohnen/kuehlen-und-gefrieren-10573), [oesterreich.gv.at](https://www.oesterreich.gv.at/themen/umwelt_und_klima/energie_und_ressourcen_sparen/2/Seite.2430120.html)).
- Waschmaschine: Ein Schnellprogramm bei 40 °C braucht ca. 0,64 kWh, Eco 40-60 ca. 0,3 kWh weniger ([Öko-Test](https://www.oekotest.de/freizeit-technik/Eco-Programm-der-Waschmaschine-Ist-das-wirklich-sparsamer_11505_1.html)). 60 °C braucht deutlich mehr als 40 °C ([Öko-Test](https://www.oekotest.de/bauen-wohnen/Waschmaschine-Diese-Tipps-sparen-Wasser-und-Strom_12928_1.html)). Daraus die vorsichtige Schätzung **ca. 1 kWh** für eine normale 60-°C-Wäsche.
- Trockner und Waschmaschine: Watt-Werte und Laufzeiten aus der [Geräteliste](geraeteliste.md).

## Deine Auswertung (ab v0.7)

Alles wird **auf dem Gerät** aus dem gespeicherten Verlauf gerechnet, nichts wird verschickt (Code: `auswertung()`
in [`src/eco.js`](../src/eco.js)).

| Teil | Wie es berechnet wird |
|---|---|
| Zeitraum | **Diese Woche:** Montag 0:00 bis Ende der letzten Berechnung · **4 Wochen:** die 28 Tage davor bis dahin · **Alles:** ab dem ersten Eintrag |
| Größte Stromfresser | kWh je Gerät im Zeitraum, Anteil am Gesamtverbrauch, die 3 größten. Balken = im Verhältnis zum größten |
| Wie oft / wie lange | Anzahl der Einträge mit diesem Gerät, durchschnittliche Laufzeit; ab 14 Tagen Zeitraum auch „× pro Woche“ |
| Wann am meisten | Jeder Eintrag wird stundenweise auf Wochentage und Tageszeiten verteilt: morgens 6–12, mittags/nachmittags 12–18, abends 18–22, nachts 22–6 Uhr |
| Auffällig | Ein Einsatz lief mindestens **3× so lange wie sonst** (Median aller Einsätze des Geräts, mind. 3 Einsätze) **und** mindestens 30 min länger. Höchstens 3, neueste zuerst |
| Trend | kWh der letzten 4 Kalenderwochen (die laufende heller). Nimmt der Verbrauch in fertigen Wochen 2× hintereinander ab oder zu, gibt es einen Hinweis |
| Zu wenig Daten | Wurde an weniger als 3 Tagen berechnet, erscheint statt der Auswertung ein Hinweis |

Die Beispieldaten enthalten absichtlich eine Auffälligkeit (Staubsauger 3 h vor 5 Tagen), damit man die Funktion sieht.

## Wochenvergleich

Unabhängig vom gewählten Zeitraum: diese Woche ab Montag 0:00 bis zum Ende deiner letzten Berechnung (mindestens bis jetzt), verglichen mit
genau dem gleichen Zeitraum eine Woche vorher. Unter 3 % Unterschied gilt als „ungefähr gleich“.
Gibt es letzte Woche keine Daten, wird nicht bewertet.

## Zum Vergleich

Gerechnet wird mit dem Verbrauch im gewählten Zeitraum.

| Vergleich | Annahme |
|---|---|
| 📱 Handy voll laden | 0,015 kWh pro Ladung (Akku ca. 12–15 Wh + Ladeverluste) |
| 📺 Stunden fernsehen | Fernseher „andere Marke“ = 68 W (Durchschnitt unserer Liste) |
| 🚗 km mit dem E-Auto | 0,18 kWh pro km (typischer Verbrauch eines Kleinwagens) |

## Quiz (5 Fragen)

Die richtigen Antworten werden mit den aktuellen Watt-Zahlen ausgerechnet. Ändert man Watt-Zahlen in den
Einstellungen, rechnet das Quiz mit.

| # | Frage | Richtige Antwort (Standardwerte) |
|---|---|---|
| 1 | Mehr Strom: 1 h Fernseher Samsung oder 5 min Wasserkocher Bosch? | Wasserkocher: 0,2 kWh statt 0,079 kWh |
| 2 | Mehr Strom: 30 min Staubsauger Miele oder 3 h Fernseher LG? | Staubsauger: 0,445 kWh statt 0,192 kWh |
| 3 | Mehr Strom: 7 × 2 h iPhone laden oder 10 min Mikrowelle Siemens? | Mikrowelle: 0,242 kWh statt 0,21 kWh |
| 4 | Was kostet 1 h Airfryer Ninja? | 2,4 kWh × 0,38 € = 0,91 € |
| 5 | Wie lange läuft der Fernseher Samsung mit 1 kWh? | 1000 Wh ÷ 79 W = 12,7 h |

Bei den Zahlenfragen sind die falschen Antworten das Zehntel und das Zehnfache der richtigen.
