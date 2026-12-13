# 53 – Seitenstreifen zum Wischen, Zoom-Sperre, frisches Manifest (Wortlaut)

Datum: 13.12.2026

---

## Prompt 185

> versuch jetzt ein rerun

### Antwort

Ein „Re-run“ direkt bei GitHub ging nicht, weil keine Anmeldung bei GitHub besteht. Das Veröffentlichen wurde deshalb mit einem leeren Commit neu angestoßen. Diesmal lief es durch, das Wischen war live und `/stromi/v2/` lieferte einen 404.

---

## Prompt 186–187

> * der inhalt den nächsten seite soll direkt mit reinwischen.
> * außerdem will ich auch direkt 2 seiten weiterwischen können ohne warten zu müssen bis die nächste seite da ist bevor ich weiterwischen kann. genau so auch zurückwischen. will ich auch können bevor die nächste seite da ist.
> * verbiete das zoomen in der app
> * außerdem hab ich jetzt wieder eine komische leiste unten auf dem display. es folgt gleich noch ein bild.
>
> warte bevor du was machst auf das bild

> (Bild der installierten App mit Statusleiste oben und grüner Leiste unten)
> Hier unten die grüne leiste und oben hab ich jetzt wieder den statusbalken will die app wieder vollbild haben.
> Bei v2 wars korrekt, jetzt auf main ist es wieder so

### Antwort

Die Hauptseite liefert ein Manifest mit `"display": "fullscreen"` aus. Die beiden Leisten zeigen aber, dass die installierte App nicht im Vollbild läuft. Vorschlag für die drei anderen Punkte: alle Seiten nebeneinander auf einem Streifen, der dem Finger folgt und sich jederzeit wieder greifen lässt, dazu die Zoom-Sperre.

---

## Prompt 188

> Erst Handy prüfen

### Antwort

Am Handy nur gelesen: Die Stromi-App von 21:41 hatte Chrome fest auf `standalone` eingestellt. Wahrscheinliche Ursache: Beim ersten Öffnen der Hauptseite nach Langem lieferte der alte Service Worker noch das fest zwischengespeicherte alte Manifest (damals noch `standalone`), und genau dann wurde installiert. Abhilfe: deinstallieren, die Seite einmal neu laden, dann neu installieren.

---

## Prompt 189–192

> Ja, mit einbauen

> karusell heißt aber nicht das nach der letzten seite wieder die erste kommt?

> das will ich bewusst nicht.

> Gleich pushen

### Antwort

Nach der letzten Seite kommt nicht wieder die erste. Am Ende federt der Streifen nur zurück.

Eingebaut:

- **Seitenstreifen** (`wischen.js`, neu geschrieben): Alle Seiten liegen nebeneinander. Im Verlauf sind das Tag und Woche, in eco „Diese Woche“, „4 Wochen“ und „Alles“. Der Streifen folgt dem Finger, die nächste Seite kommt also gleich mit herein.
  - Beim Loslassen zählen Weg und Schwung. Ein kräftiger Wisch geht auch zwei Seiten weit.
  - Man kann den Streifen jederzeit wieder greifen, auch während er noch gleitet. So kann man sofort weiter- oder zurückwischen.
  - Antippen im Umschalter gleitet ebenso.
- **Verlauf** (`verlauf-ansicht.js`): Tag und Woche werden als zwei Seiten gezeichnet und merken sich jeweils, wie weit zurückgeblättert ist und welche Säule angetippt ist.
- **eco** (`eco-ansicht.js`): „Deine Auswertung“ wird für alle drei Zeiträume gezeichnet. Spartipps und Vergleich darunter folgen dem gewählten Zeitraum.
- **Gegen Ruckler:**
  - Der Streifen liegt auf einer eigenen Grafikebene und wird beim Wischen nur verschoben, nicht neu gemalt.
  - Die Höhe der Seiten kommt aus einem ResizeObserver, damit nichts extra nachgemessen werden muss.
  - Umschalter und Liste werden erst angepasst, wenn das Gleiten schon läuft.
  - Die unsichtbaren Seiten sind nur für Vorlesehilfen versteckt (`aria-hidden`). Eine Sperre mit `inert` zwang den Browser, die ganze Seite neu zu berechnen.
- **Zoom gesperrt:**
  - Im Viewport stehen `user-scalable=no` und `maximum-scale`. Das gilt auch bei kleiner Android-Schrift.
  - `touch-action: manipulation` verhindert das Zoomen per Doppeltipp.
  - Für Safari auf dem iPhone fängt die App `gesturestart` ab.
- **Manifest immer frisch** (`vite.config.js`): Es liegt nicht mehr fest im Offline-Speicher, sondern wird zuerst aus dem Netz geholt. Offline gilt die zuletzt geladene Fassung.

Lokal mit echten Touch-Ereignissen getestet, alle bisherigen Tests ohne Fehler. Am Handy nicht gemessen.

<img src="../../screenshots/2026-12-13-v0.38-1-seitenstreifen-verlauf.png" width="240"> <img src="../../screenshots/2026-12-13-v0.38-2-seitenstreifen-eco.png" width="240">
