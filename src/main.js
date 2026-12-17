import './style.css';
import './update.js';
import { SPRACHEN } from './sprachen/index.js';
import { t, uebersetzeSeite, setzeSprache, erkenneSprache, aktuelleSprache } from './i18n.js';
import { erstelleTacho } from './tacho.js';
import {
  daten,
  speichere,
  neueId,
  alleGeraete,
  geraeteNachKategorie,
  findeKategorie,
  legeKategorieAn,
  kategorieMitNamen,
  loescheKategorie,
  anzahlGeloeschte,
  holeStandardZurueck,
  findeGeraet,
  speichereGeraet,
  loescheGeraet,
  setzeZurueck,
  MAX_WATT,
  STANDARD_ICON,
} from './daten.js';
import {
  berechneKwh,
  berechneKosten,
  stufeFuer,
  stufeText,
  leseZahl,
  formatEuro,
  formatKwh,
  formatWatt,
  formatZahl,
  formatDauer,
  STUFEN,
} from './rechner.js';
import { trageEin, ladeBeispieldaten, entferneBeispieldaten, hatBeispieldaten, loescheVerlauf } from './verlauf.js';
import { zeigeVerlauf, richteVerlaufEin, verlaufAufAnfang } from './verlauf-ansicht.js';
import { zeigeEco } from './eco-ansicht.js';
import { richteTropfenEin } from './tropfen.js';
import { richteLeistenSchriftEin } from './leiste-schrift.js';
import { richteDatumWaehlerEin, zeigeDatumKnopf, gewaehlterTag, tagName } from './datum-waehler.js';
import { richteEinstellungenEin } from './einstellungen.js';
import { richteThemaEin, zeigeThemes } from './thema.js';
import { richteInstallierenEin } from './installieren.js';
import { verschoenereAuswahl } from './auswahl.js';
import { waehleDauer, uhrzeitIn } from './drehrad.js';

let ergebnis = null; // Ergebnis der letzten Berechnung (oder null)

// ---------- Kurzschreibweise für Elemente ----------

const $ = (id) => document.getElementById(id);

function neu(tag, klasse, text) {
  const el = document.createElement(tag);
  if (klasse) el.className = klasse;
  if (text !== undefined) el.textContent = text;
  return el;
}

const setzeTacho = erstelleTacho($('tacho'));

/** Eine Zeile für ein Gerät (Icon, Name, Unterzeile) – wird in mehreren Listen benutzt. */
function geraeteZeile(geraet, unterzeile = formatWatt(geraet.watt), name = geraet.name) {
  const li = neu('li', 'eintrag');
  li.append(neu('span', 'eintrag-icon', geraet.icon));
  const text = neu('div', 'eintrag-text');
  text.append(neu('strong', '', name), neu('small', '', unterzeile));
  li.append(text);
  return li;
}

/** Füllt eine Liste nach Kategorien gruppiert: Überschrift, dann die Marken darunter. */
function fuelleGruppiert(liste, baueZeile) {
  liste.replaceChildren();
  for (const gruppe of geraeteNachKategorie()) {
    liste.append(neu('li', 'gruppe', gruppe.titel));
    for (const geraet of gruppe.geraete) liste.append(baueZeile(geraet));
  }
}

// ---------- Laufende Geräte ----------

/** Fragt mit dem Drehrad, wie lange das Gerät läuft, und nimmt es dann in die laufenden Geräte auf. */
async function fuegeGeraetHinzu(geraet) {
  const minuten = await waehleDauer(geraet);
  if (!minuten) return false;
  daten.aktiv.push({ uid: neueId(), id: geraet.id, minuten });
  speichere();
  wurdeGeaendert();
  // neues Gerät steht unten in der Liste – dorthin scrollen (jetzt und wieder nach dem Zuklappen)
  zeigeNeuestesGeraet();
  return true;
}

/** Laufzeit eines schon gewählten Geräts ändern */
async function aendereDauer(uid) {
  const eintrag = daten.aktiv.find((a) => a.uid === uid);
  const geraet = eintrag && findeGeraet(eintrag.id);
  if (!geraet) return;
  const minuten = await waehleDauer(geraet, { start: eintrag.minuten, knopf: t('dauer.uebernehmen') });
  if (!minuten || minuten === eintrag.minuten) return;
  eintrag.minuten = minuten;
  speichere();
  wurdeGeaendert();
}

function entferneGeraet(uid) {
  daten.aktiv = daten.aktiv.filter((a) => a.uid !== uid);
  speichere();
  wurdeGeaendert();
}

/** Laufende Geräte mit aktuellen Daten (Name in der gewählten Sprache, angepasste Watt). */
function laufendeGeraete() {
  return daten.aktiv
    .map((a) => ({ uid: a.uid, minuten: a.minuten, geraet: findeGeraet(a.id) }))
    .filter((a) => a.geraet);
}

function zeigeAktiveGeraete() {
  const liste = $('aktiv');
  liste.replaceChildren();
  const laufend = laufendeGeraete();
  for (const { uid, minuten, geraet } of laufend) {
    // Unterzeile: Watt · Laufzeit · bis wann. Antippen öffnet das Drehrad zum Ändern.
    const li = geraeteZeile(geraet, laufzeitText(geraet, minuten));
    li.classList.add('waehlbar', 'aktiv-geraet');
    li.tabIndex = 0;
    li.setAttribute('role', 'button');
    li.setAttribute('aria-label', t('dauer.aendern', { name: geraet.name }));
    li.addEventListener('click', (e) => !e.target.closest('.loeschen') && aendereDauer(uid));
    li.addEventListener('keydown', (e) => e.key === 'Enter' && e.target === li && aendereDauer(uid));
    const x = neu('button', 'loeschen', '✕');
    x.type = 'button';
    x.setAttribute('aria-label', t('aktiv.entfernen', { name: geraet.name }));
    x.addEventListener('click', () => entferneGeraet(uid));
    li.append(x);
    liste.append(li);
  }
  zeigeGeraeteKnopf(laufend);
}

function laufzeitText(geraet, minuten) {
  return `${formatWatt(geraet.watt)} · ${formatDauer(minuten)} · ${t('ergebnis.bis', { zeit: uhrzeitIn(minuten) })}`;
}

/** Uhrzeiten "bis …" in der Liste mitlaufen lassen */
function aktualisiereLaufzeiten() {
  const zeilen = $('aktiv').querySelectorAll('.aktiv-geraet small');
  laufendeGeraete().forEach(({ minuten, geraet }, i) => zeilen[i] && (zeilen[i].textContent = laufzeitText(geraet, minuten)));
}

// ---------- Geräte-Knopf: "＋ Gerät hinzufügen" oder "⌄ 3 Geräte ausgewählt" ----------

function zeigeGeraeteKnopf(laufend = laufendeGeraete()) {
  const anzahl = laufend.length;
  const knopf = $('geraete-knopf');
  knopf.classList.toggle('hat-geraete', anzahl > 0);
  $('geraete-knopf-text').textContent =
    anzahl === 0 ? t('plus.label') : t(anzahl === 1 ? 'geraete.eins' : 'geraete.mehrere', { anzahl });
  // kleine Vorschau der Geräte-Icons (höchstens 4)
  $('geraete-knopf-icons').textContent = laufend
    .slice(0, 4)
    .map(({ geraet }) => geraet.icon)
    .join('');
  // Mit Geräten steht die Liste immer unter dem Knopf (in der Kachel); ohne Geräte gibt es nur den Knopf
  $('geraete-klappe').hidden = anzahl === 0;
  $('geraete').classList.toggle('mit-liste', anzahl > 0);
  if (anzahl === 0) klappeGeraete(false);
  passeListeAn();
}

/*
  Höhe der Geräteliste in der Kachel:
  Die Liste wächst mit jedem Gerät und schiebt den Tacho nach unten – aber nur so weit,
  dass die Verbrauch-Karte noch über der Leiste unten bleibt. Danach scrollt die Liste.
  Mindestens ca. 1½ Geräte bleiben sichtbar; reicht selbst das nicht (kleines Handy, Querformat), scrollt die Seite.
*/
const ABSTAND_ZUR_LEISTE = 12;
const MIN_LISTE = 110; // ca. 1½ Geräte – man sieht, dass es weitergeht

function passeListeAn() {
  const klappe = $('geraete-klappe');
  if (klappe.hidden || $('geraete').classList.contains('gross')) return;
  const ansicht = $('ansicht-echtzeit');
  if (ansicht.hidden) return;
  klappe.style.maxHeight = '';
  const natuerlich = klappe.offsetHeight;
  const karteUnten = document.querySelector('.haupt-karte').getBoundingClientRect().bottom + window.scrollY;
  const grenze = document.querySelector('.leiste').getBoundingClientRect().top + window.scrollY - ABSTAND_ZUR_LEISTE;
  // auch die Seite selbst soll dabei nicht scrollbar werden
  const zuViel = Math.max(karteUnten - grenze, document.documentElement.scrollHeight - window.innerHeight);
  if (zuViel > 0) klappe.style.maxHeight = Math.max(natuerlich - zuViel, Math.min(MIN_LISTE, natuerlich)) + 'px';
}

function zeigeNeuestesGeraet() {
  const klappe = $('geraete-klappe');
  klappe.scrollTop = klappe.scrollHeight;
  neuesGeraetZeigen = $('geraete').classList.contains('gross');
}
let neuesGeraetZeigen = false;

/** Antippen von „Geräte“: Liste wird groß und liegt über dem Tacho (der Tacho bleibt, wo er ist) */
function klappeGeraete(auf) {
  const geraete = $('geraete');
  if (auf === geraete.classList.contains('gross')) return;
  if (auf) {
    // Platz der kleinen Liste freihalten, damit darunter nichts springt
    geraete.style.height = geraete.offsetHeight + 'px';
    geraete.style.setProperty('--knopf-hoehe', $('geraete-knopf').offsetHeight + 'px');
    geraete.classList.add('gross');
    $('geraete-klappe').style.maxHeight = ''; // groß gilt die Höhe aus dem CSS
  } else {
    geraete.classList.remove('gross');
    geraete.style.height = '';
    passeListeAn();
    if (neuesGeraetZeigen) zeigeNeuestesGeraet();
  }
  $('geraete-knopf').setAttribute('aria-expanded', String(auf));
  $('geraete-knopf').classList.toggle('offen', auf);
}

function drueckeGeraeteKnopf() {
  if (laufendeGeraete().length === 0) {
    oeffneAuswahl();
    return;
  }
  klappeGeraete(!$('geraete').classList.contains('gross'));
}

// ---------- Suche ----------

function zeigeTreffer() {
  const suchtext = $('suche').value.trim().toLocaleLowerCase();
  const treffer = $('treffer');
  treffer.replaceChildren();
  if (!suchtext) {
    treffer.hidden = true;
    return;
  }
  const gefunden = alleGeraete().filter((g) => g.name.toLocaleLowerCase().includes(suchtext));
  if (gefunden.length === 0) {
    treffer.append(neu('li', 'treffer-leer', t('suche.keine')));
  }
  for (const geraet of gefunden) {
    const li = geraeteZeile(geraet);
    li.classList.add('waehlbar');
    li.setAttribute('role', 'option');
    li.tabIndex = 0;
    const waehle = async () => {
      if (!(await fuegeGeraetHinzu(geraet))) return;
      $('suche').value = '';
      zeigeTreffer();
    };
    li.addEventListener('click', waehle);
    li.addEventListener('keydown', (e) => e.key === 'Enter' && waehle());
    treffer.append(li);
  }
  treffer.hidden = false;
}

// ---------- ⊕ Auswahlfenster mit allen Geräten ----------

function oeffneAuswahl() {
  fuelleAuswahl();
  $('dlg-auswahl').showModal();
  $('dlg-auswahl').scrollTop = 0; // immer oben anfangen
  $('dlg-auswahl').querySelector('.fenster-kopf').classList.remove('gescrollt');
}

// Die Liste wird nur neu gebaut, wenn sich Geräte oder Sprache geändert haben – 66 Zeilen jedes Mal neu
// aufzubauen ließ das Fenster auf Handys beim Öffnen kurz hängen.
let auswahlStand = '';

function fuelleAuswahl() {
  const stand = aktuelleSprache() + JSON.stringify(geraeteNachKategorie());
  if (stand === auswahlStand) return;
  auswahlStand = stand;
  fuelleGruppiert($('auswahl-liste'), (geraet) => {
    const li = geraeteZeile(geraet, formatWatt(geraet.watt), geraet.kurz);
    li.classList.add('waehlbar');
    li.append(neu('span', 'auswahl-plus', '＋'));
    li.addEventListener('click', async () => {
      if (!(await fuegeGeraetHinzu(geraet))) return;
      li.classList.add('hinzugefuegt');
      setTimeout(() => li.classList.remove('hinzugefuegt'), 400);
    });
    return li;
  });
}

// ---------- Berechnen ----------

function berechne() {
  const laufend = laufendeGeraete();
  if (laufend.length === 0) {
    $('meldung').textContent = t('fehler.keineGeraete');
    return;
  }
  // jedes Gerät mit seiner eigenen Laufzeit
  const posten = laufend.map(({ geraet, minuten }) => ({
    id: geraet.id,
    watt: geraet.watt,
    minuten,
    kwh: berechneKwh(geraet.watt, minuten),
  }));
  const minuten = Math.max(...posten.map((p) => p.minuten)); // das Gerät, das am längsten läuft
  const uhrzeit = uhrzeitIn(minuten);
  const watt = posten.reduce((s, p) => s + p.watt, 0);
  const kwh = posten.reduce((s, p) => s + p.kwh, 0);

  ergebnis = { uhrzeit, minuten, posten, watt, kwh, preis: daten.preis, kosten: berechneKosten(kwh, daten.preis) };
  zeigeErgebnis();

  // Automatisch im Verlauf speichern (ersetzt den noch laufenden Rest einer früheren Berechnung)
  // Geräte mit gleicher Laufzeit kommen in einen gemeinsamen Eintrag.
  // Ist oben ein anderer Tag gewählt: gleiche Uhrzeit an diesem Tag, und der Tag wird ersetzt.
  const tag = gewaehlterTag();
  const jetzt = new Date();
  const start = tag
    ? new Date(tag.getFullYear(), tag.getMonth(), tag.getDate(), jetzt.getHours(), jetzt.getMinutes(), jetzt.getSeconds()).getTime()
    : jetzt.getTime();
  const nachDauer = new Map();
  for (const { geraet, minuten: min } of laufend) {
    if (!nachDauer.has(min)) nachDauer.set(min, []);
    nachDauer.get(min).push({ id: geraet.id, name: geraet.name, icon: geraet.icon, watt: geraet.watt });
  }
  trageEin({
    start,
    preis: daten.preis,
    teile: [...nachDauer].map(([min, posten]) => ({ ende: start + min * 60000, posten })),
    ersetzeTag: !!tag,
  });
  $('meldung').textContent = tag ? t('verlauf.gespeichertAm', { tag: tagName(tag) }) : t('verlauf.gespeichert');
}

// ---------- Tacho-Zahl: große Zahl, kleine Einheit, zählt hoch ----------

let zahlAnimation = 0;
let angezeigteWatt = 0;

function schreibeWatt(watt) {
  const zahl = neu('span', '', formatZahl(Math.round(watt), 0));
  const einheit = neu('span', 'tacho-einheit', 'W');
  $('tacho-wert').replaceChildren(zahl, einheit);
}

function zeigeWattZahl(ziel) {
  cancelAnimationFrame(zahlAnimation);
  const von = angezeigteWatt;
  angezeigteWatt = ziel;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || von === ziel) {
    schreibeWatt(ziel);
    return;
  }
  const start = performance.now();
  const schritt = (jetzt) => {
    const t = Math.min((jetzt - start) / 900, 1);
    schreibeWatt(von + (ziel - von) * (1 - Math.pow(1 - t, 3)));
    if (t < 1) zahlAnimation = requestAnimationFrame(schritt);
  };
  zahlAnimation = requestAnimationFrame(schritt);
}

function zeigeErgebnis() {
  $('skala-min').textContent = formatWatt(0);
  $('skala-max').textContent = formatWatt(STUFEN[STUFEN.length - 1].bis);
  if (!ergebnis) {
    cancelAnimationFrame(zahlAnimation);
    angezeigteWatt = 0;
    setzeTacho(0);
    $('tacho-wert').replaceChildren(); // vor der ersten Angabe keine Zahl
    $('tacho-stufe').textContent = t('tacho.hinweis');
    $('tacho-stufe').style.removeProperty('--stufe');
    $('tacho-stufe').classList.remove('hat-stufe');
    $('ergebnis').hidden = true;
    return;
  }
  setzeTacho(ergebnis.watt);
  zeigeWattZahl(ergebnis.watt);
  $('tacho-stufe').textContent = stufeText(ergebnis.watt);
  $('tacho-stufe').style.setProperty('--stufe', stufeFuer(ergebnis.watt).farbe);
  $('tacho-stufe').classList.add('hat-stufe');
  $('ergebnis-titel').textContent = t('ergebnis.bis', { zeit: ergebnis.uhrzeit });
  $('ergebnis-kosten').textContent = formatEuro(ergebnis.kosten);
  $('ergebnis-kwh').textContent = formatKwh(ergebnis.kwh);
  $('ergebnis').hidden = false;
  $('meldung').textContent = '';
}

/** Nach jeder Änderung: Liste neu zeichnen, altes Ergebnis verwerfen. */
function wurdeGeaendert() {
  zeigeAktiveGeraete();
  if (ergebnis) {
    ergebnis = null;
    zeigeErgebnis();
    $('meldung').textContent = t('ergebnis.veraltet');
  } else {
    $('meldung').textContent = '';
  }
}

// ---------- Rechenweg ----------

function zeile(text, klasse = '') {
  return neu('p', klasse, text);
}

function oeffneRechenweg() {
  const inhalt = $('rechenweg-inhalt');
  inhalt.replaceChildren();
  if (!ergebnis) {
    inhalt.append(zeile(t('rechenweg.leer'), 'leise'));
  } else {
    const e = ergebnis;
    // Im Rechenweg immer 3 Nachkommastellen, damit man die Rechnung nachvollziehen kann.
    const kwh3 = (wert) => formatZahl(wert, 3) + ' kWh';
    inhalt.append(zeile(t('rechenweg.formel'), 'formel'));
    for (const p of e.posten) {
      const min = `${formatZahl(p.minuten, 0)} ${t('einheit.min')}`;
      const g = findeGeraet(p.id) ?? { icon: STANDARD_ICON, name: '?' };
      inhalt.append(zeile(`${g.icon} ${g.name}: ${formatZahl(p.watt, 0)} W × ${min} ÷ 60 ÷ 1000 = ${kwh3(p.kwh)}`));
    }
    const summeText = e.posten.map((p) => formatZahl(p.kwh, 3)).join(' + ');
    inhalt.append(
      zeile(`${t('rechenweg.summe')}: ${summeText} = ${kwh3(e.kwh)}`, 'fett'),
      zeile(`${t('rechenweg.kosten')}: ${kwh3(e.kwh)} × ${formatZahl(e.preis, 4)} €/kWh = ${formatEuro(e.kosten)}`, 'fett'),
      zeile(`${t('rechenweg.jetzt')}: ${e.posten.map((p) => formatZahl(p.watt, 0)).join(' + ')} W = ${formatWatt(e.watt)}`, 'leise'),
    );
  }
  $('dlg-rechenweg').showModal();
}

// ---------- Einstellungen: Sprache ----------

function zeigeSprachauswahl() {
  const auswahl = $('sprache');
  auswahl.replaceChildren();
  for (const s of SPRACHEN) {
    const option = neu('option', '', s.name);
    option.value = s.code;
    auswahl.append(option);
  }
  auswahl.value = aktuelleSprache();
}

function aendereSprache() {
  daten.sprache = $('sprache').value;
  speichere();
  setzeSprache(daten.sprache);
  zeigeAlles();
}

// ---------- Einstellungen: Strompreis ----------

function aenderePreis() {
  const preis = leseZahl($('preis').value);
  const gueltig = preis > 0 && preis < 10;
  $('preis').classList.toggle('ungueltig', !gueltig);
  if (!gueltig || preis === daten.preis) return;
  daten.preis = preis;
  speichere();
  wurdeGeaendert();
}

// ---------- Einstellungen: Geräteliste ----------

const ohneBewegung = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const zugeklappt = new Set(); // Kategorien, die in der Geräteliste zugeklappt sind (bis zum Neuladen)

/** Geräteliste in den Einstellungen: jede Kategorie mit Überschrift zum Zu- und Aufklappen */
function zeigeGeraeteListe() {
  const liste = $('geraete-liste');
  liste.replaceChildren();
  for (const gruppe of geraeteNachKategorie({ auchLeere: true })) {
    const zu = zugeklappt.has(gruppe.kategorie);
    const block = neu('li', 'gruppe-block' + (zu ? ' zu' : ''));
    const kopf = neu('button', 'gruppe-kopf');
    kopf.type = 'button';
    kopf.setAttribute('aria-expanded', String(!zu));
    kopf.append(
      neu('span', 'gruppe-name', gruppe.titel),
      neu('span', 'gruppe-zahl', formatZahl(gruppe.geraete.length, 0)),
      neu('span', 'gruppe-pfeil', '›'),
    );
    kopf.addEventListener('click', () => klappe(block, gruppe.kategorie));
    const inhalt = neu('ul', 'gruppe-inhalt');
    for (const geraet of gruppe.geraete) {
      let unterzeile = formatWatt(geraet.watt);
      if (!geraet.eigen && geraet.watt !== geraet.original) unterzeile += ' · ' + t('geraet.angepasst');
      const li = geraeteZeile(geraet, unterzeile, geraet.kurz);
      li.classList.add('waehlbar');
      li.append(neu('span', 'pfeil', '›'));
      li.addEventListener('click', () => oeffneGeraetDialog(geraet.id));
      inhalt.append(li);
    }
    if (!gruppe.geraete.length) inhalt.append(neu('li', 'gruppe-leer leise klein', t('kategorie.leer')));
    block.append(kopf, inhalt);
    liste.append(block);
  }
  zeigeKategorienListe();
}

/** Kategorie zu- oder aufklappen – der Inhalt schrumpft bzw. wächst weich */
function klappe(block, kategorie) {
  const kopf = block.querySelector('.gruppe-kopf');
  const inhalt = block.querySelector('.gruppe-inhalt');
  const schliessen = kopf.getAttribute('aria-expanded') === 'true';
  const jetzt = inhalt.getBoundingClientRect().height; // auch mitten in einer laufenden Bewegung
  inhalt.getAnimations().forEach((a) => a.cancel());
  kopf.setAttribute('aria-expanded', String(!schliessen));
  if (schliessen) zugeklappt.add(kategorie);
  else zugeklappt.delete(kategorie);

  block.classList.remove('zu');
  const voll = inhalt.scrollHeight;
  if (ohneBewegung()) return block.classList.toggle('zu', schliessen);
  inhalt.style.overflow = 'hidden';
  inhalt.animate(
    [
      { height: jetzt + 'px', opacity: schliessen ? 1 : 0.2 },
      { height: (schliessen ? 0 : voll) + 'px', opacity: schliessen ? 0 : 1 },
    ],
    { duration: 300, easing: 'cubic-bezier(0.25, 0.9, 0.3, 1)' },
  ).onfinish = () => {
    inhalt.style.overflow = '';
    block.classList.toggle('zu', schliessen);
  };
}

// ---------- Einstellungen: Gerätekategorien ----------

const anzahlGeraeteText = (n) => (n === 1 ? t('kategorie.anzahlEins') : t('kategorie.anzahl', { anzahl: formatZahl(n, 0) }));

function zeigeKategorienListe() {
  const gruppen = geraeteNachKategorie({ auchLeere: true });
  const liste = $('kategorien-liste');
  liste.replaceChildren();
  for (const gruppe of gruppen) {
    const li = neu('li', 'eintrag');
    const text = neu('div', 'eintrag-text');
    text.append(neu('strong', '', gruppe.name), neu('small', '', anzahlGeraeteText(gruppe.geraete.length)));
    const weg = neu('button', 'kat-loeschen');
    weg.type = 'button';
    weg.setAttribute('aria-label', t('kategorie.loeschen', { name: gruppe.name }));
    weg.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>';
    weg.addEventListener('click', () => loescheKategorieFrage(gruppe, li));
    li.append(neu('span', 'eintrag-icon', gruppe.icon), text, weg);
    liste.append(li);
  }
  if (!gruppen.length) liste.append(neu('li', 'gruppe-leer leise klein', t('kategorie.keine')));
  const geloescht = anzahlGeloeschte();
  const zurueck = $('geraete-zurueckholen');
  zurueck.hidden = !geloescht && !daten.geloeschteKategorien.length;
  zurueck.textContent = t('kategorie.zurueckholen', { anzahl: formatZahl(geloescht, 0) });
  // Anzahlen auf den Knöpfen „Geräte“ und „Gerätekategorien“
  const geraete = gruppen.reduce((summe, g) => summe + g.geraete.length, 0);
  document.querySelectorAll('.anzahl-geraete').forEach((el) => (el.textContent = formatZahl(geraete, 0)));
  document.querySelectorAll('.anzahl-kategorien').forEach((el) => (el.textContent = formatZahl(gruppen.length, 0)));
}

function loescheKategorieFrage(gruppe, zeile) {
  const n = gruppe.geraete.length;
  let frage = t('kategorie.loeschenFrage', { name: gruppe.name });
  if (n) frage += '\n\n' + (n === 1 ? t('kategorie.loeschenEins') : t('kategorie.loeschenMehrere', { anzahl: formatZahl(n, 0) }));
  if (!confirm(frage)) return;
  const weg = () => {
    loescheKategorie(gruppe.kategorie);
    nachGeraeteAenderung();
  };
  if (ohneBewegung()) return weg();
  // die Zeile fällt zusammen, dann ist sie weg
  zeile.style.overflow = 'hidden';
  zeile.animate(
    [
      { height: zeile.offsetHeight + 'px', opacity: 1 },
      { height: '0px', opacity: 0, minHeight: '0px', paddingTop: '0px', paddingBottom: '0px' },
    ],
    { duration: 260, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
  ).onfinish = weg;
}

/** Fehlertext für einen neuen Kategorienamen ('' = in Ordnung) */
function pruefeKategorieName(name) {
  if (!name) return t('kategorie.fehlerName');
  const da = kategorieMitNamen(name);
  return da ? t('kategorie.fehlerDoppelt', { name: da.name }) : '';
}

function oeffneNeueKategorie() {
  $('kat-name').value = '';
  $('kat-icon').value = '';
  $('kat-fehler').textContent = '';
  $('dlg-kategorie').showModal();
}

function speichereNeueKategorie(event) {
  event.preventDefault();
  const name = $('kat-name').value.trim();
  const fehler = pruefeKategorieName(name);
  if (fehler) {
    $('kat-fehler').textContent = fehler;
    return;
  }
  legeKategorieAn(name, erstesZeichen($('kat-icon').value, '📦'));
  $('dlg-kategorie').close();
  nachGeraeteAenderung();
  // die neue Zeile weich erscheinen lassen
  const zeile = $('kategorien-liste').lastElementChild;
  zeile.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'ease-out' });
  zeile.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

// ---------- Fenster „Gerät“ (neu / ändern) ----------

let bearbeiteteId = null; // null = neues Gerät
const NEUE_KATEGORIE = '__neu';

function fuelleKategorieAuswahl(gewaehlt) {
  const auswahl = $('geraet-kategorie');
  const leer = new Option(t('geraet.kategorieWaehlen'), '');
  leer.disabled = true;
  auswahl.replaceChildren(leer);
  for (const k of geraeteNachKategorie({ auchLeere: true })) auswahl.append(new Option(k.titel, k.kategorie));
  auswahl.append(new Option(t('geraet.kategorieNeu'), NEUE_KATEGORIE));
  auswahl.value = gewaehlt ?? '';
  zeigeNeueKategorieFelder();
}

/** Bei „＋ Neue Kategorie …“ klappen darunter Felder für Symbol und Name auf */
function zeigeNeueKategorieFelder() {
  const wahl = $('geraet-kategorie').value;
  $('geraet-icon').placeholder = findeKategorie(wahl)?.icon ?? STANDARD_ICON;
  const an = wahl === NEUE_KATEGORIE;
  const felder = $('geraet-neue-kat');
  if (felder.hidden === !an) return;
  felder.hidden = !an;
  if (!an) return;
  if (!ohneBewegung()) {
    felder.animate([{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'ease-out' });
  }
  $('geraet-neue-kat-name').focus();
}

function oeffneGeraetDialog(id = null) {
  bearbeiteteId = id;
  const geraet = id ? findeGeraet(id) : null;
  const eingebaut = geraet && !geraet.eigen;

  $('geraet-titel').textContent = t(geraet ? 'geraet.titelBearbeiten' : 'geraet.titelNeu');
  $('geraet-name').value = geraet?.name ?? '';
  $('geraet-icon').value = geraet?.icon ?? '';
  $('geraet-watt').value = geraet?.watt ?? '';
  // Bei mitgelieferten Geräten kann man Name und Symbol nicht ändern.
  $('geraet-name').disabled = eingebaut;
  $('geraet-icon').disabled = eingebaut;
  $('geraet-neue-kat-name').value = '';
  $('geraet-neue-kat-icon').value = '';
  fuelleKategorieAuswahl(geraet?.gruppe);
  $('geraet-zurueck').hidden = !(eingebaut && geraet.watt !== geraet.original);
  $('geraet-loeschen').hidden = !geraet; // jedes Gerät lässt sich löschen, auch mitgelieferte
  $('geraet-fehler').textContent = '';
  $('dlg-geraet').showModal();
}

/** Nimmt nur das erste Zeichen (Emoji) aus einem Symbol-Feld. */
function erstesZeichen(text, ersatz = STANDARD_ICON) {
  const eingabe = text.trim();
  if (!eingabe) return ersatz;
  if (window.Intl?.Segmenter) {
    return new Intl.Segmenter().segment(eingabe)[Symbol.iterator]().next().value.segment;
  }
  return Array.from(eingabe)[0];
}

function speichereGeraetDialog(event) {
  event.preventDefault();
  const fehler = (text) => ($('geraet-fehler').textContent = text);
  const name = $('geraet-name').value.trim();
  const watt = Math.round(leseZahl($('geraet-watt').value));
  let gruppe = $('geraet-kategorie').value;
  if (!name) return fehler(t('geraet.fehlerName'));
  if (!gruppe) return fehler(t('geraet.fehlerKategorie'));
  const neueKategorie = $('geraet-neue-kat-name').value.trim();
  if (gruppe === NEUE_KATEGORIE) {
    const f = pruefeKategorieName(neueKategorie);
    if (f) return fehler(f);
  }
  if (!(watt >= 1 && watt <= MAX_WATT)) return fehler(t('geraet.fehlerWatt'));
  if (gruppe === NEUE_KATEGORIE) gruppe = legeKategorieAn(neueKategorie, erstesZeichen($('geraet-neue-kat-icon').value, '📦'));
  // ohne eigenes Symbol bekommt das Gerät das Symbol seiner Kategorie
  const icon = erstesZeichen($('geraet-icon').value, findeKategorie(gruppe)?.icon);
  speichereGeraet({ id: bearbeiteteId, name, icon, watt, gruppe });
  zugeklappt.delete(gruppe); // Kategorie aufklappen, damit man das Gerät sieht
  $('dlg-geraet').close();
  nachGeraeteAenderung();
}

function loescheGeraetDialog() {
  const geraet = findeGeraet(bearbeiteteId);
  if (!geraet || !confirm(t('geraet.loeschenFrage', { name: geraet.name }))) return;
  loescheGeraet(bearbeiteteId);
  $('dlg-geraet').close();
  nachGeraeteAenderung();
}

function setzeGeraetZurueck() {
  setzeZurueck(bearbeiteteId);
  $('dlg-geraet').close();
  nachGeraeteAenderung();
}

function holeGeraeteZurueck() {
  holeStandardZurueck();
  nachGeraeteAenderung();
}

function nachGeraeteAenderung() {
  zeigeGeraeteListe();
  wurdeGeaendert();
}

// ---------- Leiste unten: Ansicht wechseln ----------

/** Ansicht wechseln: 'jetzt', 'verlauf' oder 'eco'. */
function zeigeAnsicht(name) {
  const warVerlauf = !$('ansicht-verlauf').hidden;
  $('ansicht-echtzeit').hidden = name !== 'jetzt';
  $('ansicht-verlauf').hidden = name !== 'verlauf';
  $('ansicht-eco').hidden = name !== 'eco';
  for (const [id, ansicht] of [['nav-jetzt', 'jetzt'], ['nav-verlauf', 'verlauf'], ['eco', 'eco']]) {
    const aktiv = ansicht === name;
    $(id).classList.toggle('aktiv', aktiv);
    if (aktiv) $(id).setAttribute('aria-current', 'page');
    else $(id).removeAttribute('aria-current');
  }
  if (name === 'verlauf' && !warVerlauf) {
    verlaufAufAnfang();
    zeigeVerlauf();
  }
  if (name === 'eco') zeigeEco();
  window.scrollTo(0, 0);
}

// ---------- Vorwärmen ----------
// Zeigt der Browser eine Ansicht zum ersten Mal, muss er Schrift und Emojis erst vorbereiten. Auf Handys
// dauerte das bis zu einer halben Sekunde – genau während die Tropfen-Animation lief, deshalb ruckelte es.
// Darum werden Verlauf, eco Hilfe und Geräteauswahl kurz nach dem Start einmal unsichtbar aufgebaut,
// jeweils in einer Pause, in der der Browser nichts anderes zu tun hat.

const wennFrei = (f) => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 2000 }) : setTimeout(f, 200));

/** Element einmal unsichtbar ausmessen lassen (Layout), danach alles wie vorher */
function unsichtbarAufbauen(el) {
  const warVersteckt = el.hidden;
  el.hidden = false;
  el.classList.add('vorwaermen');
  void el.offsetHeight;
  el.classList.remove('vorwaermen');
  el.hidden = warVersteckt;
}

function waermeVor() {
  const schritte = [
    () => $('ansicht-verlauf').hidden && (zeigeVerlauf(), unsichtbarAufbauen($('ansicht-verlauf'))),
    () => $('ansicht-eco').hidden && (zeigeEco(), unsichtbarAufbauen($('ansicht-eco'))),
    () => !$('dlg-auswahl').open && (fuelleAuswahl(), unsichtbarAufbauen($('dlg-auswahl'))),
  ];
  const naechster = () => {
    const s = schritte.shift();
    if (!s) return;
    wennFrei(() => {
      s();
      naechster();
    });
  };
  naechster();
}

// ---------- Einstellungen: Verlauf ----------

function zeigeBeispielKnopf() {
  $('beispieldaten').textContent = t(hatBeispieldaten() ? 'einstellungen.beispielEntfernen' : 'einstellungen.beispielLaden');
}

function wechsleBeispieldaten() {
  if (hatBeispieldaten()) entferneBeispieldaten();
  else ladeBeispieldaten();
  zeigeBeispielKnopf();
  zeigeVerlauf();
}

function loescheGanzenVerlauf() {
  if (!confirm(t('einstellungen.verlaufLoeschenFrage'))) return;
  loescheVerlauf();
  zeigeBeispielKnopf();
  zeigeVerlauf();
}

// ---------- Alles (neu) anzeigen, z. B. nach Sprachwechsel ----------

function zeigeAlles() {
  uebersetzeSeite();
  $('uebersetzung-hinweis').hidden = aktuelleSprache() === 'de';
  $('sprache').value = aktuelleSprache();
  $('preis').value = formatZahl(daten.preis, 4);
  $('suche').value = '';
  zeigeTreffer();
  zeigeAktiveGeraete();
  zeigeErgebnis();
  zeigeDatumKnopf();
  zeigeGeraeteListe();
  zeigeBeispielKnopf();
  zeigeVerlauf();
  if (!$('ansicht-eco').hidden) zeigeEco();
  zeigeThemes();
}

// ---------- Start ----------

setzeSprache(daten.sprache ?? erkenneSprache());
zeigeSprachauswahl();

$('suche').addEventListener('input', zeigeTreffer);
$('plus').addEventListener('click', oeffneAuswahl);
$('geraete-knopf').addEventListener('click', drueckeGeraeteKnopf);
// Aufgeklappte Liste schließt bei Tippen daneben oder mit Escape.
// pointerdown statt click: beim Entfernen eines Geräts ist dessen ✕ danach schon nicht mehr im Dokument.
document.addEventListener('pointerdown', (e) => {
  if (!$('geraete').classList.contains('gross') || e.target.closest('.geraete') || e.target.closest('dialog')) return;
  klappeGeraete(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('geraete').classList.contains('gross')) klappeGeraete(false);
});
// Listenhöhe neu rechnen, wenn sich Fenster oder Verbrauch-Karte ändern (z. B. Ergebnis-Kacheln erscheinen)
window.addEventListener('resize', passeListeAn);
// Kein Zoomen mit zwei Fingern: Safari auf dem iPhone beachtet user-scalable=no (index.html) nicht
document.addEventListener('gesturestart', (e) => e.preventDefault());
richteLeistenSchriftEin();
richteDatumWaehlerEin();
new ResizeObserver(() => passeListeAn()).observe(document.querySelector('.haupt-karte'));
$('berechnen').addEventListener('click', berechne);
$('rechenweg').addEventListener('click', oeffneRechenweg);
richteEinstellungenEin();
$('eco').addEventListener('click', () => zeigeAnsicht('eco'));
$('nav-jetzt').addEventListener('click', () => zeigeAnsicht('jetzt'));
$('nav-verlauf').addEventListener('click', () => zeigeAnsicht('verlauf'));
richteThemaEin();
richteTropfenEin();
richteInstallierenEin();
waermeVor();
$('sprache').addEventListener('change', aendereSprache);
$('preis').addEventListener('input', aenderePreis);
$('preis').addEventListener('blur', () => {
  $('preis').value = formatZahl(daten.preis, 4);
  $('preis').classList.remove('ungueltig');
});
$('neues-geraet').addEventListener('click', () => oeffneGeraetDialog(null));
$('geraet-form').addEventListener('submit', speichereGeraetDialog);
$('geraet-loeschen').addEventListener('click', loescheGeraetDialog);
$('geraet-zurueck').addEventListener('click', setzeGeraetZurueck);
$('geraet-kategorie').addEventListener('change', zeigeNeueKategorieFelder);
$('neue-kategorie').addEventListener('click', oeffneNeueKategorie);
$('kategorie-form').addEventListener('submit', speichereNeueKategorie);
$('geraete-zurueckholen').addEventListener('click', holeGeraeteZurueck);
// runde Auswahllisten im App-Design statt der eckigen Liste des Systems
verschoenereAuswahl($('sprache'));
verschoenereAuswahl($('geraet-kategorie'));
$('beispieldaten').addEventListener('click', wechsleBeispieldaten);
$('verlauf-loeschen').addEventListener('click', loescheGanzenVerlauf);
richteVerlaufEin();

// Alle Fenster: oberer Knopf schließt, Tippen auf den dunklen Hintergrund auch
// (die Einstellungen machen das selbst, mit Animation – siehe einstellungen.js)
document.querySelectorAll('dialog:not(#dlg-einstellungen):not(.kalender)').forEach((dlg) => {
  dlg.querySelector('.fenster-zu').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => e.target === dlg && dlg.close());
  // feiner Schatten unter dem festen Kopf, sobald die Liste darunter scrollt
  const kopf = dlg.querySelector('.fenster-kopf');
  dlg.addEventListener('scroll', () => kopf.classList.toggle('gescrollt', dlg.scrollTop > 4), { passive: true });
});

// "bis 22:15" in der Geräteliste regelmäßig aktualisieren
setInterval(aktualisiereLaufzeiten, 30000);

zeigeAlles();
