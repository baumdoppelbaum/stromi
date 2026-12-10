# 05 – Skizzen, Design und Sprachen (Wortlaut)

Datum: 10.12.2026

---

## Prompt 17

> so soll die App in etwa aussehen.
>
> sag mal was du alles auf den bildern erkennst

*[Dazu zwei Skizzen:]*

<img src="../../skizzen/skizze-1-startseite.webp" width="380"> <img src="../../skizzen/skizze-2-verlauf.png" width="380">

### Antwort

**Bild 1 – Startseite mit Echtzeit-Anzeige**
- **☰ Menü-Button** links oben (schaltet zwischen Echtzeit und Säulendiagramm um)
- **Blumen-Symbol** rechts oben – unklar: Logo, Profil oder Einstellungen?
- **⊕ Plus-Button**: *„mehrere Geräte gleichzeitig beobachten“*
- **🔍 Suchfeld**: *„Suchanzeige für die Stromgeräte“*
- **„jetziger Verbrauch“** als bunte **Tacho-Anzeige** von Blau über Grün und Gelb bis Rot
- **Button „berechnen“**: berechnet, wie viel kWh jetzt gerade benutzt wird – auch bis zu einer selbst gewählten Uhrzeit
- **„eco Hilfe“**: findet die größten Verbraucher und gibt Spartipps
- **Benachrichtigungen**: ab einem Limit, bei ungewohnt hohem Verbrauch, Lob bei geringerem Verbrauch

**Bild 2 – Verlauf als Säulendiagramm**
- Umschalter **„Tagesverbrauch | Wochenverbrauch“**
- Farbiges Säulendiagramm Mo–So mit kWh-Werten
- Zeitraum, z. B. „16. November bis 22. November 2026“
- Farb-Legende: dunkelrot = zu hoch, rot = hoch, gelb = mittelmäßig, grün = normal, blau = sparsam

**Punkte zum Besprechen:**
1. Eine Webapp kann den echten Verbrauch nicht messen – sie **rechnet** aus den eingetragenen Geräten.
2. Für „gerade jetzt“ passt **Watt**, für „bis zur Uhrzeit“ **kWh** – ich würde beides zeigen.
3. Die Beispielwerte in der Skizze sind sehr hoch (ein Haushalt verbraucht etwa 5–15 kWh pro Tag).
4. Benachrichtigungen gehen bei einer PWA nur eingeschränkt (ohne Server keine echten Push-Nachrichten).
5. Was ist das Blumen-Symbol?
6. Reihenfolge: Layout → echte Geräteliste → Verlauf/Diagramm → eco-Hilfe → Benachrichtigungen.

---

## Prompt 18

> Das Blumensymbol soll ein Zahnrad darstellen. Is nicht die beste leistung gewesen
>
> au0erdem will ich noch ein button mit dem ich den rechenweg einsehen kann
> der rest macht mich glücklich

### Antwort

Alles klar, dann ist das rechts oben ein Zahnrad ⚙️ für die **Einstellungen**. Dahin wandert auch der Strompreis.

**Neu: Button „Rechenweg“** – öffnet ein Fenster, das die Rechnung mit euren Zahlen Schritt für Schritt zeigt, z. B.:

> Wasserkocher: 2000 W × 0,1 h ÷ 1000 = 0,2 kWh
> Fernseher: 100 W × 2,5 h ÷ 1000 = 0,25 kWh
> Summe: 0,45 kWh · Kosten: 0,45 kWh × 0,38 €/kWh = 0,17 €

**Schritt 1: neue Startseite nach eurer Skizze** (☰, ⚙️, ⊕ + Suche, Tacho, Uhrzeit, berechnen, Rechenweg, eco-Hilfe als Platzhalter).

---

## Prompt 19

> in den einstellungen soll man auch die sprachen ändern können :
>
> * englisch

*(abgebrochen und ergänzt:)*

> in den einstellungen soll man auch die sprachen ändern können :
>
> * deutsch
> * englisch
> * ukrainisch
> * rusisch
> * mandarin
> * philipinisch

*(abgebrochen und ergänzt:)*

> * rumänisch
> * latein
> * mongolisch
> * französisch
> * madagassisch
> * törkisch
> * Arabisch
> * bosnisch
> * kroatisch
> * chinesisch
> * schwedisch
>
> außerdem will ich in den einstellungen die geräteliste aller gespeicherten geräte einsehen können und neue geräte eintragen können

### Antwort

**1. Sprachen – Punkte zum Klären**
- **a)** Mandarin und Chinesisch sind für eine App dieselbe Sprache. Meint ihr vereinfachtes oder traditionelles Chinesisch?
- **b)** Arabisch wird von rechts nach links geschrieben – das Layout muss sich spiegeln.
- **c)** Bei Madagassisch, Mongolisch und Filipino können Fehler in den Übersetzungen sein, Latein hat für moderne Wörter keine festen Begriffe. Kann jemand gegenlesen?
- **d)** Startsprache: die iPhone-Sprache (sonst Deutsch) oder immer Deutsch?
- **e)** Zahlen und Datum passend zur Sprache, Währung bleibt Euro.

**2. Geräteliste in den Einstellungen:** alle Geräte ansehen, neue anlegen. Fragen: bearbeiten/löschen? Watt-Zahl eurer Geräte änderbar?

**Reihenfolge:** Einstellungen mit Sprachen und Geräteliste als Schritt 2.

---

## Prompt 20

> a: wir nehmen das tradiotionelle chinesisch.
> b: arabisch auch
> c: nicht korrigieren können
> d: passt
> e: ähmmm passt
> reihenfolge passt so für mich vallah

### Antwort

**Sprachen (16):** Deutsch, Englisch, Ukrainisch, Russisch, Chinesisch (traditionell, 繁體中文), Filipino, Rumänisch, Latein, Mongolisch, Französisch, Madagassisch, Türkisch, Arabisch, Bosnisch, Kroatisch, Schwedisch.

- Arabisch mit gespiegeltem Layout
- Übersetzungen schreibe ich; im README kommt ein Hinweis, dass sie nicht von Muttersprachlern geprüft sind
- Startsprache = iPhone-Sprache, sonst Deutsch

**Reihenfolge:** 1. Startseite · 2. Einstellungen · 3. Word-Geräteliste · 4. Verlauf/Diagramm · 5. eco-Hilfe · 6. Benachrichtigungen

**Geräteliste – Vorschlag:** eigene Geräte anlegen, bearbeiten, löschen; eure Geräte: Watt änderbar, nicht löschbar, mit „Zurücksetzen“.
