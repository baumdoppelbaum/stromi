# 34 – Logo-Exportpaket eingebaut (Wortlaut)

Datum: 12.12.2026

---

## Prompt 98

> *(Anhang: Energy_App_Logo_Export.zip)*
>
> Integriere das beigefügte App-Logo-Exportpaket vollständig in mein bestehendes App-Projekt.
>
> * Analysiere zunächst das verwendete Framework und die vorhandene Projektstruktur.
> * Lies die enthaltene README.md und CLAUDE_PROMPT.md.
> * Integriere alle relevanten Logo-Auflösungen für Android, iOS und iPadOS.
> * Unterstütze Adaptive Icons, runde Icons, Dark Mode und Themed Icons.
> * Verwende für jede Plattform die dafür vorgesehenen Dateien und Konfigurationen.
> * Aktualisiere alle notwendigen Ressourcen und Konfigurationsdateien.
> * Behalte das bestehende Logo-Design und dessen Farbpalette bei.
> * Vermeide zusätzliche Ränder und doppelte Skalierungen.
> * Verändere keine bestehenden App-Funktionen.
> * Überprüfe anschließend die Integration auf Fehler und fehlende Ressourcen.
>
> Führe die Änderungen direkt im Projekt durch.

### Antwort

Das Paket enthielt fertige Dateien für native iOS-, Android-, Expo- und Flutter-Apps und einen Ordner `web/` für Web-Apps.
Claude hat zuerst nachgesehen: Stromi ist eine Web-App (Vite mit PWA-Plugin) und hat kein Xcode- oder Android-Studio-Projekt.
Darum gilt für Stromi nur der Web-Weg. Die Dateien für native Apps hätten im Projekt nichts bewirkt.

Eingebaut wurden die fertigen Dateien aus dem Paket, ohne sie neu zu skalieren:

- **iPhone und iPad:** Symbole in 180, 152 (iPad) und 167 (iPad Pro) Pixeln, randlos. Das iPhone rundet sie selbst ab.
- **Browser-Tab:** `favicon.ico` und ein 32-Pixel-Symbol.
- **Android, rund und adaptiv:** `maskable`-Symbole, bei denen das Logo kleiner in der Mitte sitzt. So passt es in Kreis, Tropfen und andere Formen.
- **Android Themed Icons:** eine einfarbige Form (`monochrome`), die Android selbst einfärbt.
- **Dark Mode:** Das Logo ist schon dunkel. Ein eigenes dunkles oder getöntes Symbol für iOS kann eine Web-App nicht mitgeben, das iPhone tönt es selbst.

Geändert wurden `index.html` (Symbol-Verweise) und `vite.config.js` (Symbole im Manifest).
Die selbst erzeugte runde Datei aus Schritt 33 (`icon-512-maskable.png`) wurde durch die aus dem Paket ersetzt.

**Prüfung:** Alle verlinkten Dateien sind vorhanden, die angegebenen Größen stimmen mit den Bildern überein, die App lädt ohne Fehler, und alle Symbole werden auch offline gespeichert.
Die Einstellungen funktionieren weiter wie vorher. Auf einem echten iPhone oder Android-Handy konnte Claude das nicht ausprobieren.

<img src="../../screenshots/2026-12-12-v0.22-1-logo-paket-masken.png" width="700">
