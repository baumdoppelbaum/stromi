# 07 – Dokumentation (Wortlaut)

Datum: 10.12.2026

---

## Prompt 22

> dokumentier bitte in einem seperaten ordner gleich meine promts an dich und deine Antworten in den jeweiligen schritten.
> parallel dazu auch noch das gleiche nochmal abspeichern aber als von dir zusammengefasste version meiner anfragen und deiner antworten.
>
> ich will dass du danach wenn das projekt fertig ist, ein textdokument anlegst wo man den verlauf sehen kann mit meinen anfragen, deinen antworten und den dazugehörigen screenshots

*[Claude hat den Ordner `docs/verlauf/` mit den Unterordnern `wortlaut/` und `zusammenfassung/` angelegt, die Skizzen nach `docs/skizzen/` kopiert und sich gemerkt, den Verlauf nach jedem Schritt weiterzuführen und am Projektende ein Gesamtdokument zu erstellen.]*

### Antwort

Der Verlauf ist jetzt in `docs/verlauf/` dokumentiert – einmal wörtlich, einmal zusammengefasst, aufgeteilt in 7 Schritte. Ab jetzt ergänze ich beides nach jedem Schritt. Wenn das Projekt fertig ist, erstelle ich daraus ein Textdokument mit allen Anfragen, Antworten und Screenshots.

**Hinweis:** Euer Repo ist öffentlich, also kann nach dem Push jeder den Verlauf lesen, auch die Prompts. Es steht nichts Privates drin, kein Token und keine E-Mail.

Welchen Namen und welche E-Mail soll ich für die Commits eintragen?

---

## Prompt 23

> kannst du dummy werte nehmen?

*[Claude hat nur für dieses Repo den Namen „Stromi Team“ und die E-Mail „stromi-team@example.com“ eingetragen und den ersten Commit erstellt.]*

### Antwort

Ja. Ich habe für dieses Repo den Platzhalter **„Stromi Team“** mit **stromi-team@example.com** eingetragen. `example.com` ist eine reservierte Beispiel-Adresse, die niemandem gehört. Die Commits werden deshalb keinem GitHub-Konto zugeordnet, sondern nur unter diesem Namen angezeigt.

---

## Prompt 24 (während der Arbeit)

> brauchst du den finegrained token eigentlich noch?

### Antwort

Ich selbst nicht. Ich sehe ihn nie und brauche ihn auch nicht. **Git braucht ihn aber einmal**, nämlich beim ersten Push. Im Anmeldefenster kann man entweder den Token einfügen (er braucht dann *Contents* und *Workflows: Read and write*) oder sich über **„Sign in with your browser“** anmelden. Dann braucht man den Token gar nicht mehr. Windows merkt sich die Anmeldung.

---

## Prompt 25

> Ja, pushen

*[Claude hat gepusht. Die Anmeldung lief über den Browser. Danach hat Claude den GitHub-Actions-Lauf geprüft: Der Build war erfolgreich, die Veröffentlichung scheiterte mit „Ensure GitHub Pages has been enabled“, weil GitHub Pages im Repo noch nicht eingeschaltet war.]*

---

## Prompt 26

> Ist eingestellt

*[Claude hat den ergänzten Verlauf committet und gepusht. Der neue Lauf hat die App erfolgreich veröffentlicht. Danach hat Claude die Live-Seite in iPhone-Größe geprüft: Seite, App-Icon, Manifest und Offline-Modus funktionieren.]*

### Antwort

Stromi ist online: **https://baumdoppelbaum.github.io/stromi/**
