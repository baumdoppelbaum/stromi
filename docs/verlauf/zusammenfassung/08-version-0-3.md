# 08 – Version 0.3: Einstellungen, 16 Sprachen, Geräteliste (Zusammenfassung)

**Wir wollten:** Schritt 2 – Einstellungen mit Sprachwahl und Geräteliste.

**Claude hat gebaut:**
- **16 Sprachen** zum Umschalten im ⚙️-Fenster, Startsprache = iPhone-Sprache
- **Arabisch** von rechts nach links (ganzes Layout gespiegelt, auch der Tacho)
- Zahlen und Einheiten im passenden Format jeder Sprache
- Hinweis „Übersetzung von einer KI, nicht geprüft“ in allen Sprachen außer Deutsch
- **Geräteliste:** eigene Geräte anlegen, bearbeiten, löschen; Watt-Zahl eingebauter Geräte anpassen und zurücksetzen
- Jede Sprache in einer eigenen Datei (`src/sprachen/`), damit man Texte leicht ändern kann

**Getestet:** Rechnung mit angepassten und eigenen Geräten stimmt (2.205 W → nach Zurücksetzen 2.245 W). Falsche Eingaben werden abgelehnt. Alle 16 Sprachen sind vollständig.

<img src="../../screenshots/2026-12-10-v0.3-2-einstellungen-geraeteliste.png" width="220"> <img src="../../screenshots/2026-12-10-v0.3-5-start-arabisch.png" width="220"> <img src="../../screenshots/2026-12-10-v0.3-5-start-chinesisch.png" width="220">
