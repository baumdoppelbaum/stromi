# 52 – Test-Version v2 und Branch weiterentwicklung entfernt (Wortlaut)

Datum: 13.12.2026

---

## Prompt 181–182

> was tust du

> wie lang kann das denn dauern?

### Antwort

Nach dem Push von Schritt 51 hat GitHub die App fehlerfrei gebaut, aber das Hochladen auf GitHub Pages ist zweimal mit „Deployment failed, try again later“ gescheitert. Das war eine Störung bei GitHub, nicht im Code: Der Lauf davor mit denselben Einstellungen hatte geklappt. Wie lange so etwas dauert, lässt sich nicht genau sagen, meist einige Minuten bis etwa eine Stunde.

---

## Prompt 183–184

> also weiterentwicklung kannst du löschen, wenn ich ein branch brauche mach ich eh ein neuen

> V2 kann weg

### Antwort

Vorher geklärt: Die auf dem Handy installierte App war die Test-Version unter `/stromi/v2/`, und die wurde aus dem Branch `weiterentwicklung` gebaut. Ohne den Branch muss also auch v2 weg. Die Einträge aus der v2-App kommen nicht automatisch in die Hauptversion, Stromi muss neu von https://baumdoppelbaum.github.io/stromi/ installiert werden.

Geändert:

- `deploy.yml` baut nur noch `main` und veröffentlicht es unter `/stromi/`.
- `test-version.yml` ist gelöscht.
- README: In der Tabelle der Branches steht nur noch `main`.
- Branch `weiterentwicklung` gelöscht (lag auf demselben Stand wie `main`, es ging nichts verloren).
