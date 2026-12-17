# 56 – Datumswähler in der Verbrauch-Karte (Wortlaut)

Datum: 17.12.2026

---

## Prompt 203

> ich will in der Kachel wo man den verbrauch berechnet oben rechts ein date picker haben.
> also links im Eck steht "Verbrauch" und rechts im Eck soll "heute" stehen.
> "heute" soll anklickbar sein und ein datepicker öffnen.
> damit soll man ein anderes Datum auswählen können und den Verbrauch für den Verlauf eines anderen Tages anpassen können.
>
> den Datepicker bitte optisch ans design der app anlehnen

### Antwort

Zuerst eine Vorschau, über die laufende App gelegt (noch nichts im Code): rechts oben ein kleiner Knopf „Heute“, darunter ein Kalender als Karte im Stil der App. Der gewählte Tag ist gelbgrün wie „berechnen“, heute hat einen Ring, Tage in der Zukunft sind gesperrt, ein grüner Punkt zeigt Tage mit Einträgen. Angenommen: gleiche Uhrzeit wie jetzt am gewählten Tag, beim Neustart wieder „Heute“. Offene Frage: An dem Tag schon vorhandenes dazurechnen oder den Tag ersetzen?

<img src="../../screenshots/2026-12-17-v0.40-1-datum-vorschau.png" width="640">

---

## Prompt 204

> Tag ersetzen

### Antwort

Zusammengefasst, was das heißt: Alles, was an dem Tag beginnt, wird ersetzt (auch Beispieldaten). Was vom Vortag über Mitternacht hineinläuft, bleibt. Für „Heute“ bleibt alles wie bisher. Frage: vor dem Ersetzen nachfragen oder nicht?

---

## Prompt 205

> ohne rückfrage

### Antwort

Eingebaut wie in der Vorschau, mit allen 16 Sprachen (Wochentage, Monate und erster Wochentag je nach Sprache, Arabisch von rechts nach links). Beim Testen fiel ein Fehler auf und wurde behoben: Die App suchte in jedem Fenster einen Schließen-Knopf, den der Kalender nicht hat.

---

## Prompt 206

> es soll kein button in dem sinne sein. es soll wie "Rechenweg" nur als Text angezeigt werden aber als button fungieren.
> und wenn ein Tag ausgewählt ist, soll da das datum stehen.
>
> der Datepicker soll immer mittig auf dem Display erscheinen

### Antwort

„Heute“ steht jetzt als Text wie „Rechenweg“ da (gleiche Farbe, Größe, Schrift). Ist ein anderer Tag gewählt, steht dort das Datum, z. B. „Mo., 14. Dez.“. Der Kalender öffnet sich immer mitten auf dem Display.

<img src="../../screenshots/2026-12-17-v0.40-2-datumswaehler.png" width="640">

---

## Prompt 207

> Ja, pushen

### Antwort

Auf main gepusht und die Live-Seite geprüft.
