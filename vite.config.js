import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // GitHub Pages liefert die App unter https://baumdoppelbaum.github.io/stromi/ aus
  base: '/stromi/',
  plugins: [
    VitePWA({
      registerType: 'autoUpdate', // neue Version wird automatisch geladen
      injectRegister: false, // Registrierung passiert selbst in src/update.js (mit sofortigem Neuladen)
      workbox: {
        // Neue Version sofort aktivieren, statt zu warten, bis die App ganz geschlossen wurde
        skipWaiting: true,
        clientsClaim: true,
      },
      includeAssets: ['icons/apple-touch-icon.png'],
      manifest: {
        name: 'Stromi – Stromverbrauch berechnen',
        short_name: 'Stromi',
        description: 'Berechne, wie viel Strom deine Geräte verbrauchen und was das kostet.',
        lang: 'de',
        display: 'standalone',
        start_url: '/stromi/',
        scope: '/stromi/',
        background_color: '#f2f2f7',
        theme_color: '#ff9f0a',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
});
