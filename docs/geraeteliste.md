# Geräteliste – woher die Watt-Zahlen kommen

**Quelle:** unsere eigene Recherche-Tabelle (siehe Bilder unten).
Die Werte stehen im Code in [`src/geraete.js`](../src/geraete.js).

**Regeln beim Übernehmen**
- „ca. 79 W“ → 79 W übernommen
- Bereiche (z. B. 5–10 W) → Mittelwert, gerundet
- **Ausnahme Handy:** In der Tabelle steht die *maximale* Ladeleistung. Die erreicht ein Handy nur in den ersten
  Minuten, danach lädt es viel langsamer. Wir nehmen deshalb einen realistischen Durchschnittswert beim Laden.
- **Mikrowelle:** Wir nehmen die Leistung aus der Steckdose (Spalte „Watt“), nicht die Garleistung (dritte Spalte).
  Die Garleistung ist das, was als Wärme im Essen ankommt – der Rest geht als Verlust verloren.
- **„andere Marke“** = Durchschnitt aller Marken der Kategorie, für Geräte, die nicht in der Liste stehen.

## 📺 Fernseher (ca. 55 Zoll)

| Marke | Tabelle | in der App |
|---|---|---|
| Samsung | ca. 79 W | 79 W |
| LG | ca. 64 W | 64 W |
| Sony | ca. 74 W | 74 W |
| Philips | ca. 57 W | 57 W |
| TCL | ca. 66 W | 66 W |
| andere Marke | – | 68 W (Durchschnitt) |

## 📱 Handy laden

| Marke | Tabelle (max. Ladeleistung) | Mittelwert | in der App (realistisch) |
|---|---|---|---|
| Samsung | 25–45 W | 35 W | 20 W |
| Apple (iPhone) | 20–30 W | 25 W | 15 W |
| Xiaomi | 33–120 W | 77 W | 30 W |
| Huawei | 40–100 W | 70 W | 30 W |
| OnePlus | 80–100 W | 90 W | 35 W |
| andere Marke | – | – | 26 W (Durchschnitt) |

## 🍲 Mikrowelle

| Marke | Tabelle (Watt) | Garleistung | in der App |
|---|---|---|---|
| Samsung | ca. 1.200 W | 800 W | 1.200 W |
| Bosch | ca. 1.250 W | 800 W | 1.250 W |
| Siemens | ca. 1.450 W | 900 W | 1.450 W |
| LG | ca. 1.500 W | 1.000 W | 1.500 W |
| Panasonic | ca. 1.500 W | 1.000 W | 1.500 W |
| andere Marke | – | – | 1.380 W (Durchschnitt) |

## 🫖 Wasserkocher

| Marke | Tabelle | in der App |
|---|---|---|
| Philips | 2.200 W | 2.200 W |
| Bosch | 2.400 W | 2.400 W |
| Siemens | 2.400 W | 2.400 W |
| WMF | 2.400 W | 2.400 W |
| Russell Hobbs | 2.400 W | 2.400 W |
| andere Marke | – | 2.360 W (Durchschnitt) |

## 🧹 Staubsauger

| Marke | Tabelle | in der App |
|---|---|---|
| Bosch | 700 W | 700 W |
| Siemens | 750 W | 750 W |
| Miele | 890 W | 890 W |
| Philips | 900 W | 900 W |
| Rowenta | 750 W | 750 W |
| andere Marke | – | 798 W (Durchschnitt) |

## 💨 Vape laden

| Marke | Tabelle | in der App |
|---|---|---|
| Elf Bar | ca. 5 W | 5 W |
| Lost Mary | ca. 5 W | 5 W |
| Vuse | ca. 5 W | 5 W |
| Vaporesso | ca. 5–10 W | 8 W (Mittelwert 7,5 W, aufgerundet) |
| GeekVape | ca. 5–18 W | 12 W (Mittelwert 11,5 W, aufgerundet) |
| andere Marke | – | 7 W (Durchschnitt) |

## 🍟 Airfryer

| Marke | Tabelle | in der App |
|---|---|---|
| Philips | ca. 2.000 W | 2.000 W |
| Ninja | ca. 2.400 W | 2.400 W |
| Tefal | ca. 1.700 W | 1.700 W |
| Cosori | ca. 1.700 W | 1.700 W |
| Xiaomi | ca. 1.500 W | 1.500 W |
| andere Marke | – | 1.860 W (Durchschnitt) |

**Schreibweise angepasst:** „Russel“ → Russell Hobbs, „Greek Vape“ → GeekVape, „LG (Luck Goldstar)“ → LG.

## Unsere Original-Tabelle

<img src="geraeteliste/tabelle-1.png" width="300"> <img src="geraeteliste/tabelle-2.png" width="300"> <img src="geraeteliste/tabelle-3.png" width="300">
