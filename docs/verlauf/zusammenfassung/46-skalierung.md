# 46 – Gleiche Größe in Chrome und Firefox (Zusammenfassung)

- Ursache: Chrome auf Android zoomt Webseiten mit der Android-Schriftgröße. Deshalb war Stromi in Chrome etwa 25 % größer als in Firefox, und in der Leiste unten passten nur noch Symbole.
- Lösung: `<meta name="text-scale" content="scale">` schaltet diesen Zoom ab. Eine feste Grundgröße von 16 px und `text-size-adjust: 100%` sorgen dafür, dass Stromi die Android-Schriftgröße ganz ignoriert.
- Test: Mit einer Browser-Grundschrift von 24 statt 16 px sieht Stromi jetzt genau gleich aus. Ob es auf dem Handy wirkt, hängt von der Chrome-Version ab.

<img src="../../screenshots/2026-12-13-v0.34-1-grosse-schrift-gleich.png" width="480">
