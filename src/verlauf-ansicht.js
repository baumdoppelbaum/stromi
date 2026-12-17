// Die Verlauf-Ansicht: Säulendiagramm (Tag/Woche), Zeitraum, Legende und Details.

import { t } from './i18n.js';
import { findeGeraet } from './daten.js';
import { STUFEN, formatEuro, formatKwh, formatZahl, format } from './rechner.js';
import { saeulen, eintraegeIm, stufeFuerKwh, grenzen, gibtEsFrueher, gibtEsSpaeter, loescheEintrag } from './verlauf.js';
import { richteKarussellEin } from './wischen.js';

const MODI = ['tag', 'woche'];

// Tag und Woche liegen nebeneinander auf einem Streifen (zum Wischen) und merken sich
// jeweils, wie weit zurückgeblättert ist und welche Säule angetippt ist.
const zustand = {
  modus: 'tag', // gewählte Seite: 'tag' oder 'woche'
  tag: { versatz: 0, gewaehlt: null }, // versatz: 0 = aktueller Zeitraum, 1 = einer davor, ...
  woche: { versatz: 0, gewaehlt: null }, // gewaehlt: Index der angetippten Säule
};
let streifen = null; // Seitenstreifen zum Wischen, siehe richteVerlaufEin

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

function saeulenName(s, modus) {
  return modus === 'tag' ? datum(s.von, { weekday: 'short' }) : t('verlauf.kw', { nr: s.kw });
}

/** Alles neu zeichnen: beide Seiten, Umschalter und Liste darunter */
export function zeigeVerlauf() {
  for (const modus of MODI) zeichneSeite(modus);
  streifen?.setze(MODI.indexOf(zustand.modus));
  zeigeGewaehlt();
}

/** Umschalter und Liste darunter passend zur gewählten Seite */
function zeigeGewaehlt() {
  for (const modus of MODI) {
    $('modus-' + modus).classList.toggle('aktiv', zustand.modus === modus);
    $('modus-' + modus).setAttribute('aria-selected', zustand.modus === modus);
  }
  const z = zustand[zustand.modus];
  zeigeDetails(saeulen(zustand.modus, z.versatz)[z.gewaehlt], zustand.modus);
}

/** Eine Seite (Tag oder Woche) bauen: Diagramm, Zeitraum, Summe und Legende */
function zeichneSeite(modus) {
  const z = zustand[modus];
  const liste = saeulen(modus, z.versatz);
  if (z.gewaehlt === null || z.gewaehlt >= liste.length) {
    // Standard: heute bzw. diese Woche, sonst die letzte Säule
    const heute = liste.findIndex((s) => s.heute);
    z.gewaehlt = heute === -1 ? liste.length - 1 : heute;
  }
  const seite = document.querySelector(`#verlauf-streifen > [data-modus="${modus}"]`);
  seite.replaceChildren();

  // Säulen – Höhe im Verhältnis zur höchsten Säule (mindestens bis zur "normal"-Grenze)
  const maximum = Math.max(...liste.map((s) => s.kwh), grenzen(modus)[1]);
  const diagramm = neu('div', 'diagramm');
  liste.forEach((s, i) => {
    const spalte = neu('button', 'saeulen-spalte');
    spalte.type = 'button';
    spalte.classList.toggle('gewaehlt', i === z.gewaehlt);
    spalte.classList.toggle('heute', s.heute);
    spalte.setAttribute('aria-label', `${saeulenName(s, modus)}: ${formatKwh(s.kwh)}`);
    const wert = neu('span', 'saeulen-wert');
    if (s.kwh > 0) wert.append(neu('strong', '', kurzeZahl(s.kwh)), neu('small', '', 'kWh'));
    const flaeche = neu('span', 'saeulen-flaeche');
    const saeule = neu('span', 'saeule');
    saeule.style.height = `${(s.kwh / maximum) * 100}%`;
    saeule.style.background = stufeFuerKwh(s.kwh, modus).farbe;
    if (s.kwh === 0) saeule.style.minHeight = '0'; // leere Tage: keine Säule
    flaeche.append(wert, saeule);
    spalte.append(flaeche, neu('span', 'saeulen-name', saeulenName(s, modus)));
    spalte.addEventListener('click', () => {
      z.gewaehlt = i;
      zeichneSeite(modus);
      zeigeGewaehlt();
    });
    diagramm.append(spalte);
  });

  // Zeitraum (mit ‹ › zum Blättern) und Summe
  const von = liste[0].von;
  const bis = new Date(liste[liste.length - 1].bis - 1);
  const lang = { day: 'numeric', month: 'long', year: 'numeric' };
  const pfeil = (text, label, schritt, aus) => {
    const b = neu('button', 'pfeil-knopf', text);
    b.type = 'button';
    b.setAttribute('aria-label', t(label));
    b.disabled = aus;
    b.addEventListener('click', () => {
      z.versatz += schritt; // negativ = Wochen in der Zukunft (dort kann man vorab eintragen)
      z.gewaehlt = null;
      zeichneSeite(modus);
      zeigeGewaehlt();
    });
    return b;
  };
  const zeile = neu('div', 'zeitraum-zeile');
  zeile.append(
    pfeil('‹', 'verlauf.frueher', 1, !gibtEsFrueher(+von)),
    neu('span', 'zeitraum', t('verlauf.zeitraum', { von: datum(von, lang), bis: datum(bis, lang) })),
    pfeil('›', 'verlauf.spaeter', -1, z.versatz <= 0 && !gibtEsSpaeter(+liste[liste.length - 1].bis)),
  );
  const kwh = liste.reduce((a, s) => a + s.kwh, 0);
  const euro = liste.reduce((a, s) => a + s.euro, 0);
  seite.append(diagramm, zeile);
  if (kwh > 0) seite.append(neu('p', 'verlauf-summe', t('verlauf.summe', { kwh: formatKwh(kwh), euro: formatEuro(euro) })));
  else seite.append(neu('p', 'leise klein', t('verlauf.leer')));

  // Bedeutung der Farben
  seite.append(neu('h3', 'legende-titel', t('verlauf.legende')), legende(modus));
}

function legende(modus) {
  const g = grenzen(modus).map((x) => formatZahl(x, 0));
  const bereiche = [`< ${g[0]}`, `${g[0]}–${g[1]}`, `${g[1]}–${g[2]}`, `${g[2]}–${g[3]}`, `≥ ${g[3]}`];
  const ul = neu('ul', 'legende');
  // wie in der Skizze: von "zu hoch" oben bis "sparsam" unten
  [...STUFEN].reverse().forEach((stufe, i) => {
    const li = neu('li');
    const punkt = neu('span', 'legende-farbe');
    punkt.style.background = stufe.farbe;
    const bereich = neu('span', 'leise', `${bereiche[4 - i]} kWh`);
    bereich.dir = 'ltr'; // "< 1 kWh" auch auf Arabisch in dieser Reihenfolge
    li.append(punkt, neu('span', '', t('stufe.' + stufe.key)), bereich);
    ul.append(li);
  });
  return ul;
}

function zeigeDetails(s, modus) {
  $('details-titel').textContent =
    modus === 'tag'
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
    if (modus === 'woche') zeit = `${datum(new Date(eintrag.start), { weekday: 'short' })} ${zeit}`;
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
  // die beiden Seiten des Streifens (Inhalt baut zeichneSeite)
  const band = $('verlauf-streifen');
  for (const modus of MODI) {
    const seite = neu('div', 'wisch-seite');
    seite.dataset.modus = modus;
    band.append(seite);
  }
  // Wischen auf der Diagramm-Karte; Antippen im Umschalter gleitet ebenso hin
  streifen = richteKarussellEin({
    flaeche: document.querySelector('.diagramm-karte'),
    fenster: band.parentElement,
    streifen: band,
    wechsle: (i) => {
      zustand.modus = MODI[i];
      zeigeGewaehlt();
    },
  });
  for (const modus of MODI) $('modus-' + modus).addEventListener('click', () => streifen.gehe(MODI.indexOf(modus)));
}

/** Nach dem Wechsel in die Verlauf-Ansicht wieder beim aktuellen Zeitraum anfangen */
export function verlaufAufAnfang() {
  for (const modus of MODI) Object.assign(zustand[modus], { versatz: 0, gewaehlt: null });
}
