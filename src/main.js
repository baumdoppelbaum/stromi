import './style.css';
import { GERAETE } from './geraete.js';
import { t, uebersetzeSeite } from './i18n.js';
import { erstelleTacho } from './tacho.js';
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
} from './rechner.js';

// ---------- Gespeicherte Daten (bleiben auf dem Gerät, auch nach dem Schließen) ----------

const SPEICHER_SCHLUESSEL = 'stromi-daten-v2';
const STANDARD_PREIS = 0.38; // €/kWh

function ladeDaten() {
  try {
    const d = JSON.parse(localStorage.getItem(SPEICHER_SCHLUESSEL));
    if (d && Array.isArray(d.aktiv) && d.preis > 0) return d;
  } catch {
    // kaputte Daten -> neu anfangen
  }
  return { preis: STANDARD_PREIS, aktiv: [] };
}

const daten = ladeDaten();
let ergebnis = null; // Ergebnis der letzten Berechnung (oder null)

function speichere() {
  localStorage.setItem(SPEICHER_SCHLUESSEL, JSON.stringify(daten));
}

// ---------- Kurzschreibweise für Elemente ----------

const $ = (id) => document.getElementById(id);

function neu(tag, klasse, text) {
  const el = document.createElement(tag);
  if (klasse) el.className = klasse;
  if (text !== undefined) el.textContent = text;
  return el;
}

const setzeTacho = erstelleTacho($('tacho'));

// ---------- Geräte hinzufügen / entfernen ----------

function fuegeGeraetHinzu(geraet) {
  daten.aktiv.push({
    uid: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
    id: geraet.id,
    name: geraet.name,
    icon: geraet.icon,
    watt: geraet.watt,
  });
  speichere();
  wurdeGeaendert();
}

function entferneGeraet(uid) {
  daten.aktiv = daten.aktiv.filter((g) => g.uid !== uid);
  speichere();
  wurdeGeaendert();
}

/** Eine Zeile für ein Gerät (Icon, Name, Watt) – wird in mehreren Listen benutzt. */
function geraeteZeile(geraet) {
  const li = neu('li', 'eintrag');
  li.append(neu('span', 'eintrag-icon', geraet.icon));
  const text = neu('div', 'eintrag-text');
  text.append(neu('strong', '', geraet.name), neu('small', '', formatWatt(geraet.watt)));
  li.append(text);
  return li;
}

function zeigeAktiveGeraete() {
  const liste = $('aktiv');
  liste.replaceChildren();
  for (const geraet of daten.aktiv) {
    const li = geraeteZeile(geraet);
    const x = neu('button', 'loeschen', '✕');
    x.type = 'button';
    x.setAttribute('aria-label', t('aktiv.entfernen', { name: geraet.name }));
    x.addEventListener('click', () => entferneGeraet(geraet.uid));
    li.append(x);
    liste.append(li);
  }
  $('aktiv-leer').hidden = daten.aktiv.length > 0;
}

// ---------- Suche ----------

function zeigeTreffer() {
  const suchtext = $('suche').value.trim().toLowerCase();
  const treffer = $('treffer');
  treffer.replaceChildren();
  if (!suchtext) {
    treffer.hidden = true;
    return;
  }
  const gefunden = GERAETE.filter((g) => g.name.toLowerCase().includes(suchtext));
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
  const liste = $('auswahl-liste');
  liste.replaceChildren();
  for (const geraet of GERAETE) {
    const li = geraeteZeile(geraet);
    li.classList.add('waehlbar');
    const plus = neu('span', 'auswahl-plus', '＋');
    li.append(plus);
    li.addEventListener('click', () => {
      fuegeGeraetHinzu(geraet);
      li.classList.add('hinzugefuegt');
      setTimeout(() => li.classList.remove('hinzugefuegt'), 400);
    });
    liste.append(li);
  }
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
}

// ---------- Berechnen ----------

function berechne() {
  if (daten.aktiv.length === 0) {
    $('meldung').textContent = t('fehler.keineGeraete');
    return;
  }
  const uhrzeit = $('bis').value || standardUhrzeit();
  const minuten = minutenBis(uhrzeit);
  zeigeDauerBis();
  const posten = daten.aktiv.map((g) => ({ ...g, kwh: berechneKwh(g.watt, minuten) }));
  const watt = posten.reduce((s, p) => s + p.watt, 0);
  const kwh = posten.reduce((s, p) => s + p.kwh, 0);

  ergebnis = { uhrzeit, minuten, posten, watt, kwh, preis: daten.preis, kosten: berechneKosten(kwh, daten.preis) };
  zeigeErgebnis();
}

function zeigeErgebnis() {
  if (!ergebnis) {
    setzeTacho(0);
    $('tacho-wert').textContent = '–';
    $('tacho-stufe').textContent = t('tacho.hinweis');
    $('tacho-stufe').style.color = '';
    $('ergebnis').hidden = true;
    return;
  }
  setzeTacho(ergebnis.watt);
  $('tacho-wert').textContent = formatWatt(ergebnis.watt);
  $('tacho-stufe').textContent = stufeText(ergebnis.watt);
  $('tacho-stufe').style.color = stufeFuer(ergebnis.watt).farbe;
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
    const min = `${formatZahl(e.minuten, 0)} min`;
    inhalt.append(
      zeile(t('rechenweg.formel'), 'formel'),
      zeile(t('rechenweg.zeit', { zeit: e.uhrzeit, dauer: min, stunden: formatZahl(e.minuten / 60, 3) })),
    );
    for (const p of e.posten) {
      inhalt.append(zeile(`${p.icon} ${p.name}: ${formatZahl(p.watt, 0)} W × ${min} ÷ 60 ÷ 1000 = ${kwh3(p.kwh)}`));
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

// ---------- Einstellungen ----------

function aenderePreis() {
  const preis = leseZahl($('preis').value);
  const gueltig = preis > 0 && preis < 10;
  $('preis').classList.toggle('ungueltig', !gueltig);
  if (!gueltig || preis === daten.preis) return;
  daten.preis = preis;
  speichere();
  wurdeGeaendert();
}

// ---------- ☰ Ansicht wechseln ----------

function wechsleAnsicht() {
  const echtzeit = $('ansicht-echtzeit');
  const zeigeVerlauf = !echtzeit.hidden;
  echtzeit.hidden = zeigeVerlauf;
  $('ansicht-verlauf').hidden = !zeigeVerlauf;
}

// ---------- Start ----------

uebersetzeSeite();
$('preis').value = formatZahl(daten.preis, 4);
$('bis').value = standardUhrzeit();

$('suche').addEventListener('input', zeigeTreffer);
$('plus').addEventListener('click', oeffneAuswahl);
$('bis').addEventListener('input', () => {
  zeigeDauerBis();
  wurdeGeaendert();
});
$('berechnen').addEventListener('click', berechne);
$('rechenweg').addEventListener('click', oeffneRechenweg);
$('zahnrad').addEventListener('click', () => $('dlg-einstellungen').showModal());
$('eco').addEventListener('click', () => $('dlg-eco').showModal());
$('menu').addEventListener('click', wechsleAnsicht);
$('preis').addEventListener('input', aenderePreis);
$('preis').addEventListener('blur', () => {
  $('preis').value = formatZahl(daten.preis, 4);
  $('preis').classList.remove('ungueltig');
});

// Alle Fenster: "Fertig" schließt, Tippen auf den dunklen Hintergrund auch
document.querySelectorAll('dialog').forEach((dlg) => {
  dlg.querySelector('.fenster-zu').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => e.target === dlg && dlg.close());
});

// "noch X h Y min" jede Minute aktualisieren
setInterval(zeigeDauerBis, 30000);

zeigeAktiveGeraete();
zeigeDauerBis();
zeigeErgebnis();
