// Der bunte Tacho ("jetziger Verbrauch") als SVG-Grafik.
// 5 gleich große Farbbereiche von links (blau, sparsam) nach rechts (dunkelrot, zu hoch).
// Der Zeiger steht innerhalb eines Bereichs anteilig zwischen dessen Grenzen.

import { STUFEN } from './rechner.js';

const NS = 'http://www.w3.org/2000/svg';
const MX = 100; // Mittelpunkt x
const MY = 100; // Mittelpunkt y
const R = 80; // Radius des Bogens
const GRAD_PRO_STUFE = 180 / STUFEN.length;

function punkt(winkelGrad, radius = R) {
  const rad = (winkelGrad * Math.PI) / 180;
  return [MX + radius * Math.cos(rad), MY - radius * Math.sin(rad)];
}

function element(name, attribute) {
  const el = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attribute)) el.setAttribute(k, v);
  return el;
}

/** Rechnet Watt in einen Zeigerwinkel um: 180° = ganz links, 0° = ganz rechts. */
export function winkelFuer(watt) {
  let untergrenze = 0;
  for (let i = 0; i < STUFEN.length; i++) {
    const { bis } = STUFEN[i];
    if (watt < bis) {
      const anteil = (watt - untergrenze) / (bis - untergrenze);
      return 180 - (i + anteil) * GRAD_PRO_STUFE;
    }
    untergrenze = bis;
  }
  return 0; // über dem Maximum: Zeiger ganz rechts
}

/** Baut den Tacho in ein Element ein und gibt eine Funktion zum Setzen des Werts zurück. */
export function erstelleTacho(container) {
  const svg = element('svg', { viewBox: '0 0 200 112', class: 'tacho-svg', 'aria-hidden': 'true' });

  STUFEN.forEach((stufe, i) => {
    const start = 180 - i * GRAD_PRO_STUFE - 1;
    const ende = 180 - (i + 1) * GRAD_PRO_STUFE + 1;
    const [x1, y1] = punkt(start);
    const [x2, y2] = punkt(ende);
    svg.append(
      element('path', {
        d: `M ${x1} ${y1} A ${R} ${R} 0 0 1 ${x2} ${y2}`,
        stroke: stufe.farbe,
        'stroke-width': 18,
        'stroke-linecap': 'butt',
        fill: 'none',
      }),
    );
  });

  const zeiger = element('g', { class: 'tacho-zeiger' });
  zeiger.append(
    element('line', { x1: MX, y1: MY, x2: MX - 62, y2: MY, 'stroke-width': 5, 'stroke-linecap': 'round' }),
    element('circle', { cx: MX, cy: MY, r: 8 }),
  );
  svg.append(zeiger);
  container.prepend(svg);

  return function setzeWert(watt) {
    // Zeiger zeigt bei rotate(0) nach links (180°) – also um (180 - winkel) drehen.
    const drehung = 180 - winkelFuer(watt);
    zeiger.style.transform = `rotate(${drehung}deg)`;
  };
}
