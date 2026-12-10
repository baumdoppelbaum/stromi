# 09 – Version 0.4: Echte Geräteliste und Breitbild-Ansicht (Wortlaut)

Datum: 10.12.2026

---

## Prompt 28

> *[3 Screenshots unserer Geräte-Tabelle]* hab doch nur screenshots. bei den watt ranges kannst du den mittelwert nehmen oder ein von dir realistisch eingeschätzten wert.
>
> bitte schreib rein welche werte du für welches gerät übernimmst

<img src="../../geraeteliste/tabelle-1.png" width="200"> <img src="../../geraeteliste/tabelle-2.png" width="200"> <img src="../../geraeteliste/tabelle-3.png" width="200">

### Antwort (gekürzt)

Claude hat alle Werte aus den Screenshots abgelesen und einen Vorschlag zum Absegnen gemacht, mit Tabellen pro Kategorie (die fertige Tabelle steht in [docs/geraeteliste.md](../../geraeteliste.md)):

- **Fernseher, Wasserkocher, Staubsauger, Airfryer:** Werte direkt übernommen
- **Handy:** Die Tabelle nennt die *maximale* Ladeleistung, die nur in den ersten Minuten erreicht wird. Mit dem Maximalwert käme das 3- bis 4-fache des echten Verbrauchs heraus. Vorschlag: realistische Werte (z. B. iPhone 15 W statt 25 W)
- **Mikrowelle:** die Spalte „Watt“ (aus der Steckdose) nehmen, nicht die Garleistung. Der Unterschied ist ein guter Lerneffekt
- **Vapes:** Bereiche als Mittelwert (Vaporesso 8 W, GeekVape 12 W)
- **Schreibweisen:** Russel → Russell Hobbs, Greek Vape → GeekVape; LG hieß früher „Lucky-Goldstar“
- **Anzeige:** gruppiert nach Kategorie, z. B. „Fernseher · Samsung“, die Suche findet Kategorie und Marke

Offene Fragen: 1. Handy Mittelwert oder Schätzung? 2. Alte Platzhalter-Geräte löschen? 3. Pro Kategorie „andere Marke“ mit Durchschnitt? 4. Tabelle als `docs/geraeteliste.md` ins Repo?

---

## Prompt 29

> das sieht super aus.
>
> bau auch gleich noch eine widescreen ansicht für Monitore und iPads

### Antwort

Claude hat die vier Fragen nach seinen Vorschlägen umgesetzt (realistische Handy-Werte, Platzhalter weg, „andere Marke“ dazu, Tabelle im Repo) und gebaut:

**Geräteliste**
- 7 Kategorien mit je 5 Marken + „andere Marke“ (Durchschnitt) = 42 Geräte
- In der ＋-Auswahl und in den Einstellungen nach Kategorien gruppiert, eigene Geräte unter „⭐ Eigene Geräte“
- Die Suche findet Kategorie *und* Marke („samsung“ findet Fernseher, Handy und Mikrowelle)
- Kategorienamen in allen 16 Sprachen, Markennamen bleiben gleich
- `docs/geraeteliste.md`: alle Werte mit Quelle und Begründung, dazu eure Original-Tabelle

**Breitbild-Ansicht (ab 740 px Breite, also jedes iPad und jeder Monitor)**
- Zwei Spalten: links Suche, laufende Geräte und eco Hilfe, rechts der Tacho mit Ergebnis
- Der Tacho bleibt beim Scrollen stehen und ist größer
- Fenster (Einstellungen usw.) erscheinen in der Mitte statt unten

**Getestet:** Wasserkocher Russell Hobbs (2.400 W) + Fernseher Samsung (79 W) + Aquarium (45 W) = 2.524 W ✔️. Gespeicherte Geräte aus der alten Version verschwinden sauber, eigene Geräte bleiben erhalten ✔️.

### Screenshots

<img src="../../screenshots/2026-12-10-v0.4-1-iphone-start.png" width="180">
<img src="../../screenshots/2026-12-10-v0.4-2-iphone-auswahl-kategorien.png" width="180">
<img src="../../screenshots/2026-12-10-v0.4-3-iphone-einstellungen-geraete.png" width="180">
<img src="../../screenshots/2026-12-10-v0.4-4-ipad-hochkant.png" width="260">
<img src="../../screenshots/2026-12-10-v0.4-5-ipad-quer.png" width="400">
<img src="../../screenshots/2026-12-10-v0.4-6-monitor-hell.png" width="400">
<img src="../../screenshots/2026-12-10-v0.4-7-monitor-dunkel.png" width="400">
