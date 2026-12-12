// "Tropfen"-Animation für alle Umschalter (.umschalter) und die Leiste unten (.leiste).
//
// Hinter dem aktiven Knopf liegt ein farbiger "Tropfen". Wird ein anderer Knopf aktiv,
// zieht sich der Tropfen erst lang (wie ein Wassertropfen, der sich streckt), wird dabei
// etwas flacher, gleitet rüber und federt am Ziel kurz nach. Das wirkt flüssig.
//
// Die Umschalter selbst merken davon nichts: Sie setzen wie bisher die Klasse "aktiv".
// Ein MutationObserver bemerkt das und bewegt den Tropfen.

const AUSWAHL = '.umschalter, .leiste';
const DAUER = 560; // Millisekunden

const zustand = new WeakMap(); // Behälter -> { tropfen, aktiv, x, y, b, h }
// Umschalter, die immer wieder neu gebaut werden (eco Hilfe), merken sich ihre letzte Stelle
// über data-tropfen="name" – so gleitet der Tropfen auch dort.
const gedaechtnis = new Map();
const groessen = new ResizeObserver((eintraege) => {
  for (const e of eintraege) setzeTropfen(e.target, false);
});

function weniger() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Tropfen-Element anlegen (einmal pro Umschalter). */
function vorbereiten(behaelter) {
  let z = zustand.get(behaelter);
  if (z && z.tropfen.isConnected) return z;
  const tropfen = document.createElement('span');
  tropfen.className = 'tropfen';
  tropfen.setAttribute('aria-hidden', 'true');
  behaelter.prepend(tropfen);
  behaelter.classList.add('hat-tropfen');
  const frueher = behaelter.dataset.tropfen && gedaechtnis.get(behaelter.dataset.tropfen);
  z = frueher ? { tropfen, ...frueher } : { tropfen, aktiv: null, x: 0, y: 0, b: 0, h: 0 };
  zustand.set(behaelter, z);
  groessen.observe(behaelter);
  return z;
}

/** Tropfen hinter den aktiven Knopf setzen – mit Animation, wenn ein anderer Knopf aktiv wurde. */
function setzeTropfen(behaelter, animieren = true) {
  const z = vorbereiten(behaelter);
  const knopf = behaelter.querySelector(':scope > button.aktiv');
  if (!knopf || behaelter.offsetWidth === 0) {
    z.tropfen.style.opacity = knopf ? '' : '0';
    return;
  }
  const ziel = { x: knopf.offsetLeft, y: knopf.offsetTop, b: knopf.offsetWidth, h: knopf.offsetHeight };
  const vorher = { x: z.x, b: z.b };
  // "aktiv" ist die Nummer des aktiven Knopfs (bleibt auch nach Neubau vergleichbar)
  const nummer = [...behaelter.querySelectorAll(':scope > button')].indexOf(knopf);
  const neuerKnopf = z.aktiv !== null && z.aktiv !== nummer;
  z.aktiv = nummer;
  Object.assign(z, ziel);
  if (behaelter.dataset.tropfen) gedaechtnis.set(behaelter.dataset.tropfen, { aktiv: nummer, ...ziel });

  const t = z.tropfen;
  t.style.opacity = '1';
  t.style.top = ziel.y + 'px';
  t.style.height = ziel.h + 'px';
  t.style.left = ziel.x + 'px';
  t.style.width = ziel.b + 'px';

  if (!animieren || !neuerKnopf || weniger() || vorher.b === 0) return;

  // Streckung: In der Mitte der Bewegung reicht der Tropfen von alter bis neuer Stelle
  const links = Math.min(vorher.x, ziel.x);
  const rechts = Math.max(vorher.x + vorher.b, ziel.x + ziel.b);
  const nachRechts = ziel.x > vorher.x;
  // Der Tropfen "zieht" mit der Vorderkante voraus: erst vorne lang, dann hinten nach
  const mitteVorne = nachRechts
    ? { left: vorher.x, width: rechts - vorher.x }
    : { left: links, width: vorher.x + vorher.b - links };
  t.getAnimations().forEach((a) => a.cancel());
  t.animate(
    [
      { left: vorher.x + 'px', width: vorher.b + 'px', transform: 'scale(1, 1)' },
      { offset: 0.35, left: mitteVorne.left + 'px', width: mitteVorne.width + 'px', transform: 'scale(1, 0.84)' },
      { offset: 0.62, left: ziel.x + (nachRechts ? -6 : 6) + 'px', width: ziel.b + 'px', transform: 'scale(1.04, 0.94)' },
      { offset: 0.82, left: ziel.x + (nachRechts ? 2 : -2) + 'px', width: ziel.b + 'px', transform: 'scale(0.98, 1.04)' },
      { left: ziel.x + 'px', width: ziel.b + 'px', transform: 'scale(1, 1)' },
    ],
    { duration: DAUER, easing: 'cubic-bezier(0.3, 0.7, 0.2, 1)' },
  );
}

/** Einmal beim Start aufrufen: alle Umschalter bekommen ihren Tropfen, auch später neu gebaute. */
export function richteTropfenEin() {
  for (const b of document.querySelectorAll(AUSWAHL)) setzeTropfen(b, false);
  new MutationObserver((aenderungen) => {
    const betroffen = new Set();
    for (const a of aenderungen) {
      if (a.type === 'attributes') {
        const b = a.target.parentElement?.closest(AUSWAHL);
        if (b && a.target.parentElement === b) betroffen.add(b);
      } else {
        // neu eingefügte Umschalter (z. B. in der eco Hilfe, die jedes Mal neu gebaut wird)
        for (const knoten of a.addedNodes) {
          if (knoten.nodeType !== 1) continue;
          if (knoten.matches(AUSWAHL)) betroffen.add(knoten);
          for (const b of knoten.querySelectorAll(AUSWAHL)) betroffen.add(b);
        }
      }
    }
    for (const b of betroffen) setzeTropfen(b);
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  // Schriftarten können später geladen werden und die Knopfbreiten ändern
  document.fonts?.ready.then(() => {
    for (const b of document.querySelectorAll(AUSWAHL)) setzeTropfen(b, false);
  });
}
