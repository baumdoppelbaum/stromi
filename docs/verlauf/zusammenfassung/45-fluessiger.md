# 45 – Flüssiger auf Android (Zusammenfassung)

- Ursache des Ruckelns, gemessen: Beim ersten Anzeigen von Verlauf, eco Hilfe und Geräteauswahl musste der Browser Schrift und Emojis vorbereiten (bis 0,87 s). Dazu kamen die Eckenrundung in der Einstellungen-Animation und die Unschärfe hinter Fenstern.
- Behoben:
  - Ansichten werden nach dem Start einmal unsichtbar vorbereitet.
  - Die Tropfen-Animation springt nicht mehr.
  - Die Einstellungen bewegen nur noch transform/opacity.
  - Abdunkeln statt Unschärfe.
  - Die Geräteauswahl wird nur bei Änderungen neu gebaut.
- Ergebnis: Die verlorene Zeit durch Ruckler sinkt von 4,0 s auf 0,6 s, der längste Hänger von 867 ms auf 133 ms (Handy nachgestellt, CPU 4× gedrosselt).
- Die Leiste unten zeigt weiterhin nur beim aktiven Knopf den Namen (seit Schritt 25 so gewollt).

<img src="../../screenshots/2026-12-13-v0.33-1-fenster-abgedunkelt.png" width="240">
