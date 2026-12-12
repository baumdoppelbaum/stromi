// Der Tacho ("jetziger Verbrauch") als SVG-Grafik – im Stil der Ringe aus Fitness-Apps:
// Ein 240°-Bogen mit fließendem Farbverlauf (blau = sparsam … rot = zu hoch).
// Die Farben sind immer zu sehen: schwach, wo der Wert noch nicht hinreicht, kräftig bis zum
// aktuellen Wert. Ein leuchtender Punkt markiert das Ende.
// Jede der 5 Stufen bekommt gleich viel Platz; innerhalb einer Stufe geht es anteilig weiter.

import { STUFEN } from './rechner.js';

const NS = 'http://www.w3.org/2000/svg';
const MX = 120; // Mittelpunkt x
const MY = 120; // Mittelpunkt y
const R = 96; // Radius des Bogens
const START = 210; // Winkel ganz links unten (in Grad, 0° = rechts, gegen den Uhrzeigersinn)
const BOGEN = 240; // so viele Grad hat der ganze Bogen
const TEILE = 120; // in so viele kleine Stücke wird der Bogen für den Farbverlauf geteilt
const DAUER = 900; // Animation in Millisekunden

function punkt(winkelGrad, radius = R) {
  const rad = (winkelGrad * Math.PI) / 180;
  return [MX + radius * Math.cos(rad), MY - radius * Math.sin(rad)];
}

function element(name, attribute = {}) {
  const el = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attribute)) el.setAttribute(k, v);
  return el;
}

/** Rechnet Watt in einen Anteil des Bogens um: 0 = ganz links, 1 = ganz rechts. */
export function anteilFuer(watt) {
  let untergrenze = 0;
  for (let i = 0; i < STUFEN.length; i++) {
    const { bis } = STUFEN[i];
    if (watt < bis) return (i + (watt - untergrenze) / (bis - untergrenze)) / STUFEN.length;
    untergrenze = bis;
  }
  return 1; // über dem Maximum: Bogen ganz voll
}

// ---- Farbverlauf: in der Mitte jeder Stufe deren Farbe, dazwischen gemischt ----

function rgb(hex) {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

/** Farbe an einer Stelle des Bogens (0 … 1). */
export function farbeBei(anteil) {
  const stelle = Math.min(Math.max(anteil * STUFEN.length - 0.5, 0), STUFEN.length - 1);
  const i = Math.floor(stelle);
  const naechste = Math.min(i + 1, STUFEN.length - 1);
  const t = stelle - i;
  const [a, b] = [rgb(STUFEN[i].farbe), rgb(STUFEN[naechste].farbe)];
  return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * t)).join(',')})`;
}

/** Baut den Tacho in ein Element ein und gibt eine Funktion zum Setzen des Werts zurück. */
export function erstelleTacho(container) {
  const svg = element('svg', { viewBox: '0 0 240 200', class: 'tacho-svg', 'aria-hidden': 'true' });

  const defs = element('defs');
  const leuchten = element('filter', { id: 'tacho-leuchten', x: '-50%', y: '-50%', width: '200%', height: '200%' });
  leuchten.append(element('feGaussianBlur', { stdDeviation: 4 }));
  defs.append(leuchten);
  svg.append(defs);

  const [sx, sy] = punkt(START);
  const [ex, ey] = punkt(START - BOGEN);

  /** Der ganze Farbbogen aus vielen kleinen Stücken (+ runde Enden) in eine Gruppe */
  function farbbogen(gruppe) {
    const anfang = element('circle', { cx: sx, cy: sy, r: 9, fill: STUFEN[0].farbe });
    const ende = element('circle', { cx: ex, cy: ey, r: 9, fill: STUFEN[STUFEN.length - 1].farbe });
    gruppe.append(anfang, ende);
    const stuecke = [];
    for (let i = 0; i < TEILE; i++) {
      const von = START - (i / TEILE) * BOGEN + (i ? 0.4 : 0); // leicht überlappend, damit keine Fugen sichtbar sind
      const bis = START - ((i + 1) / TEILE) * BOGEN;
      const [x1, y1] = punkt(von);
      const [x2, y2] = punkt(bis);
      const stueck = element('path', {
        d: `M ${x1} ${y1} A ${R} ${R} 0 0 1 ${x2} ${y2}`,
        stroke: farbeBei((i + 0.5) / TEILE),
        'stroke-width': 18,
        fill: 'none',
      });
      stuecke.push(stueck);
      gruppe.append(stueck);
    }
    svg.append(gruppe);
    return { anfang, ende, stuecke };
  }

  // schwacher Bogen: immer ganz zu sehen. Die Gruppe wird als Ganzes durchsichtig gemacht,
  // so bleiben die Überlappungen der Stücke unsichtbar.
  farbbogen(element('g', { class: 'tacho-schwach' }));
  // kräftiger Bogen: nur bis zum aktuellen Wert
  const { anfang, ende, stuecke } = farbbogen(element('g'));

  // kleine Striche an den Grenzen der Stufen
  for (let i = 1; i < STUFEN.length; i++) {
    const winkel = START - (i / STUFEN.length) * BOGEN;
    const [x1, y1] = punkt(winkel, R - 16);
    const [x2, y2] = punkt(winkel, R - 22);
    svg.append(element('line', { class: 'tacho-strich', x1, y1, x2, y2, 'stroke-width': 2, 'stroke-linecap': 'round' }));
  }

  // leuchtender Punkt am Ende
  const schein = element('circle', { r: 14, filter: 'url(#tacho-leuchten)', opacity: 0 });
  const knopf = element('circle', { class: 'tacho-knopf', r: 12, 'stroke-width': 5, opacity: 0 });
  svg.append(schein, knopf);

  container.prepend(svg);

  function zeichne(anteil) {
    const sichtbar = anteil > 0;
    stuecke.forEach((s, i) => s.setAttribute('opacity', (i + 0.5) / TEILE <= anteil ? 1 : 0));
    anfang.setAttribute('opacity', sichtbar ? 1 : 0);
    ende.setAttribute('opacity', anteil >= 1 ? 1 : 0);
    const [x, y] = punkt(START - anteil * BOGEN);
    const farbe = farbeBei(anteil);
    for (const k of [schein, knopf]) {
      k.setAttribute('cx', x);
      k.setAttribute('cy', y);
    }
    schein.setAttribute('fill', farbe);
    schein.setAttribute('opacity', sichtbar ? 0.7 : 0);
    knopf.setAttribute('stroke', farbe);
    knopf.setAttribute('opacity', sichtbar ? 1 : 0);
  }

  let aktuell = 0;
  let animation = 0;
  const ohneBewegung = window.matchMedia('(prefers-reduced-motion: reduce)');

  return function setzeWert(watt) {
    const ziel = watt > 0 ? anteilFuer(watt) : 0;
    cancelAnimationFrame(animation);
    if (ohneBewegung.matches) {
      aktuell = ziel;
      zeichne(ziel);
      return;
    }
    // Bogen läuft weich zum neuen Wert
    const von = aktuell;
    const startZeit = performance.now();
    const schritt = (jetzt) => {
      const t = Math.min((jetzt - startZeit) / DAUER, 1);
      const weich = 1 - Math.pow(1 - t, 3);
      aktuell = von + (ziel - von) * weich;
      zeichne(aktuell);
      if (t < 1) animation = requestAnimationFrame(schritt);
    };
    animation = requestAnimationFrame(schritt);
  };
}
