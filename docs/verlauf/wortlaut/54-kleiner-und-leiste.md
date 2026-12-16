# 54 – App etwas kleiner, Namen in der Leiste immer sichtbar (Wortlaut)

Datum: 16.12.2026

---

## Prompt 193

> (Bild der App auf einem iPhone: Statusleiste oben als eigener Streifen, alles wirkt groß)
> So siehts am iphone aus.
> Kann man das da anpassen dass die auflösung passt?
> Bzw die schriftgröße? Und skalierung etc.

### Antwort

Echtes Vollbild gibt es für Web-Apps auf dem iPhone nicht, Uhrzeit und Akku bleiben sichtbar. Der App-Hintergrund kann aber bis hinter die Statusleiste reichen, dann wirkt es fast wie Vollbild. Dass alles größer wirkt, liegt an der Breite: Das iPhone hat 393 Pixel und wird nicht verkleinert, das Android-Handy mit kleiner eingestellter Schrift rechnet mit rund 480 Pixeln. Vorgeschlagen wurden zwei Wege: A) die Textgröße aus den iPhone-Einstellungen beachten, B) auf dem iPhone immer etwas kleiner.

---

## Prompt 194

> B: immer etwas kleiner

### Antwort

Auf dem iPhone wurde Stromi auf 88 % verkleinert. Außerdem reicht der Hintergrund jetzt hinter Uhrzeit und Akku (`black-translucent`); bei Hell bleibt die normale Statusleiste mit dunkler Schrift, damit die Uhrzeit lesbar ist.

---

## Prompt 195–196

> nvm, es sieht auch an android geräten mit kleinerem display so aus... kannst du insgesammt die app etwas runterskalieren?

> nicht nur für iphone

### Antwort

Die Verkleinerung auf 88 % gilt jetzt auf allen Handys und Tablets. Ist am Android-Handy eine noch kleinere Schrift eingestellt, gilt der kleinere Wert. Am Computer ändert sich nichts.

<img src="../../screenshots/2026-12-16-v0.39-1-verkleinert.png" width="480">

---

## Prompt 197

> skalierung passt, aber ich will dass man beim 3er switch unten immer die texte lesen kann

### Antwort

Bisher zeigte auf Handys nur der gewählte Knopf seinen Namen. Erster Vorschlag: Symbol oben, Name klein darunter, wie in vielen Handy-Apps.

---

## Prompt 198

> nein neben dem symbol, so wie auf breiteren geräten auch, nicht darunter.

### Antwort

Alle drei Knöpfe zeigen jetzt Symbol und Namen nebeneinander. Auf schmalen Handys werden Schrift, Symbole und Abstände etwas kleiner, lange Namen bekommen mehr Breite als kurze. Reicht das nicht (z. B. „Consommation“ auf Französisch), macht `src/leiste-schrift.js` die Schrift der Leiste schrittweise kleiner, höchstens bis 10 Pixel. Getestet mit Breiten von 320 bis 430 Pixeln in sieben Sprachen: kein Name wird gekürzt.

<img src="../../screenshots/2026-12-16-v0.39-2-leiste-namen.png" width="400">

---

## Prompt 199

> Ja, pushen

### Antwort

Auf main gepusht und die Live-Seite geprüft.
