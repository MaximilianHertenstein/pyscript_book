# Was ist PyScript?

## Auszeichnungssprachen und Programmiersprachen

HTML ist eine *Auszeichnungssprache*. Mit HTML wird festgelegt, welche Elemente auf einer Webseite stehen, z. B. Überschriften, Absätze oder Buttons.
HTML kann aber nicht rechnen und keine Entscheidungen treffen. Dafür brauchen wir eine *Programmiersprache*.

Browser können normalerweise nur Programme ausführen, die in JavaScript geschrieben sind. Mit *PyScript* können wir dafür auch Python verwenden.

## Lokale Ausführung

Wenn wir eine Webseite aufrufen, schickt der Server das HTML-Dokument an den Browser. Darin steht auch unser Python-Code.
Der Browser führt den Code dann auf dem Gerät des Benutzers aus. Das nennt man *lokale* oder *clientseitige* Ausführung. Eine Sprache, die so verwendet wird, heißt *clientseitige Skriptsprache*.

![Der Browser schickt eine Anfrage an den Server und erhält das HTML-Dokument mit dem Python-Code. Danach laufen Klick und Ausgabe nur zwischen Webseite und Python-Code im Browser auf dem Gerät des Benutzers ab.](diagramme/lokale_ausfuehrung.svg)

Das hat folgende Auswirkungen:

- Die Seite kann sofort reagieren, weil keine Anfrage an den Server geschickt werden muss.
- Jeder Benutzer kann den Code lesen. Deshalb dürfen darin keine Passwörter stehen.
- Wenn die Seite neu geladen wird, sind die Werte aller Variablen weg.

## Anwendungen

Clientseitige Skripte werden z. B. für Preisrechner, kleine Spiele und die Prüfung von Eingaben verwendet.
Wenn Daten dauerhaft gespeichert oder anderen Benutzern angezeigt werden sollen, wird zusätzlich ein Server benötigt.

## Python-Code ausführen

Den Code in diesem Buch kannst du ändern und ausführen. Klicke dafür auf den Button ▶ oder drücke `Strg` + `Enter`.

<script type="mpy-editor">
name = "Ada"
print("Hallo " + name + "!")
</script>

## Was du schon kannst

Variablen, Rechnungen, Vergleiche, `if` und Schleifen funktionieren mit PyScript so, wie du es aus Python kennst.
Das brauchst du für die [Aufgaben](aufgaben.md).

Wenn du unsicher bist, kannst du im Python-Buch nachlesen:

- [Booleans](https://maximilianhertenstein.github.io/python_book/booleans/booleans.html)
- [Bedingte Ausführung](https://maximilianhertenstein.github.io/python_book/bedingte_ausführung/bedingte_ausführung.html)
- [For-Schleifen](https://maximilianhertenstein.github.io/python_book/for_schleifen/for_schleifen.html)

## Teste dich

<details>
<summary>Warum kann eine Webseite nur mit HTML keinen Preis berechnen?</summary>

HTML ist eine Auszeichnungssprache. Damit wird nur festgelegt, welche Elemente auf der Seite stehen. Zum Rechnen wird eine Programmiersprache benötigt.

</details>

<details>
<summary>Eine Seite mit einem Preisrechner ist vollständig geladen. Dann wird die Internetverbindung getrennt. Funktioniert der Rechner noch?</summary>

Ja. Der Code ist schon auf dem Gerät und wird dort ausgeführt.

</details>

<details>
<summary>In einem Skript steht <code>if password == "geheim":</code>. Warum ist die Seite damit nicht geschützt?</summary>

Der Code wird an den Browser geschickt. Jeder Benutzer kann ihn und damit auch das Passwort lesen. Passwörter müssen auf dem Server geprüft werden.

</details>
