# 46 – Gleiche Größe in Chrome und Firefox (Wortlaut)

Datum: 13.12.2026

---

## Prompt 150

> In chrome sieht es aus wie auf dem ersten bild In firefox wie auf dem rechten. Ich will immer die texte sehen außer es passt sonst nicht Aber ich glaub so ist es schon implementiert oder? Wenn ja dann änder da nix. Aber wieso is die skalierung in chrome anders?

### Antwort

Die Leiste unten arbeitet so: Ist der Bildschirm (in CSS-Pixeln) schmaler als 480 px, zeigt nur der aktive Knopf seinen Namen. Chrome stellt alles etwa 25 % größer dar als Firefox. Deshalb ist die Seite dort „schmaler“ als 480 px und die Namen verschwinden. In Firefox ist sie breiter, dort passen alle Namen.
Frage: Soll die Leiste stattdessen messen, ob die Namen wirklich passen?

---

## Prompt 151

> nein, aber kann man die skalierung bewusst auf allen browsern reduzieren? also in chrome ist die skalierung viel zu groß.

### Antwort

Chrome auf Android übernimmt die Schriftgröße aus den Android-Einstellungen und vergrößert damit die ganze Seite wie mit einem Zoom. Mit `<meta name="text-scale" content="scale">` kann eine Seite das abschalten und die Größe selbst bestimmen ([Chrome-Anleitung](https://developer.chrome.com/docs/modern-web-guidance/guides/accessibility/respect-os-text-scale)).
Zwei Möglichkeiten: Stromi übernimmt die Android-Schriftgröße zur Hälfte, oder Stromi ignoriert sie ganz.

---

## Prompt 152

> probiers mit android schriftgröße ignorieren

### Antwort

Eingebaut:

- In `index.html` steht jetzt `<meta name="text-scale" content="scale">`. Neuere Chrome-Versionen zoomen die Seite dann nicht mehr wegen der Android-Schriftgröße.
- In `style.css` hat `html` eine feste Grundgröße von 16 px, und `text-size-adjust: 100%` verbietet dem Browser, Texte von sich aus zu vergrößern. Alle anderen Größen in Stromi sind ohnehin in px angegeben.

Test: Die Grundschrift des Browsers wurde von 16 auf 24 px gestellt, das entspricht einer großen Android-Schrift. Vorher wuchs die Grundschrift von Stromi mit, jetzt bleibt alles gleich (links 16 px, rechts 24 px):

<img src="../../screenshots/2026-12-13-v0.34-1-grosse-schrift-gleich.png" width="480">

Ob das auf dem echten Handy wirkt, hängt von der Chrome-Version ab. Ältere Versionen kennen den Schalter noch nicht und verhalten sich wie bisher.
