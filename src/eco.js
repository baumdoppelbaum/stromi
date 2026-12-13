// eco Hilfe: Spartipps mit ausgerechneter Einsparung, Wochenvergleich, Vergleiche und Quiz.
// Alle Annahmen sind in docs/eco-tipps.md erklärt.

import { daten, findeGeraet } from './daten.js';
import { berechneKwh } from './rechner.js';
import { anteil } from './verlauf.js';

const MINUTE = 60000;

// ---------- Spartipps je Kategorie ----------
// spart(watt) = eingesparte kWh pro Jahr, wenn man den Tipp befolgt (watt = Leistung deines Geräts)
const HERDPLATTE_W = 1500;
const BACKOFEN_W = 3000;
const LADEGERAET_STANDBY_W = 0.3;
const WAESCHE_60_KWH = 1.0; // normale 60-°C-Wäsche (vorsichtige Schätzung, siehe docs/eco-tipps.md)
const ECO_WAESCHE_MIN = 220; // so lange läuft Eco 40-60 ungefähr (3:40 h)
const TROCKNER_MIN = 180; // ein Trocknerdurchgang (3 h)
const KUEHL_2_GRAD = 0.12; // 7 °C statt 5 °C: je Grad ca. 6 % weniger Strom
const JAHR_MIN = 365 * 24 * 60;
/** Strom, den deine Waschmaschine pro Eco-Wäsche braucht, verglichen mit einer 60-°C-Wäsche */
const ecoErsparnis = (watt) => Math.max(0, WAESCHE_60_KWH - berechneKwh(watt, ECO_WAESCHE_MIN));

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
  // Licht aus beim Rausgehen: 2 h weniger am Tag
  lampe: (watt) => berechneKwh(watt, 120) * 365,
  // 7 °C statt 5 °C (läuft rund um die Uhr)
  kuehlschrank: (watt) => berechneKwh(watt, JAHR_MIN) * KUEHL_2_GRAD,
  // Eco 40-60 statt normal 60 °C, 3× pro Woche
  waschmaschine: (watt) => ecoErsparnis(watt) * 3 * 52,
  // 1× pro Woche Leine statt Trockner
  trockner: (watt) => berechneKwh(watt, TROCKNER_MIN) * 52,
};

export const KATEGORIEN_REIHENFOLGE = Object.keys(TIPPS);

/** Beginn der aktuellen Woche (Montag 0:00) */
function wochenbeginn(jetzt) {
  const d = new Date(jetzt);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d;
}

// ---------- Spartipps nach deiner echten Nutzung ----------
// n = Nutzung der Kategorie im gewählten Zeitraum: { malProWoche, minProTag, minProWoche }
// Ergebnis: eingesparte kWh pro Jahr + die Zahlen für den Text. null = zu wenig Nutzung → Standard-Annahme.
const rundeMin = (x) => Math.round(x);
export const TIPPS_ECHT = {
  // Jedes Mal 1,5 min kürzer kochen
  wasserkocher: (w, n) => ({ kwh: berechneKwh(w, 1.5) * n.malProWoche * 52, werte: { mal: n.malProWoche } }),
  // Halb so lange, höchstens 1 h weniger am Tag
  fernseher: (w, n) => {
    const weniger = rundeMin(Math.min(60, n.minProTag / 2));
    if (weniger < 1) return null;
    return { kwh: berechneKwh(w, weniger) * 365, werte: { dauer: n.minProTag, weniger } };
  },
  // Jedes Mal Mikrowelle (3 min) statt Herdplatte (10 min) – das sparst du schon
  mikrowelle: (w, n) => ({
    kwh: (berechneKwh(HERDPLATTE_W, 10) - berechneKwh(w, 3)) * n.malProWoche * 52,
    werte: { mal: n.malProWoche },
  }),
  // Halb so lange, höchstens 10 min weniger pro Woche
  staubsauger: (w, n) => {
    const weniger = rundeMin(Math.min(10, n.minProWoche / 2));
    if (weniger < 1) return null;
    return { kwh: berechneKwh(w, weniger) * 52, werte: { dauer: n.minProWoche, weniger } };
  },
  vape: (w, n) => {
    const weniger = rundeMin(Math.min(60, n.minProTag / 2));
    if (weniger < 1) return null;
    return { kwh: berechneKwh(w, weniger) * 365, werte: { dauer: n.minProTag, weniger } };
  },
  // Jedes Mal Airfryer (20 min) statt Backofen (30 min) – das sparst du schon
  airfryer: (w, n) => ({
    kwh: (berechneKwh(BACKOFEN_W, 30) - berechneKwh(w, 20)) * n.malProWoche * 52,
    werte: { mal: n.malProWoche },
  }),
  // Halb so lange Licht, höchstens 2 h weniger am Tag
  lampe: (w, n) => {
    const weniger = rundeMin(Math.min(120, n.minProTag / 2));
    if (weniger < 1) return null;
    return { kwh: berechneKwh(w, weniger) * 365, werte: { dauer: n.minProTag, weniger } };
  },
  // Jede Wäsche mit Eco 40-60 statt 60 °C – das sparst du schon
  waschmaschine: (w, n) => ({ kwh: ecoErsparnis(w) * n.malProWoche * 52, werte: { mal: n.malProWoche } }),
  // Die Hälfte der Trocknerzeit auf die Leine
  trockner: (w, n) => {
    const weniger = rundeMin(n.minProWoche / 2);
    if (weniger < 1) return null;
    return { kwh: berechneKwh(w, weniger) * 52, werte: { dauer: n.minProWoche, weniger } };
  },
};

/**
 * Tipps passend zu deinen Geräten: laufende Geräte + Geräte aus dem gewählten Zeitraum.
 * Pro Kategorie wird das Gerät mit der höchsten Leistung genommen.
 * Gibt es Nutzungsdaten, wird die Einsparung mit deiner echten Nutzung gerechnet (TIPPS_ECHT),
 * sonst mit der festen Annahme (TIPPS). Sortiert nach der größten Einsparung.
 * Gibt es gar keine Geräte, kommen Tipps für alle Kategorien (mit "andere Marke" = Durchschnitt).
 */
export function tippsFuerMich(a = auswertung('vierWochen')) {
  const proKategorie = new Map();
  const merke = (g) => {
    if (!g || !(g.kategorie in TIPPS)) return;
    const bisher = proKategorie.get(g.kategorie);
    if (!bisher || g.watt > bisher.watt) proKategorie.set(g.kategorie, g);
  };
  daten.aktiv.forEach((x) => merke(findeGeraet(x.id)));
  a.geraete.forEach((x) => merke(findeGeraet(x.id)));

  const eigene = proKategorie.size > 0;
  const kategorien = KATEGORIEN_REIHENFOLGE.filter((k) => !eigene || proKategorie.has(k));
  const liste = kategorien.map((k) => {
    const geraet = proKategorie.get(k) ?? findeGeraet(`${k}-andere`);
    const n = a.nutzung[k];
    const echt = n && TIPPS_ECHT[k] ? TIPPS_ECHT[k](geraet.watt, n) : null;
    const kwh = echt ? echt.kwh : TIPPS[k](geraet.watt);
    return { kategorie: k, geraet, kwh, euro: kwh * daten.preis, echt: echt?.werte ?? null };
  });
  liste.sort((x, y) => y.kwh - x.kwh);
  return { eigene, liste };
}

// ---------- Deine Auswertung ----------

const TAG = 24 * 60 * MINUTE;
export const ZEITRAEUME = ['woche', 'vierWochen', 'alles'];

/** Ende der Daten: jetzt, oder später, wenn eine Berechnung noch läuft. */
function datenEnde(jetzt) {
  let bis = +jetzt;
  for (const e of daten.verlauf) if (e.start <= +jetzt && e.ende > bis) bis = e.ende;
  return bis;
}

/** Zeitraum für die Auswertung: diese Woche (ab Montag), die letzten 4 Wochen oder alles. */
export function zeitraum(art, jetzt = new Date()) {
  const bis = datenEnde(jetzt);
  if (art === 'woche') {
    const von = +wochenbeginn(jetzt);
    return { von, bis: Math.min(bis, von + 7 * TAG) };
  }
  if (art === 'vierWochen') return { von: bis - 28 * TAG, bis };
  const erster = Math.min(+jetzt, ...daten.verlauf.map((e) => e.start));
  return { von: erster, bis };
}

function tageszeit(stunde) {
  if (stunde >= 6 && stunde < 12) return 'morgen';
  if (stunde >= 12 && stunde < 18) return 'mittag';
  if (stunde >= 18 && stunde < 22) return 'abend';
  return 'nacht';
}

function median(werte) {
  const s = [...werte].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

/** An wie vielen verschiedenen Tagen wurde überhaupt etwas berechnet? */
export function tageMitDaten() {
  return new Set(daten.verlauf.map((e) => new Date(e.start).toDateString())).size;
}

/**
 * Wertet den Verlauf im Zeitraum aus:
 *  geraete:        je Gerät kWh, €, Anteil, wie oft (anzahl) und wie lange (minuten) – größte zuerst
 *  nutzung:        je Kategorie mal pro Woche, Minuten pro Tag / Woche (für die Spartipps)
 *  wochentag:      kWh je Wochentag (0 = Montag), tageszeit: kWh je Tageszeit
 *  auffaellig:     Einsätze, die viel länger liefen als sonst (höchstens 3, neueste zuerst)
 */
export function auswertung(art, jetzt = new Date()) {
  const { von, bis } = zeitraum(art, jetzt);
  const tage = Math.max(1, (bis - von) / TAG);
  const proGeraet = new Map();
  const wochentag = Array(7).fill(0);
  const tageszeiten = { morgen: 0, mittag: 0, abend: 0, nacht: 0 };
  const tageImZeitraum = new Set();
  let kwh = 0;
  let euro = 0;

  for (const e of daten.verlauf) {
    const anfang = Math.max(e.start, von);
    const schluss = Math.min(e.ende, bis);
    if (schluss <= anfang) continue;
    const minuten = (schluss - anfang) / MINUTE;
    for (const p of e.posten) {
      const k = berechneKwh(p.watt, minuten);
      let g = proGeraet.get(p.id);
      if (!g) {
        const geraet = findeGeraet(p.id);
        g = {
          id: p.id,
          icon: geraet?.icon ?? p.icon,
          name: geraet?.name ?? p.name,
          kategorie: geraet?.kategorie ?? null,
          kwh: 0, euro: 0, anzahl: 0, minuten: 0,
        };
        proGeraet.set(p.id, g);
      }
      g.kwh += k;
      g.euro += k * e.preis;
      g.anzahl++;
      g.minuten += minuten;
      kwh += k;
      euro += k * e.preis;
    }
    // Wochentag und Tageszeit: in Stücke bis zur nächsten vollen Stunde aufteilen
    const watt = e.posten.reduce((s, p) => s + p.watt, 0);
    for (let t0 = anfang; t0 < schluss; ) {
      const d = new Date(t0);
      const naechste = new Date(d);
      naechste.setMinutes(60, 0, 0);
      const t1 = Math.min(+naechste, schluss);
      const k = berechneKwh(watt, (t1 - t0) / MINUTE);
      wochentag[(d.getDay() + 6) % 7] += k;
      tageszeiten[tageszeit(d.getHours())] += k;
      tageImZeitraum.add(d.toDateString());
      t0 = t1;
    }
  }

  const geraete = [...proGeraet.values()]
    .map((g) => ({ ...g, anteil: kwh > 0 ? g.kwh / kwh : 0 }))
    .sort((a, b) => b.kwh - a.kwh);

  // Nutzung je Kategorie
  const nutzung = {};
  for (const g of geraete) {
    if (!g.kategorie || g.kategorie === 'eigene') continue;
    const n = (nutzung[g.kategorie] ??= { anzahl: 0, minuten: 0 });
    n.anzahl += g.anzahl;
    n.minuten += g.minuten;
  }
  for (const n of Object.values(nutzung)) {
    n.malProWoche = (n.anzahl / tage) * 7;
    n.minProTag = n.minuten / tage;
    n.minProWoche = (n.minuten / tage) * 7;
  }

  // Auffälligkeiten: Laufzeit mindestens 3× so lang wie sonst üblich (Median) und mindestens 30 min länger
  const dauern = new Map();
  for (const e of daten.verlauf) {
    for (const p of e.posten) {
      if (!dauern.has(p.id)) dauern.set(p.id, []);
      dauern.get(p.id).push((e.ende - e.start) / MINUTE);
    }
  }
  const auffaellig = [];
  for (const e of daten.verlauf) {
    if (e.start >= bis || e.ende <= von) continue;
    const dauer = (e.ende - e.start) / MINUTE;
    for (const p of e.posten) {
      const alle = dauern.get(p.id);
      if (alle.length < 3) continue;
      const normal = median(alle);
      if (dauer >= 3 * normal && dauer - normal >= 30) {
        auffaellig.push({ start: e.start, id: p.id, icon: proGeraet.get(p.id).icon, name: proGeraet.get(p.id).name, dauer, normal });
      }
    }
  }
  auffaellig.sort((a, b) => b.start - a.start);

  return {
    von, bis, tage, kwh, euro, geraete, nutzung,
    wochentag, tageszeiten, tageImZeitraum: tageImZeitraum.size,
    auffaellig: auffaellig.slice(0, 3),
  };
}

/** Die letzten 4 Wochen (die letzte läuft noch) und wie viele Wochen hintereinander es weniger/mehr wurde. */
export function trend(jetzt = new Date()) {
  const woche = 7 * TAG;
  const montag = +wochenbeginn(jetzt);
  const wochen = [];
  for (let i = 3; i >= 0; i--) {
    const von = montag - i * woche;
    const kwhWoche = daten.verlauf.reduce((s, e) => s + anteil(e, von, von + woche).kwh, 0);
    wochen.push({ von, kwh: kwhWoche, laeuft: i === 0 });
  }
  // Nur fertige Wochen vergleichen (die ersten 3)
  const fertig = wochen.slice(0, 3).map((w) => w.kwh);
  let weniger = 0;
  let mehr = 0;
  // Wochen ohne Daten zählen nicht (da wurde wohl einfach nichts eingetragen)
  const beide = (i) => fertig[i] > 0 && fertig[i - 1] > 0;
  for (let i = fertig.length - 1; i > 0 && beide(i) && fertig[i] < fertig[i - 1]; i--) weniger++;
  for (let i = fertig.length - 1; i > 0 && beide(i) && fertig[i] > fertig[i - 1]; i--) mehr++;
  return { wochen, weniger, mehr };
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
  const tv = findeGeraet('fernseher-andere');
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
