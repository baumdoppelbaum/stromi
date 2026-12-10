// Alle Texte der App an einer Stelle.
// In Schritt 2 kommen hier weitere Sprachen dazu (eine Datei pro Sprache).
//
// Benutzung:  t('knopf.berechnen')            -> "berechnen"
//             t('ergebnis.bis', { zeit: '22:00' }) -> Platzhalter {zeit} wird ersetzt

const DE = {
  'app.untertitel': 'Wie viel Strom verbrauchst du?',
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
  'einstellungen.preis': 'Strompreis',
  'einstellungen.preisHinweis': 'Steht auf deiner Stromrechnung. Durchschnitt in Deutschland: ca. 0,38 €/kWh.',
  'einstellungen.bald': 'Sprachen und Geräteliste kommen im nächsten Schritt.',

  'eco.titel': 'eco Hilfe',
  'eco.bald': 'Hier bekommst du bald Spartipps passend zu deinen Geräten. 🌱',

  'verlauf.titel': 'Verlauf',
  'verlauf.bald': 'Hier kommt bald das Säulendiagramm mit deinem Tages- und Wochenverbrauch. 📊',
};

const SPRACHEN = { de: { locale: 'de-DE', texte: DE } };
let aktuell = SPRACHEN.de;

/** Gibt den Text zu einem Schlüssel zurück und setzt {platzhalter} ein. */
export function t(schluessel, werte = {}) {
  const text = aktuell.texte[schluessel] ?? DE[schluessel] ?? schluessel;
  return text.replace(/\{(\w+)\}/g, (_, name) => werte[name] ?? '');
}

/** Locale für Zahlen- und Datumsformat, z. B. "de-DE". */
export function locale() {
  return aktuell.locale;
}

/** Setzt alle Texte im HTML, die ein data-i18n-Attribut haben. */
export function uebersetzeSeite() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll('[data-i18n-label]').forEach((el) => {
    el.setAttribute('aria-label', t(el.dataset.i18nLabel));
  });
}
