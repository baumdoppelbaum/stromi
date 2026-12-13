// Die Verlauf-Ansicht: Säulendiagramm (Tag/Woche), Zeitraum, Legende und Details.

import { t } from './i18n.js';
import { findeGeraet } from './daten.js';
import { STUFEN, formatEuro, formatKwh, formatZahl, format } from './rechner.js';
import { saeulen, eintraegeIm, stufeFuerKwh, grenzen, gibtEsFrueher, loescheEintrag } from './verlauf.js';
import { richteWischenEin } from './wischen.js';

const zustand = {
  modus: 'tag', // 'tag' oder 'woche'
  versatz: 0, // 0 = aktueller Zeitraum, 1 = einer davor, ...
  gewaehlt: null, // Index der angetippten Säule
};

const $ = (id) => document.getElementById(id);

function neu(tag, klasse, text) {
  const el = document.createElement(tag);
  if (klasse) el.className = klasse;
  if (text !== undefined) el.textContent = text;
  return el;
}

const datum = (d, optionen) => format(Intl.DateTimeFormat, optionen).format(d);
const uhrzeit = (ms) => datum(new Date(ms), { hour: '2-digit', minute: '2-digit' });

/** kWh-Zahl über der Säule: kurz halten, damit sie auch auf dem iPhone passt */
function kurzeZahl(kwh) {
  if (kwh === 0) return '0';
  if (kwh < 10) return formatZahl(kwh, 2);
  if (kwh < 100) return formatZahl(kwh, 1);
  return formatZahl(kwh, 0);
}

function saeulenName(s) {
  return zustand.modus === 'tag' ? datum(s.von, { weekday: 'short' }) : t('verlauf.kw', { nr: s.kw });
}

export function zeigeVerlauf() {
  const liste = saeulen(zustand.modus, zustand.versatz);
  if (zustand.gewaehlt === null || zustand.gewaehlt >= liste.length) {
    // Standard: heute bzw. diese Woche, sonst die letzte Säule
    const heute = liste.findIndex((s) => s.heute);
    zustand.gewaehlt = heute === -1 ? liste.length - 1 : heute;
  }

  // Umschalter
  $('modus-tag').classList.toggle('aktiv', zustand.modus === 'tag');
  $('modus-woche').classList.toggle('aktiv', zustand.modus === 'woche');
  $('modus-tag').setAttribute('aria-selected', zustand.modus === 'tag');
  $('modus-woche').setAttribute('aria-selected', zustand.modus === 'woche');

  // Säulen – Höhe im Verhältnis zur höchsten Säule (mindestens bis zur "normal"-Grenze)
  const maximum = Math.max(...liste.map((s) => s.kwh), grenzen(zustand.modus)[1]);
  const diagramm = $('diagramm');
  diagramm.replaceChildren();
  liste.forEach((s, i) => {
    const spalte = neu('button', 'saeulen-spalte');
    spalte.type = 'button';
    spalte.classList.toggle('gewaehlt', i === zustand.gewaehlt);
    spalte.classList.toggle('heute', s.heute);
    spalte.setAttribute('aria-label', `${saeulenName(s)}: ${formatKwh(s.kwh)}`);
    const wert = neu('span', 'saeulen-wert');
    if (s.kwh > 0) wert.append(neu('strong', '', kurzeZahl(s.kwh)), neu('small', '', 'kWh'));
    const flaeche = neu('span', 'saeulen-flaeche');
    const saeule = neu('span', 'saeule');
    saeule.style.height = `${(s.kwh / maximum) * 100}%`;
    saeule.style.background = stufeFuerKwh(s.kwh, zustand.modus).farbe;
    if (s.kwh === 0) saeule.style.minHeight = '0'; // leere Tage: keine Säule
    flaeche.append(wert, saeule);
    spalte.append(flaeche, neu('span', 'saeulen-name', saeulenName(s)));
    spalte.addEventListener('click', () => {
      zustand.gewaehlt = i;
      zeigeVerlauf();
    });
    diagramm.append(spalte);
  });

  // Zeitraum und Summe
  const von = liste[0].von;
  const bis = new Date(liste[liste.length - 1].bis - 1);
  const lang = { day: 'numeric', month: 'long', year: 'numeric' };
  $('zeitraum').textContent = t('verlauf.zeitraum', { von: datum(von, lang), bis: datum(bis, lang) });
  $('zeitraum-vor').disabled = zustand.versatz === 0;
  $('zeitraum-zurueck').disabled = !gibtEsFrueher(+von);
  const kwh = liste.reduce((a, s) => a + s.kwh, 0);
  const euro = liste.reduce((a, s) => a + s.euro, 0);
  $('verlauf-summe').textContent = t('verlauf.summe', { kwh: formatKwh(kwh), euro: formatEuro(euro) });
  $('verlauf-summe').hidden = kwh === 0;
  $('verlauf-leer').hidden = kwh > 0;

  zeigeLegende();
  zeigeDetails(liste[zustand.gewaehlt]);
}

function zeigeLegende() {
  const g = grenzen(zustand.modus).map((x) => formatZahl(x, 0));
  const bereiche = [`< ${g[0]}`, `${g[0]}–${g[1]}`, `${g[1]}–${g[2]}`, `${g[2]}–${g[3]}`, `≥ ${g[3]}`];
  const legende = $('legende');
  legende.replaceChildren();
  // wie in der Skizze: von "zu hoch" oben bis "sparsam" unten
  [...STUFEN].reverse().forEach((stufe, i) => {
    const li = neu('li');
    const punkt = neu('span', 'legende-farbe');
    punkt.style.background = stufe.farbe;
    const bereich = neu('span', 'leise', `${bereiche[4 - i]} kWh`);
    bereich.dir = 'ltr'; // "< 1 kWh" auch auf Arabisch in dieser Reihenfolge
    li.append(punkt, neu('span', '', t('stufe.' + stufe.key)), bereich);
    legende.append(li);
  });
}

function zeigeDetails(s) {
  $('details-titel').textContent =
    zustand.modus === 'tag'
      ? datum(s.von, { weekday: 'long', day: 'numeric', month: 'long' })
      : `${t('verlauf.kw', { nr: s.kw })} · ${datum(s.von, { day: 'numeric', month: 'short' })} – ${datum(new Date(s.bis - 1), { day: 'numeric', month: 'short' })}`;

  const eintraege = eintraegeIm(+s.von, +s.bis);
  const liste = $('details-liste');
  liste.replaceChildren();
  for (const { eintrag, kwh, euro } of eintraege) {
    const namen = eintrag.posten.map((p) => findeGeraet(p.id)?.name ?? p.name);
    const icons = [...new Set(eintrag.posten.map((p) => p.icon))].join('');
    const li = neu('li', 'eintrag');
    li.append(neu('span', 'eintrag-icon', icons.length > 4 ? eintrag.posten[0].icon : icons));
    const text = neu('div', 'eintrag-text');
    let zeit = `${uhrzeit(eintrag.start)}–${uhrzeit(eintrag.ende)}`;
    if (zustand.modus === 'woche') zeit = `${datum(new Date(eintrag.start), { weekday: 'short' })} ${zeit}`;
    if (eintrag.beispiel) zeit += ` · ${t('verlauf.beispiel')}`;
    text.append(neu('strong', '', namen.join(', ')), neu('small', '', zeit));
    li.append(text);
    const zahlen = neu('div', 'eintrag-zahlen');
    zahlen.append(neu('strong', '', formatEuro(euro)), neu('small', '', formatKwh(kwh)));
    li.append(zahlen);
    const x = neu('button', 'loeschen', '✕');
    x.type = 'button';
    x.setAttribute('aria-label', t('verlauf.loeschenFrage'));
    x.addEventListener('click', () => {
      if (!confirm(t('verlauf.loeschenFrage'))) return;
      loescheEintrag(eintrag.id);
      zeigeVerlauf();
    });
    li.append(x);
    liste.append(li);
  }
  $('details-leer').hidden = eintraege.length > 0;
}

export function richteVerlaufEin() {
  const setzeModus = (modus) => {
    zustand.modus = modus;
    zustand.versatz = 0;
    zustand.gewaehlt = null;
    zeigeVerlauf();
  };
  $('modus-tag').addEventListener('click', () => setzeModus('tag'));
  $('modus-woche').addEventListener('click', () => setzeModus('woche'));
  // Auf der Diagramm-Karte zwischen Tag und Woche wischen
  const MODI = ['tag', 'woche'];
  const karte = document.querySelector('.diagramm-karte');
  richteWischenEin({
    flaeche: karte,
    inhalt: () => karte.querySelector('.wisch-inhalt'),
    anzahl: () => MODI.length,
    index: () => MODI.indexOf(zustand.modus),
    wechsle: (i) => setzeModus(MODI[i]),
  });
  const blaettere = (schritt) => {
    zustand.versatz = Math.max(0, zustand.versatz + schritt);
    zustand.gewaehlt = null;
    zeigeVerlauf();
  };
  $('zeitraum-zurueck').addEventListener('click', () => blaettere(1));
  $('zeitraum-vor').addEventListener('click', () => blaettere(-1));
}

/** Nach dem Wechsel in die Verlauf-Ansicht wieder beim aktuellen Zeitraum anfangen */
export function verlaufAufAnfang() {
  zustand.versatz = 0;
  zustand.gewaehlt = null;
}
