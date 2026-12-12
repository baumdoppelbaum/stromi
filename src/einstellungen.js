// Einstellungen: wachsen aus dem Zahnrad unten nach oben heraus und schrumpfen beim Schließen
// wieder hinein. Das Zahnrad bleibt dabei sichtbar und schließt sie wieder.
//
// Trick: Das Fenster ist ein <dialog>, und alles außerhalb davon ist gesperrt und unscharf –
// auch das echte Zahnrad. Deshalb liegt im Dialog eine Kopie des Zahnrads genau über dem echten.
// Die bleibt scharf, dreht sich und wird farbig, solange die Einstellungen offen sind.
//
// Außerdem: Der Knopf „Geräte“ klappt die Geräteliste auf und zu.

const $ = (id) => document.getElementById(id);
const ABSTAND = 12; // Abstand zwischen Fenster und Zahnrad bzw. Bildschirmrand (px)

let dialog, blatt, kopie, zahnrad;
let schliesst = false;

function weniger() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Fenster über dem Zahnrad ausrichten und die Kopie genau auf das echte Zahnrad legen */
function richteAus() {
  const z = zahnrad.getBoundingClientRect();
  const vw = document.documentElement.clientWidth;
  const vh = window.innerHeight;
  // Handy: fast bildschirmbreit; iPad und Monitor: schmaler, rechts über dem Zahnrad
  const breite = vw >= 600 ? Math.min(440, vw - 2 * ABSTAND) : vw - 2 * ABSTAND;
  const links = Math.max(ABSTAND, Math.min(z.right - breite, vw - ABSTAND - breite));
  const unten = vh - z.top + ABSTAND;
  Object.assign(blatt.style, {
    left: links + 'px',
    width: breite + 'px',
    bottom: unten + 'px',
    maxHeight: `calc(${z.top - 2 * ABSTAND}px - env(safe-area-inset-top))`,
    // aus der Mitte des Zahnrads heraus wachsen
    transformOrigin: `${z.left + z.width / 2 - links}px calc(100% + ${ABSTAND + z.height / 2}px)`,
  });
  Object.assign(kopie.style, { left: z.left + 'px', top: z.top + 'px', width: z.width + 'px', height: z.height + 'px' });
}

export function oeffneEinstellungen() {
  if (dialog.open) return;
  schliesst = false;
  klappeGeraete(false);
  dialog.showModal();
  richteAus();
  blatt.scrollTop = 0;
  requestAnimationFrame(() => dialog.classList.add('offen'));
  if (weniger()) return;
  blatt.animate(
    [
      { transform: 'scale(0.08)', opacity: 0, borderRadius: '40px' },
      { transform: 'scale(1.015)', opacity: 1, offset: 0.7 },
      { transform: 'scale(1)', opacity: 1 },
    ],
    { duration: 420, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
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
  const a = blatt.animate(
    [
      { transform: 'scale(1)', opacity: 1 },
      { transform: 'scale(0.08)', opacity: 0, borderRadius: '40px' },
    ],
    { duration: 260, easing: 'cubic-bezier(0.5, 0, 0.75, 0)', fill: 'forwards' },
  );
  a.onfinish = () => {
    fertig();
    a.cancel(); // beim nächsten Öffnen wieder normal groß
  };
}

/** Geräteliste auf- oder zuklappen (ohne Angabe: umschalten) */
function klappeGeraete(auf) {
  const knopf = $('einst-geraete-knopf');
  const klappe = $('einst-geraete');
  if (auf === undefined) auf = knopf.getAttribute('aria-expanded') !== 'true';
  knopf.setAttribute('aria-expanded', auf);
  klappe.classList.toggle('auf', auf);
  klappe.inert = !auf; // zugeklappt: Inhalt nicht erreichbar (Tastatur, Screenreader)
}

export function richteEinstellungenEin() {
  dialog = $('dlg-einstellungen');
  blatt = $('einst-blatt');
  kopie = $('einst-zahnrad');
  zahnrad = $('zahnrad');
  kopie.innerHTML = zahnrad.innerHTML;

  zahnrad.addEventListener('click', oeffneEinstellungen);
  kopie.addEventListener('click', schliesseEinstellungen);
  dialog.querySelector('.fenster-zu').addEventListener('click', schliesseEinstellungen);
  // Tippen neben das Fenster schließt
  dialog.addEventListener('click', (e) => e.target === dialog && schliesseEinstellungen());
  // Escape-Taste: auch mit Animation schließen
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    schliesseEinstellungen();
  });
  window.addEventListener('resize', () => dialog.open && richteAus());

  $('einst-geraete-knopf').addEventListener('click', () => klappeGeraete());
  klappeGeraete(false);
}
