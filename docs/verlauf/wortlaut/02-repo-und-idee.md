# 02 – Repository und Projektidee (Wortlaut)

Datum: 10.12.2026

---

## Prompt 7

> öffne die seite

*[Claude hat github.com/new im eingebauten Browser geöffnet. Es erschien die GitHub-Anmeldung.]*

### Antwort

Ich habe github.com/new rechts im Browser geöffnet. Zuerst erscheint die GitHub-Anmeldung. **Melde dich dort bitte selbst an.** Passwörter darf ich nicht eingeben.

Danach: Repository-Name eintragen, Public oder Private wählen, **kein** Häkchen bei README/.gitignore/License, dann **Create repository**.

---

## Prompt 8

> ich hab schon ein repo und ein finegrained token

### Antwort

Passt, dann brauchst du die Seite nicht mehr.

Das Token kannst du sogar direkt verwenden. Beim ersten Push öffnet sich das Anmeldefenster des **Git Credential Manager**. Dort gibt es neben „Browser“ auch den Reiter **„Token“**. Da fügst du dein Fine-grained Token ein, ganz ohne Terminal und ohne dass ich es sehe.

Ich brauche noch: Repo-Link, Name und E-Mail, und was die Webapp machen soll.

---

## Prompt 9

> https://github.com/baumdoppelbaum/stromi

*[Claude hat mit `git ls-remote` geprüft, ob das Repo erreichbar ist.]*

### Antwort

Ich erreiche **baumdoppelbaum/stromi**. Es ist noch leer, ohne Branches und Commits, also können wir sauber starten. Das Token wird erst beim ersten Push abgefragt, im Fenster des Git Credential Manager unter dem Reiter **„Token“**.

Jetzt fehlt nur noch: Name und E-Mail, was Stromi machen soll (der Name klingt nach Strom – Verbrauch tracken, Zählerstände, Kosten?) und der Stack.

---

## Prompt 10

> genau wir haben ein schulprojekt mit dem thema stromverbrauch im alltag. wir wollen eine webapp erstellen die berechnen kann wie viel strom man vebraucht, in die webapp sollte man reinschreiben können, welches gerät man benutzt hat und wie lange. die webapp soll automatisch den stromverbrauch berechnnen und die kosten in euro anzeigen.

*[Claude hat begonnen, ein React-Projekt anzulegen. Das wurde abgebrochen.]*
