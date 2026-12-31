# Eine eigene Seite erstellen

Für eine eigene Seite brauchst du einen Texteditor und einen Browser mit Internetverbindung.
Der Python-Code kann direkt in der HTML-Datei oder in einer eigenen Datei stehen.

## Python-Code in der HTML-Datei

1. Erstelle eine Datei mit dem Namen `mietwagen.html`.
2. Kopiere den folgenden Code in die Datei und speichere sie.
3. Öffne die Datei mit einem Doppelklick.

```html
{{#include beispiele/mietwagen.html}}
```

Deine Seite sollte so aussehen wie diese [Beispielseite](beispiele/mietwagen.html).

| Teil | Bedeutung |
|---|---|
| `<link …>` | lädt die CSS-Bibliothek *Oat* für das Aussehen |
| `<script type="module" …>` | lädt PyScript |
| `<body …>` … `</body>` | sichtbarer Inhalt der Seite |
| `<script type="mpy">` … `</script>` | dein Python-Code |

Die Zeilen über `<body>` kannst du für jede Seite übernehmen. Nur den Titel musst du anpassen.

## Python-Code in einer eigenen Datei

1. Erstelle im selben Ordner eine Datei mit dem Namen `mietwagen.py`.
2. Verschiebe den Python-Code aus der HTML-Datei in diese Datei.
3. Ersetze in der HTML-Datei `<script type="mpy">` und `</script>` durch die folgende Zeile.

```html
<script type="mpy" src="mietwagen.py"></script>
```

Mit dem Attribut `src` wird angegeben, welche Datei geladen werden soll. Bei längeren Programmen ist diese Aufteilung übersichtlicher.

Mit einem Doppelklick funktioniert die Seite jetzt nicht mehr, weil der Browser die Python-Datei dann nicht laden darf. Starte deshalb im Terminal in diesem Ordner einen Server:

```
python -m http.server
```

Die Seite ist dann unter `http://localhost:8000/mietwagen.html` erreichbar.

## Fehler finden

Auf deiner eigenen Seite werden Fehler nicht direkt angezeigt. Drücke `F12` und öffne den Tab *Konsole*. In der letzten Zeile der Fehlermeldung steht, welcher Fehler aufgetreten ist.
Häufige Fehler werden im [Spickzettel](spickzettel.md) erklärt.

## Aufgabe

Erstelle eine eigene Seite, die die Fläche eines Rechtecks berechnet. Den Code dafür kennst du aus dem Kapitel [Eingaben lesen](eingaben.md).
