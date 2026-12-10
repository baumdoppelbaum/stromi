// Gespeicherte Daten der App (bleiben auf dem Gerät, auch nach dem Schließen)
// und alles rund um die Geräteliste.
//
// daten = {
//   preis:  0.38,                         Strompreis in €/kWh
//   sprache: 'de' | null,                 null = Sprache des Geräts
//   aktiv:  [{ uid, id }],                gerade laufende Geräte
//   eigene: [{ id, name, icon, watt }],   selbst angelegte Geräte
//   watt:   { fernseher: 80, ... }        angepasste Watt-Zahlen eingebauter Geräte
// }

import { GERAETE } from './geraete.js';
import { t } from './i18n.js';

const SPEICHER_SCHLUESSEL = 'stromi-daten-v2';
export const STANDARD_PREIS = 0.38;
export const MAX_WATT = 20000;
export const STANDARD_ICON = '🔌';

function lade() {
  let d = {};
  try {
    d = JSON.parse(localStorage.getItem(SPEICHER_SCHLUESSEL)) ?? {};
  } catch {
    // kaputte Daten -> neu anfangen
  }
  return {
    preis: d.preis > 0 ? d.preis : STANDARD_PREIS,
    sprache: typeof d.sprache === 'string' ? d.sprache : null,
    aktiv: Array.isArray(d.aktiv) ? d.aktiv.map(({ uid, id }) => ({ uid, id })) : [],
    eigene: Array.isArray(d.eigene) ? d.eigene : [],
    watt: d.watt && typeof d.watt === 'object' ? d.watt : {},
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

/** Alle Geräte: eingebaute (mit übersetztem Namen und ggf. angepasster Watt-Zahl) + eigene. */
export function alleGeraete() {
  const eingebaut = GERAETE.map((g) => ({
    id: g.id,
    icon: g.icon,
    name: t('name.' + g.id),
    watt: daten.watt[g.id] ?? g.watt,
    original: g.watt,
    eigen: false,
  }));
  const eigene = daten.eigene.map((g) => ({ ...g, eigen: true }));
  return [...eingebaut, ...eigene];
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
