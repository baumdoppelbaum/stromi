// Drehrad für die Laufzeit eines Geräts (ähnlich wie bei Park-Apps).
//
// Man dreht den Knopf im Kreis: jede 6° = 1 Minute, eine ganze Runde = 60 Minuten.
// Man kann beliebig oft herumdrehen (bis 24 h). Rückwärts drehen zieht Minuten ab.
// Bedienung auch mit Tastatur (Pfeile ±1 min, Bild auf/ab ±15 min) und Mausrad.

import { t } from './i18n.js';
import { formatDauer } from './rechner.js';

const MAX = 24 * 60; // höchstens 24 Stunden
const GRAD_PRO_MINUTE = 6;
const M = 150; // Mittelpunkt im SVG
const R = 118; // Radius des Rings
const NS = 'http://www.w3.org/2000/svg';

const $ = (id) => document.getElementById(id);

function svg(name, attribute = {}) {
  const el = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attribute)) el.setAttribute(k, v);
  return el;
}

/** Punkt auf dem Kreis; 0° = oben, im Uhrzeigersinn */
function punkt(grad, radius = R) {
  const w = ((grad - 90) * Math.PI) / 180;
  return [M + radius * Math.cos(w), M + radius * Math.sin(w)];
}

/** Uhrzeit (z. B. "22:15") in so vielen Minuten ab jetzt */
export function uhrzeitIn(minuten) {
  return new Date(Date.now() + minuten * 60000).toTimeString().slice(0, 5);
}

let minuten = 0;
let gebaut = false;
let fertig = null; // Funktion, die das offene Drehrad mit einem Ergebnis schließt

function baue() {
  const rad = $('drehrad');
  const bild = svg('svg', {
    viewBox: '0 0 300 300',
    'aria-hidden': 'true',
    class: 'drehrad-bild',
  });
  const defs = svg('defs');
  // Farbverlauf fest über das ganze Rad (oben gelbgrün, unten gelb) – nicht an der Größe des Bogens
  // ausgerichtet, sonst drängt sich bei wenigen Minuten der ganze Verlauf zu einem Streifen zusammen
  const verlauf = svg('linearGradient', {
    id: 'drehrad-verlauf',
    gradientUnits: 'userSpaceOnUse',
    x1: M,
    y1: M - R,
    x2: M,
    y2: M + R,
  });
  verlauf.append(
    svg('stop', { offset: '0', class: 'drehrad-farbe-1' }),
    svg('stop', { offset: '1', class: 'drehrad-farbe-2' }),
  );
  defs.append(verlauf);
  bild.append(defs);
  // Spur und (ab 1 Stunde) eine volle Runde darunter
  bild.append(svg('circle', { cx: M, cy: M, r: R, class: 'drehrad-spur' }));
  bild.append(
    svg('circle', {
      cx: M,
      cy: M,
      r: R,
      class: 'drehrad-runde',
      id: 'drehrad-runde',
    }),
  );
  bild.append(svg('path', { class: 'drehrad-bogen', id: 'drehrad-bogen' }));
  // Striche: jede Minute ein kurzer, alle 5 Minuten ein längerer
  const striche = svg('g', { class: 'drehrad-striche' });
  for (let i = 0; i < 60; i++) {
    const lang = i % 5 === 0;
    const [x1, y1] = punkt(i * 6, R - 24);
    const [x2, y2] = punkt(i * 6, R - (lang ? 34 : 29));
    striche.append(svg('line', { x1, y1, x2, y2, class: lang ? 'lang' : '' }));
  }
  bild.append(striche);
  rad.prepend(bild);

  // Drehen mit Finger oder Maus: es zählt, wie weit man sich um die Mitte bewegt
  let letzterWinkel = null;
  let summe = 0; // gedrehte Grad seit dem Anfassen (nicht gerundet)
  let startMinuten = 0;
  const winkel = (e) => {
    const box = rad.getBoundingClientRect();
    const x = e.clientX - (box.left + box.width / 2);
    const y = e.clientY - (box.top + box.height / 2);
    return (Math.atan2(y, x) * 180) / Math.PI;
  };
  rad.addEventListener('pointerdown', (e) => {
    rad.setPointerCapture(e.pointerId);
    rad.classList.add('dreht');
    letzterWinkel = winkel(e);
    summe = 0;
    startMinuten = minuten;
    rad.focus({ preventScroll: true });
  });
  rad.addEventListener('pointermove', (e) => {
    if (letzterWinkel === null) return;
    const w = winkel(e);
    let d = w - letzterWinkel;
    if (d > 180) d -= 360; // über die 180°-Grenze hinweg
    if (d < -180) d += 360;
    letzterWinkel = w;
    summe += d;
    // unter 0 bzw. über das Maximum hinaus nichts „ansammeln“, sonst reagiert es danach verzögert
    const tief = -startMinuten * GRAD_PRO_MINUTE;
    const hoch = (MAX - startMinuten) * GRAD_PRO_MINUTE;
    summe = Math.min(Math.max(summe, tief), hoch);
    setze(startMinuten + Math.round(summe / GRAD_PRO_MINUTE));
  });
  const loslassen = () => {
    letzterWinkel = null;
    rad.classList.remove('dreht');
  };
  rad.addEventListener('pointerup', loslassen);
  rad.addEventListener('pointercancel', loslassen);

  rad.addEventListener('keydown', (e) => {
    const schritte = {
      ArrowUp: 1,
      ArrowRight: 1,
      ArrowDown: -1,
      ArrowLeft: -1,
      PageUp: 15,
      PageDown: -15,
    };
    if (e.key in schritte) setze(minuten + schritte[e.key]);
    else if (e.key === 'Home') setze(0);
    else return;
    e.preventDefault();
  });
  rad.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      setze(minuten + (e.deltaY < 0 ? 1 : -1));
    },
    { passive: false },
  );

  $('dauer-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (minuten > 0) schliesse(minuten);
  });
  $('dlg-dauer').addEventListener('close', () => schliesse(null));
  // Uhrzeit „bis …“ läuft mit, solange das Fenster offen ist
  setInterval(() => $('dlg-dauer').open && zeige(), 15000);
  gebaut = true;
}

function setze(wert) {
  const neu = Math.min(Math.max(Math.round(wert), 0), MAX);
  if (neu === minuten) return;
  // kleiner Ruck alle 5 Minuten (nur wo das Handy das kann, z. B. Android)
  if (Math.floor(neu / 5) !== Math.floor(minuten / 5)) navigator.vibrate?.(4);
  minuten = neu;
  zeige();
}

function zeige() {
  const imKreis = minuten % 60;
  const runden = Math.floor(minuten / 60);
  const grad = imKreis * GRAD_PRO_MINUTE;
  // Bogen von oben bis zum Griff (bei genau vollen Stunden: kein Bogen, die volle Runde liegt darunter)
  const [sx, sy] = punkt(0);
  const [ex, ey] = punkt(grad);
  $('drehrad-bogen').setAttribute(
    'd',
    grad === 0 ? '' : `M${sx} ${sy} A${R} ${R} 0 ${grad > 180 ? 1 : 0} 1 ${ex} ${ey}`,
  );
  // ab einer Stunde liegt die volle Runde blass darunter; bei genau vollen Stunden leuchtet sie ganz
  $('drehrad-runde').classList.toggle('sichtbar', runden > 0);
  $('drehrad-runde').classList.toggle('voll', runden > 0 && imKreis === 0);

  const text = minuten === 0 ? `0 ${t('einheit.min')}` : formatDauer(minuten);
  // große Zahlen, kleine Einheiten (wie beim Tacho), damit es in den Kreis passt
  const teile = [];
  const h = Math.floor(minuten / 60);
  const m = minuten % 60;
  if (h) teile.push([h, t('einheit.h')]);
  if (m || !h) teile.push([m, t('einheit.min')]);
  $('drehrad-dauer').replaceChildren(
    ...teile.flatMap(([zahl, einheit]) => {
      const e = document.createElement('small');
      e.textContent = einheit;
      return [String(zahl), e];
    }),
  );
  // bei 0 min keine Uhrzeit (die Zeile bleibt leer, damit die Zahl nicht springt)
  $('drehrad-ende').textContent = minuten === 0 ? '' : t('ergebnis.bis', { zeit: uhrzeitIn(minuten) });
  const rad = $('drehrad');
  rad.setAttribute('aria-valuenow', String(minuten));
  rad.setAttribute('aria-valuetext', text);
  $('dauer-ok').disabled = minuten === 0;
}

function schliesse(ergebnis) {
  if (!fertig) return;
  const f = fertig;
  fertig = null;
  if ($('dlg-dauer').open) $('dlg-dauer').close();
  f(ergebnis);
}

/**
 * Öffnet das Drehrad für ein Gerät.
 * Gibt die eingestellten Minuten zurück, oder null wenn abgebrochen wurde.
 */
export function waehleDauer(geraet, { start = 0, knopf = t('dauer.hinzufuegen') } = {}) {
  if (!gebaut) baue();
  schliesse(null);
  $('dauer-icon').textContent = geraet.icon;
  $('dauer-name').textContent = geraet.name;
  $('dauer-ok').textContent = knopf;
  $('drehrad').setAttribute('aria-label', t('dauer.label', { name: geraet.name }));
  minuten = start;
  zeige();
  $('dlg-dauer').showModal();
  $('drehrad').focus({ preventScroll: true });
  return new Promise((resolve) => (fertig = resolve));
}
