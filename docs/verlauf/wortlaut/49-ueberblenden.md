# 49 – Tag/Nacht-Wechsel ohne Ruckeln (Wortlaut)

Datum: 13.12.2026

---

## Prompt 168

> teste mal jetzt direkt am handy die ruckler. ganz extrem ist es beim umschalten vom tag zu nachtmodus

### Antwort

Gemessen direkt am Galaxy S23 Ultra in der installierten App (Chrome 158, per USB und `adb`). Mit `requestAnimationFrame` wurden die Abstände zwischen den Bildern erfasst, aus dem Trace die Rechenzeit.

- **Ursache beim Tag/Nacht-Wechsel:** Die Farben aller Elemente glitten 0,42 s lang über CSS-Transitions. Dafür musste Chrome in **jedem Bild** die Stile von rund 430 Elementen neu berechnen, das kostete etwa 40 ms pro Bild. Bei 60 Bildern pro Sekunde sind aber nur 17 ms erlaubt. Insgesamt waren es 370 bis 420 ms Stilberechnung und 4 bis 10 verspätete Bilder pro Wechsel.
- **Ansichtswechsel** (Verbrauch, Verlauf, eco) und **Einstellungen öffnen** liefen flüssig.

Drei Varianten verglichen:

| Variante | Stilberechnung | verspätete Bilder |
|---|---|---|
| Farben gleiten (bisher) | 370–420 ms | 4–7 |
| Farben springen sofort | 36 ms | 0–1 |
| Überblenden (View Transition) | 18–30 ms | 1 |

---

## Prompt 169–170

> teste auch mal die app neustarten

> ich hab auch irgendwie das gefühl dass wenn ich selber tippe mehr ruckler am start sind als wenn du das machst

### Antwort

- **App-Neustart:** Stromi ist nach etwa 0,16 s sichtbar. In den ersten 0,25 s gibt es drei lange Bilder von 60 bis 100 ms, danach keine mehr.
- **Echte Fingertipps** (über `adb input tap`, also durch Androids Touch-Verarbeitung) ergaben ähnliche Werte wie die Klicks per Skript. Der Tag/Nacht-Wechsel war damit etwas schlechter.
- Der Bildschirm lief bei den Messungen mit 60 statt 120 Bildern pro Sekunde. Samsung senkt die Bildrate bei Webseiten oft, deshalb können Android-Apps flüssiger wirken.

---

## Prompt 171–172

> starte erst die app neu und wechsel noch 5 mal hin und her

> ja kannst so einbauen

### Antwort

Nach einem Neustart der App brachte jeder der echten Wechsel 2 bis 7 verspätete Bilder.

Eingebaut:

- `thema.js`: Statt alle Farben gleiten zu lassen, ruft Stromi `document.startViewTransition()` auf. Der Browser macht ein Bild vom alten und vom neuen Aussehen und blendet die beiden auf der Grafikkarte ineinander. Die Seite wird dafür nur einmal neu berechnet. Das gilt für Hell/Dunkel und auch für den Wechsel des Themes.
- `style.css`: Die alte Farb-Transition auf allen Elementen ist entfernt. Das Überblenden dauert wie bisher 0,42 s. Der Hell/Dunkel-Schalter hat einen eigenen `view-transition-name` und wird nicht übergeblendet, so sieht man den Tropfen weiter fallen.
- Ohne View Transitions (ältere Browser) oder mit „Bewegung reduzieren“ wechseln die Farben sofort.

<img src="../../screenshots/2026-12-13-v0.36-1-hell-dunkel-ueberblenden.png" width="240">
