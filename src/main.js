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
  minutenBis,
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
import { richteEinstellungenEin } from './einstellungen.js';
import { richteThemaEin } from './thema.js';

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

function fuegeGeraetHinzu(geraet) {
  daten.aktiv.push({ uid: neueId(), id: geraet.id });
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
    .map((a) => ({ uid: a.uid, geraet: findeGeraet(a.id) }))
    .filter((a) => a.geraet);
}

function zeigeAktiveGeraete() {
  const liste = $('aktiv');
  liste.replaceChildren();
  const laufend = laufendeGeraete();
  for (const { uid, geraet } of laufend) {
    const li = geraeteZeile(geraet);
    const x = neu('button', 'loeschen', '✕');
    x.type = 'button';
    x.setAttribute('aria-label', t('aktiv.entfernen', { name: geraet.name }));
    x.addEventListener('click', () => entferneGeraet(uid));
    li.append(x);
    liste.append(li);
  }
  zeigeGeraeteKnopf(laufend);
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
  if (anzahl === 0) klappeGeraete(false);
}

function klappeGeraete(auf) {
  $('geraete-klappe').hidden = !auf;
  $('geraete-knopf').setAttribute('aria-expanded', String(auf));
  $('geraete-knopf').classList.toggle('offen', auf);
}

function drueckeGeraeteKnopf() {
  if (laufendeGeraete().length === 0) {
    oeffneAuswahl();
    return;
  }
  klappeGeraete($('geraete-klappe').hidden);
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
    const waehle = () => {
      fuegeGeraetHinzu(geraet);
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
  fuelleGruppiert($('auswahl-liste'), (geraet) => {
    const li = geraeteZeile(geraet, formatWatt(geraet.watt), geraet.kurz);
    li.classList.add('waehlbar');
    li.append(neu('span', 'auswahl-plus', '＋'));
    li.addEventListener('click', () => {
      fuegeGeraetHinzu(geraet);
      li.classList.add('hinzugefuegt');
      setTimeout(() => li.classList.remove('hinzugefuegt'), 400);
    });
    return li;
  });
  $('dlg-auswahl').showModal();
}

// ---------- Uhrzeit "bis wann" ----------

function standardUhrzeit() {
  // jetzt + 1 Stunde, auf volle Viertelstunde aufgerundet
  const d = new Date(Date.now() + 60 * 60000);
  d.setMinutes(Math.ceil(d.getMinutes() / 15) * 15, 0, 0);
  return d.toTimeString().slice(0, 5);
}

function zeigeDauerBis() {
  const uhrzeit = $('bis').value;
  $('bis-dauer').textContent = uhrzeit ? t('bis.dauer', { dauer: formatDauer(minutenBis(uhrzeit)) }) : '';
  const minuten = leseDauer();
  $('dauer-ende').textContent = minuten ? '→ ' + t('ergebnis.bis', { zeit: uhrzeitIn(minuten) }) : '';
}

/** Uhrzeit (z. B. "22:15") in so vielen Minuten ab jetzt */
function uhrzeitIn(minuten) {
  return new Date(Date.now() + minuten * 60000).toTimeString().slice(0, 5);
}

/** Dauer aus den Feldern "h" und "min" in Minuten, oder null wenn ungültig (0 oder zu groß) */
function leseDauer() {
  const h = $('dauer-h').value === '' ? 0 : Number($('dauer-h').value);
  const m = $('dauer-min').value === '' ? 0 : Number($('dauer-min').value);
  if (!Number.isInteger(h) || !Number.isInteger(m) || h < 0 || m < 0 || h > 99 || m > 59) return null;
  const minuten = h * 60 + m;
  return minuten > 0 ? minuten : null;
}

/** Umschalten zwischen "bis Uhrzeit" und "Dauer" */
function zeigeZeitModus() {
  const dauer = daten.zeitModus === 'dauer';
  $('zeit-bis').classList.toggle('aktiv', !dauer);
  $('zeit-dauer').classList.toggle('aktiv', dauer);
  $('zeit-bis').setAttribute('aria-selected', !dauer);
  $('zeit-dauer').setAttribute('aria-selected', dauer);
  $('zeile-bis').hidden = dauer;
  $('zeile-dauer').hidden = !dauer;
}

function setzeZeitModus(modus) {
  if (daten.zeitModus === modus) return;
  daten.zeitModus = modus;
  speichere();
  zeigeZeitModus();
  wurdeGeaendert();
}

// ---------- Berechnen ----------

function berechne() {
  const laufend = laufendeGeraete();
  if (laufend.length === 0) {
    $('meldung').textContent = t('fehler.keineGeraete');
    return;
  }
  let uhrzeit;
  let minuten;
  if (daten.zeitModus === 'dauer') {
    minuten = leseDauer();
    if (!minuten) {
      $('meldung').textContent = t('fehler.dauer');
      return;
    }
    uhrzeit = uhrzeitIn(minuten);
  } else {
    uhrzeit = $('bis').value || standardUhrzeit();
    minuten = minutenBis(uhrzeit);
  }
  zeigeDauerBis();
  const posten = laufend.map(({ geraet }) => ({
    id: geraet.id,
    watt: geraet.watt,
    kwh: berechneKwh(geraet.watt, minuten),
  }));
  const watt = posten.reduce((s, p) => s + p.watt, 0);
  const kwh = posten.reduce((s, p) => s + p.kwh, 0);

  ergebnis = { uhrzeit, minuten, posten, watt, kwh, preis: daten.preis, kosten: berechneKosten(kwh, daten.preis) };
  zeigeErgebnis();

  // Automatisch im Verlauf speichern (ersetzt den noch laufenden Rest einer früheren Berechnung)
  const start = Date.now();
  trageEin({
    start,
    ende: start + minuten * 60000,
    preis: daten.preis,
    posten: laufend.map(({ geraet }) => ({ id: geraet.id, name: geraet.name, icon: geraet.icon, watt: geraet.watt })),
  });
  $('meldung').textContent = t('verlauf.gespeichert');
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
    $('tacho-wert').textContent = '–';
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
    const min = `${formatZahl(e.minuten, 0)} ${t('einheit.min')}`;
    inhalt.append(
      zeile(t('rechenweg.formel'), 'formel'),
      zeile(t('rechenweg.zeit', { zeit: e.uhrzeit, dauer: min, stunden: formatZahl(e.minuten / 60, 3) })),
    );
    for (const p of e.posten) {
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

function zeigeGeraeteListe() {
  fuelleGruppiert($('geraete-liste'), (geraet) => {
    let unterzeile = formatWatt(geraet.watt);
    if (!geraet.eigen && geraet.watt !== geraet.original) unterzeile += ' · ' + t('geraet.angepasst');
    const li = geraeteZeile(geraet, unterzeile, geraet.kurz);
    li.classList.add('waehlbar');
    li.append(neu('span', 'pfeil', '›'));
    li.addEventListener('click', () => oeffneGeraetDialog(geraet.id));
    return li;
  });
  // Anzahl der Geräte auf dem Knopf „Geräte“
  const anzahl = formatZahl($('geraete-liste').querySelectorAll('li:not(.gruppe)').length, 0);
  document.querySelectorAll('.einst-anzahl').forEach((el) => (el.textContent = anzahl));
}

let bearbeiteteId = null; // null = neues Gerät

function oeffneGeraetDialog(id = null) {
  bearbeiteteId = id;
  const geraet = id ? findeGeraet(id) : null;
  const eingebaut = geraet && !geraet.eigen;

  $('geraet-titel').textContent = t(geraet ? 'geraet.titelBearbeiten' : 'geraet.titelNeu');
  $('geraet-name').value = geraet?.name ?? '';
  $('geraet-icon').value = geraet?.icon ?? '';
  $('geraet-watt').value = geraet?.watt ?? '';
  // Bei eingebauten Geräten kann man nur die Watt-Zahl ändern.
  $('geraet-name').disabled = eingebaut;
  $('geraet-icon').disabled = eingebaut;
  $('geraet-zurueck').hidden = !(eingebaut && geraet.watt !== geraet.original);
  $('geraet-loeschen').hidden = !geraet?.eigen;
  $('geraet-fehler').textContent = '';
  $('dlg-geraet').showModal();
}

/** Nimmt nur das erste Zeichen (Emoji) aus dem Symbol-Feld. */
function erstesZeichen(text) {
  const eingabe = text.trim();
  if (!eingabe) return STANDARD_ICON;
  if (window.Intl?.Segmenter) {
    return new Intl.Segmenter().segment(eingabe)[Symbol.iterator]().next().value.segment;
  }
  return Array.from(eingabe)[0];
}

function speichereGeraetDialog(event) {
  event.preventDefault();
  const name = $('geraet-name').value.trim();
  const watt = Math.round(leseZahl($('geraet-watt').value));
  if (!name) {
    $('geraet-fehler').textContent = t('geraet.fehlerName');
    return;
  }
  if (!(watt >= 1 && watt <= MAX_WATT)) {
    $('geraet-fehler').textContent = t('geraet.fehlerWatt');
    return;
  }
  speichereGeraet({ id: bearbeiteteId, name, icon: erstesZeichen($('geraet-icon').value), watt });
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
  zeigeDauerBis();
  zeigeErgebnis();
  zeigeGeraeteListe();
  zeigeBeispielKnopf();
  zeigeVerlauf();
  if (!$('ansicht-eco').hidden) zeigeEco();
}

// ---------- Start ----------

setzeSprache(daten.sprache ?? erkenneSprache());
zeigeSprachauswahl();
$('bis').value = standardUhrzeit();

$('suche').addEventListener('input', zeigeTreffer);
$('plus').addEventListener('click', oeffneAuswahl);
$('geraete-knopf').addEventListener('click', drueckeGeraeteKnopf);
// Aufgeklappte Liste schließt bei Tippen daneben oder mit Escape.
// pointerdown statt click: beim Entfernen eines Geräts ist dessen ✕ danach schon nicht mehr im Dokument.
document.addEventListener('pointerdown', (e) => {
  if ($('geraete-klappe').hidden || e.target.closest('.geraete') || e.target.closest('dialog')) return;
  klappeGeraete(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !$('geraete-klappe').hidden) klappeGeraete(false);
});
for (const id of ['bis', 'dauer-h', 'dauer-min']) {
  $(id).addEventListener('input', () => {
    zeigeDauerBis();
    wurdeGeaendert();
  });
}
$('zeit-bis').addEventListener('click', () => setzeZeitModus('bis'));
$('zeit-dauer').addEventListener('click', () => setzeZeitModus('dauer'));
zeigeZeitModus();
$('berechnen').addEventListener('click', berechne);
$('rechenweg').addEventListener('click', oeffneRechenweg);
richteEinstellungenEin();
$('eco').addEventListener('click', () => zeigeAnsicht('eco'));
$('nav-jetzt').addEventListener('click', () => zeigeAnsicht('jetzt'));
$('nav-verlauf').addEventListener('click', () => zeigeAnsicht('verlauf'));
richteThemaEin();
richteTropfenEin();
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
$('beispieldaten').addEventListener('click', wechsleBeispieldaten);
$('verlauf-loeschen').addEventListener('click', loescheGanzenVerlauf);
richteVerlaufEin();

// Alle Fenster: oberer Knopf schließt, Tippen auf den dunklen Hintergrund auch
// (die Einstellungen machen das selbst, mit Animation – siehe einstellungen.js)
document.querySelectorAll('dialog:not(#dlg-einstellungen)').forEach((dlg) => {
  dlg.querySelector('.fenster-zu').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => e.target === dlg && dlg.close());
});

// "noch X h Y min" regelmäßig aktualisieren
setInterval(zeigeDauerBis, 30000);

zeigeAlles();
