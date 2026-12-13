// Wischen zwischen den Reitern eines Umschalters (Verlauf: Tag/Woche, eco: 3 Zeiträume).
//
// Der Inhalt folgt dem Finger. Lässt man los, nachdem man weit genug oder schnell genug
// gewischt hat, gleitet der Inhalt ganz hinaus, der nächste Reiter wird gewählt und der
// neue Inhalt gleitet von der anderen Seite herein. Sonst federt er zurück.
// Am ersten bzw. letzten Reiter gibt der Inhalt nur gebremst nach (Gummiband).
//
// Nur waagrechtes Wischen zählt: Mit `touch-action: pan-y` (style.css) scrollt der Browser
// senkrecht weiter selbst, und wir bekommen nur die waagrechten Bewegungen.
// Bewegt wird nur `transform` und `opacity`, das rechnet die Grafikkarte (ruckelt nicht).

const SPERRE = 10; // so weit (px) muss der Finger waagrecht wandern, bevor das Wischen beginnt
const ANTEIL = 0.22; // ab diesem Anteil der Breite wird beim Loslassen gewechselt …
const TEMPO = 0.45; // … oder ab dieser Geschwindigkeit (px pro ms)
const RAUS = 170; // ms: alter Inhalt gleitet hinaus
const REIN = 260; // ms: neuer Inhalt gleitet herein
const ZURUECK = 220; // ms: zurückfedern

const wenigerBewegung = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const rtl = () => document.documentElement.dir === 'rtl';

/** Gummiband: über das Ende hinaus nur gebremst und höchstens etwa 70 px */
const gebremst = (dx) => Math.sign(dx) * 70 * (1 - Math.exp(-Math.abs(dx) / 200));

/**
 * @param {object} o
 * @param {HTMLElement} o.flaeche  hier kann gewischt werden (bleibt bestehen)
 * @param {(ziel: Element) => boolean} [o.erlaubt]  nur Berührungen, für die das stimmt
 * @param {() => HTMLElement|null} o.inhalt  der Teil, der mitgeht (darf nach dem Wechsel neu sein)
 * @param {() => number} o.anzahl  wie viele Reiter
 * @param {() => number} o.index  welcher ist gerade gewählt
 * @param {(neu: number) => void} o.wechsle  anderen Reiter wählen (zeichnet neu)
 */
export function richteWischenEin({ flaeche, erlaubt = () => true, inhalt, anzahl, index, wechsle }) {
  let finger = null; // laufende Berührung
  let gezogen = false; // gerade wurde gewischt → den folgenden Klick schlucken
  let laeuft = null; // laufende Animation

  const setze = (el, dx, breite) => {
    el.style.transform = dx ? `translate3d(${dx}px,0,0)` : '';
    el.style.opacity = dx ? String(1 - Math.min(Math.abs(dx) / breite, 1) * 0.6) : '';
  };

  flaeche.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' || !e.isPrimary || laeuft || !erlaubt(e.target)) return;
    finger = { id: e.pointerId, x: e.clientX, y: e.clientY, aktiv: false, punkte: [] };
  });

  flaeche.addEventListener('pointermove', (e) => {
    if (!finger || e.pointerId !== finger.id) return;
    const dx = e.clientX - finger.x;
    const dy = e.clientY - finger.y;
    if (!finger.aktiv) {
      if (Math.abs(dy) > SPERRE && Math.abs(dy) > Math.abs(dx)) return (finger = null); // scrollt senkrecht
      if (Math.abs(dx) < SPERRE || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      const el = inhalt();
      if (!el) return (finger = null);
      finger.aktiv = true;
      finger.el = el;
      finger.breite = flaeche.offsetWidth || 1;
      finger.x = e.clientX; // ab hier zählen, damit der Inhalt nicht um SPERRE springt
      el.style.willChange = 'transform, opacity';
      flaeche.setPointerCapture?.(e.pointerId);
    }
    const roh = e.clientX - finger.x;
    // weiter in diese Richtung möglich? (auf Arabisch ist „weiter“ nach rechts)
    const ziel = index() + (roh < 0 !== rtl() ? 1 : -1);
    const moeglich = ziel >= 0 && ziel < anzahl();
    finger.dx = moeglich ? roh : gebremst(roh);
    finger.moeglich = moeglich;
    finger.ziel = ziel;
    const t = e.timeStamp;
    finger.punkte.push({ x: e.clientX, t });
    while (finger.punkte.length > 2 && t - finger.punkte[0].t > 100) finger.punkte.shift();
    setze(finger.el, finger.dx, finger.breite);
  });

  const ende = (e, abgebrochen) => {
    if (!finger || e.pointerId !== finger.id) return;
    const f = finger;
    finger = null;
    if (!f.aktiv) return;
    gezogen = true;
    setTimeout(() => (gezogen = false), 0);

    const p = f.punkte;
    const tempo = p.length > 1 ? (p.at(-1).x - p[0].x) / Math.max(p.at(-1).t - p[0].t, 1) : 0;
    const gleicheRichtung = Math.sign(tempo) === Math.sign(f.dx);
    const weit = Math.abs(f.dx) > f.breite * ANTEIL;
    const schnell = Math.abs(tempo) > TEMPO && gleicheRichtung;
    if (!abgebrochen && f.moeglich && (weit || schnell)) wechselMitGleiten(f, f.dx < 0 ? -1 : 1);
    else zurueck(f);
  };
  flaeche.addEventListener('pointerup', (e) => ende(e, false));
  flaeche.addEventListener('pointercancel', (e) => ende(e, true));

  // Nach einem Wisch keinen Klick auslösen (z. B. auf eine Säule oder einen Reiter)
  flaeche.addEventListener('click', (e) => {
    if (gezogen) {
      e.stopPropagation();
      e.preventDefault();
    }
  }, true);

  function zurueck(f) {
    const el = f.el;
    const von = el.style.transform || 'none';
    const vonDeck = el.style.opacity || '1';
    setze(el, 0);
    if (wenigerBewegung()) return (el.style.willChange = '');
    laeuft = el.animate(
      [{ transform: von, opacity: vonDeck }, { transform: 'translate3d(0,0,0)', opacity: 1 }],
      { duration: ZURUECK, easing: 'cubic-bezier(.2,.9,.3,1.2)' },
    );
    laeuft.onfinish = laeuft.oncancel = () => {
      laeuft = null;
      el.style.willChange = '';
    };
  }

  function wechselMitGleiten(f, richtung) {
    const el = f.el;
    if (wenigerBewegung()) {
      setze(el, 0);
      el.style.willChange = '';
      return wechsle(f.ziel);
    }
    // 1. alter Inhalt gleitet ganz hinaus (ab der Stelle, an der der Finger losgelassen hat)
    const raus = el.animate(
      [
        { transform: el.style.transform, opacity: el.style.opacity },
        { transform: `translate3d(${richtung * f.breite}px,0,0)`, opacity: 0 },
      ],
      { duration: RAUS, easing: 'cubic-bezier(.3,.6,.6,1)', fill: 'forwards' },
    );
    laeuft = raus;
    raus.onfinish = () => {
      // 2. Reiter wechseln (zeichnet neu, der Tropfen im Umschalter fällt mit)
      wechsle(f.ziel);
      raus.cancel();
      setze(el, 0);
      el.style.willChange = '';
      // 3. neuer Inhalt gleitet von der anderen Seite herein
      const neu = inhalt();
      if (!neu) return (laeuft = null);
      const rein = neu.animate(
        [
          { transform: `translate3d(${-richtung * f.breite * 0.35}px,0,0)`, opacity: 0 },
          { transform: 'translate3d(0,0,0)', opacity: 1 },
        ],
        { duration: REIN, easing: 'cubic-bezier(.2,.8,.3,1)' },
      );
      laeuft = rein;
      rein.onfinish = rein.oncancel = () => (laeuft = null);
    };
  }
}
