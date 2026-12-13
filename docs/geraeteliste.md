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

## Nachträglich ergänzt (13.12.2026): Lampe, Kühlschrank, Waschmaschine, Trockner

Diese vier Kategorien stehen nicht in unserer Tabelle. Die Werte sind selbst recherchiert, pro Marke ein typisches aktuelles Gerät, meist aus dem Herstellerdatenblatt oder dem EU-Energielabel.
Diese Geräte laufen nicht mit gleichbleibender Leistung. Deshalb steht in der App die **mittlere Leistung**: Strom pro Durchgang ÷ Laufzeit.

### 💡 Lampe (LED-Birne E27, 806 Lumen = so hell wie eine 60-W-Glühbirne)

| Marke | Wert | in der App | Quelle |
|---|---|---|---|
| Philips | 7 W | 7 W | [Galaxus](https://www.galaxus.de/en/s14/product/philips-led-e27-7-w-806-lm-1-x-e-light-bulbs-17833123) |
| Osram | 7 W | 7 W | [Kaufland](https://www.kaufland.de/product/321949315/) |
| IKEA (Solhetta) | 5 W | 5 W | [IKEA](https://www.ikea.com/de/en/p/solhetta-led-bulb-e27-806-lumen-globe-opal-white-10591511/) |
| Paulmann | 7 W | 7 W | [toom](https://toom.de/p/led-leuchtmittel-e27-7-w-806-lm/10504460) |
| Müller-Licht | 8,5–9 W | 9 W | [dm](https://www.dm.de/p/d/1448876/mueller-licht-led-birne-8-5w-60w-220-240v-e27-806lm) |
| andere Marke | – | 7 W (Durchschnitt) | |

### 🧊 Kühlschrank (Kühl-Gefrierkombination)

Jahresverbrauch ÷ 8.760 Stunden = mittlere Leistung rund um die Uhr. Der Kompressor läuft nicht ständig, deshalb ist der Wert so klein.

| Marke | Gerät | kWh pro Jahr | in der App | Quelle |
|---|---|---|---|---|
| Bosch | KGN39VLCT | 162 | 18 W | [Datenblatt](https://media3.bsh-group.com/Documents/specsheet/de-DE/KGN39VLCT.pdf) |
| Liebherr | CNd 5223 | 201 | 23 W | [Prospekt](https://www.expert.at/expert-at/news/dokumente/2023/Liebherr-ColourLine%20Special%202023_05_Ans.pdf) |
| Samsung | RL38C7B5BB1 | 134 | 15 W | [Samsung](https://www.samsung.com/de/refrigerators/built-in-bottom-mount-freezer/rb7300t-wifi-387l-black-rl38c7b5bb1-eg/) |
| AEG | TC7CS181DS | 173 | 20 W | [AEG](https://www.aeg.de/kitchen/cooling/fridge-freezers/built-in-fridge-freezer/tc7cs181ds/) |
| Beko | B5RCNA406HG | 170 | 19 W | [Datenblatt](https://www.beko.com/content/dam/bekoglobal/at/de/pdf/product/7524820032.pdf) |
| andere Marke | | | 19 W (Durchschnitt) | |

### 🫧 Waschmaschine (Programm Eco 40-60)

Strom pro Wäsche ÷ Programmdauer. Eco heizt wenig und läuft dafür lange, deshalb ist die mittlere Leistung niedrig. Eine normale 40-°C-Wäsche läge grob bei 300–450 W.

| Marke | Gerät | kWh pro Wäsche | Dauer | in der App | Quelle |
|---|---|---|---|---|---|
| Bosch | WGG244A20 | 0,46 | 3:48 h | 120 W | [Datenblatt](https://media3.bosch-home.com/Documents/specsheet/de-LU/WGG244A20.pdf) |
| Miele | WCA032 WPS | 0,45 | 3:26 h | 130 W | [Datenblatt](https://zajadacz.de/documents/AZ_DB_MI_Miele_WCA_032_WPS.pdf) |
| Samsung | WW90T534AAW | 0,44 | 3:48 h | 115 W | [Samsung](https://samsung.com/at/washers-and-dryers/washing-machines/ww5300t-front-loading-eco-bubble-ai-energy-mode-ai-control-9kg-white-ww90t534aawcs2) |
| AEG | LR7GA70490 | 0,39 | 3:48 h | 105 W | [AEG](https://www.aeg.de/laundry/laundry/washing-machines/9-kg-washing-machine/lr7ga70490/) |
| LG | F4WV708P1E | 0,48 | 3:38 h | 130 W | [LG](https://www.lg.com/ch_de/waschmaschine-trockner/waschmaschinen/f4wv708p1e/) |
| andere Marke | | | | 120 W (Durchschnitt) | |

### 🌀 Trockner (Wärmepumpe, Baumwolle schranktrocken, volle Trommel)

| Marke | Gerät | kWh pro Durchgang | Dauer | in der App | Quelle |
|---|---|---|---|---|---|
| Bosch | WQG245D00 | 1,60 | 195 min | 490 W | [Datenblatt](https://media3.bosch-home.com/Documents/specsheet/de-DE/WQG245D00.pdf) |
| Miele | TWD360WP | 1,83 | 170 min | 650 W | [Datenblatt](https://www.zajadacz.de/documents/AZ_DB_MI_Miele_TWD360WP.pdf) |
| Samsung | DV90T5240AW | 1,54 | 220 min | 420 W | [Coolblue](https://www.coolblue.de/produkt/870254/samsung-dv90t5240aw.html) |
| AEG | TR8T70680 | 1,47 | 175 min | 500 W | [Coolblue](https://www.coolblue.de/produkt/911028/aeg-tr8t70680-absolutecare.html) |
| Beko | B5T62243W | 1,44 | 174 min | 500 W | [Datenblatt](https://bilder.baur.de/v1/static/b911dfa206f56578a54d3ea6def94491) |
| andere Marke | | | | 512 W (Durchschnitt) | |

**Nicht ganz sicher belegt:** Liebherr (Wert aus einem Prospekt), Samsung-Kühlschrank (schwarze Variante desselben Modells), Bosch-, Samsung- und AEG-Waschmaschine (Schwestermodelle derselben Serie). Bei der Waschmaschine ist der Strom pro Wäsche der Durchschnitt aus voller und halber Trommel, die Dauer die bei voller Trommel. Die Werte sind deshalb eher etwas zu niedrig.

**Schreibweise angepasst:** „Russel“ → Russell Hobbs, „Greek Vape“ → GeekVape, „LG (Luck Goldstar)“ → LG.

## Unsere Original-Tabelle

<img src="geraeteliste/tabelle-1.png" width="300"> <img src="geraeteliste/tabelle-2.png" width="300"> <img src="geraeteliste/tabelle-3.png" width="300">
