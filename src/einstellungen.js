// Einstellungen: wachsen aus dem Zahnrad unten wie eine Feder nach oben heraus und ziehen sich
// beim Schließen wieder hinein. Das Zahnrad bleibt dabei sichtbar und schließt sie wieder.
//
// Trick: Das Fenster ist ein <dialog>, und alles außerhalb davon ist gesperrt und unscharf –
// auch das echte Zahnrad. Deshalb liegt im Dialog eine Kopie des Zahnrads genau über dem echten.
// Die bleibt scharf, dreht sich und wird farbig, solange die Einstellungen offen sind.
//
// Unterseiten: Tippt man auf „Geräte“ oder „Gerätekategorien“, gleitet der Knopf nach oben zur
// Überschrift, das Fenster wächst auf volle Höhe und zeigt die Liste. „‹ Einstellungen“ spielt das
// rückwärts ab. Eine Unterseite ist ein .einst-seite mit data-knopf = ID ihres Knopfs.

const $ = (id) => document.getElementById(id);
const ABSTAND = 12; // Abstand zwischen Fenster und Zahnrad bzw. Bildschirmrand (px)
const RADIUS = 28; // Eckenradius des Fensters (px)

// Aufgehen und Seitenwechsel: Feder ohne Nachschwingen – schnell los, weich zur Ruhe, kein Wackeln
const AUF = { dauer: 400, daempfung: 1 };
const WECHSEL = { dauer: 380, daempfung: 1 };
const ZU = 240; // Schließen (ms)

let dialog, blatt, kopie, zahnrad, haupt;
// Unterseiten (Geräte, Gerätekategorien): je eine Seite mit Knopf auf der Hauptseite und Überschrift-Knopf
let unterseiten = [];
let offen = null; // gerade offene Unterseite (null = Hauptseite)
let schliesst = false;
let wechselt = false;

const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, u) => a + (b - a) * u;

function weniger() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Weg einer gedämpften Feder von 0 nach 1 zur Zeit ms (genaue Formel, kein Ruckeln).
 * Die Federstärke ist so gewählt, dass sie nach "dauer" Millisekunden zur Ruhe gekommen ist.
 */
function feder(ms, { dauer, daempfung: z }) {
  if (ms <= 0) return 0;
  if (ms >= dauer) return 1;
  const t = ms / 1000;
  if (z >= 1) {
    // ohne Überschwingen (aperiodischer Grenzfall)
    const w = 8.5 / (dauer / 1000); // so ist sie am Ende wirklich in Ruhe (Rest unter 0,2 %)
    return 1 - Math.exp(-w * t) * (1 + w * t);
  }
  const w = 4.6 / (z * (dauer / 1000)); // Eigenfrequenz (1/s)
  const wd = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + ((z * w) / wd) * Math.sin(wd * t));
}

/** Bildfolge für animate(): f(fortschritt 0..1 in ms) -> Keyframe */
function bilder(dauer, f, n = 48) {
  return Array.from({ length: n + 1 }, (_, i) => ({ ...f((i / n) * dauer), offset: i / n }));
}

/** Fenster über dem Zahnrad ausrichten und die Kopie genau auf das echte Zahnrad legen */
function richteAus() {
  const z = zahnrad.getBoundingClientRect();
  const vw = document.documentElement.clientWidth;
  const vh = window.innerHeight;
  // Handy: fast bildschirmbreit; iPad und Monitor: schmaler, rechts über dem Zahnrad
  const breite = vw >= 600 ? Math.min(440, vw - 2 * ABSTAND) : vw - 2 * ABSTAND;
  const links = Math.max(ABSTAND, Math.min(z.right - breite, vw - ABSTAND - breite));
  Object.assign(blatt.style, {
    left: links + 'px',
    width: breite + 'px',
    bottom: vh - z.top + ABSTAND + 'px',
    maxHeight: `calc(${z.top - 2 * ABSTAND}px - env(safe-area-inset-top))`,
  });
  Object.assign(kopie.style, { left: z.left + 'px', top: z.top + 'px', width: z.width + 'px', height: z.height + 'px' });
  return z;
}

/**
 * Eckenradius für ein Fenster, das um sx/sy verkleinert ist: Die Ecken sollen auf dem Bildschirm
 * immer gleich rund aussehen (28 px) – nur solange das Fenster noch ein kleiner Punkt ist, wird es
 * ein Kreis. Weil die Verkleinerung auch die Ecken verzerrt, wird vorher zurückgerechnet.
 */
function ecken(w, h, sx, sy) {
  const r = Math.min(RADIUS, (w * sx) / 2, (h * sy) / 2); // so rund sieht es aus
  return `${r / sx}px / ${r / sy}px`;
}

/** Wie stark das Fenster verkleinert sein muss, damit es genau ein Kreis über dem Zahnrad ist */
function punkt(z) {
  const w = blatt.offsetWidth;
  const h = blatt.offsetHeight;
  const links = blatt.getBoundingClientRect().left;
  blatt.style.transformOrigin = `${z.left + z.width / 2 - links}px calc(100% + ${ABSTAND + z.height / 2}px)`;
  return { w, h, sx: z.width / w, sy: z.height / h };
}

export function oeffneEinstellungen() {
  if (dialog.open) return;
  schliesst = false;
  zeigeSeite(haupt);
  dialog.showModal();
  const z = richteAus();
  blatt.scrollTop = 0;
  requestAnimationFrame(() => dialog.classList.add('offen'));
  if (weniger()) return;

  // Fenster: startet als runder Punkt unter dem Zahnrad und wächst wie eine Feder.
  // Die Höhe läuft der Breite ein kleines Stück voraus – es geht zuerst nach oben auf.
  const { w, h, sx, sy } = punkt(z);
  blatt.animate(
    bilder(AUF.dauer, (ms) => {
      const py = feder(ms, AUF);
      const px = feder(ms - 40, AUF);
      const kx = mix(sx, 1, px);
      const ky = mix(sy, 1, py);
      return {
        transform: `scale(${kx}, ${ky})`,
        borderRadius: ecken(w, h, kx, ky),
        opacity: klemm(ms / 90),
      };
    }),
    { duration: AUF.dauer, easing: 'linear' },
  );
  // Inhalt blendet etwas später ein, damit nicht alles auf einmal aufploppt
  haupt.animate(
    [
      { opacity: 0, transform: 'translateY(14px)' },
      { opacity: 1, transform: 'none' },
    ],
    { duration: 220, delay: 70, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'backwards' },
  );
}

export function schliesseEinstellungen() {
  if (!dialog.open || schliesst) return;
  schliesst = true;
  dialog.classList.remove('offen');
  const fertig = () => {
    schliesst = false;
    dialog.close();
  };
  if (weniger()) return fertig();
  const { w, h, sx, sy } = punkt(zahnrad.getBoundingClientRect());
  const a = blatt.animate(
    bilder(ZU, (ms) => {
      const u = ms / ZU;
      const e = u * u * (3 - 2 * u) * u; // erst langsam, dann schnell ins Zahnrad
      const kx = mix(1, sx, e);
      const ky = mix(1, sy, e);
      return {
        transform: `scale(${kx}, ${ky})`,
        borderRadius: ecken(w, h, kx, ky),
        opacity: 1 - klemm((u - 0.6) / 0.4),
      };
    }, 24),
    { duration: ZU, easing: 'linear', fill: 'forwards' },
  );
  for (const seite of [haupt, ...unterseiten.map((u) => u.seite)]) {
    seite.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 100, fill: 'forwards' }).onfinish = function () {
      this.cancel();
    };
  }
  a.onfinish = () => {
    fertig();
    a.cancel(); // beim nächsten Öffnen wieder normal groß
  };
}

/** Seite ohne Animation zeigen (beim Öffnen und ohne Bewegung) */
function zeigeSeite(seite) {
  haupt.hidden = seite !== haupt;
  for (const u of unterseiten) u.seite.hidden = seite !== u.seite;
  if (seite === haupt) offen = null;
}

/**
 * Zwischen Einstellungen und einer Unterseite wechseln (unterseite = null: zurück).
 * Ihr Knopf gleitet dabei an die Stelle der Überschrift (bzw. zurück), das Fenster
 * wächst oder schrumpft mit, die übrigen Inhalte blenden aus und ein.
 */
function wechsleZu(unterseite) {
  if (wechselt) return;
  const zuGeraeten = Boolean(unterseite); // hin zur Unterseite (sonst zurück)
  const u = unterseite ?? offen;
  if (!u) return;
  offen = unterseite;
  const von = zuGeraeten ? haupt : u.seite;
  const nach = zuGeraeten ? u.seite : haupt;
  const quelle = zuGeraeten ? u.knopf : u.titel;
  const ziel = zuGeraeten ? u.titel : u.knopf;
  const fokus = zuGeraeten ? u.zurueck : u.knopf;
  if (weniger()) {
    zeigeSeite(nach);
    blatt.scrollTop = 0;
    fokus.focus({ preventScroll: true });
    return;
  }
  wechselt = true;

  const A = quelle.getBoundingClientRect();
  const h0 = blatt.offsetHeight;
  const oben = von.offsetTop - blatt.scrollTop;

  // alte Seite bleibt als Überlagerung stehen und blendet aus (zählt nicht mehr zur Höhe)
  Object.assign(von.style, { position: 'absolute', top: oben + 'px', left: '20px', right: '20px', pointerEvents: 'none' });
  quelle.style.visibility = 'hidden';
  nach.hidden = false;
  blatt.scrollTop = 0;
  const h1 = blatt.offsetHeight; // neue Höhe (Geräteliste: so hoch, wie das Fenster werden darf)
  const B = ziel.getBoundingClientRect();
  // Das Fenster ist unten festgemacht: wächst es, rutscht sein Inhalt mit nach oben.
  // Deshalb den Höhenunterschied beim Startversatz einrechnen.
  const dy = A.top - B.top - (h1 - h0);
  const dx = A.left - B.left;
  blatt.style.overflowY = 'hidden';

  const hoehe = blatt.animate(
    bilder(WECHSEL.dauer, (ms) => ({ height: mix(h0, h1, feder(ms, WECHSEL)) + 'px' })),
    { duration: WECHSEL.dauer, easing: 'linear' },
  );
  ziel.animate(
    bilder(WECHSEL.dauer, (ms) => {
      const p = feder(ms, WECHSEL);
      return { transform: `translate(${dx * (1 - p)}px, ${dy * (1 - p)}px)` };
    }),
    { duration: WECHSEL.dauer, easing: 'linear' },
  );
  von.animate(
    [
      { opacity: 1, transform: 'none' },
      { opacity: 0, transform: `translateY(${zuGeraeten ? -18 : 18}px)` },
    ],
    { duration: 150, easing: 'ease-in', fill: 'forwards' },
  );
  // alle Teile der neuen Seite außer dem gleitenden Knopf (auch die im festen Kopf der Geräteseite)
  const teile = [...nach.children].flatMap((t) => (t !== ziel && t.contains(ziel) ? [...t.children] : [t]));
  for (const teil of teile) {
    if (teil === ziel) continue;
    teil.animate(
      [
        { opacity: 0, transform: `translateY(${zuGeraeten ? 22 : -12}px)` },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 240, delay: 100, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'backwards' },
    );
  }

  const aufraeumen = () => {
    if (!wechselt) return;
    von.hidden = true;
    von.removeAttribute('style');
    von.getAnimations().forEach((a) => a.cancel());
    quelle.style.visibility = '';
    blatt.style.overflowY = '';
    wechselt = false;
    fokus.focus({ preventScroll: true });
  };
  hoehe.onfinish = aufraeumen;
  hoehe.oncancel = aufraeumen;
}

export function richteEinstellungenEin() {
  dialog = $('dlg-einstellungen');
  blatt = $('einst-blatt');
  kopie = $('einst-zahnrad');
  zahnrad = $('zahnrad');
  haupt = $('einst-haupt');
  unterseiten = [...dialog.querySelectorAll('.einst-seite[data-knopf]')].map((seite) => ({
    seite,
    knopf: $(seite.dataset.knopf),
    titel: seite.querySelector('.einst-titel-knopf'),
    zurueck: seite.querySelector('.einst-zurueck'),
    oben: seite.querySelector('.einst-oben'),
  }));
  kopie.innerHTML = zahnrad.innerHTML;

  zahnrad.addEventListener('click', oeffneEinstellungen);
  kopie.addEventListener('click', schliesseEinstellungen);
  dialog.querySelectorAll('.fenster-zu:not(.einst-zurueck)').forEach((b) => b.addEventListener('click', schliesseEinstellungen));
  // Tippen neben das Fenster schließt
  dialog.addEventListener('click', (e) => e.target === dialog && schliesseEinstellungen());
  // Escape-Taste: auf einer Unterseite erst zurück, sonst schließen – immer mit Animation
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    if (offen) wechsleZu(null);
    else schliesseEinstellungen();
  });
  window.addEventListener('resize', () => dialog.open && richteAus());

  for (const u of unterseiten) {
    u.knopf.addEventListener('click', () => wechsleZu(u));
    u.zurueck.addEventListener('click', () => wechsleZu(null));
    // Nochmal auf den Knopf tippen (jetzt die Überschrift) führt auch zurück
    u.titel.addEventListener('click', () => wechsleZu(null));
  }
  // Fester Kopf der Unterseiten: bekommt einen Schatten, sobald die Liste darunter scrollt
  blatt.addEventListener('scroll', () => unterseiten.forEach((u) => u.oben.classList.toggle('gescrollt', blatt.scrollTop > 2)), { passive: true });
  zeigeSeite(haupt);
}
