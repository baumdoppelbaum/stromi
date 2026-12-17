// Der Verlauf: jede Berechnung wird als Eintrag gespeichert.
//
// Eintrag = {
//   id, start, ende,          Zeitpunkte in Millisekunden (start = Zeitpunkt von "berechnen")
//   preis,                    Strompreis in €/kWh zum Zeitpunkt der Berechnung
//   posten: [{ id, name, icon, watt }],   die Geräte, die liefen
//   beispiel?: true           Beispieldaten (können wieder entfernt werden)
// }
//
// Für das Diagramm wird ausgerechnet, wie viel von jedem Eintrag in einen Tag (oder eine Woche) fällt.
// Läuft etwas über Mitternacht, wird der Verbrauch auf beide Tage aufgeteilt.

import { daten, speichere, neueId } from './daten.js';
import { GERAETE, KATEGORIEN } from './geraete.js';
import { berechneKwh, STUFEN } from './rechner.js';

const MINUTE = 60000;

// ---------- Einträge ----------

/**
 * Speichert eine Berechnung. Wurde vorher schon etwas berechnet, das noch läuft,
 * wird dessen Rest durch die neue Berechnung ersetzt (der Teil bis jetzt bleibt erhalten).
 * So wird nichts doppelt gezählt, wenn man mehrmals auf "berechnen" tippt.
 * teile: [{ ende, posten }] – Geräte mit gleicher Laufzeit zusammen.
 * ersetzeTag: für einen anderen Tag als heute berechnet (Datumswähler) -> alles, was an diesem Tag
 *             beginnt, wird ersetzt. Was vom Vortag über Mitternacht hineinläuft, bleibt.
 */
export function trageEin({ start, preis, teile, ersetzeTag = false }) {
  if (ersetzeTag) {
    const von = new Date(start);
    von.setHours(0, 0, 0, 0);
    const bis = new Date(von);
    bis.setDate(bis.getDate() + 1);
    daten.verlauf = daten.verlauf.filter((e) => e.start < von.getTime() || e.start >= bis.getTime());
  } else daten.verlauf = daten.verlauf.filter((e) => {
    // Beispieldaten, was schon vorbei ist und was für später eingetragen ist (Datumswähler) bleibt
    if (e.beispiel || e.ende <= start || e.start > start) return true;
    if (e.start >= start - MINUTE) return false; // gerade eben erst berechnet -> ganz ersetzen
    e.ende = start; // lief schon eine Weile -> bis jetzt behalten
    return true;
  });
  // ein Eintrag je Laufzeit: Geräte, die gleich lange laufen, landen zusammen in einem Eintrag
  for (const { ende, posten } of teile) daten.verlauf.push({ id: neueId(), start, ende, preis, posten });
  speichere();
}

export function loescheEintrag(id) {
  daten.verlauf = daten.verlauf.filter((e) => e.id !== id);
  speichere();
}

export function loescheVerlauf() {
  daten.verlauf = [];
  speichere();
}

/** Gesamtleistung eines Eintrags in Watt. */
function wattVon(eintrag) {
  return eintrag.posten.reduce((s, p) => s + p.watt, 0);
}

/** kWh und € eines Eintrags, die in den Zeitraum [von, bis) fallen. */
export function anteil(eintrag, von, bis) {
  const minuten = Math.max(0, Math.min(eintrag.ende, bis) - Math.max(eintrag.start, von)) / MINUTE;
  const kwh = berechneKwh(wattVon(eintrag), minuten);
  return { kwh, euro: kwh * eintrag.preis };
}

/** Alle Einträge, die den Zeitraum berühren, mit ihrem Anteil – neueste zuerst. */
export function eintraegeIm(von, bis) {
  return daten.verlauf
    .filter((e) => e.start < bis && e.ende > von)
    .map((e) => ({ eintrag: e, ...anteil(e, von, bis) }))
    .sort((a, b) => b.eintrag.start - a.eintrag.start);
}

function summeIm(von, bis) {
  let kwh = 0;
  let euro = 0;
  for (const e of daten.verlauf) {
    const a = anteil(e, von, bis);
    kwh += a.kwh;
    euro += a.euro;
  }
  return { kwh, euro };
}

// ---------- Zeiträume ----------

function tagesbeginn(datum) {
  const d = new Date(datum);
  d.setHours(0, 0, 0, 0);
  return d;
}

function plusTage(datum, tage) {
  const d = new Date(datum);
  d.setDate(d.getDate() + tage);
  return d;
}

/** Montag der Woche, 0:00 Uhr */
function wochenbeginn(datum) {
  const d = tagesbeginn(datum);
  return plusTage(d, -((d.getDay() + 6) % 7));
}

/** Kalenderwoche nach ISO 8601 (wie in Deutschland üblich) */
export function kalenderwoche(datum) {
  const d = tagesbeginn(datum);
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7)); // Donnerstag dieser Woche
  const ersterDonnerstag = new Date(d.getFullYear(), 0, 4);
  return 1 + Math.round(((d - ersterDonnerstag) / 86400000 - 3 + ((ersterDonnerstag.getDay() + 6) % 7)) / 7);
}

export const ANZAHL_WOCHEN = 6;

/**
 * Säulen für das Diagramm.
 * modus 'tag':   die 7 Tage (Mo–So) einer Woche; versatz 0 = diese Woche, 1 = letzte Woche, ...
 * modus 'woche': 6 Wochen; versatz 0 = die letzten 6 Wochen, 1 = die 6 davor, ...
 */
export function saeulen(modus, versatz, jetzt = new Date()) {
  const liste = [];
  if (modus === 'tag') {
    const montag = plusTage(wochenbeginn(jetzt), -7 * versatz);
    for (let i = 0; i < 7; i++) {
      const von = plusTage(montag, i);
      liste.push({ von, bis: plusTage(von, 1) });
    }
  } else {
    const letzte = plusTage(wochenbeginn(jetzt), -7 * ANZAHL_WOCHEN * versatz);
    for (let i = ANZAHL_WOCHEN - 1; i >= 0; i--) {
      const von = plusTage(letzte, -7 * i);
      liste.push({ von, bis: plusTage(von, 7), kw: kalenderwoche(von) });
    }
  }
  return liste.map((s) => ({ ...s, ...summeIm(+s.von, +s.bis), heute: jetzt >= s.von && jetzt < s.bis }));
}

/** Gibt es Einträge vor diesem Zeitpunkt? (damit man nicht endlos ins Leere zurückblättert) */
export function gibtEsFrueher(zeitpunkt) {
  return daten.verlauf.some((e) => e.start < zeitpunkt);
}

/** Gibt es Einträge nach diesem Zeitpunkt? (im Datumswähler für die Zukunft eingetragen) */
export function gibtEsSpaeter(zeitpunkt) {
  return daten.verlauf.some((e) => e.ende > zeitpunkt);
}

// ---------- Farben im Diagramm ----------

// Grenzen in kWh pro Tag (für eine Woche × 7). Gelten nur für die eingetragenen Geräte, nicht für den ganzen Haushalt.
export const TAGES_GRENZEN = [1, 3, 5, 8];

export function grenzen(modus) {
  return TAGES_GRENZEN.map((g) => g * (modus === 'woche' ? 7 : 1));
}

export function stufeFuerKwh(kwh, modus) {
  const i = grenzen(modus).findIndex((g) => kwh < g);
  return STUFEN[i === -1 ? STUFEN.length - 1 : i];
}

// ---------- Beispieldaten ----------

// Typische Laufzeiten in Minuten [von, bis] je Kategorie
const LAUFZEIT = {
  fernseher: [90, 300],
  handy: [60, 150],
  mikrowelle: [3, 15],
  wasserkocher: [3, 8],
  staubsauger: [20, 60],
  vape: [30, 60],
  airfryer: [20, 60],
  lampe: [120, 300],
  kuehlschrank: [1440, 1440], // läuft den ganzen Tag
  waschmaschine: [200, 230],
  trockner: [170, 220],
};

/** Füllt die letzten 6 Wochen mit Beispielen. Gleicher Zufall bei jedem Laden (feste Startzahl). */
export function ladeBeispieldaten(jetzt = new Date()) {
  entferneBeispieldaten();
  let zahl = 20261210;
  const zufall = () => ((zahl = (zahl * 1103515245 + 12345) % 2147483648) / 2147483648);
  const zwischen = (a, b) => a + Math.floor(zufall() * (b - a + 1));

  const heute = tagesbeginn(jetzt);
  for (let tag = 7 * ANZAHL_WOCHEN - 1; tag >= 1; tag--) {
    const datum = plusTage(heute, -tag);
    const anzahl = zwischen(2, 7);
    for (let n = 0; n < anzahl; n++) {
      const kategorie = KATEGORIEN[zwischen(0, KATEGORIEN.length - 1)];
      const geraete = GERAETE.filter((g) => g.kategorie === kategorie.id && g.marke);
      const g = geraete[zwischen(0, geraete.length - 1)];
      const start = +datum + zwischen(7 * 60, 22 * 60) * MINUTE;
      const ende = start + zwischen(...LAUFZEIT[kategorie.id]) * MINUTE;
      daten.verlauf.push({
        id: neueId(),
        start,
        ende,
        preis: daten.preis,
        posten: [{ id: g.id, name: g.marke, icon: g.icon, watt: g.watt }],
        beispiel: true,
      });
    }
  }
  // Eine Auffälligkeit für die eco Hilfe: vor 5 Tagen lief der Staubsauger 3 Stunden (vergessen auszuschalten?)
  const sauger = GERAETE.find((g) => g.id === 'staubsauger-bosch');
  const start = +plusTage(heute, -5) + 15 * 60 * MINUTE;
  daten.verlauf.push({
    id: neueId(),
    start,
    ende: start + 180 * MINUTE,
    preis: daten.preis,
    posten: [{ id: sauger.id, name: sauger.marke, icon: sauger.icon, watt: sauger.watt }],
    beispiel: true,
  });
  speichere();
}

export function entferneBeispieldaten() {
  daten.verlauf = daten.verlauf.filter((e) => !e.beispiel);
  speichere();
}

export function hatBeispieldaten() {
  return daten.verlauf.some((e) => e.beispiel);
}
