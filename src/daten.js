// Gespeicherte Daten der App (bleiben auf dem Gerät, auch nach dem Schließen)
// und alles rund um die Geräteliste.
//
// daten = {
//   preis:  0.38,                         Strompreis in €/kWh
//   sprache: 'de' | null,                 null = Sprache des Geräts
//   aktiv:  [{ uid, id }],                gerade laufende Geräte
//   eigene: [{ id, name, icon, watt, gruppe }],  selbst angelegte Geräte (gruppe = Kategorie-ID)
//   kategorien: [{ id, name, icon }],     selbst angelegte Kategorien
//   geloeschteKategorien: ['vape', ...]   gelöschte mitgelieferte Kategorien
//   geloeschteGeraete: ['fernseher-lg']   gelöschte mitgelieferte Geräte (lassen sich zurückholen)
//   gruppeVon: { 'fernseher-lg': 'kat-…' } mitgelieferte Geräte, die in eine andere Kategorie verschoben wurden
//   watt:   { 'fernseher-lg': 80, ... }   angepasste Watt-Zahlen eingebauter Geräte
//   verlauf: [...]                        gespeicherte Berechnungen (siehe verlauf.js)
//   zeitModus: 'bis' | 'dauer'            Zeit als Uhrzeit oder als Dauer eingeben
// }

import { GERAETE, KATEGORIEN } from './geraete.js';
import { t } from './i18n.js';

// Die Test-Version unter /stromi/v2/ liegt auf derselben Internetadresse wie die echte App
// und würde sonst dieselben Daten verändern. Deshalb speichert sie unter einem eigenen Namen.
// Beim ersten Öffnen übernimmt sie eine Kopie der Daten aus der echten App.
const HAUPT_SCHLUESSEL = 'stromi-daten-v2';
const IST_HAUPTVERSION = import.meta.env.BASE_URL === '/stromi/';
const SPEICHER_SCHLUESSEL = IST_HAUPTVERSION ? HAUPT_SCHLUESSEL : `${HAUPT_SCHLUESSEL}-test`;
export const STANDARD_PREIS = 0.38;
export const MAX_WATT = 20000;
export const STANDARD_ICON = '🔌';

function lade() {
  let d = {};
  try {
    const gespeichert = localStorage.getItem(SPEICHER_SCHLUESSEL) ?? localStorage.getItem(HAUPT_SCHLUESSEL);
    d = JSON.parse(gespeichert) ?? {};
  } catch {
    // kaputte Daten -> neu anfangen
  }
  return {
    preis: d.preis > 0 ? d.preis : STANDARD_PREIS,
    sprache: typeof d.sprache === 'string' ? d.sprache : null,
    aktiv: Array.isArray(d.aktiv) ? d.aktiv.map(({ uid, id }) => ({ uid, id })) : [],
    // Ältere Versionen hatten für eigene Geräte keine Kategorie: sie kommen in „Eigene Geräte“
    eigene: Array.isArray(d.eigene) ? d.eigene.map((g) => ({ ...g, gruppe: g.gruppe ?? 'eigene' })) : [],
    kategorien: Array.isArray(d.kategorien) ? d.kategorien : [],
    geloeschteKategorien: Array.isArray(d.geloeschteKategorien) ? d.geloeschteKategorien : [],
    geloeschteGeraete: Array.isArray(d.geloeschteGeraete) ? d.geloeschteGeraete : [],
    gruppeVon: d.gruppeVon && typeof d.gruppeVon === 'object' ? d.gruppeVon : {},
    watt: d.watt && typeof d.watt === 'object' ? d.watt : {},
    verlauf: Array.isArray(d.verlauf) ? d.verlauf : [],
    zeitModus: d.zeitModus === 'dauer' ? 'dauer' : 'bis', // "bis Uhrzeit" oder "Dauer"
  };
}

export const daten = lade();
// „Eigene Geräte“ aus älteren Versionen als ganz normale Kategorie führen (Name kommt aus der Übersetzung)
if (daten.eigene.some((g) => g.gruppe === 'eigene') && !daten.kategorien.some((k) => k.id === 'eigene')) {
  daten.kategorien.unshift({ id: 'eigene', name: null, icon: '⭐' });
}

export function speichere() {
  localStorage.setItem(SPEICHER_SCHLUESSEL, JSON.stringify(daten));
}

export function neueId() {
  return crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2);
}

// ---------- Geräteliste ----------

/** Alle Kategorien in ihrer Reihenfolge: mitgelieferte (ohne gelöschte), dann selbst angelegte. */
export function alleKategorien() {
  const eingebaut = KATEGORIEN.filter((k) => !daten.geloeschteKategorien.includes(k.id)).map((k) => ({
    id: k.id,
    icon: k.icon,
    name: t('kategorie.' + k.id),
    eingebaut: true,
  }));
  // „Eigene Geräte“: Name aus der Übersetzung, ohne das ⭐ davor (das ist hier das Symbol)
  const eigeneName = () => t('kategorie.eigene').replace(/^[^\p{L}\p{N}]+/u, '');
  const eigene = daten.kategorien.map((k) => ({ ...k, name: k.name ?? eigeneName(), eingebaut: false }));
  return [...eingebaut, ...eigene];
}

export function findeKategorie(id) {
  return alleKategorien().find((k) => k.id === id);
}

/**
 * Alle Geräte: mitgelieferte (mit übersetztem Namen und ggf. angepasster Watt-Zahl) + eigene.
 * name      = voller Name, z. B. "Fernseher · Samsung"
 * kurz      = Name innerhalb der Kategorie, z. B. "Samsung"
 * kategorie = Art des Geräts (für die eco Tipps): ID der mitgelieferten Kategorie, bei eigenen 'eigene'
 * gruppe    = Kategorie, in der das Gerät in den Listen steht (kann man ändern)
 * Gelöschte mitgelieferte Geräte sind nur mit auchGeloeschte dabei (für alte Verlaufseinträge, Quiz, eco).
 */
export function alleGeraete({ auchGeloeschte = false } = {}) {
  const da = new Set(alleKategorien().map((k) => k.id));
  const eingebaut = GERAETE.map((g) => {
    const kurz = g.marke ?? t('marke.andere');
    const verschoben = daten.gruppeVon[g.id];
    return {
      id: g.id,
      icon: g.icon,
      kategorie: g.kategorie,
      gruppe: verschoben && da.has(verschoben) ? verschoben : g.kategorie,
      kurz,
      name: `${t('kategorie.' + g.kategorie)} · ${kurz}`,
      watt: daten.watt[g.id] ?? g.watt,
      original: g.watt,
      eigen: false,
    };
  }).filter((g) => auchGeloeschte || (!daten.geloeschteGeraete.includes(g.id) && da.has(g.gruppe)));
  const eigene = daten.eigene.map((g) => ({ ...g, kurz: g.name, kategorie: 'eigene', eigen: true }));
  return [...eingebaut, ...eigene];
}

/** Geräte nach Kategorie gruppiert: [{ kategorie, icon, name, titel, eingebaut, geraete: [...] }] */
export function geraeteNachKategorie({ auchLeere = false } = {}) {
  const geraete = alleGeraete();
  return alleKategorien()
    .map((k) => ({
      kategorie: k.id,
      icon: k.icon,
      name: k.name,
      titel: `${k.icon} ${k.name}`,
      eingebaut: k.eingebaut,
      geraete: geraete.filter((g) => g.gruppe === k.id),
    }))
    .filter((gruppe) => auchLeere || gruppe.geraete.length);
}

export function findeGeraet(id) {
  return alleGeraete({ auchGeloeschte: true }).find((g) => g.id === id);
}

/** Speichert ein neues oder geändertes Gerät. Bei eingebauten wird nur die Watt-Zahl gespeichert. */
export function speichereGeraet({ id, name, icon, watt, gruppe }) {
  const eingebaut = GERAETE.find((g) => g.id === id);
  if (eingebaut) {
    if (watt === eingebaut.watt) delete daten.watt[id];
    else daten.watt[id] = watt;
    if (gruppe === eingebaut.kategorie) delete daten.gruppeVon[id];
    else daten.gruppeVon[id] = gruppe;
  } else if (id) {
    const g = daten.eigene.find((e) => e.id === id);
    Object.assign(g, { name, icon, watt, gruppe });
  } else {
    daten.eigene.push({ id: 'eigen-' + neueId(), name, icon, watt, gruppe });
  }
  speichere();
}

/**
 * Löscht ein Gerät (und nimmt es aus den laufenden Geräten).
 * Mitgelieferte werden nur als gelöscht gemerkt, damit man sie zurückholen kann.
 */
export function loescheGeraet(id, { speichern = true } = {}) {
  if (GERAETE.some((g) => g.id === id)) {
    if (!daten.geloeschteGeraete.includes(id)) daten.geloeschteGeraete.push(id);
  } else {
    daten.eigene = daten.eigene.filter((g) => g.id !== id);
  }
  daten.aktiv = daten.aktiv.filter((a) => a.id !== id);
  if (speichern) speichere();
}

// ---------- Kategorien ----------

/** Legt eine neue Kategorie an und gibt ihre ID zurück. */
export function legeKategorieAn(name, icon) {
  const id = 'kat-' + neueId();
  daten.kategorien.push({ id, name, icon });
  speichere();
  return id;
}

/** Gibt es schon eine Kategorie mit diesem Namen? (Groß-/Kleinschreibung egal) */
export function kategorieMitNamen(name) {
  const klein = name.toLocaleLowerCase();
  return alleKategorien().find((k) => k.name.toLocaleLowerCase() === klein);
}

/** Löscht eine Kategorie samt allen Geräten darin. */
export function loescheKategorie(id) {
  for (const g of alleGeraete().filter((x) => x.gruppe === id)) loescheGeraet(g.id, { speichern: false });
  if (KATEGORIEN.some((k) => k.id === id)) {
    if (!daten.geloeschteKategorien.includes(id)) daten.geloeschteKategorien.push(id);
  } else {
    daten.kategorien = daten.kategorien.filter((k) => k.id !== id);
  }
  speichere();
}

/** Wie viele mitgelieferte Geräte gelöscht sind (für „Standardgeräte zurückholen“). */
export function anzahlGeloeschte() {
  return daten.geloeschteGeraete.length;
}

/** Holt alle gelöschten mitgelieferten Geräte und Kategorien zurück. */
export function holeStandardZurueck() {
  daten.geloeschteGeraete = [];
  daten.geloeschteKategorien = [];
  speichere();
}

/** Setzt die Watt-Zahl eines eingebauten Geräts auf den Originalwert zurück. */
export function setzeZurueck(id) {
  delete daten.watt[id];
  speichere();
}
