// Liste der Geräte, die man in der App auswählen kann.
// watt = Leistung des Geräts in Watt (W), während es läuft.
//
// ACHTUNG: Das sind Platzhalter-Geräte (Dummy-Werte).
// Hier kommt später unsere echte Geräteliste aus der Word-Datei rein.

export const GERAETE = [
  { id: 'fernseher', name: 'Fernseher', icon: '📺', watt: 100 },
  { id: 'laptop', name: 'Laptop', icon: '💻', watt: 60 },
  { id: 'wasserkocher', name: 'Wasserkocher', icon: '🫖', watt: 2000 },
  { id: 'foehn', name: 'Föhn', icon: '💨', watt: 1800 },
  { id: 'spielkonsole', name: 'Spielkonsole', icon: '🎮', watt: 150 },
  { id: 'handy', name: 'Handy laden', icon: '📱', watt: 10 },
  { id: 'lampe', name: 'Lampe (LED)', icon: '💡', watt: 8 },
  { id: 'mikrowelle', name: 'Mikrowelle', icon: '🍲', watt: 800 },
];
