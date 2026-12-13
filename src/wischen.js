// Karussell zum Wischen zwischen den Seiten eines Umschalters
// (Verlauf: Tag/Woche, eco: die 3 Zeiträume).
//
// Aufbau:  .wisch-fenster  (schneidet ab, Höhe = Höhe der gewählten Seite)
//            .wisch-streifen  (alle Seiten nebeneinander, wird verschoben)
//              .wisch-seite, .wisch-seite, …
//
// Der Streifen folgt dem Finger, die Nachbarseite schiebt sich also gleich mit herein.
// Beim Loslassen gleitet er zur nächsten Seite (nach Weg und Schwung, ein kräftiger Wisch
// kann auch zwei Seiten weit gehen) oder zurück. Man kann ihn jederzeit wieder greifen,
// auch während er noch gleitet: Er bleibt dann genau dort stehen, wo er gerade ist.
// Die gewählte Seite (Umschalter, Tropfen, Liste darunter) wechselt schon beim Loslassen.
//
// Nur waagrechtes Wischen zählt: Mit `touch-action: pan-y` (style.css) scrollt der Browser
// senkrecht weiter selbst. Bewegt wird nur `transform`, das rechnet die Grafikkarte.

const SPERRE = 10; // so weit (px) muss der Finger waagrecht wandern, bevor das Wischen beginnt
const SCHWUNG = 180; // ms: so weit wird die Fingergeschwindigkeit beim Loslassen „weitergedacht“
const GUMMI = 70; // px: so weit gibt der Streifen über die erste/letzte Seite hinaus höchstens nach

const wenigerBewegung = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const rtl = () => document.documentElement.dir === 'rtl';

/**
 * @param {object} o
 * @param {HTMLElement} o.flaeche  hier kann gewischt werden
 * @param {(ziel: Element) => boolean} [o.erlaubt]  nur Berührungen, für die das stimmt
 * @param {HTMLElement} o.fenster  .wisch-fenster
 * @param {HTMLElement} o.streifen  .wisch-streifen mit den .wisch-seite als Kindern
 * @param {(neu: number) => void} o.wechsle  gewählte Seite ändern (Umschalter, Liste darunter …),
 *   ohne die Seiten selbst neu zu zeichnen
 * @returns {{ setze(i: number): void, gehe(i: number): void }}
 */
export function richteKarussellEin({ flaeche, erlaubt = () => true, fenster, streifen, wechsle }) {
  const seiten = () => [...streifen.children];
  let index = 0; // gewählte Seite
  let finger = null; // laufende Berührung
  let gezogen = false; // gerade wurde gewischt → den folgenden Klick schlucken
  let lauf = null; // laufende Gleit-Animation

  const breite = () => fenster.offsetWidth || 1;
  const richtung = () => (rtl() ? 1 : -1); // Seite p liegt bei x = richtung · p · Breite
  const zuX = (p) => richtung() * p * breite();
  const zuP = (x) => x / (richtung() * breite());

  /** Wo steht der Streifen gerade (in Seiten, auch mitten in einer Animation)? */
  function stelle() {
    const m = new DOMMatrixReadOnly(getComputedStyle(streifen).transform);
    return zuP(m.m41);
  }

  function zeige(p) {
    streifen.style.transform = `translate3d(${zuX(p)}px,0,0)`;
  }

  // Höhe jeder Seite merkt sich der ResizeObserver (so muss nie extra nachgemessen werden,
  // das würde den Browser mitten im Wischen zum Neuberechnen der Seite zwingen)
  const hoehen = new Map();
  const beobachter = new ResizeObserver((eintraege) => {
    for (const e of eintraege) hoehen.set(e.target, e.borderBoxSize?.[0]?.blockSize ?? e.contentRect.height);
    passeAn();
  });
  const beobachte = () => seiten().forEach((s) => !hoehen.has(s) && beobachter.observe(s));

  /** Fenster so hoch wie die gewählte Seite; die anderen sind für Vorlesehilfen versteckt */
  function passeAn() {
    beobachte();
    seiten().forEach((seite, i) => {
      const weg = String(i !== index);
      if (seite.getAttribute('aria-hidden') !== weg) seite.setAttribute('aria-hidden', weg);
    });
    const h = hoehen.get(seiten()[index]);
    const soll = h ? `${Math.round(h)}px` : '';
    if (h && fenster.style.height !== soll) fenster.style.height = soll;
  }

  // Umschalter, Tropfen und Liste darunter erst anpassen, wenn das Gleiten schon läuft:
  // Die Animation rechnet die Grafikkarte, sie wird von dieser Arbeit dann nicht aufgehalten.
  let gemeldet = 0;
  let wartet = false;
  function melde() {
    if (wartet) return;
    wartet = true;
    requestAnimationFrame(() =>
      setTimeout(() => {
        wartet = false;
        if (gemeldet !== index) {
          gemeldet = index;
          wechsle(index);
        }
      }),
    );
  }

  function halteAn() {
    if (!lauf) return null;
    const p = stelle();
    lauf.cancel();
    lauf = null;
    zeige(p);
    return p;
  }

  /** zur Seite i gleiten, ab der aktuellen Stelle */
  function gleite(i, von = stelle()) {
    index = i;
    passeAn();
    const nach = zuX(i);
    zeige(i);
    melde();
    if (wenigerBewegung() || Math.abs(von - i) < 0.002) return;
    const dauer = Math.min(420, 220 + 120 * Math.abs(von - i));
    lauf = streifen.animate(
      [{ transform: `translate3d(${zuX(von)}px,0,0)` }, { transform: `translate3d(${nach}px,0,0)` }],
      { duration: dauer, easing: 'cubic-bezier(.2,.8,.25,1)' },
    );
    lauf.onfinish = () => (lauf = null);
  }

  flaeche.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' || !e.isPrimary || !erlaubt(e.target)) return;
    const gehalten = halteAn(); // gleitet noch? Dann hier festhalten
    if (gehalten !== null) gezogen = true; // Antippen zum Anhalten soll nichts auslösen
    finger = { id: e.pointerId, x: e.clientX, y: e.clientY, aktiv: false, gehalten, punkte: [] };
  });

  flaeche.addEventListener('pointermove', (e) => {
    if (!finger || e.pointerId !== finger.id) return;
    const dx = e.clientX - finger.x;
    const dy = e.clientY - finger.y;
    if (!finger.aktiv) {
      if (Math.abs(dy) > SPERRE && Math.abs(dy) > Math.abs(dx)) return ende(e, true); // scrollt senkrecht
      if (Math.abs(dx) < SPERRE || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      finger.aktiv = true;
      finger.x = e.clientX; // ab hier zählen, damit nichts springt
      finger.start = finger.gehalten ?? index;
      flaeche.setPointerCapture?.(e.pointerId);
    }
    const B = breite();
    let p = finger.start + (e.clientX - finger.x) / (richtung() * B);
    // über die erste/letzte Seite hinaus nur gebremst (Gummiband)
    const letzte = seiten().length - 1;
    const ueber = p < 0 ? p : p > letzte ? p - letzte : 0;
    if (ueber) p -= ueber - (Math.sign(ueber) * GUMMI * (1 - Math.exp((-Math.abs(ueber) * B) / 200))) / B;
    finger.p = p;
    finger.punkte.push({ p, t: e.timeStamp });
    while (finger.punkte.length > 2 && e.timeStamp - finger.punkte[0].t > 100) finger.punkte.shift();
    zeige(p);
  });

  function ende(e, abgebrochen) {
    if (!finger || e.pointerId !== finger.id) return;
    const f = finger;
    finger = null;
    if (!f.aktiv) {
      // nur angehalten (oder senkrecht weitergescrollt): auf die nächste Seite einrasten
      if (f.gehalten !== null) gleite(Math.round(f.gehalten), f.gehalten);
      setTimeout(() => (gezogen = false), 0);
      return;
    }
    gezogen = true;
    setTimeout(() => (gezogen = false), 0);
    const q = f.punkte;
    const tempo = q.length > 1 ? (q.at(-1).p - q[0].p) / Math.max(q.at(-1).t - q[0].t, 1) : 0; // Seiten pro ms
    let ziel = abgebrochen ? f.p : f.p + tempo * SCHWUNG;
    // auch ein kurzer, aber klarer Wisch soll eine Seite weiter gehen
    if (!abgebrochen && Math.abs(ziel - f.start) > 0.2 && Math.round(ziel) === f.start) ziel = f.start + Math.sign(ziel - f.start);
    const letzte = seiten().length - 1;
    gleite(Math.max(0, Math.min(letzte, Math.round(ziel))), f.p);
  }
  flaeche.addEventListener('pointerup', (e) => ende(e, false));
  flaeche.addEventListener('pointercancel', (e) => ende(e, true));

  // Nach einem Wisch (oder Anhalten) keinen Klick auslösen (z. B. auf eine Säule)
  flaeche.addEventListener('click', (e) => {
    if (gezogen) {
      e.stopPropagation();
      e.preventDefault();
    }
  }, true);

  return {
    /** ohne Animation auf Seite i stellen (z. B. nach dem Neuzeichnen) */
    setze(i) {
      halteAn();
      index = gemeldet = i;
      streifen.style.transform = `translate3d(${richtung() * i * 100}%,0,0)`;
      passeAn();
    },
    /** zur Seite i gleiten (z. B. nach Antippen im Umschalter) */
    gehe(i) {
      if (finger?.aktiv) return;
      const von = halteAn() ?? index;
      gleite(i, von);
    },
  };
}
