// Unsere Geräteliste – aus unserer Recherche-Tabelle (siehe docs/geraeteliste.md).
// watt = Leistung des Geräts in Watt (W), während es läuft.
// Der Kategoriename steht in den Sprachdateien unter 'kategorie.<id>'.
// "andere Marke" = Durchschnitt der Marken in der Kategorie (für Geräte, die nicht in der Liste stehen).

export const KATEGORIEN = [
  {
    id: 'fernseher',
    icon: '📺',
    marken: { Samsung: 79, LG: 64, Sony: 74, Philips: 57, TCL: 66 },
  },
  {
    // Werte = realistischer Durchschnitt beim Laden (nicht die maximale Ladeleistung)
    id: 'handy',
    icon: '📱',
    marken: { Samsung: 20, 'Apple (iPhone)': 15, Xiaomi: 30, Huawei: 30, OnePlus: 35 },
  },
  {
    // Werte = Leistungsaufnahme aus der Steckdose (nicht die Garleistung)
    id: 'mikrowelle',
    icon: '🍲',
    marken: { Samsung: 1200, Bosch: 1250, Siemens: 1450, LG: 1500, Panasonic: 1500 },
  },
  {
    id: 'wasserkocher',
    icon: '🫖',
    marken: { Philips: 2200, Bosch: 2400, Siemens: 2400, WMF: 2400, 'Russell Hobbs': 2400 },
  },
  {
    id: 'staubsauger',
    icon: '🧹',
    marken: { Bosch: 700, Siemens: 750, Miele: 890, Philips: 900, Rowenta: 750 },
  },
  {
    id: 'vape',
    icon: '💨',
    marken: { 'Elf Bar': 5, 'Lost Mary': 5, Vuse: 5, Vaporesso: 8, GeekVape: 12 },
  },
  {
    id: 'airfryer',
    icon: '🍟',
    marken: { Philips: 2000, Ninja: 2400, Tefal: 1700, Cosori: 1700, Xiaomi: 1500 },
  },
  {
    // LED-Birne E27 mit 806 Lumen (so hell wie eine alte 60-W-Glühbirne)
    id: 'lampe',
    icon: '💡',
    marken: { Philips: 7, Osram: 7, IKEA: 5, Paulmann: 7, 'Müller-Licht': 9 },
  },
  {
    // Kühl-Gefrierkombination: Jahresverbrauch ÷ 8.760 h = mittlere Leistung rund um die Uhr
    // (der Kompressor läuft nicht ständig, deshalb der Durchschnitt)
    id: 'kuehlschrank',
    icon: '🧊',
    marken: { Bosch: 18, Liebherr: 23, Samsung: 15, AEG: 20, Beko: 19 },
  },
  {
    // Programm Eco 40-60: Strom pro Wäsche ÷ Programmdauer (heizt wenig, läuft dafür lange)
    id: 'waschmaschine',
    icon: '🫧',
    marken: { Bosch: 120, Miele: 130, Samsung: 115, AEG: 105, LG: 130 },
  },
  {
    // Wärmepumpentrockner, Baumwolle schranktrocken, volle Trommel: Strom pro Durchgang ÷ Dauer
    id: 'trockner',
    icon: '🌀',
    marken: { Bosch: 490, Miele: 650, Samsung: 420, AEG: 500, Beko: 500 },
  },
];

/** Macht aus "Russell Hobbs" eine ID wie "russell-hobbs". */
function zuId(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** Flache Liste aller eingebauten Geräte: eine Zeile pro Marke + "andere Marke" je Kategorie. */
export const GERAETE = KATEGORIEN.flatMap((k) => {
  const werte = Object.values(k.marken);
  const durchschnitt = Math.round(werte.reduce((a, b) => a + b, 0) / werte.length);
  return [
    ...Object.entries(k.marken).map(([marke, watt]) => ({
      id: `${k.id}-${zuId(marke)}`,
      kategorie: k.id,
      marke,
      icon: k.icon,
      watt,
    })),
    { id: `${k.id}-andere`, kategorie: k.id, marke: null, icon: k.icon, watt: durchschnitt },
  ];
});
