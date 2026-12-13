# 38 – Wassertropfen für die Umschalter (Wortlaut)

Datum: 13.12.2026

---

## Prompt 121

> Die switche [Tagesverbrauch|Wochenverbrauch] und der 3er switch oben in der eco hilfe, das sind ja ne eigene art switch.
> Da is mir die animation noch zu schnell und nicht wassertropfen mäßig genug.
>
> Mach mal besser und zeigs mir in ner demo

### Antwort

Bisher lief bei diesen Umschaltern dieselbe Tropfen-Animation wie bei der Leiste unten.
Die Knöpfe hier sind aber viel breiter. Der breite Knopf schrumpfte in 0,15 Sekunden zu einem kleinen Punkt mit einem langen, dünnen Faden. Das sah eher aus wie ein Löffel als wie ein Tropfen.

Erster Versuch: Die Fläche fließt hinüber und bleibt dabei gleich groß, wie bei Wasser. Zieht sie sich in die Länge, wird sie dünner. Dazu kam ein Nachwackeln.

<img src="../../screenshots/2026-12-13-v0.26-1-umschalter-vorher.png" width="700">

---

## Prompt 122

> Hast du den 3er switch unten auch bearbeitet?

### Antwort

Nein. Der 3er-Switch unten (Verbrauch | Verlauf | eco) und der Hell/Dunkel-Schalter behalten ihre Animation. Geändert werden nur „Tag | Woche“ im Verlauf und der Zeitraum-Umschalter in der eco Hilfe.

---

## Prompt 123

> So gefällt mir das nicht, es soll schrumpfen und an der endposition wachsen
>
> Also die 2 schwitche die ich grad bearbeiten will

### Antwort

Das Fließen wurde wieder entfernt. Stattdessen schrumpfte der Knopf langsamer zu einem größeren runden Tropfen, wanderte hinüber und wuchs erst am Ziel wieder zum Knopf.

---

## Prompt 124

> der button soll schrumpfen und auf der anderen seite wieder heran wachsen

## Prompt 125

> der alte knopf schrumpft du einem wassertropfen der während er schrumpf, schson anfängt auf die neue position zu wandern. bevor der tropfen auf der neuen position angekommen ist fängt er wieder an zu wachsen und wächst auf die neue position.
>
> eigentlich genau so wie beim 3er switch unten auf der hauptseite

### Antwort

Die Umschalter haben jetzt einen eigenen Ablauf, der sich mit dem Wandern überschneidet:
1. Der Knopf schrumpft zum Tropfen und wandert dabei schon los.
2. Am kleinsten ist er nach etwa 40 % der Zeit.
3. Noch vor dem Ziel wächst er wieder und breitet sich zum neuen Knopf aus.
4. Am Ende wackelt er kurz nach.

---

## Prompt 126

> wieso ist der button sobald ich klicke schon auf der anderen seite? noch bevor der tropfen rüber wandert?
> das muss weg

### Antwort

Das war ein alter Fehler, der schon vor diesem Schritt da war.
Eine Regel sorgt dafür, dass der aktive Knopf bei Umschaltern mit Tropfen keinen eigenen Hintergrund mehr malt. Eine Regel weiter unten im Stylesheet hat sie aber überschrieben. Deshalb stand der weiße Knopf schon beim Klick am Ziel, während der Tropfen noch unterwegs war. Jetzt gilt die Regel auch für diese Umschalter.

Dabei fiel ein zweiter Fehler auf: Die Schrift des neuen Knopfs wurde sofort dunkel, obwohl sie sich erst beim Ankommen des Tropfens umfärben soll. Die Verzögerung wurde erst nach dem Klick gesetzt, und dafür war es manchmal zu spät. Jetzt steht sie fest im Stylesheet.

---

## Prompt 127

> jeztt sieht die animation sauber aus, machs jetzt nur noch mehr tropfenförmig, so wie der 3er switch auf der hauptseite+

### Antwort

Unterwegs hat der Tropfen jetzt Tropfenform: vorne ein runder Kopf in voller Dicke, nach hinten gleichmäßig dünner bis zu einer Spitze, die ein Stück nachzieht.
Bevor er sich am Ziel ausbreitet, ist die Spitze wieder eingezogen.

---

## Prompt 128

> ja jetzt mach die animation so schnell wie beim 3er switch unten

### Antwort

Die Umschalter verwenden jetzt dieselben Zeiten wie die Leiste unten: 0,38 Sekunden für Schrumpfen, Wandern und Wachsen, mit Nachwackeln etwa 0,7 Sekunden.
Auch die Schrift färbt sich wie bei der Leiste nach etwa 0,2 Sekunden um.

---

## Prompt 129

> Baus so ein

### Antwort

Die neue Animation ist eingebaut.
**Prüfung:** Verlauf- und eco-Umschalter in beide Richtungen, hell und dunkel.
- Jeder Umschalter landet genau auf seinem Knopf, die Bewegung ist nach 0,73 Sekunden zu Ende.
- Mitten in der Animation ist nur der Tropfen zu sehen, kein Knopf am Ziel.

Leiste, Leiste auf Arabisch, Hell/Dunkel-Schalter, Tacho, Kategorien, Geräteliste und eco-Tipps laufen weiter ohne Fehler.

<img src="../../screenshots/2026-12-13-v0.26-2-umschalter-tropfen.png" width="700">

<img src="../../screenshots/2026-12-13-v0.26-3-tropfen-unterwegs.png" width="500">
