# 01 – GitHub-Zugang und Werkzeuge (Wortlaut)

Datum: 10.12.2026

---

## Prompt 1

> Wir wollen eine Webapp erstellen und diese soll auf Github versioniert werden.
>
> welche permissions brauchst du in dem token?

### Antwort

Am besten ein **Fine-grained Personal Access Token**, das nur für dieses eine Repository gilt.

**Empfohlenes Vorgehen**

1. **Leg das Repository selbst auf GitHub an.** Dann braucht das Token keine Admin-Rechte.
2. Erstell das Token unter *GitHub → Settings → Developer settings → Fine-grained tokens*:
   - **Repository access:** *Only select repositories* → nur das neue Repo
   - **Expiration:** zum Beispiel 30 bis 90 Tage

**Repository permissions**

| Permission | Stufe | Wofür |
|---|---|---|
| **Contents** | Read and write | Commits pushen, Branches anlegen |
| **Metadata** | Read | Pflicht, wird automatisch gesetzt |
| **Pull requests** | Read and write | PRs öffnen und kommentieren |
| **Workflows** | Read and write | Nur nötig, wenn ich GitHub Actions anlege (`.github/workflows/`) |
| **Actions** | Read | CI-Status und Logs lesen, wenn ein Build fehlschlägt |
| **Issues** | Read and write | Optional, falls wir mit Issues arbeiten |
| **Pages** | Read and write | Optional, nur für ein Deployment auf GitHub Pages |

**Administration** sollte ich nicht bekommen. Sie wäre nur nötig, wenn ich das Repo selbst anlegen soll. Dann müsste das Token aber auch Zugriff auf *All repositories* haben, was deutlich mehr Rechte bedeutet.

Falls du ein **classic Token** nimmst, reichen die Scopes `repo` und `workflow`. Es gilt dann aber für alle deine Repos.

**Wichtig: Token nicht in den Chat kopieren.** Melde die GitHub CLI selbst in deinem Terminal an (`gh auth login`) … Danach kann ich `git` und `gh` nutzen, ohne das Token je zu sehen. Alternativ kannst du dich im Browser anmelden, ganz ohne Token.

Sag mir Bescheid, wenn das Repo angelegt und `gh` angemeldet ist. Dann brauche ich noch den Repo-Namen und den geplanten Stack, zum Beispiel React/Vite, Next.js oder etwas anderes.

---

## Prompt 2

> ok hab n token, wie wikllst den haben

### Antwort

Bitte schick mir das Token nicht hier in den Chat. Melde dich damit selbst in deinem Terminal an. Das Token landet dann sicher im Windows-Anmeldespeicher, und ich kann `git` und `gh` nutzen, ohne es je zu sehen.

1. Prüfen, ob die GitHub CLI installiert ist: `gh --version` (falls nicht: `winget install --id GitHub.cli`)
2. Mit dem Token anmelden: `gh auth login` → *GitHub.com* → *HTTPS* → *Yes* → *Paste an authentication token*
3. Kontrollieren: `gh auth status`

Wenn dort „Logged in to github.com“ steht, sag Bescheid. Dazu brauche ich noch den **Repo-Namen** und den **Stack**.

---

## Prompt 3

> installier mir alles nötige

*[Claude hat geprüft, was installiert ist (nichts außer winget), und dann Git, GitHub CLI und Node.js per winget installiert.]*

### Antwort

Git, die GitHub CLI und Node.js mit npm sind installiert und starten:

| Tool | Version |
|---|---|
| Git | 2.56.1 |
| GitHub CLI (`gh`) | 2.106.1 |
| Node.js (LTS) | 26.15.0 |
| npm | 11.21.3 |

**Deine nächsten Schritte:** Neues Terminal öffnen, `gh auth login`, dann Name und E-Mail für Commits mit `git config --global user.name/user.email` festlegen, dann `gh auth status` prüfen.

---

## Prompt 4

> ich hab ein finegrained token

### Antwort

Ein Fine-grained Token funktioniert mit `gh auth login` genauso, du musst nichts anders machen. *(Schritt-für-Schritt-Anleitung wie oben.)*

Bei Fine-grained Tokens zeigt `gh auth status` keine Scopes an, das ist normal. Achte darauf, dass das Token für das richtige Repo freigegeben ist.

---

## Prompt 5

> will mich nicht einloggen in terminal

### Antwort

Das geht auch ohne Terminal. Zwei Möglichkeiten:

**Option A: Anmeldung im Browser beim ersten Push (am einfachsten).** Git für Windows bringt den **Git Credential Manager** mit. Beim ersten `git push` öffnet sich automatisch ein GitHub-Fenster. Nachteil: Das gilt nur für `git`, nicht für `gh` (keine Pull Requests, kein CI-Status).

**Option B: Token als Umgebungsvariable setzen (ohne Terminal).** Über „Umgebungsvariablen für dieses Konto bearbeiten“ eine Variable `GH_TOKEN` anlegen. Das Token wird dabei unverschlüsselt im Windows-Profil gespeichert.

Mein Vorschlag: **Option A**, wenn es dir nur ums Versionieren geht.

---

## Prompt 6

> browser

### Antwort

Gut, dann melden wir dich im Browser an. Beim ersten Push öffnet sich ein GitHub-Fenster, dort wählst du **„Sign in with your browser“** und klickst auf **Authorize**.

Ich brauche noch: **Repo-URL** (Repo ohne README anlegen), **Name und E-Mail** für die Commits (am besten die GitHub-Noreply-Adresse) und **was für eine Webapp** es werden soll.
