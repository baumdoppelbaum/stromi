// Deutsch – die Grundsprache. Alle anderen Sprachen haben dieselben Schlüssel.
// Fehlt in einer Sprache ein Text, wird automatisch der deutsche genommen.
export default {
  'menu.label': 'Ansicht wechseln',
  'einstellungen.label': 'Einstellungen',

  'suche.platzhalter': 'Gerät suchen …',
  'suche.keine': 'Kein Gerät gefunden',
  'plus.label': 'Gerät hinzufügen',

  'aktiv.titel': 'Laufende Geräte',
  'aktiv.leer': 'Noch keine Geräte. Tippe auf ＋ oder suche ein Gerät.',
  'aktiv.entfernen': '{name} entfernen',

  'tacho.titel': 'Jetziger Verbrauch',
  'tacho.hinweis': 'Tippe auf „berechnen“',

  'stufe.sparsam': 'sparsamer Verbrauch',
  'stufe.normal': 'normaler Verbrauch',
  'stufe.mittel': 'mittelmäßiger Verbrauch',
  'stufe.hoch': 'hoher Verbrauch',
  'stufe.zuHoch': 'zu hoher Verbrauch',

  'bis.label': 'Bis wann laufen die Geräte?',
  'bis.dauer': 'noch {dauer}',

  'knopf.berechnen': 'berechnen',
  'knopf.rechenweg': 'Rechenweg',
  'knopf.eco': 'eco\nHilfe',
  'knopf.schliessen': 'Fertig',

  'ergebnis.bis': 'Bis {zeit} Uhr',
  'ergebnis.veraltet': 'Etwas wurde geändert – tippe nochmal auf „berechnen“.',
  'fehler.keineGeraete': 'Füge zuerst mindestens ein Gerät hinzu.',

  'rechenweg.titel': 'Rechenweg',
  'rechenweg.leer': 'Tippe zuerst auf „berechnen“, dann siehst du hier die Rechnung.',
  'rechenweg.formel': 'Energie (kWh) = Leistung (W) × Zeit (h) ÷ 1000\nZeit (h) = Minuten ÷ 60',
  'rechenweg.zeit': 'Zeit: jetzt bis {zeit} Uhr = {dauer} (≈ {stunden} h)',
  'rechenweg.jetzt': 'Leistung jetzt',
  'rechenweg.summe': 'Summe',
  'rechenweg.kosten': 'Kosten',

  'auswahl.titel': 'Gerät hinzufügen',

  'einstellungen.titel': 'Einstellungen',
  'einstellungen.sprache': 'Sprache',
  'einstellungen.uebersetzung': 'Die Übersetzungen wurden von einer KI erstellt und nicht von Muttersprachlern geprüft.',
  'einstellungen.preis': 'Strompreis',
  'einstellungen.preisHinweis': 'Steht auf deiner Stromrechnung. Durchschnitt in Deutschland: ca. 0,38 €/kWh.',
  'einstellungen.geraete': 'Geräte',
  'einstellungen.geraeteHinweis': 'Tippe auf ein Gerät, um es zu ändern.',
  'einstellungen.neuesGeraet': 'Neues Gerät',

  'geraet.titelNeu': 'Neues Gerät',
  'geraet.titelBearbeiten': 'Gerät bearbeiten',
  'geraet.name': 'Name',
  'geraet.symbol': 'Symbol (Emoji)',
  'geraet.watt': 'Leistung in Watt',
  'geraet.speichern': 'Speichern',
  'geraet.loeschen': 'Löschen',
  'geraet.zuruecksetzen': 'Auf Originalwert zurücksetzen',
  'geraet.abbrechen': 'Abbrechen',
  'geraet.eigenes': 'eigenes Gerät',
  'geraet.angepasst': 'angepasst',
  'geraet.fehlerName': 'Bitte gib einen Namen ein.',
  'geraet.fehlerWatt': 'Bitte gib eine Leistung zwischen 1 und 20.000 W ein.',
  'geraet.loeschenFrage': '„{name}“ wirklich löschen?',

  'eco.titel': 'eco Hilfe',
  'eco.bald': 'Hier bekommst du bald Spartipps passend zu deinen Geräten. 🌱',

  'verlauf.titel': 'Verlauf',

  'einheit.h': 'h',
  'einheit.min': 'min',

  // Verlauf (Säulendiagramm)
  'verlauf.tag': "Tagesverbrauch",
  'verlauf.woche': "Wochenverbrauch",
  'verlauf.frueher': "Früher",
  'verlauf.spaeter': "Später",
  'verlauf.zeitraum': "{von} bis {bis}",
  'verlauf.kw': "KW {nr}",
  'verlauf.summe': "Zusammen: {kwh} · {euro}",
  'verlauf.leer': "Noch keine Einträge in diesem Zeitraum. Tippe in der Echtzeit-Ansicht auf „berechnen“ – das Ergebnis landet automatisch hier.",
  'verlauf.keineDaten': "In diesem Zeitraum wurde nichts berechnet.",
  'verlauf.legende': "Bedeutung der Farben",
  'verlauf.loeschenFrage': "Diesen Eintrag aus dem Verlauf löschen?",
  'verlauf.gespeichert': "✓ Im Verlauf gespeichert",
  'verlauf.beispiel': "Beispiel",
  'einstellungen.verlauf': "Verlauf",
  'einstellungen.beispielLaden': "Beispieldaten laden",
  'einstellungen.beispielEntfernen': "Beispieldaten entfernen",
  'einstellungen.beispielHinweis': "Füllt die letzten 6 Wochen mit Beispielwerten, z. B. für eine Präsentation. Deine eigenen Einträge bleiben erhalten.",
  'einstellungen.verlaufLoeschen': "Ganzen Verlauf löschen",
  'einstellungen.verlaufLoeschenFrage': "Wirklich den ganzen Verlauf löschen? Das kann man nicht rückgängig machen.",

  // Gerätekategorien (Markennamen werden nicht übersetzt)
  'kategorie.fernseher': 'Fernseher',
  'kategorie.handy': 'Handy laden',
  'kategorie.mikrowelle': 'Mikrowelle',
  'kategorie.wasserkocher': 'Wasserkocher',
  'kategorie.staubsauger': 'Staubsauger',
  'kategorie.vape': 'Vape laden',
  'kategorie.airfryer': 'Airfryer',
  'kategorie.eigene': '⭐ Eigene Geräte',
  'marke.andere': 'andere Marke',
};
