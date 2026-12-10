# 05 – Skizzen, Design und Sprachen (Zusammenfassung)

**Wir haben:** zwei Skizzen gezeigt, wie die App aussehen soll.

<img src="../../skizzen/skizze-1-startseite.webp" width="300"> <img src="../../skizzen/skizze-2-verlauf.png" width="300">

**Claude hat erkannt:**
- **Startseite:** ☰ Menü, ⚙️ Einstellungen (in der Skizze sah es aus wie eine Blume 😄), ⊕ Geräte hinzufügen, 🔍 Suche, bunter **Tacho** für den jetzigen Verbrauch, Button „berechnen“ (auch bis zu einer Uhrzeit), **eco Hilfe** mit Spartipps, Benachrichtigungen
- **Verlauf:** Säulendiagramm Tag/Woche, 5 Farben von Blau (sparsam) bis Dunkelrot (zu hoch), Zeitraum, Legende

**Claude hat darauf hingewiesen:**
- Die App **misst** keinen Strom, sie **rechnet** aus den eingetragenen Geräten.
- Für „gerade jetzt“ passt Watt, für „bis zur Uhrzeit“ kWh.
- Ohne Server gibt es nur eingeschränkte Benachrichtigungen.

**Entschieden:**
- Zusätzlicher Button **„Rechenweg“**, der die Rechnung Schritt für Schritt zeigt
- **Einstellungen** mit Strompreis, **Sprachwahl** und **Geräteliste** (eigene Geräte anlegen, bearbeiten, löschen; Watt unserer Geräte anpassbar)
- **16 Sprachen:** Deutsch, Englisch, Ukrainisch, Russisch, Chinesisch (traditionell), Filipino, Rumänisch, Latein, Mongolisch, Französisch, Madagassisch, Türkisch, Arabisch (von rechts nach links), Bosnisch, Kroatisch, Schwedisch
- Startsprache = Sprache des iPhones, sonst Deutsch
- Übersetzungen macht Claude; niemand von uns kann sie prüfen → Hinweis im README

**Reihenfolge:**
1. Startseite nach Skizze
2. Einstellungen (Sprachen, Geräteliste)
3. echte Geräteliste aus der Word-Datei
4. Verlauf und Säulendiagramm
5. eco-Hilfe
6. Benachrichtigungen
