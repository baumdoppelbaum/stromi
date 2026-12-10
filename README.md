# ⚡ Stromi

Schulprojekt zum Thema **Stromverbrauch im Alltag**.
Stromi ist eine Webapp: Man wählt ein Gerät, gibt ein, wie lange es lief, und sieht sofort,
wie viel Strom das war und was es gekostet hat.

👉 **App öffnen:** https://baumdoppelbaum.github.io/stromi/

<img src="docs/screenshots/2026-12-10-v0.4-1-iphone-start.png" alt="Stromi auf dem iPhone" width="220"> <img src="docs/screenshots/2026-12-10-v0.4-6-monitor-hell.png" alt="Stromi auf dem Monitor" width="520">

Weitere Zwischenstände: [`docs/screenshots/`](docs/screenshots/) · Entwürfe: [`docs/skizzen/`](docs/skizzen/) ·
So ist die App entstanden (Prompts und Antworten): [`docs/verlauf/`](docs/verlauf/)

## Auf dem iPhone / iPad installieren

1. Link oben in **Safari** öffnen
2. Auf **Teilen** tippen (Quadrat mit Pfeil)
3. **„Zum Home-Bildschirm“** wählen

Danach startet Stromi wie eine normale App – mit eigenem Icon und auch offline.

## So rechnet Stromi

```
Energie (kWh) = Leistung (W) × Zeit (h) ÷ 1000
Kosten (€)    = Energie (kWh) × Strompreis (€/kWh)
```

Beispiel: Wasserkocher mit 2000 W, 6 Minuten (= 0,1 h) bei 0,38 €/kWh
→ 2000 × 0,1 ÷ 1000 = **0,2 kWh** → 0,2 × 0,38 = **0,08 €**

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Aufbau der Seite |
| `src/geraete.js` | Unsere Geräteliste (7 Kategorien, je 5 Marken), Werte erklärt in [`docs/geraeteliste.md`](docs/geraeteliste.md) |
| `src/rechner.js` | Rechenformeln, Verbrauchsstufen und Zahlenformat |
| `src/tacho.js` | Die bunte Tacho-Anzeige |
| `src/i18n.js` | Sprache wechseln, Texte holen, iPhone-Sprache erkennen |
| `src/sprachen/` | Alle Texte, eine Datei pro Sprache |
| `src/daten.js` | Speichern auf dem Gerät, Geräteliste (eigene Geräte, angepasste Watt) |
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
