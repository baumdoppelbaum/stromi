// Leiste unten: alle drei Namen sollen ganz zu lesen sein.
// Passt ein Name nicht (lange Wörter wie „Consommation“ auf schmalen Handys),
// wird die Schrift der Leiste in kleinen Schritten kleiner, höchstens bis 10 px.

const KLEINSTE = 10;

export function richteLeistenSchriftEin() {
  const leiste = document.querySelector('.leiste');
  const namen = [...leiste.querySelectorAll('button span')];
  let laeuft = false;

  const zuLang = () => namen.some((s) => s.scrollWidth > s.clientWidth + 0.5);

  function passeAn() {
    if (laeuft) return;
    laeuft = true;
    leiste.style.removeProperty('font-size');
    let groesse = parseFloat(getComputedStyle(namen[0]).fontSize);
    while (zuLang() && groesse > KLEINSTE) {
      groesse = Math.max(KLEINSTE, groesse - 0.5);
      leiste.style.fontSize = groesse + 'px';
    }
    // eigene Änderung soll den Beobachter nicht gleich wieder auslösen
    requestAnimationFrame(() => (laeuft = false));
  }

  window.addEventListener('resize', passeAn);
  // neue Sprache = neue Wörter
  new MutationObserver(passeAn).observe(leiste, { subtree: true, characterData: true, childList: true });
  document.fonts?.ready.then(passeAn);
  passeAn();
}
