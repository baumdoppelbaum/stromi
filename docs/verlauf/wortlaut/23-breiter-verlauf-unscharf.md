# 23 – Monitor breiter, Verlauf untereinander, eco mit unscharfem Hintergrund (Wortlaut)

Datum: 12.12.2026

---

## Prompt 59

> * darf am monitor ruhig noch breiter werden.
> * im verlauf die kacheln auch untereinander
> * beim eco fenster den hintergrund blurren

### Antwort

Claude hat alle drei Punkte in der Test-Version (`/stromi/v2/`) umgesetzt.

- **Monitor breiter:** Ab 1200 px Bildschirmbreite ist die Spalte jetzt bis zu 1040 px breit statt 760 px. Auf dem iPad bleibt sie bei 760 px.
- **Verlauf untereinander:** Im Verlauf stehen das Diagramm und die Liste der Tage jetzt auch auf iPad und Monitor untereinander statt nebeneinander.
- **Unscharfer Hintergrund:** Solange ein Fenster offen ist, wird die Seite dahinter stark unscharf (12 px). Das gilt für die eco Hilfe und der Einheitlichkeit halber auch für die anderen Fenster (Einstellungen, Geräteauswahl, Rechenweg, Quiz). Vorher gab es nur eine ganz leichte Unschärfe, die man kaum gesehen hat.
- Getestet auf Monitor, iPad und iPhone: Die Startseite passt weiterhin ohne Scrollen, es gibt keine Fehler.

<img src="../../screenshots/2026-12-12-v0.11-1-monitor-start.png" width="640">

<img src="../../screenshots/2026-12-12-v0.11-2-monitor-verlauf.png" width="640">

<img src="../../screenshots/2026-12-12-v0.11-3-iphone-eco.png" width="220">
