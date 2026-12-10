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

**Welche Tipps erscheinen?** Die zu den Geräten, die gerade laufen oder diese Woche im Verlauf vorkommen.
Pro Kategorie zählt das Gerät mit der höchsten Leistung. Gibt es keine, erscheinen alle 7 Tipps mit
„andere Marke“ (Durchschnitt).

## Wochenvergleich

Diese Woche ab Montag 0:00 bis zum Ende deiner letzten Berechnung (mindestens bis jetzt), verglichen mit
genau dem gleichen Zeitraum eine Woche vorher. Unter 3 % Unterschied gilt als „ungefähr gleich“.
Gibt es letzte Woche keine Daten, wird nicht bewertet.

## Zum Vergleich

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
