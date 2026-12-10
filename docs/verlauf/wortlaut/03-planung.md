# 03 – Planung: Plattform und Technik (Wortlaut)

Datum: 10.12.2026

---

## Prompt 11

> warte noch,
>
> es soll ne webapp für apple geräte werden.
> sag mir erst mal deine empfehlung welche programmiersprache usw du verwendest

### Antwort

Für Apple-Geräte empfehle ich eine **PWA (Progressive Web App)**.

| | PWA (Web) | Native iOS-App (Swift) |
|---|---|---|
| Läuft auf | iPhone, iPad, Mac (Safari) und auch Android/Windows | nur Apple |
| Entwickeln auf Windows | ✅ geht | ❌ braucht einen Mac mit Xcode |
| Kosten | 0 € | 99 €/Jahr Apple-Developer-Account für den App Store |
| Installieren | Safari → Teilen → **„Zum Home-Bildschirm“** | App Store oder TestFlight |
| Hosting | kostenlos auf **GitHub Pages** | — |
| Offline | ✅ möglich | ✅ |

**Stack-Vorschlag:** HTML, CSS und **JavaScript** ohne Framework (klein und gut erklärbar), **Vite** als Werkzeug, `vite-plugin-pwa`, Daten im Browser (`localStorage`), Design im iOS-Stil, Veröffentlichung über **GitHub Actions → GitHub Pages**.

**Funktionen:** Gerät aus Liste wählen oder eigenes anlegen, Dauer eingeben, automatische Berechnung (**kWh = Watt × Stunden ÷ 1000**, **Kosten = kWh × Strompreis**), einstellbarer Strompreis, Liste mit Summe und Hochrechnung.

**Alternative:** React + TypeScript – für diesen Umfang aber Overkill.

---

## Prompt 12

> generell erst mal durchdiskutieren bevor du loslegst

*[Claude hat sich gemerkt: erst besprechen, dann bauen.]*

### Antwort

Verstanden. Ich habe mir gemerkt, dass wir erst besprechen und ich erst loslege, wenn du ausdrücklich Bescheid gibst.

Punkte zum Klären:
1. **Plattform** – PWA oder echte iOS-App?
2. **Sprache** – reines JavaScript oder React + TypeScript?
3. **Funktionen** – eigene Geräte? Hochrechnung? Diagramm? Spartipps?
4. **Strompreis** – fest oder einstellbar?
5. **Daten** – lokal speichern oder mit der Klasse teilen?
6. **Veröffentlichung** – z. B. über GitHub Pages?
7. **Rahmen** – Abgabetermin, Vorgaben vom Lehrer?

---

## Prompt 13

> ich will github pages verwenden

### Antwort

Gut, dann nehmen wir **GitHub Pages**. Die App wäre dann unter **`https://baumdoppelbaum.github.io/stromi/`** erreichbar.

- GitHub Pages hostet nur statische Webseiten → passt genau zur PWA.
- Daten können nur lokal auf dem Gerät gespeichert werden.
- Im kostenlosen GitHub-Plan muss das Repo **öffentlich** sein.

Dafür nötig: Im Repo *Settings → Pages → Source* auf **„GitHub Actions“** stellen und im Token **Workflows: Read and write** ergänzen.

Noch offen: Sprache, Funktionen, Strompreis, Abgabetermin.

---

## Prompt 14

> ok sprache darfst du entscheiden.
> funktionen erst mal gering halten. danach werden wir noch optimieren.
> strompreis einstellbar.
> abgabetermin ist erst mal egal.
>
> sosnt passt alles soweit

### Antwort

So würde ich Stromi bauen:

**Technik:** HTML, CSS und reines **JavaScript**, **Vite**, **PWA**, **GitHub Pages**.

**Funktionen (erste Version):**
1. Gerät aus einer kurzen Liste wählen
2. Nutzungsdauer in Stunden und Minuten
3. Strompreis einstellbar, Standard 0,38 €/kWh
4. Automatische Berechnung von kWh und Kosten
5. Liste der Einträge mit Summe und Löschen-Knopf
6. Speicherung auf dem Gerät

Soll ich mit diesem Plan loslegen?
