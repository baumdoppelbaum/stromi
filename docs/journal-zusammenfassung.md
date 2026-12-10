# Stromi – Zusammenfassung der App-Entwicklung

**Schulprojekt „Stromverbrauch im Alltag“ · Entwicklung am 10.12.2026 · Abgabe: Version 1.0**
App: https://baumdoppelbaum.github.io/stromi/

## Ziel

Eine App, in der man einträgt, **welche Geräte** laufen und **wie lange**. Die App rechnet aus, wie viel Strom (kWh)
das ist und was es kostet (€) – und gibt Tipps zum Stromsparen. Zielgeräte: iPhone, iPad und Mac.

## Vorgehen und Werkzeuge

- Wir haben die App zusammen mit der KI **Claude** (Claude Code von Anthropic) entwickelt. Wir haben gesagt, was die
  App können soll, Skizzen und unsere Geräteliste geliefert und alle Entscheidungen getroffen. Claude hat
  programmiert, getestet und dokumentiert.
- Unsere Regel: **erst besprechen, dann bauen.** Zu jedem Schritt hat Claude zuerst einen Vorschlag gemacht,
  Rückfragen gestellt und erst nach unserem „Go“ programmiert.
- Technik: eine **Web-App (PWA)** mit HTML, CSS und JavaScript. Sie läuft im Browser, lässt sich auf dem iPhone
  „Zum Home-Bildschirm“ hinzufügen und funktioniert auch offline. Veröffentlicht wird sie kostenlos über
  **GitHub Pages** – ein App-Store-Konto war dafür nicht nötig.
- Nach jedem Schritt: Rechnungen nachgeprüft, **Screenshots** gemacht und den Verlauf dokumentiert.

## Ablauf

| Schritt | Was entstanden ist |
|---|---|
| **Planung** | Entscheidung für eine Web-App, Rechenformel festgelegt: kWh = Watt × Stunden ÷ 1000, € = kWh × Strompreis |
| **Version 0.1** | Erster einfacher Rechner mit Platzhalter-Geräten und einstellbarem Strompreis (Standard 0,38 €/kWh) |
| **Skizzen & Design** | Unsere zwei Skizzen (Startseite, Verlauf) besprochen. Dazu entschieden: Knopf „Rechenweg“, 16 Sprachen, Reihenfolge der weiteren Schritte |
| **Version 0.2** | Startseite nach Skizze: Geräte suchen und hinzufügen, bunter Tacho, „bis wann laufen die Geräte?“, „berechnen“, „Rechenweg“ |
| **Version 0.3** | Einstellungen mit **16 Sprachen** (Arabisch von rechts nach links) und eigener Geräteliste |
| **Version 0.4** | **Unsere echte Geräteliste** (7 Kategorien × 5 Marken = 42 Geräte, jeweils mit Begründung der Watt-Werte) und eine Ansicht für iPad und Monitor |
| **Version 0.5** | **Verlauf** mit Säulendiagramm pro Tag/Woche in 5 Farben; jedes „berechnen“ wird automatisch gespeichert |
| **Version 0.6** | **eco Hilfe** mit Spartipps (mit ausgerechneter Ersparnis pro Jahr), Vergleichen (Handy-Ladungen, Fernsehstunden, E-Auto-km) und einem **Strom-Quiz** |
| **Benachrichtigungen** | Besprochen und bewusst weggelassen: ohne eigenen Server gehen auf dem iPhone keine echten Push-Nachrichten |
| **Version 0.7** | eco Hilfe wertet die **eigenen gespeicherten Daten** aus (größte Stromfresser, Wochentag, Trend, Auffälligkeiten) – komplett auf dem Gerät, ohne KI-Dienst und ohne Daten zu verschicken. Beim Berechnen jetzt **Uhrzeit oder Dauer** eingeben |
| **Feinschliff** | Dauer startet bei 0 h 0 min; neue Versionen erscheinen sofort nach dem Öffnen |
| **Version 1.0** | Abgabe-Version festgehalten, Dokumentation abgeschlossen |

## Probleme und Lösungen

- **Rundungsfehler im Rechenweg:** Es wurde zu früh gerundet, die Summe passte nicht genau → Rundung erst am Ende.
- **Arabisch:** Zahlenbereiche wurden falsch herum angezeigt („kWh 1 >“) → Bereiche immer von links nach rechts.
- **Wochenvergleich zeigte 0 kWh** direkt nach dem Berechnen, weil nur „bis jetzt“ gezählt wurde → die berechnete
  Zeit zählt jetzt mit, so passt der Wert zum Diagramm.
- **Neue Version war nicht zu sehen:** Die App speichert sich zum Offline-Nutzen auf dem Gerät, die neue Version
  wartete, bis die App ganz geschlossen war → Updates werden jetzt sofort aktiviert.
- **KI-Übersetzungen:** Niemand von uns kann alle 16 Sprachen prüfen → die App zeigt einen Hinweis, dass die
  Übersetzungen von einer KI stammen.

## Ergebnis (Version 1.0)

- Geräte suchen und hinzufügen, **Uhrzeit oder Dauer** eingeben, berechnen: Watt, kWh und € mit **Rechenweg**
- **42 Geräte** aus unserer Liste plus eigene Geräte, Strompreis einstellbar
- **Verlauf** mit Säulendiagramm pro Tag und Woche
- **eco Hilfe** mit persönlicher Auswertung, Spartipps, Vergleichen und Quiz
- **16 Sprachen**, heller und dunkler Modus, iPhone, iPad und Monitor, offline nutzbar
- Alle Daten bleiben auf dem Gerät

## Was wir gelernt haben

- Genau beschreiben, was man will – und Rückfragen der KI ernst nehmen. Vieles (z. B. Benachrichtigungen, KI-Texte)
  haben wir nach dem Besprechen anders entschieden als zuerst gedacht.
- Ergebnisse der KI **nachprüfen**: Beim Nachrechnen sind mehrere Fehler aufgefallen, die man sonst übersehen hätte.
- Eine App ist nie ganz fertig: Ideen für später (z. B. Benachrichtigungen) entwickeln wir im Branch
  `weiterentwicklung` weiter, ohne die abgegebene Version zu verändern.

## Zahlen

16 Entwicklungsschritte · 42 Anfragen an die KI · 8 Versionen (0.1 bis 1.0) · 42 Geräte · 16 Sprachen ·
49 Screenshots

Ausführlich: [projektverlauf-gesamt.md](projektverlauf-gesamt.md) (alle Anfragen und Antworten wörtlich mit Screenshots)

<img src="screenshots/2026-12-10-v0.7-1-iphone-dauer-eingabe.png" width="180"> <img src="screenshots/2026-12-10-v0.5-1-iphone-tag.png" width="180"> <img src="screenshots/2026-12-10-v0.7-2-iphone-auswertung.png" width="180">
