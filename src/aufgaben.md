# Aufgaben

Die Webseiten für diese Aufgaben sind schon fertig. Den Python-Code dazu schreibst du selbst.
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
    turns = web.page["turns"]
    feedback = web.page["feedback"]
    feedback.innerText = hoop_count(int(turns.value))


def hoop_count(turns: int) -> str:
    if turns >= 10:
        return "Super, jetzt kommen die Tricks!"
    return "Weiter so, du schaffst das!"
```

</details>

## 2. Mietwagen mit Rabatt

*Vergleiche, Verzweigungen*

```html,demo
<input id="days" type="number" placeholder="Anzahl Tage">
<button id="calculate">Preis berechnen</button>
<p id="answer"></p>
```

Ein Mietwagen kostet 40 € pro Tag. Ab 3 Tagen gibt es insgesamt 20 € Rabatt, ab 7 Tagen 50 €.

<script type="mpy-editor">
from pyscript import web, when
</script>

<details>
<summary>Lösung</summary>

```python
from pyscript import web, when


@when("click", "#calculate")
def calculate(event) -> None:
    days = web.page["days"]
    cost = rental_car_cost(int(days.value))
    answer = web.page["answer"]
    answer.innerText = "Das kostet " + str(cost) + " €."


def rental_car_cost(days: int) -> int:
    if days >= 7:
        return days * 40 - 50
    if days >= 3:
        return days * 40 - 20
    return days * 40
```

</details>

## 3. Einmaleins

*Schleife, Akkumulator-Pattern*

```html,demo
<input id="factor" type="number" value="7">
<button id="show-table">Einmaleins anzeigen</button>
<table id="times-table"></table>
```

Das Einmaleins der eingegebenen Zahl soll als Tabelle mit 10 Zeilen angezeigt werden. Bei der Eingabe `7` steht in der ersten Zeile `1 · 7` und `7`, in der letzten Zeile `10 · 7` und `70`.

<details>
<summary>Tipp</summary>

Der HTML-Code der ersten Zeile ist `<tr><td>1 · 7</td><td>7</td></tr>`.
Beginne mit einem leeren String und hänge in jedem Schleifendurchlauf eine Zeile an. Weise das Ergebnis erst nach der Schleife `innerHTML` zu.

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
    factor = web.page["factor"]
    times_table = web.page["times-table"]
    times_table.innerHTML = render_rows(int(factor.value))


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

## 4. Kinokarten

*Verzweigungen, Plausibilitätsprüfung*

```html,demo
<input id="tickets" type="number" placeholder="Anzahl Karten">
<button id="buy">Kaufen</button>
<p id="message"></p>
```

Eine Karte kostet 9 €. Es können höchstens 10 Karten gekauft werden.
Zeige den Gesamtpreis an. Wenn die Eingabe leer, zu klein oder zu groß ist, soll stattdessen eine passende Meldung angezeigt werden. Eine solche Prüfung nennt man *Plausibilitätsprüfung*.

<details>
<summary>Tipp</summary>

Prüfe zuerst, ob die Eingabe ein leerer String ist. Erst danach kannst du sie mit `int` umwandeln.

</details>

<script type="mpy-editor">
from pyscript import web, when
</script>

<details>
<summary>Lösung</summary>

```python
from pyscript import web, when


@when("click", "#buy")
def buy(event) -> None:
    tickets = web.page["tickets"]
    message = web.page["message"]
    message.innerText = get_message(tickets.value)


def get_message(text: str) -> str:
    if text == "":
        return "Bitte gib eine Anzahl ein."
    tickets = int(text)
    if tickets < 1:
        return "Du musst mindestens 1 Karte kaufen."
    if tickets > 10:
        return "Du kannst höchstens 10 Karten kaufen."
    return "Das kostet " + str(tickets * 9) + " €."
```

</details>

## 5. Notenrechner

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
    s1 = web.page["s1"]
    s2 = web.page["s2"]
    s3 = web.page["s3"]
    grade = web.page["grade"]
    grade.innerText = "Deine Note: " + get_grade(int(s1.value), int(s2.value), int(s3.value))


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

## 6. Taschenrechner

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
    a = web.page["a"]
    b = web.page["b"]
    operator = web.page["operator"]
    result = web.page["result"]
    result.innerText = get_result(operator.value, int(a.value), int(b.value))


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

## 7. Schere, Stein, Papier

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
    p1 = web.page["p1"]
    p2 = web.page["p2"]
    winner = web.page["winner"]
    winner.innerText = rps(p1.value, p2.value)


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

## 8. Einkaufsliste

*Liste, Schleife, Akkumulator-Pattern*

```html,demo
<input id="product" placeholder="Produkt">
<button id="add-product">Hinzufügen</button>
<ul id="shopping-list"></ul>
```

Bei jedem Klick soll das eingegebene Produkt zur Einkaufsliste hinzugefügt werden. Wenn das Eingabefeld leer ist, soll nichts hinzugefügt werden.

<script type="mpy-editor">
from pyscript import web, when
</script>

<details>
<summary>Tipp</summary>

Lege die Liste wie im Kapitel [Werte zwischen Klicks speichern](listen.md) außerhalb der Funktion an.
Jedes Produkt steht in einem `<li>`-Element, z. B. `<li>Brot</li>`. Erzeuge nach jedem Klick den HTML-Code für alle Produkte neu.

</details>

<details>
<summary>Lösung</summary>

```python
from pyscript import web, when

products = []


@when("click", "#add-product")
def add_product(event) -> None:
    product = web.page["product"]
    if product.value != "":
        products.append(product.value)
    shopping_list = web.page["shopping-list"]
    shopping_list.innerHTML = render_products(products)


def render_products(products: list[str]) -> str:
    items = ""
    for product in products:
        items = items + "<li>" + product + "</li>"
    return items
```

</details>

## 9. Eigene Seite

Suche dir eine Funktion aus, die du im Python-Unterricht geschrieben hast. Erstelle dafür eine [eigene Seite](eigene-seite.md) und prüfe auch, ob die Eingaben sinnvoll sind.
