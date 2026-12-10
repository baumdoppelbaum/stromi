# 15 – Neue Version sofort anzeigen (Wortlaut)

Datum: 10.12.2026

---

## Prompt 41

> Ja, einbauen

(Antwort auf die Frage: „Soll die App nach einem Update sofort die neue Version zeigen?“)

### Antwort

Claude hat eingebaut, dass Stromi nach einem Update **gleich beim ersten Öffnen** die neue Version zeigt.

**Was beim Testen herauskam:** Die neue Version wurde zwar heruntergeladen, blieb aber „in Wartestellung“, bis die App ganz geschlossen war – auch über mehrere Aufrufe hinweg. Deshalb war vorhin die Dauer-Eingabe nicht zu sehen.

**Was jetzt passiert:**
- Beim Öffnen sucht Stromi sofort nach einer neuen Version
- Auch wenn man die App wieder in den Vordergrund holt (z. B. vom Home-Bildschirm), wird gesucht – und sonst einmal pro Stunde
- Ist eine neue Version da, wird sie sofort aktiviert und die Seite lädt einmal kurz neu
- Geräte, Verlauf und Einstellungen bleiben dabei erhalten

**Getestet** mit zwei Testversionen: Version B war installiert, Version C wurde veröffentlicht → beim ersten Öffnen hat die Seite einmal von selbst neu geladen und Version C gezeigt, die laufenden Geräte waren noch da ✔️

**Wichtig:** Wer Stromi schon installiert hat, muss **dieses eine Mal noch** neu laden oder die App ganz schließen und neu öffnen. Ab dann kommen Updates von selbst.

Code: [`src/update.js`](../../../src/update.js), Einstellungen in [`vite.config.js`](../../../vite.config.js)
