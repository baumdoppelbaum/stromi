# 48 – Kleine Android-Schrift auch in Chrome (Wortlaut)

Datum: 13.12.2026

---

## Prompt 156–157

> Ja, akzeptieren

### Antwort

Der Android-Emulator wurde eingerichtet: Android SDK, Android 16 mit Play Store, dazu Firefox 162 als offizielle APK von Mozilla. Zweimal wurde dafür eine Lizenz bestätigt, die des Android SDK und die Nutzungsbedingungen von Firefox.
Auf dem PC lief der Emulator aber nicht stabil. Mit 8 GB RAM blieb weniger als 1 GB frei, und ohne Grafikkarte musste alles in Software gerechnet werden. Chrome zeigte nur schwarze oder leere Seiten, Android und Firefox reagierten immer wieder nicht. Der Emulator wurde deshalb gestoppt.

---

## Prompt 158

> Kannst du mein habdy direkt steuern? Und selbst hier im browser testen?

### Antwort

Ja, über `adb`, wenn USB-Debugging eingeschaltet und das Handy per Kabel verbunden ist. Ein Desktop-Browser hilft bei diesem Problem kaum, weil er die Android-Schriftgröße nicht kennt.

---

## Prompt 159–160

> Hab claude ja am handy installiert. Kannst nicht direkt die steuerung übernehmen?

> Und wenn ich die sitzung in die cloud schiebe? Kannst du dann von dem handy aus arbeiten und das gerät steuern?

### Antwort

Beides nein. Die Claude-App ist nur ein Fenster in die Sitzung, und eine Cloud-Sitzung läuft auf einem Server, der das Handy nicht erreicht.

---

## Prompt 161–166

> ok handy ist angeschlossen

> Ja, zugelassen

> Ja, wieder dran

> Ja, nochmal probieren

> Kabel nochmal prüfen

> Steckt jetzt

### Antwort

Gemessen am echten Galaxy S23 Ultra (Chrome 158, Firefox 162). Dazwischen gab es zweimal Probleme mit dem USB-Kabel.

| | Chrome | Firefox |
|---|---|---|
| Android-Schriftgröße | 0,8 („klein“), Chrome meldet 0,85 | 0,8 |
| Seitenbreite | 411 CSS-Pixel | 504 CSS-Pixel |
| beachtet die kleine Schrift | nein | ja, verkleinert die ganze Seite |

**Ergebnis:** Chrome ist nicht „zu groß“. Firefox verkleinert, weil er die Android-Schriftgröße beachtet. Ab 480 Pixeln zeigt die Leiste alle Namen, deshalb sah es in Firefox anders aus.
Das erklärt auch Schritt 46: `<meta name="text-scale">` hat Firefox diese Verkleinerung abgeschaltet.

Ein Versuch auf einer Messseite: Ein Skript ganz am Anfang der Seite liest den Wert, den Chrome meldet (`env(preferred-text-scale)`), und setzt den Viewport entsprechend kleiner. Danach ist Chrome 484 Pixel breit. Firefox kennt den Wert nicht und bleibt unverändert.

---

## Prompt 167

> Ja, einbauen

### Antwort

Eingebaut in `index.html`, direkt nach dem Viewport-Tag:

- Ein kleines Skript misst `env(preferred-text-scale)`.
- Liegt der Wert unter 1 (kleine Android-Schrift), setzt es `initial-scale` im Viewport auf diesen Wert.
- Bei großer Schrift passiert nichts, weil Chrome dann selbst vergrößert.
- Browser ohne diesen Wert (Firefox, Safari) liefern 1, auch dort passiert nichts.

Auf dem Handy geprüft: Chrome zeigt Stromi jetzt 484 Pixel breit, mit allen drei Namen in der Leiste und ohne seitliches Verrutschen. Firefox ist unverändert.

Chrome vorher und nachher:

<img src="../../screenshots/2026-12-13-v0.35-1-chrome-vorher-nachher.png" width="480">

Chrome und Firefox nachher:

<img src="../../screenshots/2026-12-13-v0.35-2-chrome-firefox.png" width="480">

Live auf v2 nachgeprüft:

- **Chrome-Browser:** 484 Pixel, Verkleinerung 0,85, kein seitliches Verrutschen.
- **Installierte Chrome-App:** Beim ersten Öffnen direkt nach dem Update war die Seite einmal 484 Pixel breit, aber nicht verkleinert, und deshalb rechts abgeschnitten. Nach einem Neustart der App und bei drei weiteren Kaltstarts war alles richtig (484 Pixel, 0,85).
