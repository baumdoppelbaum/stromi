# 21 – Geräte-Knopf zum Aufklappen, alles ohne Scrollen (Wortlaut)

Datum: 12.12.2026

---

## Prompt 56

> ich will dass die laufendegeräteliste ein expandable button ist. also der plus button soll unter das suchfeld und soll so breit sein wie das suchfeld. sobald ein gerät ausgewählt ist, soll statt dem + ein arrow down symbol zu sehen sein und die anzahl der ausgewählten geräte. also z.B. "3 Geräte ausgewählt" dazu noch irgendwie kenntlich machen dass der button ein expandable down feld aufklappt. wenn man draufdrückt klappen alle geräte die ausgewählt sind. da soll dann eine Gerät hinzufügen funktion sein wiederrum. damit will ich bewirken dass man in der hauptansicht klar kommt ohne zu scrollen. au0erdem will ich die ansicht auf dem ipad oder am monitor auch wieder alles zentriert haben sodass aber alles reinpasst und der monitor ausgefüllt ist.

### Antwort

Claude hat drei Rückfragen gestellt: Soll die Liste über dem Inhalt aufklappen oder ihn nach unten schieben? Wie soll das Breitbild aussehen? Was darf am Handy kleiner werden?

## Prompt 57

> ich gehe jetzt einige änderungen mit dir durch. nicht jedes mal fragen ob es jetzt nach main gemerged werden soll. ich sag dann bescheid wenns nach main soll

### Antwort

Claude hat mit seinen Vorschlägen weitergemacht und alles auf dem Branch `weiterentwicklung` gebaut. Die echte App unter `/stromi/` bleibt unverändert.

**Geräte-Knopf**
- Der ＋-Knopf ist jetzt ein breiter Knopf unter dem Suchfeld, genauso breit wie die Suche.
- Ohne Geräte steht darauf „＋ Gerät hinzufügen“. Er ist lila und öffnet die Geräteauswahl.
- Mit Geräten wird er weiß und zeigt einen Pfeil nach unten, den Text „3 Geräte ausgewählt“ und rechts die Icons der Geräte.
- Ein Tipp klappt die Liste der laufenden Geräte auf. Sie liegt über dem Inhalt, darunter verschiebt sich nichts. Der Pfeil dreht sich dabei nach oben.
- In der Liste kann man Geräte mit ✕ entfernen. Unten gibt es wieder „＋ Gerät hinzufügen“.
- Die Liste schließt sich bei einem Tipp daneben, mit Escape und wenn das letzte Gerät entfernt wurde.
- Der Text „N Geräte ausgewählt“ ist in alle 16 Sprachen übersetzt.

**Handy ohne Scrollen**
- Tacho, Zeit-Eingabe, Ergebnis und „berechnen“ stehen in einer gemeinsamen Karte.
- Die Größe des Tachos richtet sich nach der Bildschirmhöhe.
- Die Stufe („zu hoher Verbrauch“) steht am Handy unter dem Bogen.
- Die Zeile „Bis 15:03 Uhr“ über dem Ergebnis ist weggefallen, weil die Uhrzeit schon neben der Eingabe steht.
- „Rechenweg“ ist jetzt ein kleiner Link neben „✓ Im Verlauf gespeichert“.
- Auf dem iPhone (390 × 844) passt die Hauptansicht jetzt ohne Scrollen, auch mit Ergebnis.
- Auf dem kleinen iPhone SE muss man weiterhin etwas scrollen.

**iPad und Monitor**
- Im Querformat (iPad quer, Monitor) gibt es zwei Spalten, beide senkrecht in der Mitte. Links stehen Suche, Geräte-Knopf und Steuerung, rechts der große Tacho, der sich nach der Bildschirmhöhe richtet.
- Im Hochformat (iPad hochkant) gibt es eine breite Spalte in der Mitte mit großem Tacho.
- Auf allen drei Größen passt die Seite genau auf den Bildschirm.

Getestet wurde mit Screenshots auf iPhone hell und dunkel, iPhone SE, Arabisch, iPad hoch und quer und einem Full-HD-Monitor. Dabei gab es keine Fehler auf der Seite.

<img src="../../screenshots/2026-12-12-v0.9-1-iphone-leer.png" width="200"> <img src="../../screenshots/2026-12-12-v0.9-2-iphone-ergebnis.png" width="200"> <img src="../../screenshots/2026-12-12-v0.9-3-iphone-aufgeklappt.png" width="200">

<img src="../../screenshots/2026-12-12-v0.9-7-ipad-hochkant.png" width="260"> <img src="../../screenshots/2026-12-12-v0.9-8-ipad-quer.png" width="380">

<img src="../../screenshots/2026-12-12-v0.9-9-monitor.png" width="640">
