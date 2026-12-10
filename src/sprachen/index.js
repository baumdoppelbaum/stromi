// Alle Sprachen der App.
// code   = interner Name
// name   = so heißt die Sprache in der Sprache selbst (steht in der Auswahl)
// locale = Zahlen-/Datumsformat; ersatz = falls das Gerät dieses Format nicht kennt
// rtl    = wird von rechts nach links geschrieben (Arabisch)

import de from './de.js';
import en from './en.js';
import uk from './uk.js';
import ru from './ru.js';
import zhHant from './zh-Hant.js';
import fil from './fil.js';
import ro from './ro.js';
import la from './la.js';
import mn from './mn.js';
import fr from './fr.js';
import mg from './mg.js';
import tr from './tr.js';
import ar from './ar.js';
import bs from './bs.js';
import hr from './hr.js';
import sv from './sv.js';

export const SPRACHEN = [
  { code: 'de', name: 'Deutsch', locale: 'de-DE', texte: de },
  { code: 'en', name: 'English', locale: 'en-GB', texte: en },
  { code: 'uk', name: 'Українська', locale: 'uk-UA', texte: uk },
  { code: 'ru', name: 'Русский', locale: 'ru-RU', texte: ru },
  { code: 'zh-Hant', name: '繁體中文', locale: 'zh-TW', texte: zhHant },
  { code: 'fil', name: 'Filipino', locale: 'fil-PH', ersatz: 'en-PH', texte: fil },
  { code: 'ro', name: 'Română', locale: 'ro-RO', texte: ro },
  { code: 'la', name: 'Latina', locale: 'la', ersatz: 'it-IT', texte: la },
  { code: 'mn', name: 'Монгол', locale: 'mn-MN', ersatz: 'ru-RU', texte: mn },
  { code: 'fr', name: 'Français', locale: 'fr-FR', texte: fr },
  { code: 'mg', name: 'Malagasy', locale: 'mg-MG', ersatz: 'fr-FR', texte: mg },
  { code: 'tr', name: 'Türkçe', locale: 'tr-TR', texte: tr },
  { code: 'ar', name: 'العربية', locale: 'ar', rtl: true, texte: ar },
  { code: 'bs', name: 'Bosanski', locale: 'bs-BA', ersatz: 'hr-HR', texte: bs },
  { code: 'hr', name: 'Hrvatski', locale: 'hr-HR', texte: hr },
  { code: 'sv', name: 'Svenska', locale: 'sv-SE', texte: sv },
];
