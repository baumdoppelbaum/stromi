# 03 – Planung: Plattform und Technik (Zusammenfassung)

**Unsere Vorgaben:**
- Die App soll für **Apple-Geräte** sein.
- **Erst besprechen, dann bauen.**

**Claudes Empfehlung:** eine **PWA (Progressive Web App)** statt einer echten iOS-App:
- läuft auf iPhone, iPad und Mac – und lässt sich über Safari „Zum Home-Bildschirm“ wie eine App installieren
- kein Mac und keine 99 €/Jahr für den App Store nötig
- kann kostenlos auf **GitHub Pages** veröffentlicht werden

**Entschieden:**

| Frage | Entscheidung |
|---|---|
| Plattform | PWA |
| Veröffentlichung | GitHub Pages → `baumdoppelbaum.github.io/stromi` |
| Programmiersprache | darf Claude entscheiden → **HTML, CSS, JavaScript** mit dem Werkzeug **Vite** |
| Funktionen | erst mal wenig, später verbessern |
| Strompreis | einstellbar |
| Abgabetermin | erst mal egal |

**Rechenformel:**
```
Energie (kWh) = Leistung (W) × Zeit (h) ÷ 1000
Kosten (€)    = Energie (kWh) × Strompreis (€/kWh)
```
