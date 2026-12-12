# 20 – Test-Version im Internet unter /stromi/v2/ (Wortlaut)

Datum: 12.12.2026

---

## Prompt 51

> zeigs mal im inbuild browser

### Antwort

Claude hat die Test-Version im eingebauten Browser der Claude-App geöffnet und mit zwei Geräten berechnet.

## Prompt 52

> ich seh nix im browser

## Prompt 53

> ich arbeite grad an meinem pc im keller, an diesem gerät will ich das im inbuild browser sehen. du musst doch checken über welchen client ich die nachricht schicke oder?

### Antwort

Die Sitzung läuft auf einem anderen PC, und der eingebaute Browser gehört zur Claude-App auf diesem PC. Über Remote Control wird nur der Chat übertragen, deshalb war auf dem PC im Keller nichts zu sehen.

## Prompt 54

> kann man die app auf dem branch nicht im internet öffnen?

### Antwort

Claude hat zwei Wege vorgeschlagen: eine zusätzliche Test-Adresse auf GitHub Pages oder eine private Vorschau im Claude-Account.

## Prompt 55

> ja mach aber bitte den link
> https://baumdoppelbaum.github.io/stromi/v2/

### Antwort

Claude hat die Test-Adresse eingerichtet:

- **`deploy.yml`** baut jetzt beide Branches und veröffentlicht sie zusammen:
  - `main` unter `/stromi/`
  - `weiterentwicklung` unter `/stromi/v2/`
- **`test-version.yml`** startet die Veröffentlichung auch bei jedem Push auf `weiterentwicklung`.
- **`vite.config.js`**:
  - Der Pfad ist einstellbar.
  - Der Offline-Speicher der echten App fängt Aufrufe von `/stromi/v2/` nicht mehr ab.
  - Die Test-Version heißt beim Installieren „Stromi v2“.
- **Eigener Speicher für die Test-Version:** Beide Versionen liegen auf derselben Internetadresse. Deshalb speichert die Test-Version unter einem eigenen Namen. Beim ersten Öffnen übernimmt sie eine Kopie der echten Daten. Was man in der Test-Version ändert, verändert die echte App nicht.

**Vorher lokal getestet**, mit beiden Versionen zusammen auf einem kleinen Webserver wie bei GitHub Pages:
- Die echte App zeigt weiter das alte Design.
- Die Test-Version zeigt das neue Design und hat eine Kopie der Daten.
- Ändert man in der Test-Version den Strompreis, bleibt er in der echten App gleich.
- Jede Version hat ihren eigenen Offline-Speicher.

Beim Test fiel ein Problem nur auf Windows auf: Git Bash schreibt `/stromi/v2/` in einen Windows-Pfad um. Auf GitHub (Linux) passiert das nicht. Lokal wurde deshalb über PowerShell gebaut.
