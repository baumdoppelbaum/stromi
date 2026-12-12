// Eigene Auswahlliste im Stromi-Design statt der eckigen Liste des Systems.
//
// Das echte <select> bleibt (unsichtbar) im Formular: Es hält den Wert und meldet Änderungen
// wie gewohnt mit 'change'. Davor sitzt ein Knopf, der aussieht wie die anderen Felder. Antippen
// öffnet darunter (oder darüber, wenn unten kein Platz ist) eine runde Karte mit allen Einträgen.
// Bedienbar mit Maus, Finger und Tastatur (Pfeiltasten, Enter, Escape, Anfangsbuchstabe).

let offen = null; // gerade offene Auswahl

const bewegt = (el, bilder, optionen) => el.animate(bilder, optionen);
const ohneBewegung = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function verschoenereAuswahl(select) {
  if (select.auswahl) return select.auswahl;
  const knopf = document.createElement('button');
  knopf.type = 'button';
  knopf.className = 'auswahl-knopf';
  knopf.setAttribute('aria-haspopup', 'listbox');
  knopf.setAttribute('aria-expanded', 'false');
  const text = document.createElement('span');
  text.className = 'auswahl-text';
  knopf.append(text);
  // Beschriftung des Feldes für Screenreader übernehmen
  const beschriftung = select.closest('label')?.querySelector('span');
  if (beschriftung) {
    beschriftung.id ||= 'beschr-' + Math.random().toString(36).slice(2, 8);
    knopf.setAttribute('aria-labelledby', beschriftung.id + ' ' + (text.id = 'text-' + beschriftung.id));
  }
  select.classList.add('auswahl-versteckt');
  select.tabIndex = -1;
  select.setAttribute('aria-hidden', 'true');
  select.after(knopf);

  const liste = document.createElement('div');
  liste.className = 'auswahl-liste';
  liste.setAttribute('role', 'listbox');
  liste.hidden = true;
  // in dasselbe Fenster hängen, damit sie über allem liegt und mit ihm geschlossen wird
  (select.closest('dialog') ?? document.body).append(liste);

  let markiert = -1; // Eintrag, auf dem die Tastatur steht

  const eintraege = () => [...select.options].filter((o) => !o.disabled);

  function aktualisiere() {
    const gewaehlt = select.selectedOptions[0];
    const leer = !gewaehlt || gewaehlt.disabled;
    text.textContent = gewaehlt?.text ?? '';
    knopf.classList.toggle('leer', leer);
    knopf.disabled = select.disabled;
  }

  function baueListe() {
    liste.replaceChildren();
    for (const [i, o] of eintraege().entries()) {
      const zeile = document.createElement('div');
      zeile.className = 'auswahl-eintrag';
      zeile.setAttribute('role', 'option');
      zeile.id = `${liste.id || (liste.id = 'liste-' + Math.random().toString(36).slice(2, 8))}-${i}`;
      zeile.setAttribute('aria-selected', String(o.selected));
      zeile.textContent = o.text;
      if (o.value.startsWith('__')) zeile.classList.add('auswahl-aktion'); // z. B. „＋ Neue Kategorie …“
      zeile.addEventListener('pointerenter', () => markiere(i));
      zeile.addEventListener('click', () => waehle(i));
      liste.append(zeile);
    }
  }

  function markiere(i) {
    const zeilen = [...liste.children];
    if (!zeilen.length) return;
    markiert = (i + zeilen.length) % zeilen.length;
    zeilen.forEach((z, j) => z.classList.toggle('markiert', j === markiert));
    zeilen[markiert].scrollIntoView({ block: 'nearest' });
    knopf.setAttribute('aria-activedescendant', zeilen[markiert].id);
  }

  function lege() {
    // unter den Knopf, gleich breit; ist unten zu wenig Platz, darüber
    const r = knopf.getBoundingClientRect();
    const rand = 12;
    liste.style.left = r.left + 'px';
    liste.style.width = r.width + 'px';
    liste.style.maxHeight = '';
    const h = liste.offsetHeight;
    const unten = innerHeight - r.bottom - rand;
    const oben = r.top - rand;
    const nachOben = h > unten && oben > unten;
    const platz = Math.max(nachOben ? oben : unten, 140) - 6;
    liste.style.maxHeight = Math.min(h, platz) + 'px';
    liste.style.top = (nachOben ? r.top - 6 - Math.min(h, platz) : r.bottom + 6) + 'px';
    liste.style.transformOrigin = nachOben ? '50% 100%' : '50% 0';
  }

  function oeffne() {
    if (offen && offen !== api) offen.schliesse(false);
    baueListe();
    liste.hidden = false;
    lege();
    offen = api;
    knopf.setAttribute('aria-expanded', 'true');
    knopf.classList.add('offen');
    markiere(Math.max(0, eintraege().findIndex((o) => o.selected)));
    if (!ohneBewegung()) {
      bewegt(liste, [
        { opacity: 0, transform: 'scale(0.94) translateY(-4px)' },
        { opacity: 1, transform: 'none' },
      ], { duration: 200, easing: 'cubic-bezier(0.2, 0.9, 0.3, 1)' });
    }
  }

  function schliesse(fokus = true) {
    if (offen !== api) return;
    offen = null;
    knopf.setAttribute('aria-expanded', 'false');
    knopf.classList.remove('offen');
    knopf.removeAttribute('aria-activedescendant');
    if (fokus) knopf.focus({ preventScroll: true });
    if (ohneBewegung()) return (liste.hidden = true);
    bewegt(liste, [{ opacity: 1 }, { opacity: 0, transform: 'scale(0.97)' }], { duration: 120, easing: 'ease-in' }).onfinish = () => {
      if (offen !== api) liste.hidden = true;
    };
  }

  function waehle(i) {
    const o = eintraege()[i];
    if (!o) return;
    const neu = select.value !== o.value;
    select.value = o.value;
    aktualisiere();
    schliesse();
    if (neu) select.dispatchEvent(new Event('change', { bubbles: true }));
  }

  knopf.addEventListener('click', () => (offen === api ? schliesse() : oeffne()));
  knopf.addEventListener('keydown', (e) => {
    const auf = offen === api;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!auf) return oeffne();
      markiere(markiert + (e.key === 'ArrowDown' ? 1 : -1));
    } else if ((e.key === 'Enter' || e.key === ' ') && auf) {
      e.preventDefault();
      waehle(markiert);
    } else if (e.key === 'Escape' && auf) {
      e.preventDefault();
      e.stopPropagation(); // nur die Liste schließen, nicht das Fenster
      schliesse();
    } else if (e.key === 'Tab' && auf) {
      schliesse(false);
    } else if (e.key.length === 1 && auf) {
      // zum ersten Eintrag mit diesem Anfangsbuchstaben springen (Symbol am Anfang überspringen)
      const b = e.key.toLowerCase();
      const i = eintraege().findIndex((o) => o.text.replace(/^[^\p{L}\p{N}]+/u, '').toLowerCase().startsWith(b));
      if (i >= 0) markiere(i);
    }
  });
  // Tippen daneben schließt die Liste
  document.addEventListener('pointerdown', (e) => {
    if (offen === api && !liste.contains(e.target) && !knopf.contains(e.target)) schliesse(false);
  }, true);
  // Escape soll nur die Liste schließen, nicht auch das Fenster drumherum
  select.closest('dialog')?.addEventListener('cancel', (e) => {
    if (offen === api) {
      e.preventDefault();
      schliesse();
    }
  });
  addEventListener('resize', () => offen === api && lege());
  document.addEventListener('scroll', (e) => offen === api && !liste.contains(e.target) && schliesse(false), true);

  // Ändert das Programm die Einträge oder den Wert, den Knopf nachziehen
  new MutationObserver(aktualisiere).observe(select, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled'] });
  select.addEventListener('change', aktualisiere);

  const api = { aktualisiere, schliesse };
  select.auswahl = api;
  aktualisiere();
  return api;
}
