// Gespeicherte Daten der App (bleiben auf dem Gerät, auch nach dem Schließen)
// und alles rund um die Geräteliste.
//
// daten = {
//   preis:  0.38,                         Strompreis in €/kWh
//   sprache: 'de' | null,                 null = Sprache des Geräts
//   aktiv:  [{ uid, id }],                gerade laufende Geräte
//   eigene: [{ id, name, icon, watt }],   selbst angelegte Geräte
//   watt:   { 'fernseher-lg': 80, ... }   angepasste Watt-Zahlen eingebauter Geräte
//   verlauf: [...]                        gespeicherte Berechnungen (siehe verlauf.js)
//   zeitModus: 'bis' | 'dauer'            Zeit als Uhrzeit oder als Dauer eingeben
// }

import { GERAETE } from './geraete.js';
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
    eigene: Array.isArray(d.eigene) ? d.eigene : [],
    watt: d.watt && typeof d.watt === 'object' ? d.watt : {},
    verlauf: Array.isArray(d.verlauf) ? d.verlauf : [],
    zeitModus: d.zeitModus === 'dauer' ? 'dauer' : 'bis', // "bis Uhrzeit" oder "Dauer"
  };
}

export const daten = lade();

export function speichere() {
  localStorage.setItem(SPEICHER_SCHLUESSEL, JSON.stringify(daten));
}

export function neueId() {
  return crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2);
}

// ---------- Geräteliste ----------

/**
 * Alle Geräte: eingebaute (mit übersetztem Namen und ggf. angepasster Watt-Zahl) + eigene.
 * name  = voller Name, z. B. "Fernseher · Samsung"
 * kurz  = Name innerhalb der Kategorie, z. B. "Samsung"
 */
export function alleGeraete() {
  const eingebaut = GERAETE.map((g) => {
    const kurz = g.marke ?? t('marke.andere');
    return {
      id: g.id,
      icon: g.icon,
      kategorie: g.kategorie,
      kurz,
      name: `${t('kategorie.' + g.kategorie)} · ${kurz}`,
      watt: daten.watt[g.id] ?? g.watt,
      original: g.watt,
      eigen: false,
    };
  });
  const eigene = daten.eigene.map((g) => ({ ...g, kurz: g.name, kategorie: 'eigene', eigen: true }));
  return [...eingebaut, ...eigene];
}

/** Geräte nach Kategorie gruppiert: [{ kategorie, titel, geraete: [...] }] */
export function geraeteNachKategorie() {
  const gruppen = [];
  for (const g of alleGeraete()) {
    let gruppe = gruppen.find((x) => x.kategorie === g.kategorie);
    if (!gruppe) {
      gruppe = { kategorie: g.kategorie, titel: `${g.icon} ${t('kategorie.' + g.kategorie)}`, geraete: [] };
      if (g.kategorie === 'eigene') gruppe.titel = t('kategorie.eigene');
      gruppen.push(gruppe);
    }
    gruppe.geraete.push(g);
  }
  return gruppen;
}

export function findeGeraet(id) {
  return alleGeraete().find((g) => g.id === id);
}

/** Speichert ein neues oder geändertes Gerät. Bei eingebauten wird nur die Watt-Zahl gespeichert. */
export function speichereGeraet({ id, name, icon, watt }) {
  const eingebaut = GERAETE.find((g) => g.id === id);
  if (eingebaut) {
    if (watt === eingebaut.watt) delete daten.watt[id];
    else daten.watt[id] = watt;
  } else if (id) {
    const g = daten.eigene.find((e) => e.id === id);
    Object.assign(g, { name, icon, watt });
  } else {
    daten.eigene.push({ id: 'eigen-' + neueId(), name, icon, watt });
  }
  speichere();
}

/** Löscht ein eigenes Gerät (und nimmt es aus den laufenden Geräten). */
export function loescheGeraet(id) {
  daten.eigene = daten.eigene.filter((g) => g.id !== id);
  daten.aktiv = daten.aktiv.filter((a) => a.id !== id);
  speichere();
}

/** Setzt die Watt-Zahl eines eingebauten Geräts auf den Originalwert zurück. */
export function setzeZurueck(id) {
  delete daten.watt[id];
  speichere();
}
