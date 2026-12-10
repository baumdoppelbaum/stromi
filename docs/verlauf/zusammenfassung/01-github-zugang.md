# 01 – GitHub-Zugang und Werkzeuge (Zusammenfassung)

**Wir wollten:** eine Webapp bauen und mit GitHub versionieren. Erste Frage: Welche Rechte braucht der GitHub-Token?

**Claude hat erklärt:**
- Ein **Fine-grained Token** nur für unser Repo ist am sichersten. Nötig: *Contents*, *Metadata*, später *Workflows* (für die automatische Veröffentlichung).
- Den Token **nie in den Chat** kopieren.

**Claude hat gemacht:** Git, GitHub CLI und Node.js auf dem Rechner installiert.

**Entschieden:**
- Wir loggen uns **nicht im Terminal** ein.
- Stattdessen meldet sich Git beim ersten Hochladen (Push) über ein **Anmeldefenster** an – dort kann man den Token eingeben, ohne dass Claude ihn sieht.
