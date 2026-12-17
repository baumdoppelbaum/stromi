# 55 – Helle Seite nicht vom Browser umfärben lassen (Wortlaut)

Datum: 17.12.2026

---

## Prompt 200

> (Bild der Einstellungen in Samsung Internet: graue Karten, kaum lesbare Schrift auf „Verbrauch“, orange Schimmer am Zahnrad)
> Was is hier mit den farben los?

### Antwort

Das Bild stammt aus Samsung Internet, in Stromi ist „Hell“ gewählt. Der Dunkelmodus von Samsung Internet färbt helle Seiten selbst dunkel um, indem er die Farben umrechnet. Daher die falschen Farben. Er tut das bei Seiten, die sagen „diese Seite kann nur hell“ (`color-scheme: light`). Vorschlag: bei Hell stattdessen „nur hell, bitte nicht umfärben“ (`color-scheme: only light`). Falls Samsung Internet das nicht beachtet, könnte Stromi dort auf das eigene Dunkel umschalten.

---

## Prompt 201

> Nur einbauen

### Antwort

Eingebaut: Bei Hell steht jetzt `color-scheme: only light`. Hell, Dunkel und die Themes sehen am PC unverändert aus, die Tests laufen ohne Fehler. In Samsung Internet ist es nicht getestet.

---

## Prompt 202

> Ja, pushen

### Antwort

Auf main gepusht und die Live-Seite geprüft.
