# 26 – Wassertropfen-Animation für alle Umschalter (Wortlaut)

Datum: 12.12.2026

In diesem Schritt hat Claude die Animation nicht gleich in die App eingebaut, sondern zuerst auf einer eigenen Vorschau-Seite gezeigt. Wir haben sie dort Version für Version verbessert, bis sie gepasst hat. Erst dann kam sie in die App.

---

## Prompt 62

> die switche sollen so ein richtig starten waterdrop effekt haben. der button soll zu einem flüssigen punkt werden und rübersliden, langsamer, und dann wieder auf buttongröße wachsen.
>
> zeig mir mal 5 vorschläge bevor du sie einbaust

### Antwort

Claude hat eine Vorschau-Seite mit 5 Vorschlägen gebaut, jeder mit der Leiste unten und dem Umschalter „bis Uhrzeit / Dauer“, in hell und dunkel, mit Zeitlupe und „Abspielen“-Knopf:

1. **Quecksilber**: der Knopf wird zu einer glänzenden Kugel, rollt schnell rüber und breitet sich aus.
2. **Zähflüssig**: wie Honig. Am Ziel bildet sich eine kleine Pfütze, der Tropfen fließt hinein und beide verschmelzen.
3. **Tropfen mit Schweif**: ein Tropfen, der einen Schweif hinter sich herzieht.
4. **Wackelpudding**: der Tropfen wabbelt beim Rüberrutschen.
5. **Platschen**: der Tropfen springt in einem kleinen Bogen rüber und platscht am Ziel auf.

In der App wurde noch nichts geändert.

---

## Prompt 63

> ne mischung aus quecksilber und zähflüssig.
>
> der button auf wassertropfen schrumpfen während er schon leicht rüberslidet und dann dort wieder expandieren
>
> weitere 5 testanimationen erst

*(Den Prompt haben wir zuerst ohne die letzte Zeile geschickt, abgebrochen und dann so neu geschickt.)*

### Antwort

Claude hat 5 neue Mischungen aus Quecksilber und Zähflüssig gezeigt. Bei allen schrumpft der Knopf zum Tropfen, während er schon losrutscht, und wächst am Ziel wieder zum Knopf. Sie unterscheiden sich im Tempo und darin, wie zäh der Tropfen wirkt (zum Beispiel „Schnelles Quecksilber“ und „Langsamer Honig“).

---

## Prompt 64

> schnelles quecksilber is gut, aber die animation ruckelt zu stark. die ganze animation muss flüssiger ablaufen. auch keine pause nach dem schrumpfen machen
>
> bitte jetzt immer nur eine verbesserte variante darstellen.
> ich sag dann wenns passt und wir das einbauen

### Antwort

Ab hier zeigte die Vorschau nur noch eine Variante, die Schritt für Schritt verbessert wurde. Claude hat „Schnelles Quecksilber“ ohne Pause nach dem Schrumpfen gemacht: Schrumpfen, Rutschen und Wachsen gehen jetzt fließend ineinander über.

---

## Prompt 65

> ich sehe beim sliden mehrere punkte hinterherziehen, das soll nicht sein...
>
> es soll eher so wirken wie ein tropfen der sich von einer überfläche löst und runterfällt. nur seitlich halt

### Antwort

Die mehreren Punkte kamen daher, dass der Tropfen aus mehreren kleinen Kreisen zusammengesetzt war. Claude hat das umgebaut: Der Tropfen ist jetzt **eine einzige zusammenhängende Form** (ein gezeichneter Umriss), die nicht auseinanderfallen kann.

Ablauf: Der Knopf zieht sich zusammen, klebt hinten noch kurz am alten Platz und zieht dabei einen dünner werdenden Faden. Dann reißt er ab und „fällt“ seitlich zum Ziel.

---

## Prompt 66

> jetzt physikalisch noch mehr wie ein tropfen

### Antwort

Claude hat die Form näher an einen echten Tropfen gebracht. Der Faden wird umso dünner, je länger er ist, und das Abreißen ist einfach der Moment, in dem er am dünnsten ist. Vorne ist der Tropfen rund, hinten läuft er spitz aus.

---

## Prompt 67

> der tropfen "fällt" immer noch unrealistisch
> er soll mit grawitation beschläunigen bis zur endposition

### Antwort

Jetzt fällt der Tropfen wie mit Schwerkraft: Er startet langsam und wird **die ganze Strecke über gleichmäßig schneller**, bis er am Ziel aufprallt (der Weg wächst mit der Zeit im Quadrat, wie beim freien Fall).

---

## Prompt 68

> jetzt ist zwischen drin irgendwas abgekackt.
> machs schneller, deutlich

### Antwort

Claude hat drei Ursachen gefunden und behoben:
- Beim allerersten Tippen wurde die Animation abgebrochen, weil die Seite dachte, die Größe hätte sich geändert.
- Das Ende des Fadens ist am Schluss plötzlich weggesprungen.
- Das Ausbreiten am Ziel begann zu abrupt.

Außerdem ist die Animation jetzt deutlich schneller.

---

## Prompt 69

> in der mitte während der animation ist ein kleiner ruckler drinnen
> das ganze muss noch flüssiger werden

### Antwort

Claude hat die Bewegung Bild für Bild nachgemessen und gesehen, wo sich das Tempo der Kanten sprunghaft ändert. Jetzt folgt jede Kante einer glatten Kurve, nichts wackelt mehr, und der Aufprall ist weicher.

---

## Prompt 70

> jetzt noch etwas schneller die animation

### Antwort

Die Animation wurde schneller.

---

## Prompt 71

> noch etwas schneller

### Antwort

Noch einmal schneller: Ein Wechsel dauert jetzt 0,38 Sekunden.

---

## Prompt 72

> tropfeneffekt ist jetzt gut. will nur noch dass der button am ende bissl bouncy ist.
>
> so als ob eine große menge wasser apprupt anhält und einmal nach rechts und links jigglet

### Antwort

Claude hat am Ende ein Nachschwappen eingebaut: Der Knopf schwappt einmal nach vorne und zurück, wie Wasser, das plötzlich anhält.

---

## Prompt 73

> ok der bounceeffekt is doof, mach den wieder weg. statt dessern ein angenehmeren effekt am ende, wie bei honig vorhin oder so

### Antwort

Statt dem Schwappen fließt der Tropfen am Ende langsam wie Honig zur Knopfgröße auseinander.

---

## Prompt 74

> nein ich meinte mit honig den effekt den du mir in den ersten 5 vorschlägen gezeigt hast

### Antwort

Claude hat den Effekt aus dem Vorschlag „Zähflüssig“ übernommen: Kurz bevor der Tropfen ankommt, bildet sich am Ziel eine kleine Pfütze. Der Tropfen fließt hinein und beide verschmelzen wie Honig.

---

## Prompt 75

> ok mach die letzten 2 steps rückgängig

### Antwort

Claude hat die Vorschau auf den Stand zurückgesetzt, bei dem wir „Tropfeneffekt ist jetzt gut“ gesagt hatten: Ablösen, Fallen mit Schwerkraft und weiches Aufkommen, ohne Effekt am Ende.

---

## Prompt 76

> jetzt bau mal am ende ein bounce effekt ein.

### Antwort

Diesmal ist es ein Bounce ohne seitliches Schwappen: Wenn der Tropfen sich ausgebreitet hat, federt der Knopf aus seiner Mitte heraus kurz größer (etwa 10 % breiter und etwas höher), dann etwas kleiner und kommt zur Ruhe. Am Rand der Leiste federt er nur nach innen. Mit dem Bounce ist nach etwa 0,7 Sekunden alles ruhig.

---

## Prompt 77

> Passt, einbauen

### Antwort

Claude hat die Animation in die App eingebaut (Test-Version `/stromi/v2/`).

- Sie gilt für alle Umschalter: die Leiste unten, „bis Uhrzeit / Dauer“, die Umschalter im Verlauf und „Diese Woche / 4 Wochen / Alles“ in der eco Hilfe.
- Ablauf: Der Knopf löst sich wie ein Tropfen, fällt mit Schwerkraft immer schneller seitlich zum Ziel, breitet sich dort aus und federt kurz nach.
- Die Schrift des neuen Knopfs färbt sich erst, wenn der Tropfen ankommt.
- Wer in den iPhone-Einstellungen „Bewegung reduzieren“ eingeschaltet hat, sieht keine Animation.
- Der Code steckt in `src/tropfen.js`. Die alte Gleit-Animation wurde ersetzt.

Beim Testen ist ein kleiner Fehler aufgefallen und behoben: Der Umschalter in der eco Hilfe wird bei jedem Tippen neu gebaut und war dabei für ein Bild lang leer.

Getestet wurden alle Umschalter am iPhone in hell und dunkel, ohne Fehler. Der Tropfen landet jedes Mal genau auf dem Knopf.

<img src="../../screenshots/2026-12-12-v0.14-1-tropfen-leiste-hell.png" width="240"> <img src="../../screenshots/2026-12-12-v0.14-3-tropfen-leiste-dunkel.png" width="240">

<img src="../../screenshots/2026-12-12-v0.14-2-tropfen-dauer-hell.png" width="320">
