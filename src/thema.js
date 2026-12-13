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
//
// Außerdem: das Theme (Einstellungen › Theme). Es steht als data-stil am <html>, die Farben
// dazu stehen in style.css. Jedes Theme hat eine helle und eine dunkle Fassung, nur
// Neon-Nacht ist immer dunkel – dort ist der Hell/Dunkel-Schalter abgeschaltet.

import { t } from './i18n.js';

const SPEICHER = 'stromi-thema';
const SPEICHER_STIL = 'stromi-stil';

// Vorschau-Farben je Theme (helle Fassung): Hintergrund, Karte, Knopf (Verlauf), Kachel, Leiste
const STILE = [
  { name: 'stromi', farben: ['#f1f6f5', '#ffffff', '#c8f03a', '#ffd60a', '#0f5049', '#0f4e48'] },
  { name: 'ozean', farben: ['#eaf4fb', '#ffffff', '#38bdf8', '#2563eb', '#0b3a66', '#7dd3fc'] },
  { name: 'solar', farben: ['#fbf5ea', '#fffdf8', '#fbbf24', '#f97316', '#4a2511', '#fde68a'] },
  { name: 'neon', farben: ['#0b0b1a', '#15152b', '#22d3ee', '#a855f7', '#2a1650', '#67e8f9'] },
  { name: 'moos', farben: ['#f1ede4', '#fbf9f4', '#5a7a3e', '#4d6b35', '#c8643b', '#eef3d9'] },
  { name: 'flamingo', farben: ['#fdf0f5', '#ffffff', '#f472b6', '#db2777', '#831843', '#f9a8d4'] },
];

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
  // mit einem Theme: genau dessen Hintergrund (je nach Hell/Dunkel)
  const hg = document.documentElement.dataset.stil
    ? getComputedStyle(document.documentElement).getPropertyValue('--hintergrund').trim()
    : '';
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    if (!meta.dataset.original) meta.dataset.original = meta.content;
    meta.content = hg || (wahl ? (wahl === 'dunkel' ? '#000000' : '#f2f2f7') : meta.dataset.original);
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

/**
 * Neue Farben weich überblenden statt hart umzuspringen.
 * Früher glitten dafür 0,42 s lang die Farben aller Elemente einzeln (CSS-Transition). Das hieß:
 * in jedem Bild rund 430 Elemente neu einfärben, am Handy etwa 40 ms pro Bild, also Ruckeln.
 * Jetzt macht der Browser ein Bild vom alten und vom neuen Aussehen und blendet die beiden auf der
 * Grafikkarte ineinander (View Transition). Die Seite wird dafür nur einmal neu berechnet.
 * Der Hell/Dunkel-Schalter bleibt dabei lebendig, damit der Tropfen weiter fällt (siehe style.css).
 * Ohne View Transitions (alte Browser) oder mit „Bewegung reduzieren“ wechseln die Farben sofort.
 */
function blendeUeber(aenderung) {
  if (wenigerBewegung() || !document.startViewTransition) return aenderung();
  document.startViewTransition(aenderung);
}

// ---------- Theme ----------

function aktuellerStil() {
  const s = localStorage.getItem(SPEICHER_STIL);
  return STILE.some((x) => x.name === s) ? s : 'stromi';
}

/** Theme auf die Seite, die Liste und den Knopf anwenden */
function wendeStil(name) {
  const html = document.documentElement;
  if (name === 'stromi') delete html.dataset.stil;
  else html.dataset.stil = name;
  for (const k of document.querySelectorAll('#theme-liste .theme-wahl')) {
    k.setAttribute('aria-checked', String(k.dataset.stil === name));
  }
  for (const el of document.querySelectorAll('.theme-name')) el.textContent = t('theme.' + name);
  // Neon-Nacht ist immer dunkel: Hell/Dunkel bringt dort nichts
  const umschalter = document.getElementById('thema-umschalter');
  const aus = name === 'neon';
  umschalter.classList.toggle('abgeschaltet', aus);
  for (const k of umschalter.querySelectorAll('button')) k.disabled = aus;
  faerbeLeiste();
}

function setzeStil(name) {
  if (name === aktuellerStil()) return;
  localStorage.setItem(SPEICHER_STIL, name);
  blendeUeber(() => wendeStil(name));
}

/** Liste der Themes (neu) bauen – auch nach einem Sprachwechsel */
export function zeigeThemes() {
  const liste = document.getElementById('theme-liste');
  liste.replaceChildren(
    ...STILE.map(({ name, farben: [hg, karte, k1, k2, kachel, leiste] }) => {
      const li = document.createElement('li');
      const knopf = document.createElement('button');
      knopf.type = 'button';
      knopf.className = 'theme-wahl';
      knopf.dataset.stil = name;
      knopf.setAttribute('role', 'radio');
      // kleine Vorschau: Hintergrund mit Karte, darauf Knopf, Kachel und Leiste
      knopf.innerHTML = `
        <span class="theme-bild" aria-hidden="true" style="background:${hg}">
          <span class="theme-bild-karte" style="background:${karte}">
            <span class="theme-bild-kachel" style="background:${kachel}"></span>
            <span class="theme-bild-knopf" style="background:linear-gradient(135deg, ${k1}, ${k2})"></span>
          </span>
          <span class="theme-bild-leiste" style="background:${kachel}"><span style="background:${leiste}"></span></span>
        </span>
        <span class="theme-text"><b></b><small></small></span>
        <span class="theme-haken" aria-hidden="true"></span>`;
      knopf.querySelector('b').textContent = t('theme.' + name);
      knopf.querySelector('small').textContent = t('theme.' + name + 'Art');
      knopf.addEventListener('click', () => setzeStil(name));
      li.append(knopf);
      return li;
    }),
  );
  wendeStil(aktuellerStil());
}

function setze(neu) {
  if (neu === aktuell() && localStorage.getItem(SPEICHER)) return;
  const alt = aktuell();
  localStorage.setItem(SPEICHER, neu);
  if (neu === alt) return wende(neu);
  if (!wenigerBewegung()) {
    verschwimme(document.getElementById(alt === 'dunkel' ? 'thema-dunkel' : 'thema-hell'), true);
    verschwimme(document.getElementById(neu === 'dunkel' ? 'thema-dunkel' : 'thema-hell'), false);
  }
  blendeUeber(() => wende(neu));
}

export function richteThemaEin() {
  wende(aktuell());
  zeigeThemes();
  document.getElementById('thema-hell').addEventListener('click', () => setze('hell'));
  document.getElementById('thema-dunkel').addEventListener('click', () => setze('dunkel'));
  // Hat man nie umgeschaltet, dem System folgen, wenn es sich ändert (z. B. abends automatisch)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (!localStorage.getItem(SPEICHER)) wende(aktuell());
    else faerbeLeiste();
  });
}
