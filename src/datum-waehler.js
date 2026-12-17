// Datumswähler in der Verbrauch-Karte: oben rechts steht „Heute“.
// Antippen öffnet einen kleinen Kalender. Wählt man einen anderen Tag, schreibt „berechnen“
// den Verbrauch in den Verlauf dieses Tages (und ersetzt, was dort stand – siehe verlauf.js).
// Der gewählte Tag wird nicht gespeichert: beim nächsten Öffnen der App steht wieder „Heute“.

import { daten } from './daten.js';
import { t, locale } from './i18n.js';
import { format } from './rechner.js';

const $ = (id) => document.getElementById(id);

let gewaehlt = null; // Mitternacht des gewählten Tages, null = heute
let monat = null; // erster Tag des Monats, der im Kalender zu sehen ist
let dialog;

const mitternacht = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const gleicherTag = (a, b) => mitternacht(a).getTime() === mitternacht(b).getTime();
const tagFormat = (d, optionen) => format(Intl.DateTimeFormat, optionen).format(d);

/** Der gewählte Tag (Mitternacht) – oder null, wenn heute gewählt ist. */
export function gewaehlterTag() {
  if (gewaehlt && gleicherTag(gewaehlt, new Date())) gewaehlt = null; // um Mitternacht wird „gestern gewählt“ nicht zu „heute“
  return gewaehlt;
}

/** Kurzer Name des Tages, z. B. „Sa, 12. Dez.“ */
export function tagName(d) {
  return tagFormat(d, { weekday: 'short', day: 'numeric', month: 'short' });
}

/** Knopf und Hinweis neu beschriften (auch nach Sprachwechsel). */
export function zeigeDatumKnopf() {
  const tag = gewaehlterTag();
  const gestern = new Date();
  gestern.setDate(gestern.getDate() - 1);
  $('datum-text').textContent = !tag ? t('datum.heute') : gleicherTag(tag, gestern) ? t('datum.gestern') : tagName(tag);
  $('datum-knopf').setAttribute('aria-label', `${t('datum.waehlen')}: ${$('datum-text').textContent}`);
  $('datum-hinweis').hidden = !tag;
  if (tag) $('datum-hinweis').textContent = t('datum.hinweis', { tag: tagName(tag) });
}

/** Erster Wochentag der Sprache (1 = Montag … 7 = Sonntag). */
function ersterWochentag() {
  try {
    const l = new Intl.Locale(locale());
    return (l.getWeekInfo?.() ?? l.weekInfo)?.firstDay ?? 1;
  } catch {
    return 1;
  }
}

/** Tage (als Zeitstempel um Mitternacht), an denen im Verlauf schon etwas steht. */
function tageMitDaten() {
  const tage = new Set();
  for (const e of daten.verlauf) {
    const d = mitternacht(new Date(e.start));
    while (d.getTime() < e.ende) {
      tage.add(d.getTime());
      d.setDate(d.getDate() + 1);
    }
  }
  return tage;
}

function zeichneKalender() {
  const heute = mitternacht(new Date());
  const markiert = gewaehlterTag() ?? heute;
  const mitDaten = tageMitDaten();
  const erster = ersterWochentag();

  dialog.querySelector('.kal-titel').textContent = tagFormat(monat, { month: 'long', year: 'numeric' });
  dialog.querySelector('.kal-weiter').disabled = monat.getFullYear() === heute.getFullYear() && monat.getMonth() === heute.getMonth();

  const raster = dialog.querySelector('.kal-raster');
  raster.replaceChildren();
  // Wochentage: 1. Januar 2024 war ein Montag
  for (let i = 0; i < 7; i++) {
    const wt = document.createElement('span');
    wt.className = 'kal-wt';
    wt.textContent = tagFormat(new Date(2024, 0, ((erster - 1 + i) % 7) + 1), { weekday: 'short' }).replace(/\.$/, '');
    raster.append(wt);
  }
  // leere Felder bis zum ersten Tag des Monats
  const wochentag = monat.getDay() || 7;
  for (let i = 0; i < (wochentag - erster + 7) % 7; i++) raster.append(document.createElement('span'));

  const tage = new Date(monat.getFullYear(), monat.getMonth() + 1, 0).getDate();
  for (let n = 1; n <= tage; n++) {
    const d = new Date(monat.getFullYear(), monat.getMonth(), n);
    const k = document.createElement('button');
    k.type = 'button';
    k.className = 'kal-tag';
    k.textContent = format(Intl.NumberFormat).format(n);
    k.setAttribute('aria-label', tagFormat(d, { weekday: 'long', day: 'numeric', month: 'long' }));
    if (d > heute) k.disabled = true;
    if (d.getTime() === heute.getTime()) k.classList.add('heute');
    if (d.getTime() === markiert.getTime()) {
      k.classList.add('gewaehlt');
      k.setAttribute('aria-pressed', 'true');
    }
    if (mitDaten.has(d.getTime())) k.classList.add('daten');
    k.addEventListener('click', () => waehle(d));
    raster.append(k);
  }
}

function waehle(d) {
  gewaehlt = gleicherTag(d, new Date()) ? null : mitternacht(d);
  zeigeDatumKnopf();
  schliesse();
}

function blaettere(schritt) {
  monat = new Date(monat.getFullYear(), monat.getMonth() + schritt, 1);
  zeichneKalender();
}

function oeffne() {
  const tag = gewaehlterTag() ?? new Date();
  monat = new Date(tag.getFullYear(), tag.getMonth(), 1);
  dialog.setAttribute('aria-label', t('datum.waehlen'));
  dialog.querySelector('.kal-zurueck').setAttribute('aria-label', t('datum.vorher'));
  dialog.querySelector('.kal-weiter').setAttribute('aria-label', t('datum.weiter'));
  dialog.querySelector('.kal-legende span').textContent = t('datum.legende');
  dialog.querySelector('.kal-heute').textContent = t('datum.heute');
  zeichneKalender();
  dialog.showModal();
  dialog.querySelector('.kal-tag.gewaehlt')?.focus();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    dialog.animate(
      [{ opacity: 0, transform: 'scale(0.94)' }, { opacity: 1, transform: 'none' }],
      { duration: 200, easing: 'cubic-bezier(.2,.8,.25,1)' },
    );
  }
}

function schliesse() {
  if (dialog.open) dialog.close();
}

export function richteDatumWaehlerEin() {
  dialog = document.createElement('dialog');
  dialog.className = 'kalender';
  dialog.innerHTML = `
    <div class="kal-kopf">
      <button class="kal-zurueck" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button>
      <b class="kal-titel" aria-live="polite"></b>
      <button class="kal-weiter" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>
    </div>
    <div class="kal-raster"></div>
    <div class="kal-fuss">
      <p class="kal-legende"><i aria-hidden="true"></i><span></span></p>
      <button class="kal-heute" type="button"></button>
    </div>`;
  document.body.append(dialog);

  $('datum-knopf').addEventListener('click', oeffne);
  dialog.querySelector('.kal-zurueck').addEventListener('click', () => blaettere(-1));
  dialog.querySelector('.kal-weiter').addEventListener('click', () => blaettere(1));
  dialog.querySelector('.kal-heute').addEventListener('click', () => waehle(new Date()));
  // Tippen neben den Kalender schließt ihn
  dialog.addEventListener('click', (e) => {
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) schliesse();
  });
  zeigeDatumKnopf();
}
