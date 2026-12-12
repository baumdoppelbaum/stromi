// Hell/Dunkel-Schalter in den Einstellungen.
//
// Er ist ein Umschalter wie „bis Uhrzeit / Dauer“: links ein Knopf mit Sonne (hell), rechts einer
// mit Mond (dunkel). Den Wechsel animiert tropfen.js – der Knopf löst sich wie ein Wassertropfen,
// fällt zur anderen Seite und breitet sich dort aus. Dabei wird er von hell zu dunkel (und zurück).
// Das alte Symbol verschwimmt, während der Tropfen sich löst, und das neue setzt sich scharf
// zusammen, wenn er ankommt.
//
// Gespeichert wird die Wahl im Gerät. Solange man nie umgeschaltet hat, folgt die App der
// Einstellung des iPhones.

const SPEICHER = 'stromi-thema';
const THEMA_DAUER = 420; // so lange gleiten die Farben der Seite mit (ms)

const systemDunkel = () => window.matchMedia('(prefers-color-scheme: dark)').matches;

function wenigerBewegung() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Aktuelles Thema: gespeicherte Wahl oder die des Systems */
function aktuell() {
  return localStorage.getItem(SPEICHER) || (systemDunkel() ? 'dunkel' : 'hell');
}

/** Statusleiste (theme-color) passend zum gewählten Thema färben */
function faerbeLeiste() {
  const wahl = localStorage.getItem(SPEICHER);
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    if (!meta.dataset.original) meta.dataset.original = meta.content;
    meta.content = wahl ? (wahl === 'dunkel' ? '#000000' : '#f2f2f7') : meta.dataset.original;
  }
}

/** Thema auf die Seite und den Schalter anwenden */
function wende(thema) {
  document.documentElement.dataset.thema = thema;
  faerbeLeiste();
  const dunkel = thema === 'dunkel';
  document.getElementById('thema-umschalter').classList.toggle('dunkel', dunkel);
  for (const [id, an] of [['thema-hell', !dunkel], ['thema-dunkel', dunkel]]) {
    const k = document.getElementById(id);
    k.classList.toggle('aktiv', an); // tropfen.js bemerkt das und lässt den Tropfen fallen
    k.setAttribute('aria-pressed', an);
  }
}

/** Symbol verschwimmen lassen (weg = altes Symbol löst sich auf, sonst setzt sich das neue zusammen) */
function verschwimme(knopf, weg) {
  const symbol = knopf.querySelector('svg');
  const scharf = { filter: 'blur(0px)', transform: 'scale(1) rotate(0deg)', opacity: 1 };
  const unscharf = { filter: 'blur(3px)', transform: `scale(0.55) rotate(${weg ? -40 : 40}deg)`, opacity: 0.15 };
  symbol.animate(weg ? [scharf, unscharf, scharf] : [scharf, unscharf, scharf], {
    duration: weg ? 300 : 330,
    delay: weg ? 0 : 130, // das neue setzt sich zusammen, wenn der Tropfen ankommt
    easing: 'ease-in-out',
    fill: 'backwards',
  });
}

function setze(neu) {
  if (neu === aktuell() && localStorage.getItem(SPEICHER)) return;
  const alt = aktuell();
  localStorage.setItem(SPEICHER, neu);
  if (neu === alt) return wende(neu);
  if (!wenigerBewegung()) {
    // Farben der ganzen Seite gleiten mit, statt hart umzuspringen
    const html = document.documentElement;
    html.classList.add('thema-wechsel');
    clearTimeout(setze.t);
    setze.t = setTimeout(() => html.classList.remove('thema-wechsel'), THEMA_DAUER + 80);
    verschwimme(document.getElementById(alt === 'dunkel' ? 'thema-dunkel' : 'thema-hell'), true);
    verschwimme(document.getElementById(neu === 'dunkel' ? 'thema-dunkel' : 'thema-hell'), false);
  }
  wende(neu);
}

export function richteThemaEin() {
  wende(aktuell());
  document.getElementById('thema-hell').addEventListener('click', () => setze('hell'));
  document.getElementById('thema-dunkel').addEventListener('click', () => setze('dunkel'));
  // Hat man nie umgeschaltet, dem System folgen, wenn es sich ändert (z. B. abends automatisch)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (!localStorage.getItem(SPEICHER)) wende(aktuell());
  });
}
