# 26 – Wassertropfen-Animation für alle Umschalter (Zusammenfassung)

- Wir wollten einen echten Wassertropfen-Effekt beim Umschalten. Claude hat zuerst 5 Vorschläge auf einer Vorschau-Seite gezeigt, dann 5 Mischungen. Wir haben „Schnelles Quecksilber“ gewählt.
- Danach wurde nur noch diese eine Variante verbessert (Prompts 64 bis 76):
  - eine zusammenhängende Form statt mehrerer Punkte,
  - löst sich wie ein Tropfen von der Oberfläche,
  - fällt mit Schwerkraft immer schneller zur Seite,
  - flüssiger und deutlich schneller (0,38 Sekunden).
- Effekte am Ende haben wir ausprobiert: Schwappen, Honig und Pfütze. Am Ende haben wir einen kurzen Bounce genommen, bei dem der Knopf größer und wieder kleiner federt.
- Danach wurde die Animation in die App eingebaut, für alle Umschalter. Bei „Bewegung reduzieren“ ist sie aus.
- Bisher nur in der Test-Version (`/stromi/v2/`).

<img src="../../screenshots/2026-12-12-v0.14-1-tropfen-leiste-hell.png" width="240"> <img src="../../screenshots/2026-12-12-v0.14-3-tropfen-leiste-dunkel.png" width="240">
