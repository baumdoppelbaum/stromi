# 45 – Flüssiger auf Android (Wortlaut)

Datum: 13.12.2026

---

## Prompt 148

> also in der installierten app mit chrome, ruckelt alles. außerdem sind die texte im 3er switch unten nur dann da wenn ich den button auswähle. bei den anderen is nur das symbol da. wieso ist das so?

### Antwort

Die Leiste unten ist so gewollt (seit Schritt 25): Auf Handys unter 480 px zeigt nur der aktive Knopf seinen Namen, damit nichts abgeschnitten wird. Andere Möglichkeiten wären kleine Namen unter den Symbolen (A) oder alle Namen nebeneinander (B).
Für das Ruckeln gab es zwei Verdächtige: die Unschärfe hinter offenen Fenstern und die Animation der Einstellungen. Rückfrage, wann und wo es ruckelt.

---

## Prompt 149

> ruckelt in chrome auch im browser. in firefox ist es ok aber manchmal hats microruckler.
> egal welcher browser, die app muss komplett flüssig laufen. die rechenpower hat jedes handy

### Antwort

Gemessen auf einem nachgestellten Handy (384 × 854, 3× Pixeldichte, Prozessor 4× gedrosselt), mit Profiler und Trace:

1. **Größter Verursacher:** Zeigt der Browser Verlauf, eco Hilfe oder Geräteauswahl zum ersten Mal, muss er Schrift und Emojis vorbereiten. Das blockierte bis zu 0,87 s, beim zweiten Mal waren es nur noch etwa 30 ms. Genau in dieser Zeit lief die Tropfen-Animation der Leiste, deshalb ruckelte sie.
   **Lösung:** Kurz nach dem Start baut Stromi diese Ansichten einmal unsichtbar auf, jeweils in einer Pause, in der der Browser nichts zu tun hat. Außerdem zählt die Tropfen-Animation ihre Zeit erst ab dem ersten echten Bild und springt nicht mehr.
2. **Einstellungen:** Die Animation änderte bei jedem Bild auch die Eckenrundung. Deshalb musste der Browser das Blatt jedes Mal neu zeichnen.
   **Lösung:** Jetzt laufen nur noch Verschieben/Vergrößern und Einblenden, und die kann der Grafikchip allein.
3. **Unschärfe hinter Fenstern:** Sie musste bei jedem Öffnen für die ganze Seite neu berechnet werden.
   **Lösung:** Ersetzt durch eine Abdunklung, die sanft einblendet.
4. **Geräteauswahl:** Die 66 Zeilen wurden bei jedem Öffnen neu gebaut.
   **Lösung:** Neu gebaut wird jetzt nur noch, wenn sich Geräte oder Sprache geändert haben.

Vorher und nachher unter gleichen Bedingungen (App mit vorhandenen Daten gestartet):

| | vorher | nachher |
|---|---|---|
| Rechenarbeit im Haupt-Thread, alle Aktionen | 5,4 s | 2,4 s |
| verlorene Zeit durch Ruckler | 4,0 s | 0,6 s |
| längster Hänger beim Wechsel zu eco | 867 ms | 133 ms |
| Ruckler beim Öffnen/Schließen der Einstellungen | 18 | 1 |

<img src="../../screenshots/2026-12-13-v0.33-1-fenster-abgedunkelt.png" width="240"> <img src="../../screenshots/2026-12-13-v0.33-2-einstellungen.png" width="240">
