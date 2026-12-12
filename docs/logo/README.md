# Stromi-Logo

- `stromi-logo-original.webp` – das ausgewählte Logo (1254 × 1254).
- Alle App-Symbole in `public/icons/` stammen unverändert aus dem Logo-Exportpaket (Schritt 34).

## Welche Datei wofür

| Datei in `public/icons/` | Größe | Wofür |
|---|---|---|
| `apple-touch-icon.png` | 180 × 180 | iPhone-Home-Bildschirm (iOS rundet selbst ab, deshalb randlos und ohne Transparenz) |
| `apple-touch-icon-152.png` | 152 × 152 | iPad |
| `apple-touch-icon-167.png` | 167 × 167 | iPad Pro |
| `favicon.ico` | 16/32/48/64 | Browser-Tab (ältere Browser) |
| `icon-32.png` | 32 × 32 | Browser-Tab |
| `icon-192.png`, `icon-512.png` | 192, 512 | normales App-Symbol (Android, Desktop) |
| `maskable-192.png`, `maskable-512.png` | 192, 512 | Android-Symbole in Kreis-, Tropfen- oder anderer Form (Logo im sicheren Bereich) |
| `monochrome-1024.png` | 1024 × 1024 | einfarbige Form für Androids „Themed Icons“ (Android färbt sie selbst) |

## Was aus dem Paket nicht verwendet wird

Stromi ist eine Web-App (Vite + PWA) ohne eigenes Xcode- oder Android-Studio-Projekt. Die Ordner für native Apps
(`apple/…/Assets.xcassets`, `android/app/src/main/res`, Expo/Flutter, watchOS, macOS) und die Store-Bilder
haben deshalb keinen Platz im Projekt. Sie werden erst gebraucht, falls Stromi einmal als native App gebaut wird.

Auch die dunkle und getönte Variante für iOS (`apple/optional-appearances`) kann eine Web-App nicht mitgeben:
Bei Web-Apps auf dem Home-Bildschirm tönt das iPhone das Symbol selbst um.
