# 33 – Neues App-Logo (Wortlaut)

Datum: 12.12.2026

---

## Prompt 96

> *(Bild: ein dunkelgrünes, abgerundetes Quadrat mit leuchtend gelbem Blitz in einem Kreis aus Gelb und Grün, oben rechts zwei grüne Blätter)*
>
> nimm das hier als applogo

### Antwort

Claude hat aus dem Bild alle App-Symbole gemacht. Das Original liegt jetzt in `docs/logo/stromi-logo-original.webp`.

- Das Bild hatte schwarze Ecken um das abgerundete Quadrat. Fürs iPhone braucht man ein randloses, eckiges Bild, denn das iPhone rundet die Ecken selbst ab. Claude hat deshalb nur das Quadrat ausgeschnitten und die schwarzen Ecken mit einem weichen Verlauf aus den Hintergrundfarben des Logos gefüllt (oben links türkis, unten rechts fast schwarz).
- Der erste Versuch hat die Ecken mit einer weichgezeichneten Kopie gefüllt. Dabei kam das Gelb vom leuchtenden Ring mit hinein, und die Ecken sahen gelblich aus. Claude hat das durch den Farbverlauf ersetzt.
- Für den Browser-Tab und Android gibt es eine abgerundete Version mit durchsichtigen Ecken.
- Für Android-Handys, die Symbole rund ausschneiden, gibt es eine Version, bei der das Logo etwas kleiner in der Mitte sitzt, damit die Blätter nicht abgeschnitten werden.
- Die Bilder hat Claude mit dem Browser selbst erzeugt (Canvas), weil kein Bildprogramm installiert war.

<img src="../../screenshots/2026-12-12-v0.21-1-logo-varianten.png" width="660">

---

## Prompt 97

> ist das logo dann immer noch kompatibel mit verschiedenen apple themes?
> also wenn man ein schwarz weiß theme hat, passt sich das logo dann an?

*(Diese Frage haben wir geschickt, während Claude noch am Logo gearbeitet hat.)*

### Antwort

Teilweise:

- **Dunkel:** Eine Web-App kann dem iPhone kein eigenes dunkles Symbol mitgeben. Das macht aber nichts, weil das Logo schon dunkel ist.
- **Getönt (einfarbig):** Hier färbt das iPhone das Symbol selbst um, auch bei Web-Apps. Weil Blitz, Ring und Blätter hell auf dunklem Grund sind, bleiben sie dabei gut erkennbar. Die Vorschau oben („getönt“, „Graustufen“) ist nur eine grobe Nachahmung im Browser.
- **Graustufen** (Bedienungshilfen) gilt für den ganzen Bildschirm, also auch für das Logo.

Auf einem echten iPhone konnte Claude das nicht ausprobieren.
