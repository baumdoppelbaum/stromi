// "Tropfen"-Animation für alle Umschalter (.umschalter) und die Leiste unten (.leiste).
//
// Hinter dem aktiven Knopf liegt eine farbige Fläche, als SVG-Umriss gezeichnet. Wird ein
// anderer Knopf aktiv, verhält sie sich wie ein Wassertropfen, der sich seitlich löst und fällt:
//  1. Ablösen: der Knopf zieht sich zu einem runden Tropfen zusammen, hinten klebt er noch
//     und zieht einen Schwanz, der dünner wird und sich wieder einzieht.
//  2. Freier Fall: die Vorderkante wird vom ersten Moment an gleichmäßig schneller
//     (wie mit Schwerkraft), bis sie am Ziel ankommt.
//  3. Aufprall: mit dem Rest seines Schwungs gleitet er weich in die Endlage und
//     breitet sich zur Knopfgröße aus.
//  4. Bounce: der Knopf federt aus seiner Mitte kurz größer, dann etwas kleiner und kommt zur Ruhe.
//
// Die Form ist immer EIN zusammenhängender Umriss, deshalb kann nichts auseinanderfallen.
// Jede Kante folgt einer glatten Kurve, damit nichts ruckelt.
//
// Die Umschalter selbst merken davon nichts: Sie setzen wie bisher die Klasse "aktiv".
// Ein MutationObserver bemerkt das und startet die Animation.

const AUSWAHL = '.umschalter, .leiste';
const SVG_NS = 'http://www.w3.org/2000/svg';

const DAUER = 380;     // Millisekunden für Ablösen, Fall und Ausbreiten
const BOUNCE = 300;    // danach federt der Knopf noch nach (ms)
const PERIODE = 220;   // ein Größer-kleiner beim Federn (ms)
const ABKLING = 110;   // wie schnell das Federn zur Ruhe kommt (ms)
const STAERKE = 0.16;  // Stärke des Federns (erster Ausschlag etwa +10 %, dann etwa −4 %)
const SCHWANZ = 0.5;   // Anteil von DAUER: bis hier ist der Schwanz gewachsen und wieder eingezogen
const AUFPRALL = 0.62; // Anteil von DAUER: hier kommt der Tropfen mit voller Geschwindigkeit an

const zustand = new WeakMap(); // Behälter -> { svg, pfad, nummer, letzt, lauf }
// Umschalter, die immer wieder neu gebaut werden (eco Hilfe), merken sich ihre letzte Stelle
// über data-tropfen="name" – so fällt der Tropfen auch dort.
const gedaechtnis = new Map();
const groessen = new ResizeObserver((eintraege) => {
  for (const e of eintraege) {
    if (e.target.isConnected) setzeTropfen(e.target, false);
    else groessen.unobserve(e.target); // Umschalter wurde entfernt (z. B. eco Hilfe neu gebaut)
  }
});

// ---------- kleine Rechenhilfen ----------
const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, u) => a + (b - a) * u;
const glatt = (a, b, x) => {
  const u = klemm((x - a) / (b - a));
  return u * u * (3 - 2 * u);
};
// Kurve von p0 nach p1, die mit Tempo m0 startet und ruhig endet
const hermite = (p0, m0, p1, u) =>
  (2 * u ** 3 - 3 * u ** 2 + 1) * p0 + (u ** 3 - 2 * u ** 2 + u) * m0 + (3 * u ** 2 - 2 * u ** 3) * p1;
// wie Math.min, aber ohne Knick
const weichMin = (p1, p2, k = 4) => -k * Math.log(Math.exp(-p1 / k) + Math.exp(-p2 / k));

function weniger() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Lage, Größe und Eckenradius eines Knopfs innerhalb seines Umschalters */
function rechteck(knopf, behaelter) {
  const h = knopf.offsetHeight;
  const radius = behaelter.classList.contains('leiste')
    ? h / 2
    : parseFloat(getComputedStyle(knopf).borderTopLeftRadius) || 12;
  return { x: knopf.offsetLeft, y: knopf.offsetTop, w: knopf.offsetWidth, h, r: radius };
}

// ---------- Umriss zeichnen ----------

/*
  Der Umriss hat vorne einen Kopf (Kante xF, halbe Höhe hf, Eckenradius rf),
  hinten ein Ende (xB, hb, rb) und dazwischen eine Taille (Stelle xm, halbe Dicke n).
  Gerechnet wird in Fahrtrichtung; s = -1 spiegelt das Ganze für "nach links".
*/
function umriss(f, y, s) {
  const K = 0.5523; // Viertelkreis als Bézierkurve
  const X = (v) => (s * v).toFixed(2);
  const Y = (v) => v.toFixed(2);
  let { xB, hb, rb, xm, n, xF, hf, rf } = f;
  rf = Math.max(0, Math.min(rf, hf, (xF - xB) / 2));
  rb = Math.max(0, Math.min(rb, hb, (xF - xB) / 2));
  const kopf = xF - rf;
  const ende = xB + rb;
  xm = klemm(xm, Math.min(ende, kopf), Math.max(ende, kopf));
  const d1 = Math.max(0, kopf - xm) / 2;
  const d2 = Math.max(0, xm - ende) / 2;
  return (
    `M${X(kopf)},${Y(y - hf)}` +
    `C${X(kopf + K * rf)},${Y(y - hf)} ${X(xF)},${Y(y - hf + rf - K * rf)} ${X(xF)},${Y(y - hf + rf)}` +
    `L${X(xF)},${Y(y + hf - rf)}` +
    `C${X(xF)},${Y(y + hf - rf + K * rf)} ${X(kopf + K * rf)},${Y(y + hf)} ${X(kopf)},${Y(y + hf)}` +
    `C${X(kopf - d1)},${Y(y + hf)} ${X(xm + d1)},${Y(y + n)} ${X(xm)},${Y(y + n)}` +
    `C${X(xm - d2)},${Y(y + n)} ${X(ende + d2)},${Y(y + hb)} ${X(ende)},${Y(y + hb)}` +
    `C${X(ende - K * rb)},${Y(y + hb)} ${X(xB)},${Y(y + hb - rb + K * rb)} ${X(xB)},${Y(y + hb - rb)}` +
    `L${X(xB)},${Y(y - hb + rb)}` +
    `C${X(xB)},${Y(y - hb + rb - K * rb)} ${X(ende - K * rb)},${Y(y - hb)} ${X(ende)},${Y(y - hb)}` +
    `C${X(ende + d2)},${Y(y - hb)} ${X(xm - d2)},${Y(y - n)} ${X(xm)},${Y(y - n)}` +
    `C${X(xm + d1)},${Y(y - n)} ${X(kopf - d1)},${Y(y - hf)} ${X(kopf)},${Y(y - hf)}Z`
  );
}

/** Ruhezustand: genau die Form des Knopfs */
function knopfForm(r) {
  const halb = r.h / 2;
  return umriss(
    { xB: r.x, hb: halb, rb: r.r, xm: r.x + r.w / 2, n: halb, xF: r.x + r.w, hf: halb, rf: r.r },
    r.y + halb,
    1,
  );
}

// ---------- die Form zu jedem Zeitpunkt ----------

/** Tropfen von a nach b, t von 0 bis 1 (Anteil von DAUER) */
function formTropfen(t, l) {
  const { a, b, s, lo, hi } = l;
  // alles in Fahrtrichtung gerechnet
  const A0 = s > 0 ? a.x : -(a.x + a.w);
  const B0 = s > 0 ? b.x : -(b.x + b.w);
  const A1 = A0 + a.w, B1 = B0 + b.w;
  const AC = A0 + a.w / 2, BC = B0 + b.w / 2;
  const d = Math.min(a.h, b.h) * 0.62; // Tropfengröße
  const R = d / 2;

  // Kopf: zieht sich gleichmäßig zum Tropfen zusammen
  const s1 = glatt(0, 0.36, t);
  const rx = mix(a.w / 2, R, s1);
  const ry = mix(a.h / 2, R, s1);
  const rf = mix(a.r, R, s1);
  const ziel = BC + R; // dort ist die Vorderkante beim Aufprall

  if (t <= AUFPRALL) {
    // freier Fall der Vorderkante: Weg ~ Zeit², von 0 an immer schneller
    const xF = A1 + (ziel - A1) * (t / AUFPRALL) ** 2;
    const c = xF - rx;
    // Schwanz: wächst und schrumpft in einer einzigen weichen Kurve, nie hinter den alten Knopf
    const lang = (a.w / 2 - R) * 0.55 + (BC - AC) * 0.12;
    const tl = Math.max(0, weichMin(lang * Math.sin(Math.PI * klemm(t / SCHWANZ)) ** 2, Math.max(0, c - rx - A0)));
    const xB = c - rx - tl;
    // je länger der Schwanz, desto dünner – das Abreißen ist einfach der dünnste Moment
    const kurz = glatt(0, 1, 1 - klemm(tl / (1.2 * R)));
    const n = Math.max(d * 0.1, ry * kurz);
    const hb = Math.max(d * 0.1, n * mix(0.7, 1, kurz));
    const rb = Math.min(hb, mix(d * 0.1, rf, kurz));
    const xm = mix(xB + (c - rx - xB) * 0.55, c, kurz);
    return { xB, hb, rb, xm, n, xF, hf: ry, rf };
  }

  // Aufprall: die Vorderkante gleitet mit einem Teil ihres Schwungs weich in die Endlage,
  // die Hinterkante läuft nach hinten aus – der Tropfen breitet sich zum Knopf aus
  const u = klemm((t - AUFPRALL) / (1 - AUFPRALL) / 0.8);
  const tempo = ((2 * (ziel - A1)) / AUFPRALL) * (1 - AUFPRALL) * 0.8;
  const xF = Math.min(hi, hermite(ziel, Math.min(0.7 * tempo, 3 * Math.max(0, B1 - ziel)), B1, u));
  const xB = Math.max(lo, hermite(BC - R, 0.4 * tempo, B0, u));
  const hf = Math.min(mix(R, b.h / 2, glatt(0, 0.8, u)) + R * 0.2 * Math.sin(Math.PI * u), (b.h / 2) * 1.1);
  const r = Math.min(hf, mix(R, b.r, glatt(0, 0.8, u)));
  return { xB, hb: hf, rb: r, xm: (xF + xB) / 2, n: hf, xF, hf, rf: r };
}

/*
  Die breiten Umschalter (Tag/Woche im Verlauf, Zeitraum in der eco Hilfe) laufen im selben
  Tempo wie die Leiste unten, aber mit eigener Form (ihre Knöpfe sind viel breiter):
   - Der Knopf schrumpft zu einem Wassertropfen und wandert dabei schon los.
   - Unterwegs hat er Tropfenform: vorne rund, hinten spitz, und zieht sich mit dem Tempo
     etwas in die Länge.
   - Noch bevor er ankommt, wächst er wieder und breitet sich zum neuen Knopf aus.
   - Dann wackelt er kurz nach.
*/
const WEICH = {
  dauer: DAUER,   // Schrumpfen, Wandern und Wachsen – so schnell wie die Leiste
  bounce: BOUNCE, // danach wackelt der Knopf noch nach
  periode: PERIODE,
  abkling: ABKLING,
  staerke: 0.16,
  groesse: 0.8,   // Tropfen-Durchmesser im Verhältnis zur Knopfhöhe
  dehnung: 0.15,  // wie stark er sich bei voller Fahrt in die Länge zieht
  klein: 0.42,    // Anteil der Zeit: hier ist er am kleinsten (dann wächst er wieder)
  spitze: 1.6,    // wie weit die Spitze hinten nachzieht (im Verhältnis zum Tropfen-Radius)
  spitzBis: 0.78, // Anteil der Zeit: bis hier ist die Spitze wieder eingezogen
};

/** Weicher Tropfen von a nach b, t von 0 bis 1 */
function formWeich(t, l) {
  const { a, b, s, lo, hi } = l;
  const A0 = s > 0 ? a.x : -(a.x + a.w);
  const B0 = s > 0 ? b.x : -(b.x + b.w);
  const AC = A0 + a.w / 2, BC = B0 + b.w / 2;
  const R = (Math.min(a.h, b.h) * WEICH.groesse) / 2;
  // Mitte wandert vom ersten Moment an: sanft los, sanft an
  const mitte = mix(AC, BC, glatt(0, 1, t));
  const tempo = 6 * t * (1 - t) / 1.5; // 0 … 1, am schnellsten auf halbem Weg
  // erst schrumpfen, ab "klein" schon wieder wachsen
  const k = WEICH.klein;
  const schrumpf = glatt(0, k, t);
  const wachs = glatt(k, 1, t);
  const halbW = t < k ? mix(a.w / 2, R, schrumpf) : mix(R, b.w / 2, wachs);
  const halbH = t < k ? mix(a.h / 2, R, schrumpf) : mix(R, b.h / 2, wachs);
  const rRuhe = t < k ? mix(a.r, R, schrumpf) : mix(R, b.r, wachs);
  // als Tropfen (je kleiner, desto mehr) zieht er sich mit dem Tempo in die Länge
  const tropfig = 1 - Math.max(t < k ? 1 - schrumpf : wachs, 0);
  const streck = WEICH.dehnung * tempo * tropfig;
  const hw = halbW * (1 + streck);
  const hh = halbH / Math.sqrt(1 + streck);
  // Tropfenform: vorne ein runder Kopf, hinten läuft er spitz aus und zieht ein Stück nach.
  // Am stärksten, solange er klein ist und unterwegs; vor dem Ausbreiten ist es wieder weg.
  const zug = tropfig * Math.sin(Math.PI * klemm(t / WEICH.spitzBis)) ** 1.2;
  const xF = Math.min(hi, mitte + hw);
  const xB = Math.max(lo, mitte - hw - R * WEICH.spitze * zug);
  const r = Math.min(hh, mix(rRuhe, hh, tropfig));
  const hb = hh * (1 - 0.78 * zug);
  return {
    xB, hb, rb: Math.min(r, hb),
    xm: xF - r, n: hh, // bis hinter den Kopf volle Dicke, dann sanft spitz zulaufend
    xF, hf: hh, rf: r,
  };
}

/** Ganze Form inklusive Bounce; ms = Millisekunden seit dem Start */
function form(ms, l) {
  const e = l.weich ? WEICH : { dauer: DAUER, periode: PERIODE, abkling: ABKLING, staerke: STAERKE };
  const f = l.weich ? formWeich(klemm(ms / WEICH.dauer), l) : formTropfen(klemm(ms / DAUER), l);
  const tau = Math.max(0, ms - e.dauer * 0.93);
  if (tau <= 0) return f;
  // Bounce: aus der Mitte heraus größer, dann kleiner, keine Bewegung zur Seite
  const k = e.staerke * Math.sin((2 * Math.PI * tau) / e.periode) * Math.exp(-tau / e.abkling);
  const mitte = (f.xF + f.xB) / 2;
  const halb = ((f.xF - f.xB) / 2) * (1 + k);
  const xF = Math.min(mitte + halb, l.hi); // am Rand federt er nur nach innen
  const xB = Math.max(mitte - halb, l.lo);
  const hf = Math.min(f.hf * (1 + k * 0.6), l.b.h / 2 + 4);
  const rf = Math.min(f.rf * (1 + k * 0.7), hf);
  return { xB, hb: hf, rb: Math.min(f.rb * (1 + k * 0.7), hf), xm: (xF + xB) / 2, n: hf, xF, hf, rf };
}

// ---------- Ablauf ----------

/** Svg-Fläche anlegen (einmal pro Umschalter) */
function vorbereiten(behaelter) {
  let z = zustand.get(behaelter);
  if (z && z.svg.isConnected) return z;
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'tropfen');
  svg.setAttribute('aria-hidden', 'true');
  const pfad = document.createElementNS(SVG_NS, 'path');
  svg.append(pfad);
  behaelter.prepend(svg);
  behaelter.classList.add('hat-tropfen');
  const frueher = behaelter.dataset.tropfen && gedaechtnis.get(behaelter.dataset.tropfen);
  z = { svg, pfad, nummer: frueher ? frueher.nummer : null, letzt: frueher ? frueher.letzt : null, lauf: null };
  zustand.set(behaelter, z);
  groessen.observe(behaelter);
  return z;
}

/** Grenzen, in denen der Tropfen bleiben muss (in Fahrtrichtung gerechnet) */
function grenzen(behaelter, s) {
  const alle = [...behaelter.querySelectorAll(':scope > button')];
  const links = Math.min(...alle.map((k) => k.offsetLeft));
  const rechts = Math.max(...alle.map((k) => k.offsetLeft + k.offsetWidth));
  return s > 0 ? { lo: links, hi: rechts } : { lo: -rechts, hi: -links };
}

function starte(behaelter, z, vorher, knopf, ziel) {
  const s = ziel.x >= vorher.x ? 1 : -1;
  // breite Umschalter laufen weich und langsam (formWeich), Leiste und Hell/Dunkel-Schalter schnell
  const weich = behaelter.classList.contains('umschalter') && !behaelter.classList.contains('thema-umschalter');
  const dauer = weich ? WEICH.dauer : DAUER;
  // start wird erst beim ersten echten Bild gesetzt: Baut der Browser gerade eine neue Ansicht auf (kann auf
  // Handys einige hundert ms dauern), würde der Tropfen sonst mitten in der Bewegung springen.
  const l = { a: vorher, b: ziel, s, weich, ...grenzen(behaelter, s), start: null };
  z.lauf = l;
  // die Schrift färbt sich erst, wenn der Tropfen ankommt – die Verzögerung steht in style.css
  const schritt = (jetzt) => {
    if (z.lauf !== l) return; // inzwischen neu gestartet
    if (l.start === null) l.start = jetzt;
    const ms = jetzt - l.start;
    if (ms >= dauer + (weich ? WEICH.bounce : BOUNCE) || !z.svg.isConnected) {
      z.lauf = null;
      z.pfad.setAttribute('d', knopfForm(z.letzt));
      return;
    }
    z.pfad.setAttribute('d', umriss(form(Math.max(0, ms), l), l.b.y + l.b.h / 2, l.s));
    requestAnimationFrame(schritt);
  };
  // erstes Bild sofort zeichnen, damit ein neu gebauter Umschalter nie kurz leer ist
  z.pfad.setAttribute('d', umriss(form(0, l), l.b.y + l.b.h / 2, l.s));
  requestAnimationFrame(schritt);
}

/** Tropfen hinter den aktiven Knopf setzen – mit Animation, wenn ein anderer Knopf aktiv wurde. */
function setzeTropfen(behaelter, animieren = true) {
  const z = vorbereiten(behaelter);
  const knopf = behaelter.querySelector(':scope > button.aktiv');
  if (!knopf || behaelter.offsetWidth === 0) {
    z.svg.style.opacity = knopf ? '' : '0';
    return;
  }
  z.svg.style.opacity = '';
  const ziel = rechteck(knopf, behaelter);
  // Nummer des aktiven Knopfs (bleibt auch nach Neubau vergleichbar)
  const nummer = [...behaelter.querySelectorAll(':scope > button')].indexOf(knopf);
  const neuerKnopf = z.nummer !== null && z.nummer !== nummer;
  const vorher = z.letzt;
  z.nummer = nummer;
  z.letzt = ziel;
  if (behaelter.dataset.tropfen) gedaechtnis.set(behaelter.dataset.tropfen, { nummer, letzt: ziel });

  if (animieren && neuerKnopf && vorher && !weniger()) {
    starte(behaelter, z, vorher, knopf, ziel);
    return;
  }
  if (z.lauf && !neuerKnopf) {
    // Größe hat sich während der Animation geändert (z. B. Leiste zeigt neuen Namen): Ziel nachführen
    Object.assign(z.lauf, { b: ziel, ...grenzen(behaelter, z.lauf.s) });
    return;
  }
  z.lauf = null;
  z.pfad.setAttribute('d', knopfForm(ziel));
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
