# 28 – Einstellungen federn auf, Geräte gleiten nach oben (Wortlaut)

Datum: 12.12.2026

---

## Prompt 80

> die animation beim settingsbutton muss stärker sein, das "aufpoppen" geht noch zu schnell und nicht flüssig genug.
>
> außerdem will ich wenn man auf den "Geräte" button drückt, dass der gerätebutton nach oben slided und das ganze settingsfenster einnimmt.

### Antwort

Claude hat zuerst einen Plan zum Abstimmen geschrieben:

1. **Stärkeres, flüssigeres Aufpoppen:** etwa doppelt so lang (rund 0,7 Sekunden). Das Fenster startet als runder Punkt in Zahnradgröße und wächst wie eine Feder: etwas über die Endgröße hinaus, zurück, dann ruhig. Der Inhalt blendet etwas später ein.
2. **„Geräte“ gleitet nach oben:** Der Knopf gleitet an die Stelle der Überschrift und wird selbst zur Überschrift. Die anderen Einstellungen blenden aus, das Fenster wächst auf volle Höhe, darunter „＋ Neues Gerät“ und die Liste. Oben links „‹ Einstellungen“ spielt alles rückwärts ab. Das Aufklappen von vorher fällt weg.

---

## Prompt 81

> jo

### Antwort

Claude hat beides in der Test-Version (`/stromi/v2/`) umgesetzt.

**Aufpoppen wie eine Feder**
- Unter dem Zahnrad erscheint ein runder Punkt. Er zieht sich erst nach oben lang wie ein Tropfen und wird dann zum Fenster.
- Das Fenster schießt dabei etwa 4 % über seine Endgröße hinaus, schwingt zurück und kommt zur Ruhe. Das dauert gut 0,7 Sekunden.
- Die Bewegung wird aus der Formel einer echten gedämpften Feder berechnet, so gibt es keine Knicke.
- Der Inhalt blendet erst ein, wenn das Fenster schon fast groß ist.
- Beim Schließen zieht sich das Fenster in gut 0,3 Sekunden wieder zu einem Punkt ins Zahnrad zusammen.

**Geräte als eigene Seite**
- Tippt man auf „Geräte“, gleitet der Knopf von seiner Stelle nach oben und wird zur Überschrift. Der Pfeil zeigt dann nach unten.
- Sprache, Strompreis und Verlauf gleiten nach oben weg und blenden aus. Das Fenster wächst gleichzeitig auf die volle Höhe.
- Darunter blenden „＋ Neues Gerät“ (ganz oben) und die Liste aller Geräte ein.
- „‹ Einstellungen“ oben links spielt das Ganze rückwärts ab. Auch die Escape-Taste geht auf der Geräteseite erst zurück.
- Das Zahnrad schließt weiterhin alles auf einmal. Beim nächsten Öffnen kommt wieder die normale Seite.

Gemessen wurde Bild für Bild: Der Knopf startet genau an seiner alten Stelle (0 Pixel Abweichung) und gleitet ohne Sprung nach oben. Getestet wurden iPhone hell und dunkel, iPad und Monitor, ohne Fehler.

Beim Testen sind zwei Kleinigkeiten aufgefallen und behoben:
- Die Überschrift „Geräte“ stand in Großbuchstaben.
- Beim Gleiten rutschte der Knopf unter „＋ Neues Gerät“ statt darüber.

Ablauf in Bildern (oben Aufgehen, unten Wechsel zu den Geräten):

<img src="../../screenshots/2026-12-12-v0.16-1-ablauf.png" width="700">

<img src="../../screenshots/2026-12-12-v0.16-2-aufgehen-tropfen.png" width="200"> <img src="../../screenshots/2026-12-12-v0.16-3-geraete-gleiten.png" width="200"> <img src="../../screenshots/2026-12-12-v0.16-4-geraete-seite-dunkel.png" width="200">
