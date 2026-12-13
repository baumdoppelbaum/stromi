# 49 – Tag/Nacht-Wechsel ohne Ruckeln (Zusammenfassung)

- Gemessen am echten Handy (S23 Ultra, installierte App): Beim Tag/Nacht-Wechsel glitten die Farben aller Elemente einzeln. Chrome musste dafür in jedem Bild etwa 430 Elemente neu einfärben, das kostete rund 40 ms pro Bild und brachte 4 bis 10 verspätete Bilder pro Wechsel.
- Lösung: Überblenden per View Transition. Der Browser blendet ein Bild der alten Seite in die neue über, die Arbeit macht die Grafikkarte. Die Stilberechnung sinkt von etwa 400 auf etwa 25 ms. Der Tropfen im Schalter läuft weiter.
- Ansichtswechsel, Einstellungen öffnen und App-Start liefen schon flüssig.

<img src="../../screenshots/2026-12-13-v0.36-1-hell-dunkel-ueberblenden.png" width="240">
