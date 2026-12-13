# 43 – Als App installieren, für alle Browser (Wortlaut)

Datum: 13.12.2026

---

## Prompt 142

> kannstu du die app für android noch optimieren?
> am android wird es nicht als PWD app erkannt. hab oben immer den browser balken

### Antwort

Ich habe geprüft, ob die App als App installierbar ist, mit einem Chrome-Test wie auf einem Android-Handy. Hauptversion und v2 haben keine Installations-Fehler. Das Manifest steht auf `standalone`, die Icons und der Offline-Speicher sind in Ordnung.
Wenn trotzdem die Browserleiste bleibt, ist Stromi meistens nur als **Lesezeichen** auf dem Startbildschirm gelandet und nicht als App installiert. Das passiert zum Beispiel mit einem anderen Browser als Chrome, mit dem falschen Menüpunkt oder in einem Browser innerhalb einer anderen App.
Vorschlag: ein Knopf „Als App installieren“, ein einmaliger Hinweis in der App und Screenshots im Manifest.

---

## Prompt 143

> firefox, aber optimier es für alle browser

### Antwort

Firefox auf Android kann installieren, aber nur über ⋮ → „Installieren“. Mit „Verknüpfung hinzufügen“ entsteht nur ein Lesezeichen mit Browserleiste. Eine Webseite kann den Installations-Dialog in Firefox nicht selbst öffnen.
Gebaut als Demo:
- Knopf **📲 Als App installieren** in den Einstellungen. Er ist nur sichtbar, wenn Stromi im Browser läuft.
- Eine Anleitung passend zum Browser: Firefox, iPhone/iPad, Samsung Internet, Chrome und Browser in anderen Apps wie Instagram.
  Chrome, Edge und ähnliche Browser öffnen direkt ihren echten Installations-Dialog.
- Ein einmaliger Hinweis oben auf dem Handy.
- Drei Screenshots im Manifest für den Installations-Dialog von Android.
- Die Texte gibt es in allen 16 Sprachen.

<img src="../../screenshots/2026-12-13-v0.31-1-install-hinweis.png" width="240"> <img src="../../screenshots/2026-12-13-v0.31-2-install-firefox.png" width="240"> <img src="../../screenshots/2026-12-13-v0.31-3-install-iphone.png" width="240">

---

## Prompt 144

> Ja, auf v2

### Antwort

Committet und auf die Test-Version v2 gepusht.
