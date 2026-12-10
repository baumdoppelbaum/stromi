// Das eco-Fenster (Spartipps, Wochenvergleich, Vergleiche) und das Quiz.

import { t } from './i18n.js';
import { daten } from './daten.js';
import { formatEuro, formatKwh, formatZahl, formatWatt, formatDauer } from './rechner.js';
import { tippsFuerMich, wochenvergleich, vergleiche, quizFragen } from './eco.js';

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

export function oeffneEco() {
  const inhalt = $('eco-inhalt');
  inhalt.replaceChildren();

  // 1. Tipps zu deinen Geräten
  const { eigene, liste } = tippsFuerMich();
  inhalt.append(neu('h3', 'abschnitt', t(eigene ? 'eco.abschnitt.geraete' : 'eco.abschnitt.alle')));
  const tipps = neu('ul', 'tipp-liste');
  for (const tipp of liste) {
    const li = neu('li', 'tipp');
    li.append(neu('span', 'tipp-icon', tipp.geraet.icon));
    const text = neu('div', 'tipp-text');
    text.append(
      neu('strong', '', `${t('kategorie.' + tipp.kategorie)} · ${tipp.geraet.kurz} (${formatWatt(tipp.geraet.watt)})`),
      neu('p', '', t('eco.tipp.' + tipp.kategorie)),
      neu('p', 'tipp-spart', '💡 ' + t('eco.spart.' + tipp.kategorie, { kwh: formatKwh(tipp.kwh), euro: formatEuro(tipp.euro) })),
    );
    li.append(text);
    tipps.append(li);
  }
  inhalt.append(tipps);

  // 2. Wochenvergleich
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
  }

  // 3. Zum Vergleich
  inhalt.append(neu('h3', 'abschnitt', t('eco.abschnitt.vergleich')));
  if (w.diese === 0) {
    inhalt.append(neu('p', 'leise', t('eco.vergleich.keine')));
  } else {
    const v = vergleiche(w.diese);
    inhalt.append(neu('p', '', t('eco.vergleich.text', { kwh: formatKwh(w.diese) })));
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

  // 4. Allgemeine Tipps
  inhalt.append(neu('h3', 'abschnitt', t('eco.abschnitt.allgemein')));
  const allgemein = neu('ul', 'allgemein-liste');
  for (const nr of [1, 2, 3, 4]) allgemein.append(neu('li', '', t('eco.allgemein.' + nr)));
  inhalt.append(allgemein);

  // 5. Quiz
  inhalt.append(neu('h3', 'abschnitt', t('eco.abschnitt.quiz')));
  const start = neu('button', 'knopf knopf-eco', '🧠 ' + t('eco.quiz.start'));
  start.type = 'button';
  start.addEventListener('click', starteQuiz);
  inhalt.append(start);

  $('dlg-eco').showModal();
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
