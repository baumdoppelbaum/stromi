// Liste der eingebauten Geräte.
// watt = Leistung des Geräts in Watt (W), während es läuft.
// Der Name steht in den Sprachdateien unter 'name.<id>' (z. B. 'name.fernseher').
//
// ACHTUNG: Das sind Platzhalter-Geräte (Dummy-Werte).
// Hier kommt später unsere echte Geräteliste aus der Word-Datei rein.

export const GERAETE = [
  { id: 'fernseher', icon: '📺', watt: 100 },
  { id: 'laptop', icon: '💻', watt: 60 },
  { id: 'wasserkocher', icon: '🫖', watt: 2000 },
  { id: 'foehn', icon: '💨', watt: 1800 },
  { id: 'spielkonsole', icon: '🎮', watt: 150 },
  { id: 'handy', icon: '📱', watt: 10 },
  { id: 'lampe', icon: '💡', watt: 8 },
  { id: 'mikrowelle', icon: '🍲', watt: 800 },
];
