# 32 – Tacho: Farben immer sichtbar, kein Strich mehr (Wortlaut)

Datum: 12.12.2026

---

## Prompt 95

> * die farben im tacho immer anzeigen, schwächer wenn der pegel darunter liegt.
> * der Strich wo die Wattzahl steht bevor eine angabe getätigt wurde entfernen.
> * direkt umsetzen

### Antwort

Claude hat beides direkt in der App umgesetzt, ohne Demo:

- **Farben immer sichtbar:** Der ganze Farbbogen von blau bis rot ist jetzt immer zu sehen. Wo der Verbrauch noch nicht hinreicht, sind die Farben schwach. Bis zum aktuellen Wert sind sie kräftig. Statt der grauen Spur liegt darunter ein zweiter, durchsichtiger Farbbogen. Er wird als Ganzes durchsichtig gemacht, damit an den Stellen, wo sich die kleinen Stücke überlappen, keine dunkleren Fugen entstehen. Im dunklen Modus ist er etwas kräftiger, damit man ihn gut sieht.
- **Kein Strich:** Vor der ersten Berechnung steht in der Mitte keine Zahl und kein „–“ mehr, nur der Hinweis „Tippe auf ‚berechnen‘“ darunter.

Getestet in hell und dunkel, leer und mit einem Wasserkocher (2.200 W), ohne Fehler.

<img src="../../screenshots/2026-12-12-v0.20-1-tacho-leer-hell.png" width="220"> <img src="../../screenshots/2026-12-12-v0.20-2-tacho-wert-hell.png" width="220">

<img src="../../screenshots/2026-12-12-v0.20-3-tacho-leer-dunkel.png" width="220"> <img src="../../screenshots/2026-12-12-v0.20-4-tacho-wert-dunkel.png" width="220">
