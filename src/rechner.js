// Die Rechenlogik von Stromi.
//
//   Energie (kWh) = Leistung (W) × Zeit (h) ÷ 1000
//   Kosten (€)    = Energie (kWh) × Strompreis (€/kWh)

import { locale, t } from './i18n.js';

/** Verbrauch in Kilowattstunden für eine Leistung (Watt) und Dauer (Minuten). */
export function berechneKwh(watt, minuten) {
  const stunden = minuten / 60;
  return (watt * stunden) / 1000;
}

/** Kosten in Euro für einen Verbrauch (kWh) und einen Strompreis (€/kWh). */
export function berechneKosten(kwh, preisProKwh) {
  return kwh * preisProKwh;
}

/**
 * Minuten von "jetzt" bis zu einer Uhrzeit wie "22:00".
 * Liegt die Uhrzeit schon in der Vergangenheit, ist der nächste Tag gemeint.
 */
export function minutenBis(uhrzeit, jetzt = new Date()) {
  const [h, m] = uhrzeit.split(':').map(Number);
  const ziel = new Date(jetzt);
  ziel.setHours(h, m, 0, 0);
  let minuten = Math.round((ziel - jetzt) / 60000);
  if (minuten <= 0) minuten += 24 * 60;
  return minuten;
}

// ---- Verbrauchsstufen (Farben wie in der Skizze) ----
// Grenzen in Watt für die gerade laufende Leistung.
export const STUFEN = [
  { key: 'sparsam', bis: 100, farbe: '#3b82f6' },
  { key: 'normal', bis: 500, farbe: '#22c55e' },
  { key: 'mittel', bis: 1500, farbe: '#facc15' },
  { key: 'hoch', bis: 3000, farbe: '#f97316' },
  { key: 'zuHoch', bis: 5000, farbe: '#dc2626' },
];

export function stufeFuer(watt) {
  return STUFEN.find((s) => watt < s.bis) ?? STUFEN[STUFEN.length - 1];
}

/** Liest eine Zahl aus einem Eingabefeld, Komma oder Punkt sind erlaubt ("0,38" oder "0.38"). */
export function leseZahl(text) {
  const zahl = Number(String(text).trim().replace(',', '.'));
  return Number.isFinite(zahl) ? zahl : NaN;
}

// ---- Formatierung für die Anzeige (passend zur Sprache) ----

export function formatEuro(euro) {
  const format = new Intl.NumberFormat(locale(), { style: 'currency', currency: 'EUR' });
  if (euro > 0 && euro < 0.01) return '< ' + format.format(0.01);
  return format.format(euro);
}

export function formatZahl(zahl, stellen = 2) {
  return zahl.toLocaleString(locale(), { maximumFractionDigits: stellen });
}

export function formatKwh(kwh) {
  return formatZahl(kwh, kwh < 1 ? 3 : 2) + ' kWh';
}

export function formatWatt(watt) {
  return formatZahl(watt, 0) + ' W';
}

export function formatDauer(minuten) {
  const h = Math.floor(minuten / 60);
  const m = minuten % 60;
  const hText = `${formatZahl(h, 0)} ${t('einheit.h')}`;
  const mText = `${formatZahl(m, 0)} ${t('einheit.min')}`;
  if (h === 0) return mText;
  if (m === 0) return hText;
  return `${hText} ${mText}`;
}

export function stufeText(watt) {
  return t('stufe.' + stufeFuer(watt).key);
}
