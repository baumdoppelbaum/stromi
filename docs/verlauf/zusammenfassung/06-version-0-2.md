# 06 – Version 0.2: neue Startseite (Zusammenfassung)

**Wir wollten:** Schritt 1 umsetzen – die Startseite nach unserer Skizze, vorerst mit Platzhalter-Geräten.

**Claude hat gebaut:**
- ☰ (Wechsel zur Verlauf-Ansicht, noch leer) und ⚙️ (Einstellungen, vorerst nur Strompreis)
- ⊕ öffnet eine Liste aller Geräte, 🔍 Suche findet Geräte beim Tippen
- Liste der **laufenden Geräte** – mehrere gleichzeitig
- **Bunter Tacho** mit 5 Farbstufen (unter 100 W sparsam … ab 3.000 W zu hoch)
- **Uhrzeit wählen:** „Bis wann laufen die Geräte?“
- **„berechnen“** → Watt jetzt, kWh und € bis zur Uhrzeit
- **„Rechenweg“** → jede Rechnung Schritt für Schritt
- **„eco Hilfe“**-Button (Inhalt folgt)
- alle Texte an einer Stelle gesammelt, damit später die Übersetzungen leicht dazukommen

**Getestet:** Wasserkocher + Fernseher + Handy, 61 Minuten → **2,145 kWh = 0,82 €** ✔️

**Beim Testen gefunden und behoben:** Im Rechenweg wurde zu früh gerundet, dadurch passten die Zahlen nicht genau zusammen.

<img src="../../screenshots/2026-12-10-v0.2-3-berechnet-hell.png" width="220"> <img src="../../screenshots/2026-12-10-v0.2-4-rechenweg-hell.png" width="220"> <img src="../../screenshots/2026-12-10-v0.2-3-berechnet-dunkel.png" width="220">
