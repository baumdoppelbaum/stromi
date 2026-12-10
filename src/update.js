// Updates: Stromi speichert sich zum Offline-Nutzen auf dem Gerät (Service Worker).
// Ohne diese Datei würde man nach einem Update erst beim zweiten Öffnen die neue Version sehen.
//
// So geht es jetzt:
//  - Beim Öffnen wird sofort nach einer neuen Version gesucht.
//  - Wird die App wieder in den Vordergrund geholt (z. B. vom Home-Bildschirm), wird auch gesucht –
//    auf dem iPhone bleibt eine installierte App sonst oft tagelang im Hintergrund offen.
//  - Ist eine neue Version da, lädt die Seite einmal neu. Gespeicherte Daten (Geräte, Verlauf, …)
//    bleiben erhalten, weil sie im localStorage liegen.

import { registerSW } from 'virtual:pwa-register';

const STUNDE = 60 * 60 * 1000;

registerSW({
  immediate: true,
  onRegisteredSW(_url, registrierung) {
    if (!registrierung) return;
    const suche = () => {
      if (navigator.onLine) registrierung.update().catch(() => {});
    };
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') suche();
    });
    setInterval(suche, STUNDE);
  },
});
