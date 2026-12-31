# Aufgaben

Die Webseiten sind schon fertig. Den Python-Code dazu schreibst du selbst.
Wenn du eine der Funktionen schon in den Aufgaben zur bedingten Ausführung geschrieben hast, kannst du sie wiederverwenden.

## 1. Hula-Hoop

*Vergleich, Verzweigung*

```html,demo
<input id="turns" type="number" placeholder="Umdrehungen">
<button id="check">Auswerten</button>
<p id="feedback"></p>
```

Ab 10 Umdrehungen soll `Super, jetzt kommen die Tricks!` angezeigt werden, sonst `Weiter so, du schaffst das!`.

<script type="mpy-editor">
from pyscript import web, when
</script>

<details>
<summary>Lösung</summary>

```python
from pyscript import web, when


@when("click", "#check")
def show_feedback(event) -> None:
    turns = int(web.page["turns"].value)
    web.page["feedback"].innerText = hoop_count(turns)


def hoop_count(turns: int) -> str:
    if turns >= 10:
        return "Super, jetzt kommen die Tricks!"
    return "Weiter so, du schaffst das!"
```

</details>

## 2. Einmaleins

*Schleife, Akkumulator-Pattern*

```html,demo
<input id="factor" type="number" value="7">
<button id="show-table">Einmaleins anzeigen</button>
<table id="times-table"></table>
```

Das Einmaleins der eingegebenen Zahl soll als Tabelle mit 10 Zeilen angezeigt werden. Bei der Eingabe `7` steht in der ersten Zeile `1 · 7` und `7`, in der letzten Zeile `10 · 7` und `70`.

<details>
<summary>Tipp</summary>

Der HTML-Code der ersten Zeile ist `<tr><td>1 · 7</td><td>7</td></tr>`. Erzeuge die Zeilen wie im Kapitel [Schleifen auf Webseiten](schleifen.md).

</details>

<script type="mpy-editor">
from pyscript import web, when
</script>

<details>
<summary>Lösung</summary>

```python
from pyscript import web, when


@when("click", "#show-table")
def show_table(event) -> None:
    factor = int(web.page["factor"].value)
    web.page["times-table"].innerHTML = render_rows(factor)


def render_rows(factor: int) -> str:
    rows = ""
    for i in range(1, 11):
        rows = rows + render_row(i, factor)
    return rows


def render_row(i: int, factor: int) -> str:
    task = str(i) + " · " + str(factor)
    result = str(i * factor)
    return "<tr><td>" + task + "</td><td>" + result + "</td></tr>"
```

</details>

## 3. Kinokarten

*Verzweigungen, Konstanten, Plausibilitätsprüfung*

```html,demo
<input id="tickets" type="number" placeholder="Anzahl Karten">
<button id="buy">Kaufen</button>
<p id="message"></p>
```

Eine Karte kostet 9 €. Es können höchstens 10 Karten gekauft werden.
Zeige den Gesamtpreis an. Wenn die Eingabe leer, zu klein oder zu groß ist, soll stattdessen eine passende Meldung angezeigt werden.
Lege für den Preis und die Höchstzahl Konstanten an.

<script type="mpy-editor">
from pyscript import web, when
</script>

<details>
<summary>Lösung</summary>

```python
from pyscript import web, when

TICKET_PRICE = 9
MAX_TICKETS = 10


@when("click", "#buy")
def buy(event) -> None:
    text = web.page["tickets"].value
    web.page["message"].innerText = get_message(text)


def get_message(text: str) -> str:
    if text == "":
        return "Bitte gib eine Anzahl ein."
    tickets = int(text)
    if tickets < 1:
        return "Du musst mindestens 1 Karte kaufen."
    if tickets > MAX_TICKETS:
        return "Du kannst höchstens " + str(MAX_TICKETS) + " Karten kaufen."
    return "Das kostet " + str(tickets * TICKET_PRICE) + " €."
```

</details>

## 4. Notenrechner

*Mehrere Eingaben, Rechnung, Verzweigungen*

```html,demo
<input id="s1" type="number" placeholder="1. Arbeit">
<input id="s2" type="number" placeholder="2. Arbeit">
<input id="s3" type="number" placeholder="3. Arbeit">
<button id="grade-button">Note berechnen</button>
<p id="grade"></p>
```

In jeder Arbeit können bis zu 100 Punkte erreicht werden. Berechne den Durchschnitt der drei Arbeiten und zeige die Note an.

| Durchschnitt | Note |
|---|---|
| ab 90 | A |
| ab 80 | B |
| ab 70 | C |
| ab 60 | D |
| unter 60 | F |

<script type="mpy-editor">
from pyscript import web, when
</script>

<details>
<summary>Lösung</summary>

```python
from pyscript import web, when


@when("click", "#grade-button")
def show_grade(event) -> None:
    s1 = int(web.page["s1"].value)
    s2 = int(web.page["s2"].value)
    s3 = int(web.page["s3"].value)
    web.page["grade"].innerText = "Deine Note: " + get_grade(s1, s2, s3)


def get_grade(s1: int, s2: int, s3: int) -> str:
    average = (s1 + s2 + s3) / 3
    if average >= 90:
        return "A"
    if average >= 80:
        return "B"
    if average >= 70:
        return "C"
    if average >= 60:
        return "D"
    return "F"
```

</details>

## 5. Taschenrechner

*Auswahlliste, Rechnungen, Verzweigungen*

```html,demo
<input id="a" type="number">
<select id="operator">
  <option>+</option>
  <option>-</option>
  <option>*</option>
  <option>/</option>
</select>
<input id="b" type="number">
<button id="compute">=</button>
<p id="result"></p>
```

Die beiden Zahlen sollen mit dem ausgewählten Rechenzeichen verrechnet werden. Mit `value` erhältst du auch bei einer Auswahlliste den ausgewählten Text.
Wenn durch 0 geteilt wird, soll eine Meldung angezeigt werden.

<script type="mpy-editor">
from pyscript import web, when
</script>

<details>
<summary>Lösung</summary>

```python
from pyscript import web, when


@when("click", "#compute")
def compute(event) -> None:
    a = int(web.page["a"].value)
    b = int(web.page["b"].value)
    operator = web.page["operator"].value
    web.page["result"].innerText = get_result(operator, a, b)


def get_result(operator: str, a: int, b: int) -> str:
    if operator == "/" and b == 0:
        return "Durch 0 kann nicht geteilt werden."
    return "Ergebnis: " + str(basic_op(operator, a, b))


def basic_op(operator: str, a: int, b: int) -> float:
    if operator == "+":
        return a + b
    if operator == "-":
        return a - b
    if operator == "*":
        return a * b
    return a / b
```

</details>

## 6. Schere, Stein, Papier

*Vergleiche mit Strings, Verzweigungen*

```html,demo
<select id="p1">
  <option>Schere</option>
  <option>Stein</option>
  <option>Papier</option>
</select>
<select id="p2">
  <option>Schere</option>
  <option>Stein</option>
  <option>Papier</option>
</select>
<button id="play">Spielen</button>
<p id="winner"></p>
```

In der linken Auswahlliste wählt Spieler 1, in der rechten Spieler 2. Angezeigt wird `Unentschieden!`, `Spieler 1 gewinnt!` oder `Spieler 2 gewinnt!`.

<script type="mpy-editor">
from pyscript import web, when
</script>

<details>
<summary>Lösung</summary>

```python
from pyscript import web, when


@when("click", "#play")
def play(event) -> None:
    p1 = web.page["p1"].value
    p2 = web.page["p2"].value
    web.page["winner"].innerText = rps(p1, p2)


def rps(p1: str, p2: str) -> str:
    if p1 == p2:
        return "Unentschieden!"
    if beats(p1, p2):
        return "Spieler 1 gewinnt!"
    return "Spieler 2 gewinnt!"


def beats(p1: str, p2: str) -> bool:
    if p1 == "Schere":
        return p2 == "Papier"
    if p1 == "Stein":
        return p2 == "Schere"
    return p2 == "Stein"
```

</details>

## 7. Eigene Seite

Suche dir eine Funktion aus, die du im Python-Unterricht geschrieben hast. Erstelle dafür eine [eigene Seite](eigene-seite.md) und prüfe auch, ob die Eingaben sinnvoll sind.
