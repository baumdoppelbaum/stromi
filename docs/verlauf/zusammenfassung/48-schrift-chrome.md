# 48 – Kleine Android-Schrift auch in Chrome (Zusammenfassung)

- Der Android-Emulator lief auf dem PC nicht stabil (zu wenig RAM, keine Grafikkarte). Deshalb wurde direkt am Handy per USB und `adb` gemessen.
- Ursache: Auf dem Handy ist eine kleine Android-Schrift (0,8) eingestellt. Firefox verkleinert deshalb die ganze Seite auf 504 Pixel, Chrome bleibt bei 411 Pixeln. Unter 480 Pixeln zeigt die Leiste nur beim aktiven Knopf den Namen.
- Lösung: Ein kleines Skript am Anfang von `index.html` liest `env(preferred-text-scale)`. Bei kleiner Schrift setzt es `initial-scale` im Viewport entsprechend. In Firefox und bei großer Schrift passiert nichts.
- Auf dem Handy geprüft: Chrome zeigt jetzt 484 Pixel und alle Namen, Firefox ist unverändert.

<img src="../../screenshots/2026-12-13-v0.35-2-chrome-firefox.png" width="480">
