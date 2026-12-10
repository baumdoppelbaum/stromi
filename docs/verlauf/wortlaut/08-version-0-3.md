# 08 – Version 0.3: Einstellungen, 16 Sprachen, Geräteliste (Wortlaut)

Datum: 10.12.2026

---

## Prompt 27

> Ja, Schritt 2

*[Claude hat 16 Sprachdateien geschrieben (je 68 Texte), die Sprachumschaltung mit automatischer Erkennung der iPhone-Sprache und Rechts-nach-links-Layout für Arabisch gebaut, die Geräteverwaltung (eigene Geräte anlegen/bearbeiten/löschen, Watt eingebauter Geräte anpassen/zurücksetzen) programmiert, mit einem Prüfskript kontrolliert, dass alle Sprachen vollständig sind, im Browser getestet und Screenshots erstellt.]*

### Antwort

Schritt 2 ist fertig: Die Einstellungen haben jetzt Sprachen, Strompreis und eine Geräteliste.

**Sprachen**
- 16 Sprachen, Auswahl im ⚙️-Fenster; jede Sprache steht in ihrer eigenen Schrift (Deutsch, English, Українська, Русский, 繁體中文, Filipino, Română, Latina, Монгол, Français, Malagasy, Türkçe, العربية, Bosanski, Hrvatski, Svenska)
- Beim ersten Start nimmt Stromi die Sprache des iPhones, sonst Deutsch
- **Arabisch** wird komplett gespiegelt: Menü rechts, Zahnrad links, Tacho von rechts (blau) nach links (rot)
- Zahlen, Euro-Beträge und Einheiten passen sich der Sprache an (z. B. „0,82 €“ auf Deutsch, „€0.82“ auf Englisch, „ч/мин“ auf Russisch)
- In allen Sprachen außer Deutsch steht ein Hinweis, dass die Übersetzungen von einer KI stammen und nicht geprüft sind
- Ein Prüfskript hat kontrolliert: alle 16 Sprachen haben alle 68 Texte

**Geräteliste**
- Alle Geräte mit Symbol und Watt; Kennzeichnung „angepasst“ bzw. „eigenes Gerät“
- **＋ Neues Gerät**: Name, Symbol (Emoji) und Watt eingeben
- **Eingebaute Geräte**: nur die Watt-Zahl änderbar, mit „Auf Originalwert zurücksetzen“
- **Eigene Geräte**: alles änderbar, auch löschen (mit Sicherheitsabfrage)
- Eigene Geräte tauchen sofort in der Suche und in der ＋-Auswahl auf
- Ändert man Watt-Zahlen, rechnen laufende Geräte sofort mit dem neuen Wert

**Getestet:** Wasserkocher + Fernseher (auf 80 W angepasst) + Aquarium (eigenes Gerät, 45 W) + Fernseher = 2.205 W; nach „Zurücksetzen“ des Fernsehers auf 100 W = 2.245 W ✔️. Falsche Eingaben („abc“ als Watt) werden mit Fehlermeldung abgelehnt ✔️.

### Screenshots

<img src="../../screenshots/2026-12-10-v0.3-1-einstellungen.png" width="200">
<img src="../../screenshots/2026-12-10-v0.3-2-einstellungen-geraeteliste.png" width="200">
<img src="../../screenshots/2026-12-10-v0.3-3-geraet-bearbeiten.png" width="200">
<img src="../../screenshots/2026-12-10-v0.3-4-neues-geraet.png" width="200">
<img src="../../screenshots/2026-12-10-v0.3-5-start-englisch.png" width="200">
<img src="../../screenshots/2026-12-10-v0.3-5-start-arabisch.png" width="200">
<img src="../../screenshots/2026-12-10-v0.3-5-start-chinesisch.png" width="200">
<img src="../../screenshots/2026-12-10-v0.3-6-rechenweg-arabisch.png" width="200">
