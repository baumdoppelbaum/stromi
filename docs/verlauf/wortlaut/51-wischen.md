# 51 – Wischen zwischen Tag/Woche und den eco-Zeiträumen (Wortlaut)

Datum: 13.12.2026

---

## Prompt 174–176

> lass das mit dem live prüfen am handy ohne aufforderung

> was genau machst grad?

> wechsel jetzt auf main und entwickel direkt auf main weiter

### Antwort

Am Handy wird nur noch auf Ansage getestet. Nach dem Merge wurde die Hauptseite nur per Abruf vom PC aus geprüft. Ab jetzt wird direkt auf `main` entwickelt. Jeder Push geht damit sofort auf die Hauptseite, deshalb wird vorher lokal getestet. Die Test-Version unter `/stromi/v2/` bleibt auf dem alten Stand stehen.

---

## Prompt 177

> ich will dass man im Verlauf Tagesansicht und Wochenansicht auch per wischen wechseln kann.
> genau so auch in eco zwischen den 3 zeiträumen

### Antwort

Vorschlag: Wischen auf der Diagramm-Karte bzw. in „Deine Auswertung“, nur klar waagrechte Bewegungen, am Ende ein kurzes Zurückfedern, auf Arabisch gespiegelt. Zwei Varianten: A, der neue Inhalt gleitet nach dem Wischen herein, oder B, der Inhalt folgt schon während des Wischens dem Finger.

---

## Prompt 178–180

> B: folgt dem Finger

> Erst am Handy testen

> push es auf main

### Antwort

Eingebaut (Variante B):

- Neue Datei `wischen.js`: Der Inhalt folgt dem Finger (nur `transform` und `opacity`, das rechnet die Grafikkarte). Lässt man nach etwa einem Viertel der Breite los oder wischt schnell, gleitet der alte Inhalt hinaus und der neue von der anderen Seite herein. Sonst federt er zurück. Am ersten bzw. letzten Reiter gibt er nur gebremst nach (Gummiband).
- `touch-action: pan-y`: Senkrecht scrollt weiter der Browser, nur waagrechte Bewegungen gehen ans Wischen. Nach einem Wisch wird kein Klick ausgelöst.
- **Verlauf:** Auf der Diagramm-Karte wechselt Wischen zwischen Tag und Woche. Diagramm, Zeitraum, Summe und Legende gehen mit.
- **eco:** In „Deine Auswertung“ wechselt Wischen zwischen „Diese Woche“, „4 Wochen“ und „Alles“. Auf den Spartipps weiter unten wechselt Wischen absichtlich nichts.
- Auf Arabisch sind die Richtungen gespiegelt. Mit „Bewegung reduzieren“ wird ohne Gleiten gewechselt.

Beim Messen fiel auf, dass das Neuzeichnen des Verlaufs vor allem durch das Formatieren von Datum, Uhrzeit und Zahlen langsam war, weil dafür jedes Mal ein neuer Formatierer angelegt wurde. Die werden jetzt je Sprache einmal gebaut und wiederverwendet (`format()` in `rechner.js`). Das Neuzeichnen braucht damit etwa ein Viertel der Zeit, auch beim normalen Antippen.

Getestet lokal mit echten Touch-Ereignissen. Den Test am Handy hat der User abgebrochen, er wollte direkt pushen.

<img src="../../screenshots/2026-12-13-v0.37-1-wischen-verlauf.png" width="240"> <img src="../../screenshots/2026-12-13-v0.37-2-wischen-eco.png" width="240">
