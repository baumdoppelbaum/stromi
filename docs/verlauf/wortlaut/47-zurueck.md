# 47 – Schriftgrößen-Änderung zurückgenommen (Wortlaut)

Datum: 13.12.2026

---

## Prompt 153

> jetzt ist es in der firefox app auch
> nur im browser wirds normal dargestellt

### Antwort

Mögliche Ursachen: Die Änderung aus Schritt 46 wirkt in Firefox anders als gedacht, die App hat noch die alte Version im Speicher, oder die App öffnet Seiten mit anderen Einstellungen als der Browser.
Vorschlag: eine kleine Messseite, die Breite, Zoom und Schriftgröße in allen vier Varianten (Chrome/Firefox, Browser/App) anzeigt.

---

## Prompt 154

> ja sah vor dem update noch normal aus
> in chrome ist es ganze zeit gleich geblieben.
>
> der vorschlag ist gut, aber dafür ne frage vorab erst mal.
> wärs evtl sinvoll wenn du ein android und iphone simulator startest und da direkt testest?

### Antwort

- **Android-Emulator:** sinnvoll. Dort lässt sich die Android-Schriftgröße genau einstellen, und Chrome und Firefox lassen sich fernsteuern und vermessen.
- **iPhone-Simulator:** gibt es nur auf einem Mac. Für dieses Problem ist er aber unwichtig, weil Safari nicht so zoomt.
- Da Schritt 46 die Firefox-App schlechter und Chrome nicht besser gemacht hat, kommt der Vorschlag, ihn zurückzunehmen.

---

## Prompt 155

> jo

### Antwort

Die Änderung aus Schritt 46 (`<meta name="text-scale">` und die feste Grundgröße in `style.css`) ist zurückgenommen. Stromi ist damit wieder wie in Schritt 45. Als Nächstes wird der Android-Emulator eingerichtet.
