// eco Hilfe: Spartipps mit ausgerechneter Einsparung, Wochenvergleich, Vergleiche und Quiz.
// Alle Annahmen sind in docs/eco-tipps.md erklärt.

import { daten, alleGeraete, findeGeraet } from './daten.js';
import { berechneKwh } from './rechner.js';
import { anteil } from './verlauf.js';

const MINUTE = 60000;

// ---------- Spartipps je Kategorie ----------
// spart(watt) = eingesparte kWh pro Jahr, wenn man den Tipp befolgt (watt = Leistung deines Geräts)
const HERDPLATTE_W = 1500;
const BACKOFEN_W = 3000;
const LADEGERAET_STANDBY_W = 0.3;

export const TIPPS = {
  // Halb so viel Wasser = halb so lange kochen: 4× am Tag je 1,5 min weniger
  wasserkocher: (watt) => berechneKwh(watt, 4 * 1.5) * 365,
  // 1 Stunde weniger fernsehen pro Tag
  fernseher: (watt) => berechneKwh(watt, 60) * 365,
  // Ladegerät nach dem Laden ausstecken: 20 h am Tag kein Standby
  handy: () => berechneKwh(LADEGERAET_STANDBY_W, 20 * 60) * 365,
  // Aufwärmen in der Mikrowelle (3 min) statt auf der Herdplatte (10 min), 1× am Tag
  mikrowelle: (watt) => (berechneKwh(HERDPLATTE_W, 10) - berechneKwh(watt, 3)) * 365,
  // Beutel/Filter wechseln, dann geht's schneller: 10 min weniger pro Woche
  staubsauger: (watt) => berechneKwh(watt, 10) * 52,
  // 1 Stunde weniger am Ladekabel pro Tag
  vape: (watt) => berechneKwh(watt, 60) * 365,
  // Airfryer (20 min) statt Backofen (30 min mit Vorheizen), 3× pro Woche
  airfryer: (watt) => (berechneKwh(BACKOFEN_W, 30) - berechneKwh(watt, 20)) * 3 * 52,
};

export const KATEGORIEN_REIHENFOLGE = Object.keys(TIPPS);

/** Beginn der aktuellen Woche (Montag 0:00) */
function wochenbeginn(jetzt) {
  const d = new Date(jetzt);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d;
}

/**
 * Tipps passend zu deinen Geräten: laufende Geräte + Geräte aus dem Verlauf dieser Woche.
 * Pro Kategorie wird das Gerät mit der höchsten Leistung genommen.
 * Gibt es keine, kommen Tipps für alle Kategorien (mit "andere Marke" = Durchschnitt).
 */
export function tippsFuerMich(jetzt = new Date()) {
  const ids = new Set(daten.aktiv.map((a) => a.id));
  const montag = +wochenbeginn(jetzt);
  for (const e of daten.verlauf) {
    if (e.ende > montag && e.start < +jetzt) e.posten.forEach((p) => ids.add(p.id));
  }
  const proKategorie = new Map();
  for (const id of ids) {
    const g = findeGeraet(id);
    if (!g || !(g.kategorie in TIPPS)) continue;
    const bisher = proKategorie.get(g.kategorie);
    if (!bisher || g.watt > bisher.watt) proKategorie.set(g.kategorie, g);
  }
  const eigene = proKategorie.size > 0;
  const kategorien = KATEGORIEN_REIHENFOLGE.filter((k) => !eigene || proKategorie.has(k));
  const liste = kategorien.map((k) => {
    const geraet = proKategorie.get(k) ?? alleGeraete().find((g) => g.id === `${k}-andere`);
    const kwh = TIPPS[k](geraet.watt);
    return { kategorie: k, geraet, kwh, euro: kwh * daten.preis };
  });
  return { eigene, liste };
}

// ---------- Wochenvergleich ----------

/**
 * Diese Woche (inkl. der berechneten Zeit, die noch läuft) im Vergleich zum gleichen Zeitraum letzte Woche.
 * Beispiel: Heute ist Donnerstag, berechnet bis 23:00 → Mo 0:00 bis Do 23:00, verglichen mit Mo–Do 23:00 letzte Woche.
 */
export function wochenvergleich(jetzt = new Date()) {
  const woche = 7 * 24 * 60 * MINUTE;
  const montag = +wochenbeginn(jetzt);
  let bis = +jetzt;
  for (const e of daten.verlauf) {
    if (e.start < montag + woche && e.ende > bis) bis = e.ende;
  }
  bis = Math.min(bis, montag + woche);
  const summe = (von, b) => daten.verlauf.reduce((s, e) => s + anteil(e, von, b).kwh, 0);
  const diese = summe(montag, bis);
  const letzte = summe(montag - woche, bis - woche);
  const prozent = letzte > 0 ? ((diese - letzte) / letzte) * 100 : null;
  return { diese, letzte, prozent };
}

// ---------- Zum Vergleich ----------
export const HANDY_LADUNG_KWH = 0.015; // ein Smartphone-Akku voll laden, inkl. Ladeverluste
export const E_AUTO_KWH_PRO_KM = 0.18;

export function vergleiche(kwh) {
  const tv = alleGeraete().find((g) => g.id === 'fernseher-andere');
  return {
    handy: kwh / HANDY_LADUNG_KWH,
    tvStunden: kwh / (tv.watt / 1000),
    km: kwh / E_AUTO_KWH_PRO_KM,
  };
}

// ---------- Quiz ----------
// Die Antworten werden mit den aktuellen Watt-Zahlen ausgerechnet – auch wenn man sie in den Einstellungen ändert.

const g = (id) => findeGeraet(id);

function option(geraet, minuten, anzahl = 1) {
  return { geraet, minuten, anzahl, kwh: berechneKwh(geraet.watt, minuten) * anzahl };
}

export function quizFragen() {
  return [
    { typ: 'mehr', optionen: [option(g('fernseher-samsung'), 60), option(g('wasserkocher-bosch'), 5)] },
    { typ: 'mehr', optionen: [option(g('staubsauger-miele'), 30), option(g('fernseher-lg'), 180)] },
    { typ: 'mehr', optionen: [option(g('handy-apple-iphone'), 120, 7), option(g('mikrowelle-siemens'), 10)] },
    { typ: 'kosten', geraet: g('airfryer-ninja'), minuten: 60, faktoren: [0.1, 1, 10] },
    { typ: 'wieLange', geraet: g('fernseher-samsung'), faktoren: [0.1, 1, 10] },
  ].map((f) => {
    if (f.typ === 'mehr') {
      const richtig = f.optionen[0].kwh >= f.optionen[1].kwh ? 0 : 1;
      return { ...f, richtig };
    }
    // Bei Zahlenfragen: richtige Antwort + zwei falsche (× 0,1 und × 10), Reihenfolge je Frage verschieden
    const wert = f.typ === 'kosten'
      ? berechneKwh(f.geraet.watt, f.minuten) * daten.preis // €
      : 1000 / f.geraet.watt; // Stunden für 1 kWh
    const werte = f.faktoren.map((x) => wert * x);
    const reihenfolge = f.typ === 'kosten' ? [1, 0, 2] : [2, 1, 0];
    return { ...f, wert, werte: reihenfolge.map((i) => werte[i]), richtig: reihenfolge.indexOf(1) };
  });
}
