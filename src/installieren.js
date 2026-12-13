// „Als App installieren“: Hilfe, damit Stromi als echte App ohne Browserleiste auf dem Startbildschirm landet.
//
// Jeder Browser macht das anders:
//  - Chrome, Edge, Samsung Internet & Co. (Android, Computer): Sie melden sich mit „beforeinstallprompt“.
//    Dann öffnet unser Knopf direkt ihren eigenen Installieren-Dialog.
//  - Firefox (Android), Safari (iPhone/iPad) und alle Browser auf dem iPhone: Sie haben keinen solchen
//    Dialog. Dann zeigt der Knopf eine kurze Anleitung für genau diesen Browser.
//  - Browser in anderen Apps (Instagram, TikTok, …) können gar nicht installieren: Hinweis, Stromi im
//    normalen Browser zu öffnen.
// Ist Stromi schon als App geöffnet, bleibt alles versteckt.
// Auf dem Handy erscheint beim ersten Besuch im Browser einmal ein kleiner Hinweis oben.

import { t } from './i18n.js';

const SPEICHER_HINWEIS = 'stromi-install-hinweis';
const HINWEIS_NACH = 4000; // ms nach dem Öffnen

let angebot = null; // gemerktes „beforeinstallprompt“ des Browsers

const ua = navigator.userAgent;
const IOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const ANDROID = /Android/.test(ua);
const IN_APP = /FBAN|FBAV|Instagram|Snapchat|TikTok|musical_ly|Line\/|; wv\)/.test(ua);
const FIREFOX = /Firefox|FxiOS/.test(ua);
const SAMSUNG = /SamsungBrowser/.test(ua);
const MOBIL = IOS || ANDROID;

/** Läuft Stromi gerade als installierte App (ohne Browserleiste)? */
function istApp() {
  return (
    ['standalone', 'fullscreen'].some((m) => window.matchMedia(`(display-mode: ${m})`).matches) ||
    navigator.standalone === true ||
    document.referrer.startsWith('android-app://')
  );
}

/** Welche Anleitung passt zu diesem Browser? */
function anleitung() {
  if (IN_APP) return ['installieren.inapp'];
  if (IOS) return ['installieren.ios1', 'installieren.ios2', 'installieren.ios3'];
  if (ANDROID && FIREFOX) return ['installieren.ff1', 'installieren.ff2'];
  if (ANDROID && SAMSUNG) return ['installieren.sam1', 'installieren.sam2'];
  if (ANDROID) return ['installieren.chrome1', 'installieren.chrome2'];
  if (!MOBIL && !FIREFOX) return ['installieren.desktop1'];
  return ['installieren.andere'];
}

const $ = (id) => document.getElementById(id);

function zeigeAnleitung() {
  const liste = $('installieren-schritte');
  liste.replaceChildren(
    ...anleitung().map((schluessel) => {
      const li = document.createElement('li');
      li.textContent = t(schluessel);
      return li;
    }),
  );
  $('installieren-jetzt').hidden = !angebot;
  $('dlg-installieren').showModal();
}

async function installiere() {
  versteckeHinweis(true);
  if (!angebot) return zeigeAnleitung();
  const a = angebot;
  angebot = null; // jedes Angebot lässt sich nur einmal benutzen
  $('dlg-installieren').close();
  a.prompt();
  await a.userChoice.catch(() => {});
  aktualisiere();
}

/** Knopf in den Einstellungen nur zeigen, wenn Installieren hier Sinn ergibt */
function aktualisiere() {
  const sinnvoll = !istApp() && (MOBIL || Boolean(angebot));
  $('installieren-knopf').hidden = !sinnvoll;
  if (!sinnvoll) versteckeHinweis(false);
}

function versteckeHinweis(merken) {
  $('installieren-hinweis').hidden = true;
  if (merken) localStorage.setItem(SPEICHER_HINWEIS, '1');
}

export function richteInstallierenEin() {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); // eigenen Knopf statt Browser-Leiste unten benutzen
    angebot = e;
    aktualisiere();
  });
  window.addEventListener('appinstalled', () => {
    angebot = null;
    versteckeHinweis(true);
    aktualisiere();
  });
  window.matchMedia('(display-mode: standalone)').addEventListener('change', aktualisiere);

  $('installieren-knopf').addEventListener('click', installiere);
  $('installieren-jetzt').addEventListener('click', installiere);
  $('installieren-zeigen').addEventListener('click', installiere);
  $('installieren-weg').addEventListener('click', () => versteckeHinweis(true));
  aktualisiere();

  // Einmaliger Hinweis auf dem Handy, wenn Stromi im Browser läuft
  if (MOBIL && !istApp() && !localStorage.getItem(SPEICHER_HINWEIS)) {
    setTimeout(() => {
      if (istApp() || localStorage.getItem(SPEICHER_HINWEIS) || document.querySelector('dialog[open]')) return;
      $('installieren-hinweis').hidden = false;
    }, HINWEIS_NACH);
  }
}
