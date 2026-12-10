// Mehrsprachigkeit: Texte holen, Sprache wechseln, Sprache des Geräts erkennen.
// Die Texte selbst stehen in src/sprachen/ (eine Datei pro Sprache).
//
// Benutzung:  t('knopf.berechnen')                 -> "berechnen"
//             t('ergebnis.bis', { zeit: '22:00' }) -> Platzhalter {zeit} wird ersetzt

import { SPRACHEN } from './sprachen/index.js';

const DEUTSCH = SPRACHEN[0];
let aktuell = DEUTSCH;
let zahlLocale = 'de-DE';

/** Gibt den Text zu einem Schlüssel zurück und setzt {platzhalter} ein. Fehlt er, wird Deutsch genommen. */
export function t(schluessel, werte = {}) {
  const text = aktuell.texte[schluessel] ?? DEUTSCH.texte[schluessel] ?? schluessel;
  return text.replace(/\{(\w+)\}/g, (_, name) => werte[name] ?? '');
}

/** Locale für Zahlen- und Datumsformat, z. B. "de-DE". */
export function locale() {
  return zahlLocale;
}

export function aktuelleSprache() {
  return aktuell.code;
}

/** Wechselt die Sprache. Setzt auch lang und Schreibrichtung (rtl für Arabisch) der Seite. */
export function setzeSprache(code) {
  aktuell = SPRACHEN.find((s) => s.code === code) ?? DEUTSCH;
  const unterstuetzt = Intl.NumberFormat.supportedLocalesOf([aktuell.locale]).length > 0;
  zahlLocale = unterstuetzt ? aktuell.locale : aktuell.ersatz ?? 'de-DE';
  document.documentElement.lang = aktuell.code;
  document.documentElement.dir = aktuell.rtl ? 'rtl' : 'ltr';
}

/** Findet die passende Sprache zur Einstellung des iPhones/Browsers. Sonst Deutsch. */
export function erkenneSprache() {
  for (const tag of navigator.languages ?? [navigator.language]) {
    const klein = tag.toLowerCase();
    if (klein.startsWith('zh')) return 'zh-Hant'; // es gibt nur traditionelles Chinesisch
    if (klein.startsWith('tl') || klein.startsWith('fil')) return 'fil';
    const basis = klein.split('-')[0];
    const treffer = SPRACHEN.find((s) => s.code === basis);
    if (treffer) return treffer.code;
  }
  return 'de';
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
