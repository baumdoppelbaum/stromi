// Das eco-Fenster (Spartipps, Wochenvergleich, Vergleiche) und das Quiz.

import { t } from './i18n.js';
import { daten } from './daten.js';
import { formatEuro, formatKwh, formatZahl, formatWatt, formatDauer, format } from './rechner.js';
import { hatBeispieldaten, kalenderwoche } from './verlauf.js';
import {
  tippsFuerMich, wochenvergleich, vergleiche, quizFragen,
  auswertung, trend, tageMitDaten, ZEITRAEUME,
} from './eco.js';
import { richteWischenEin } from './wischen.js';

const $ = (id) => document.getElementById(id);

function neu(tag, klasse, text) {
  const el = document.createElement(tag);
  if (klasse) el.className = klasse;
  if (text !== undefined) el.textContent = text;
  return el;
}

/** Zahl sinnvoll runden: große Zahlen ohne, kleine mit Nachkommastellen */
function rund(x) {
  if (x >= 100) return formatZahl(Math.round(x), 0);
  if (x >= 10) return formatZahl(x, 0);
  return formatZahl(x, 1);
}

// ---------- eco-Fenster ----------

let gewaehlterZeitraum = 'vierWochen';

const datumKurz = (ms) => format(Intl.DateTimeFormat, { day: 'numeric', month: 'short' }).format(new Date(ms));
const wochentagLang = (i) => format(Intl.DateTimeFormat, { weekday: 'long' }).format(new Date(2024, 0, 1 + i)); // 1.1.2024 = Montag
const wochentagDatum = (ms) => format(Intl.DateTimeFormat, { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(ms));

/** Kleiner Balken (0–1) */
function balken(anteil, klasse = '') {
  const aussen = neu('div', 'mini-balken ' + klasse);
  const innen = neu('div', 'mini-balken-wert');
  innen.style.inlineSize = `${Math.max(anteil * 100, anteil > 0 ? 2 : 0)}%`;
  aussen.append(innen);
  return aussen;
}

/** Text zur echten Nutzung für einen Spartipp */
function echtText(tipp) {
  const w = tipp.echt;
  const werte = { kwh: formatKwh(tipp.kwh), euro: formatEuro(tipp.euro) };
  if ('mal' in w) werte.mal = formatZahl(w.mal, w.mal < 10 ? 1 : 0);
  if ('dauer' in w) werte.dauer = formatDauer(Math.round(w.dauer));
  if ('weniger' in w) werte.weniger = formatDauer(w.weniger);
  return t('eco.echt.' + tipp.kategorie, werte);
}

function zeigeDeineAuswertung(inhalt, a) {
  // Hier kann man zwischen den Zeiträumen wischen (siehe richteEcoWischenEin)
  const bereich = neu('div', 'wisch-bereich');
  inhalt.append(bereich);
  inhalt = bereich;
  inhalt.append(neu('h3', 'abschnitt', t('eco.abschnitt.auswertung')));

  const umschalter = neu('div', 'umschalter');
  umschalter.setAttribute('role', 'tablist');
  umschalter.dataset.tropfen = 'eco-zeitraum'; // damit der Tropfen nach dem Neuzeichnen weitergleitet
  for (const art of ZEITRAEUME) {
    const b = neu('button', art === gewaehlterZeitraum ? 'aktiv' : '', t('eco.zeitraum.' + art));
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', art === gewaehlterZeitraum);
    b.addEventListener('click', () => {
      gewaehlterZeitraum = art;
      zeichneEco();
    });
    umschalter.append(b);
  }
  inhalt.append(umschalter);
  // alles unter dem Umschalter geht beim Wischen mit dem Finger mit
  const mit = neu('div', 'wisch-inhalt');
  inhalt.append(mit);
  inhalt = mit;

  if (tageMitDaten() < 3) {
    inhalt.append(neu('p', 'leise', t('eco.auswertung.zuWenig')));
    return;
  }
  const kopf = neu('p', 'auswertung-kopf');
  const zeit = neu('span', '', `${datumKurz(a.von)} – ${datumKurz(a.bis)}`);
  kopf.append(zeit, document.createTextNode(` · ${formatKwh(a.kwh)} · ${formatEuro(a.euro)}`));
  inhalt.append(kopf);
  if (hatBeispieldaten()) inhalt.append(neu('p', 'leise klein', 'ℹ️ ' + t('eco.auswertung.beispiel')));
  if (a.kwh === 0) {
    inhalt.append(neu('p', 'leise', t('eco.auswertung.leer')));
    return;
  }

  // Größte Stromfresser mit kleinen Balken + wie oft und wie lange
  inhalt.append(neu('h4', 'unterabschnitt', t('eco.stromfresser.titel')));
  const liste = neu('ul', 'fresser-liste');
  const groesster = a.geraete[0].anteil;
  for (const g of a.geraete.slice(0, 3)) {
    const li = neu('li', 'fresser');
    li.append(neu('span', 'tipp-icon', g.icon));
    const text = neu('div', 'fresser-text');
    const zeile = neu('div', 'fresser-zeile');
    zeile.append(neu('strong', '', g.name), neu('span', 'fresser-prozent', formatZahl(g.anteil * 100, 0) + ' %'));
    let nutzung = t('eco.nutzung.mal', { anzahl: formatZahl(g.anzahl, 0), dauer: formatDauer(Math.round(g.minuten / g.anzahl)) });
    if (a.tage >= 14) nutzung += ' · ' + t('eco.nutzung.proWoche', { n: formatZahl((g.anzahl / a.tage) * 7, 1) });
    text.append(
      zeile,
      balken(groesster > 0 ? g.anteil / groesster : 0),
      neu('p', 'leise klein', `${formatKwh(g.kwh)} · ${formatEuro(g.euro)} · ${nutzung}`),
    );
    li.append(text);
    liste.append(li);
  }
  inhalt.append(liste);

  // Wann am meisten
  if (a.tageImZeitraum >= 2) {
    const tag = a.wochentag.indexOf(Math.max(...a.wochentag));
    const [zeitKey] = Object.entries(a.tageszeiten).sort((x, y) => y[1] - x[1])[0];
    inhalt.append(neu('h4', 'unterabschnitt', t('eco.wann.titel')));
    inhalt.append(neu('p', '', t('eco.wann.text', { tag: wochentagLang(tag), zeit: t('eco.wann.' + zeitKey) })));
  }

  // Auffälligkeiten
  if (a.auffaellig.length) {
    inhalt.append(neu('h4', 'unterabschnitt', t('eco.auffaellig.titel')));
    for (const x of a.auffaellig) {
      inhalt.append(neu('p', 'auffaellig', '⚠️ ' + t('eco.auffaellig.text', {
        datum: wochentagDatum(x.start),
        geraet: `${x.icon} ${x.name}`,
        dauer: formatDauer(Math.round(x.dauer)),
        normal: formatDauer(Math.round(x.normal)),
      })));
    }
  }
}

function zeigeTrend(inhalt) {
  const tr = trend();
  const max = Math.max(...tr.wochen.map((w) => w.kwh));
  if (max === 0) return;
  const box = neu('div', 'trend');
  for (const w of tr.wochen) {
    const zeile = neu('div', 'trend-zeile');
    zeile.append(
      neu('span', 'trend-kw', t('verlauf.kw', { nr: kalenderwoche(new Date(w.von)) })),
      balken(w.kwh / max, w.laeuft ? 'laeuft' : ''),
      neu('span', 'trend-wert', formatKwh(w.kwh)),
    );
    box.append(zeile);
  }
  inhalt.append(box);
  if (tr.weniger >= 2) inhalt.append(neu('p', 'woche-urteil gut', t('eco.trend.weniger', { n: tr.weniger })));
  else if (tr.mehr >= 2) inhalt.append(neu('p', 'woche-urteil', t('eco.trend.mehr', { n: tr.mehr })));
}

/** eco Hilfe als eigene Ansicht (über die Leiste unten) neu zeichnen. */
export function zeigeEco() {
  richteEcoWischenEin();
  zeichneEco();
}

/** Einmal: in „Deine Auswertung“ zwischen den Zeiträumen wischen */
function richteEcoWischenEin() {
  if (richteEcoWischenEin.fertig) return;
  richteEcoWischenEin.fertig = true;
  const flaeche = $('eco-inhalt'); // bleibt, sein Inhalt wird bei jedem Zeichnen neu gebaut
  richteWischenEin({
    flaeche,
    erlaubt: (ziel) => !!ziel.closest('.wisch-bereich'),
    inhalt: () => flaeche.querySelector('.wisch-bereich .wisch-inhalt'),
    anzahl: () => ZEITRAEUME.length,
    index: () => ZEITRAEUME.indexOf(gewaehlterZeitraum),
    wechsle: (i) => {
      gewaehlterZeitraum = ZEITRAEUME[i];
      zeichneEco();
    },
  });
}

function zeichneEco() {
  const inhalt = $('eco-inhalt');
  inhalt.replaceChildren();
  const a = auswertung(gewaehlterZeitraum);

  // 1. Deine Auswertung
  zeigeDeineAuswertung(inhalt, a);

  // 2. Wochenvergleich + Trend
  const w = wochenvergleich();
  inhalt.append(neu('h3', 'abschnitt', t('eco.abschnitt.woche')));
  if (w.diese === 0 && w.letzte === 0) {
    inhalt.append(neu('p', 'leise', t('eco.woche.keine')));
  } else {
    inhalt.append(neu('p', '', t('eco.woche.stand', { jetzt: formatKwh(w.diese), vorher: formatKwh(w.letzte) })));
    let urteil = '';
    let klasse = 'woche-urteil';
    if (w.prozent === null) urteil = ''; // letzte Woche nichts berechnet → kein Vergleich möglich
    else if (Math.abs(w.prozent) < 3) urteil = t('eco.woche.gleich');
    else if (w.prozent < 0) {
      urteil = t('eco.woche.weniger', { prozent: formatZahl(-w.prozent, 0) + ' %' });
      klasse += ' gut';
    } else urteil = t('eco.woche.mehr', { prozent: formatZahl(w.prozent, 0) + ' %' });
    if (urteil) inhalt.append(neu('p', klasse, urteil));
    zeigeTrend(inhalt);
  }

  // 3. Spartipps (nach deiner echten Nutzung, größte Einsparung zuerst)
  const { eigene, liste } = tippsFuerMich(a);
  inhalt.append(neu('h3', 'abschnitt', t(eigene ? 'eco.abschnitt.geraete' : 'eco.abschnitt.alle')));
  const tipps = neu('ul', 'tipp-liste');
  for (const tipp of liste) {
    const li = neu('li', 'tipp');
    li.append(neu('span', 'tipp-icon', tipp.geraet.icon));
    const text = neu('div', 'tipp-text');
    const spart = tipp.echt
      ? echtText(tipp)
      : t('eco.spart.' + tipp.kategorie, { kwh: formatKwh(tipp.kwh), euro: formatEuro(tipp.euro) });
    text.append(
      neu('strong', '', `${t('kategorie.' + tipp.kategorie)} · ${tipp.geraet.kurz} (${formatWatt(tipp.geraet.watt)})`),
      neu('p', '', t('eco.tipp.' + tipp.kategorie)),
      neu('p', 'tipp-spart', '💡 ' + spart),
    );
    li.append(text);
    tipps.append(li);
  }
  inhalt.append(tipps);

  // 4. Zum Vergleich (gewählter Zeitraum)
  inhalt.append(neu('h3', 'abschnitt', t('eco.abschnitt.vergleich')));
  if (a.kwh === 0) {
    inhalt.append(neu('p', 'leise', t('eco.vergleich.keine')));
  } else {
    const v = vergleiche(a.kwh);
    inhalt.append(neu('p', '', t('eco.vergleich.text', { kwh: formatKwh(a.kwh) })));
    const kacheln = neu('div', 'vergleich-kacheln');
    for (const [icon, wert, key] of [
      ['📱', v.handy, 'eco.vergleich.handy'],
      ['📺', v.tvStunden, 'eco.vergleich.tv'],
      ['🚗', v.km, 'eco.vergleich.auto'],
    ]) {
      const k = neu('div', 'vergleich-kachel');
      k.append(neu('span', 'vergleich-icon', icon), neu('span', '', t(key, { n: rund(wert) })));
      kacheln.append(k);
    }
    inhalt.append(kacheln);
  }

  // 5. Allgemeine Tipps
  inhalt.append(neu('h3', 'abschnitt', t('eco.abschnitt.allgemein')));
  const allgemein = neu('ul', 'allgemein-liste');
  for (const nr of [1, 2, 3, 4]) allgemein.append(neu('li', '', t('eco.allgemein.' + nr)));
  inhalt.append(allgemein);

  // 6. Quiz
  inhalt.append(neu('h3', 'abschnitt', t('eco.abschnitt.quiz')));
  const start = neu('button', 'knopf knopf-eco', '🧠 ' + t('eco.quiz.start'));
  start.type = 'button';
  start.addEventListener('click', starteQuiz);
  inhalt.append(start);
}

// ---------- Quiz ----------

const quiz = { fragen: [], nr: 0, richtig: 0 };

function starteQuiz() {
  quiz.fragen = quizFragen();
  quiz.nr = 0;
  quiz.richtig = 0;
  zeigeFrage();
  $('dlg-quiz').showModal();
}

function optionText(o) {
  const dauer = o.anzahl > 1 ? `${o.anzahl} × ${formatDauer(o.minuten)}` : formatDauer(o.minuten);
  return `${o.geraet.icon} ${o.geraet.name}, ${dauer}`;
}

function rechnung(o) {
  const anzahl = o.anzahl > 1 ? `${o.anzahl} × ` : '';
  return `${o.geraet.icon} ${anzahl}${formatZahl(o.geraet.watt, 0)} W × ${formatZahl(o.minuten, 0)} ${t('einheit.min')} ÷ 60 ÷ 1000 = ${formatZahl(o.kwh, 3)} kWh`;
}

function zeigeFrage() {
  const f = quiz.fragen[quiz.nr];
  const inhalt = $('quiz-inhalt');
  inhalt.replaceChildren();
  inhalt.append(neu('p', 'leise klein', t('eco.quiz.frage', { nr: quiz.nr + 1, von: quiz.fragen.length })));
  inhalt.append(neu('p', 'quiz-frage', t('eco.quiz.' + f.typ)));

  let antworten;
  let erklaerung;
  if (f.typ === 'mehr') {
    antworten = f.optionen.map(optionText);
    erklaerung = f.optionen.map(rechnung);
  } else {
    inhalt.append(neu('p', 'quiz-geraet', `${f.geraet.icon} ${f.geraet.name} (${formatWatt(f.geraet.watt)})` +
      (f.typ === 'kosten' ? `, ${formatDauer(f.minuten)}` : '')));
    if (f.typ === 'kosten') {
      antworten = f.werte.map((x) => '≈ ' + formatEuro(x));
      const kwh = (f.geraet.watt * f.minuten) / 60 / 1000;
      erklaerung = [
        `${formatZahl(f.geraet.watt, 0)} W × ${formatZahl(f.minuten, 0)} ${t('einheit.min')} ÷ 60 ÷ 1000 = ${formatZahl(kwh, 3)} kWh`,
        `${formatZahl(kwh, 3)} kWh × ${formatZahl(daten.preis, 4)} €/kWh = ${formatEuro(f.wert)}`,
      ];
    } else {
      antworten = f.werte.map((x) => `≈ ${rund(x)} ${t('einheit.h')}`);
      erklaerung = [`1000 Wh ÷ ${formatZahl(f.geraet.watt, 0)} W = ${formatZahl(f.wert, 1)} ${t('einheit.h')}`];
    }
  }

  const knoepfe = neu('div', 'quiz-antworten');
  const rueckmeldung = neu('div', 'quiz-rueckmeldung');
  antworten.forEach((text, i) => {
    const b = neu('button', 'quiz-antwort', text);
    b.type = 'button';
    b.addEventListener('click', () => {
      knoepfe.querySelectorAll('button').forEach((x, j) => {
        x.disabled = true;
        if (j === f.richtig) x.classList.add('richtig');
      });
      const gut = i === f.richtig;
      if (gut) quiz.richtig++;
      else b.classList.add('falsch');
      rueckmeldung.append(neu('p', gut ? 'quiz-ergebnis gut' : 'quiz-ergebnis', t(gut ? 'eco.quiz.richtig' : 'eco.quiz.falsch')));
      for (const z of erklaerung) rueckmeldung.append(neu('p', 'quiz-rechnung', z));
      const weiter = neu('button', 'knopf', t(quiz.nr + 1 < quiz.fragen.length ? 'eco.quiz.weiter' : 'eco.quiz.auswertung'));
      weiter.type = 'button';
      weiter.addEventListener('click', () => {
        quiz.nr++;
        if (quiz.nr < quiz.fragen.length) zeigeFrage();
        else zeigeAuswertung();
      });
      rueckmeldung.append(weiter);
    });
    knoepfe.append(b);
  });
  inhalt.append(knoepfe, rueckmeldung);
}

function zeigeAuswertung() {
  const inhalt = $('quiz-inhalt');
  inhalt.replaceChildren();
  const alle = quiz.richtig === quiz.fragen.length;
  inhalt.append(neu('p', 'quiz-pokal', alle ? '🏆' : quiz.richtig >= 3 ? '🌱' : '💡'));
  inhalt.append(neu('p', 'quiz-frage zentriert', t('eco.quiz.ergebnis', { richtig: quiz.richtig, von: quiz.fragen.length })));
  const nochmal = neu('button', 'knopf', t('eco.quiz.nochmal'));
  nochmal.type = 'button';
  nochmal.addEventListener('click', starteQuiz);
  inhalt.append(nochmal);
}
