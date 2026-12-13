# 44 – Vollbild auf Android (Wortlaut)

Datum: 13.12.2026

---

## Prompt 145

> hab immer noch n balken oben

### Antwort

Rückfrage, welcher Balken gemeint ist: die Adressleiste (dann läuft Stromi noch als Lesezeichen), die Android-Statusleiste mit Uhrzeit und Akku (die hat jede App) oder eine Leiste mit ✕ für Links aus anderen Apps.

---

## Prompt 146

> habs auch mit chrome installiert, gleiches verhalten

### Antwort

Chrome meldet für Stromi keine Installations-Fehler. Wenn es in zwei Browsern gleich aussieht, ist es wahrscheinlich die Statusleiste von Android. Die verschwindet nur im **Vollbild**, dann fehlen in Stromi aber Uhrzeit und Akku.

---

## Prompt 147

> ja vollbild. hab n s23 ultra

### Antwort

Das Manifest steht jetzt auf `display: fullscreen` (mit `display_override` und `standalone` als Ersatz für Browser ohne Vollbild). Der Inhalt hält über `safe-area-inset-top` Abstand zum Kamera-Loch. Getestet mit 32 px Aussparung oben, hell und dunkel. Auf dem iPhone bleibt die Statusleiste, das lässt iOS nicht anders zu.
Wichtig: Die schon installierte App übernimmt das nicht sicher. Am besten deinstallieren und neu installieren.

<img src="../../screenshots/2026-12-13-v0.32-1-vollbild-hell.png" width="240"> <img src="../../screenshots/2026-12-13-v0.32-2-vollbild-dunkel.png" width="240">
