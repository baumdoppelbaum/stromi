import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// GitHub Pages liefert die App unter https://baumdoppelbaum.github.io/stromi/ aus.
// Mit STROMI_BASE lässt sich ein anderer Pfad wählen (früher für die Test-Version /stromi/v2/).
const BASE = process.env.STROMI_BASE || '/stromi/';
const IST_HAUPTVERSION = BASE === '/stromi/';

export default defineConfig({
  base: BASE,
  plugins: [
    manifestNichtFest(),
    VitePWA({
      registerType: 'autoUpdate', // neue Version wird automatisch geladen
      injectRegister: false, // Registrierung passiert selbst in src/update.js (mit sofortigem Neuladen)
      workbox: {
        // Neue Version sofort aktivieren, statt zu warten, bis die App ganz geschlossen wurde
        skipWaiting: true,
        clientsClaim: true,
        // Die Hauptversion darf Seitenaufrufe der Test-Version (/stromi/v2/) nicht abfangen
        navigateFallbackDenylist: IST_HAUPTVERSION ? [/^\/stromi\/v2\//] : [],
        // Das Manifest (App-Name, Vollbild …) immer zuerst frisch aus dem Netz holen, offline die
        // zuletzt geladene Fassung. Fest zwischengespeichert bekam Chrome beim Installieren einmal
        // noch das alte Manifest (Stromi lief dann ohne Vollbild). Siehe auch manifestNichtFest unten.
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.endsWith('.webmanifest'),
            handler: 'NetworkFirst',
            options: { cacheName: 'stromi-manifest', networkTimeoutSeconds: 3 },
          },
        ],
      },
      includeAssets: ['icons/favicon.ico', 'icons/icon-32.png', 'icons/apple-touch-icon*.png'],
      manifest: {
        name: IST_HAUPTVERSION ? 'Stromi – Stromverbrauch berechnen' : 'Stromi v2 (Test)',
        short_name: IST_HAUPTVERSION ? 'Stromi' : 'Stromi v2',
        description: 'Berechne, wie viel Strom deine Geräte verbrauchen und was das kostet.',
        lang: 'de',
        // Vollbild: ohne Android-Statusleiste (Uhrzeit, Akku). Browser ohne Vollbild nehmen „standalone“,
        // das iPhone zeigt die Statusleiste immer (dort gilt apple-mobile-web-app-status-bar-style).
        display: 'fullscreen',
        display_override: ['fullscreen', 'standalone'],
        id: BASE,
        start_url: BASE,
        scope: BASE,
        background_color: '#f1f6f5',
        theme_color: '#0b3b37', // dunkles Türkis aus dem Logo
        // any = normales Symbol, maskable = für runde/adaptive Android-Symbole (Logo im sicheren Bereich),
        // monochrome = einfarbige Form für Androids „Themed Icons“
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
          { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          { src: 'icons/monochrome-1024.png', sizes: '1024x1024', type: 'image/png', purpose: 'monochrome' },
        ],
        // Bilder für den Installations-Dialog (Android zeigt sie wie im App-Store)
        screenshots: ['verbrauch', 'verlauf', 'eco'].map((name) => ({
          src: `screenshots/screenshot-${name}.png`,
          sizes: '780x1688',
          type: 'image/png',
          form_factor: 'narrow',
          label: { verbrauch: 'Verbrauch berechnen', verlauf: 'Verlauf', eco: 'eco Hilfe' }[name],
        })),
      },
    }),
  ],
});

/** Nimmt das Manifest aus dem festen Offline-Speicher (Precache) des Service Workers */
function manifestNichtFest() {
  let pwa;
  return {
    name: 'stromi-manifest-nicht-fest',
    configResolved(config) {
      pwa = config.plugins.find((p) => p.name === 'vite-plugin-pwa')?.api;
    },
    // erst hier: vorher hat vite-plugin-pwa seine Einträge noch nicht angelegt
    buildStart() {
      pwa?.extendManifestEntries((eintraege) =>
        eintraege.filter((e) => !String(typeof e === 'string' ? e : e.url).endsWith('.webmanifest')),
      );
    },
  };
}
