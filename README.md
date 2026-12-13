# ⚡ Stromi

Schulprojekt zum Thema **Stromverbrauch im Alltag**.
Stromi ist eine Webapp: Man wählt ein Gerät, gibt ein, wie lange es lief, und sieht sofort,
wie viel Strom das war und was es gekostet hat.

👉 **App öffnen:** https://baumdoppelbaum.github.io/stromi/

**Version 1.0** – Abgabe am 11.12.2026 (Git-Tag [`v1.0`](https://github.com/baumdoppelbaum/stromi/tree/v1.0))

<img src="docs/screenshots/2026-12-10-v0.7-1-iphone-dauer-eingabe.png" alt="Stromi auf dem iPhone" width="220"> <img src="docs/screenshots/2026-12-10-v0.5-1-iphone-tag.png" alt="Stromi Verlauf" width="220"> <img src="docs/screenshots/2026-12-10-v0.7-2-iphone-auswertung.png" alt="Stromi eco Hilfe" width="220">
<img src="docs/screenshots/2026-12-10-v0.4-6-monitor-hell.png" alt="Stromi auf dem Monitor" width="520">

## Dokumentation

| Dokument | Inhalt |
|---|---|
| [`docs/journal-kurz.md`](docs/journal-kurz.md) | Ganz kurze Fassung fürs Journal: ein Absatz und 4 Screenshots |
| [`docs/journal-zusammenfassung.md`](docs/journal-zusammenfassung.md) | Kurze Zusammenfassung der Entwicklung (fürs Journal) |
| [`docs/projektverlauf-gesamt.md`](docs/projektverlauf-gesamt.md) | Alle Anfragen und Antworten wörtlich, mit Screenshots, in einem Dokument |
| [`docs/verlauf/`](docs/verlauf/) | Derselbe Verlauf in einzelnen Schritten, wörtlich und zusammengefasst |
| [`docs/geraeteliste.md`](docs/geraeteliste.md) | Unsere Geräteliste und welche Watt-Werte wir übernommen haben |
| [`docs/eco-tipps.md`](docs/eco-tipps.md) | Annahmen und Rechenwege der eco Hilfe |
| [`docs/screenshots/`](docs/screenshots/) · [`docs/skizzen/`](docs/skizzen/) | Screenshots aller Zwischenstände und unsere Entwürfe |

## Auf dem iPhone / iPad installieren

1. Link oben in **Safari** öffnen
2. Auf **Teilen** tippen (Quadrat mit Pfeil)
3. **„Zum Home-Bildschirm“** wählen

Danach startet Stromi wie eine normale App – mit eigenem Icon und auch offline.
Neue Versionen kommen automatisch: Beim Öffnen lädt Stromi einmal kurz neu, deine Daten bleiben erhalten.

## So rechnet Stromi

```
Energie (kWh) = Leistung (W) × Zeit (h) ÷ 1000
Kosten (€)    = Energie (kWh) × Strompreis (€/kWh)
```

Beispiel: Wasserkocher mit 2000 W, 6 Minuten (= 0,1 h) bei 0,38 €/kWh
→ 2000 × 0,1 ÷ 1000 = **0,2 kWh** → 0,2 × 0,38 = **0,08 €**

Wie lange ein Gerät läuft, stellst du gleich beim Auswählen mit einem **Drehrad** ein: eine Runde sind 60 Minuten, jede Minute zählt. Tippst du ein Gerät in der Liste an, kannst du die Laufzeit ändern.

## Verlauf

Jedes „berechnen“ wird automatisch im Verlauf gespeichert („Verlauf“ in der Leiste unten). Dort zeigt ein Säulendiagramm den
Verbrauch pro Tag oder pro Woche. Die Farben bedeuten (pro Tag, bei Wochen × 7):

| Farbe | Stufe | kWh pro Tag |
|---|---|---|
| 🟦 | sparsam | unter 1 |
| 🟩 | normal | 1–3 |
| 🟨 | mittelmäßig | 3–5 |
| 🟧 | hoch | 5–8 |
| 🟥 | zu hoch | ab 8 |

## eco Hilfe

**eco** in der Leiste unten öffnet die eco Hilfe. Sie wertet deinen gespeicherten Verlauf aus – komplett auf dem Gerät, nichts wird
verschickt:

- **Deine Auswertung** (diese Woche / 4 Wochen / alles): größte Stromfresser mit Balken, wie oft und wie lange
  du sie nutzt, an welchem Wochentag und zu welcher Tageszeit du am meisten verbrauchst, Auffälligkeiten
  (z. B. ein Gerät lief viel länger als sonst)
- **Wochenvergleich und Trend** der letzten 4 Wochen
- **Spartipps nach deiner echten Nutzung**, die größte Ersparnis zuerst
- Vergleiche (Handy-Ladungen, Stunden Fernsehen, km E-Auto), allgemeine Tipps und ein **Strom-Quiz**

Annahmen und Rechenwege: [`docs/eco-tipps.md`](docs/eco-tipps.md)

<img src="docs/screenshots/2026-12-10-v0.7-2-iphone-auswertung.png" alt="Deine Auswertung" width="220"> <img src="docs/screenshots/2026-12-10-v0.7-5-iphone-tipps-echte-nutzung.png" alt="Spartipps nach echter Nutzung" width="220">

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Aufbau der Seite |
| `src/geraete.js` | Unsere Geräteliste (11 Kategorien, je 5 Marken), Werte erklärt in [`docs/geraeteliste.md`](docs/geraeteliste.md) |
| `src/rechner.js` | Rechenformeln, Verbrauchsstufen und Zahlenformat |
| `src/tacho.js` | Die bunte Tacho-Anzeige |
| `src/i18n.js` | Sprache wechseln, Texte holen, iPhone-Sprache erkennen |
| `src/sprachen/` | Alle Texte, eine Datei pro Sprache |
| `src/daten.js` | Speichern auf dem Gerät, Geräteliste und Kategorien (eigene Geräte und Kategorien, angepasste Watt, gelöschte Standardgeräte) |
| `src/verlauf.js` | Verlauf speichern, Verbrauch pro Tag/Woche ausrechnen, Beispieldaten |
| `src/verlauf-ansicht.js` | Säulendiagramm, Legende und Einträge im Verlauf |
| `src/eco.js` | eco Hilfe: Auswertung des Verlaufs, Spartipps, Einsparungen, Wochenvergleich, Trend, Quiz-Fragen |
| `src/eco-ansicht.js` | eco Hilfe und Quiz anzeigen |
| `src/einstellungen.js` | Einstellungen: wachsen aus dem Zahnrad auf, Zahnrad schließt sie wieder; „Geräte“ und „Gerätekategorien“ gleiten nach oben zu eigenen Seiten mit festem Kopf |
| `src/tropfen.js` | Wassertropfen-Animation der Umschalter und der Leiste unten (löst sich, fällt mit Schwerkraft, federt nach) |
| `src/thema.js` | Hell/Dunkel-Schalter in den Einstellungen (Tropfen-Umschalter mit Sonne und Mond), merkt sich die Wahl |
| `src/auswahl.js` | Runde Auswahlliste im App-Design statt der eckigen Liste des Browsers (Sprache, Kategorie) |
| `src/update.js` | Neue Versionen sofort laden (Service Worker) |
| `src/drehrad.js` | Drehrad für die Laufzeit beim Auswählen (Maus, Finger, Tastatur; 60 Minuten pro Runde) |
| `src/main.js` | Bedienung: Geräte hinzufügen, berechnen, Rechenweg, Einstellungen |
| `src/style.css` | Aussehen (iOS-Stil, heller und dunkler Modus) |
| `vite.config.js` | Build-Einstellungen und App-Einstellungen (PWA) |

Die Einträge werden nur auf dem eigenen Gerät gespeichert (`localStorage`), es gibt keinen Server.

## Sprachen

Stromi gibt es in 16 Sprachen: Deutsch, Englisch, Ukrainisch, Russisch, Chinesisch (traditionell), Filipino,
Rumänisch, Latein, Mongolisch, Französisch, Madagassisch, Türkisch, Arabisch, Bosnisch, Kroatisch und Schwedisch.
Jede Sprache steht in einer eigenen Datei in `src/sprachen/`.

> ⚠️ Alle Übersetzungen außer Deutsch wurden von einer KI (Claude) erstellt und **nicht** von Muttersprachlern geprüft.

## Selbst starten (Entwicklung)

Voraussetzung: [Node.js](https://nodejs.org) ist installiert.

```
npm install
npm run dev
```

Bei jedem Push auf `main` wird die App automatisch neu gebaut und auf GitHub Pages veröffentlicht
(`.github/workflows/deploy.yml`).

## Versionen und Branches

| Name | Bedeutung |
|---|---|
| Tag `v1.0` | Die abgegebene Version (Stand 10.12.2026) – bleibt für immer unverändert |
| Branch `main` | Die veröffentlichte App. Nur Änderungen hier landen auf https://baumdoppelbaum.github.io/stromi/ |
| Branch `weiterentwicklung` | Hier wird weitergearbeitet. Ändert die veröffentlichte App **nicht**, bis er in `main` übernommen wird. Zum Ausprobieren erscheint er als **Test-Version** unter https://baumdoppelbaum.github.io/stromi/v2/ |

Die Test-Version speichert ihre Daten getrennt von der echten App. Beim ersten Öffnen übernimmt sie eine Kopie der Daten aus der echten App, danach ändert sie nur ihre eigene Kopie.
