# Dynamische Webseiten mit PyScript

Ein mdBook über clientseitige Skripte mit Python: Klicks, Eingaben, Konstanten, Verzweigungen und Schleifen auf Webseiten. Python-Grundlagen werden vorausgesetzt.

**📖 Zum Buch:** https://maximilianhertenstein.github.io/pyscript_book/

Zum Bauen genügt mdBook 0.5.4: `mdbook build` oder `mdbook serve`.

## Interaktive Elemente

| Schreibweise | Verhalten |
| --- | --- |
| Codeblock `html,demo` | zeigt den HTML-Code und darunter die Webseite an (`buch.js`) |
| `<script type="mpy-editor">` | editierbarer Python-Block von PyScript, läuft mit MicroPython |

- Ein Python-Block gehört zur letzten `demo` über ihm. Beim Start wird diese Webseite erneuert, damit der Code vom letzten Start nicht mehr auf Klicks reagiert. Unter eine `demo` gehört deshalb nur ein Python-Block.
- Jede ID darf auf einer Seite nur einmal vorkommen.
- `src/mini-coi.js` setzt die HTTP-Header, die PyScript auf GitHub Pages braucht. Bilder von anderen Webseiten werden dadurch oft blockiert und sollten in `src` liegen.
- Die PyScript-Version steht in `theme/head.hbs` und in `src/beispiele/mietwagen.html`.

## Test

`mdbook build && node tests/browser.mjs` führt die Beispiele und Musterlösungen in Firefox aus (Node ab Version 22). Auf GitHub läuft der Test bei jedem Push, getrennt von der Veröffentlichung.
