# Eine eigene Seite erstellen

Bisher hast du den Code hier im Buch ausgeführt. Für eine eigene Seite brauchst du einen Texteditor und einen Browser mit Internetverbindung.

1. Erstelle eine Datei mit dem Namen `mietwagen.html`.
2. Kopiere den folgenden Code in die Datei und speichere sie.
3. Öffne die Datei mit einem Doppelklick.

```html
{{#include beispiele/mietwagen.html}}
```

Deine Seite sollte so aussehen wie diese [Beispielseite](beispiele/mietwagen.html).

## Aufbau der Datei

| Teil | Bedeutung |
|---|---|
| `<link …>` | lädt die CSS-Bibliothek *Oat* für das Aussehen |
| `<script type="module" …>` | lädt PyScript |
| `<body …>` … `</body>` | sichtbarer Inhalt der Seite |
| `<script type="mpy">` … `</script>` | dein Python-Code |

Die Zeilen über `<body>` kannst du für jede Seite übernehmen. Nur den Titel musst du anpassen.

## Fehler finden

Auf deiner eigenen Seite werden Fehler nicht direkt angezeigt. Drücke `F12` und öffne den Tab *Konsole*. Dort steht die Fehlermeldung. In der letzten Zeile steht, welcher Fehler aufgetreten ist.
Häufige Fehler werden im [Spickzettel](spickzettel.md) erklärt.

## Aufgabe

Ergänze auf deiner Seite die Prüfung der Eingabe und die Konstanten aus dem Kapitel [Eingaben lesen und prüfen](eingaben.md).
