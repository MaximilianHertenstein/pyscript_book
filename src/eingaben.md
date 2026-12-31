# Eingaben lesen

## Text lesen

Auf der folgenden Webseite kann der Benutzer seinen Namen eingeben und wird dann begrüßt.

```html,demo
<input id="username" placeholder="Dein Name">
<button id="greet">Begrüßen</button>
<p id="greeting"></p>
```

<script type="mpy-editor">
from pyscript import web, when


@when("click", "#greet")
def greet(event) -> None:
    username = web.page["username"]
    greeting = web.page["greeting"]
    greeting.innerText = "Hallo " + username.value + "!"
</script>

Wie im letzten Kapitel holen wir zuerst die Elemente. Mit `value` erhalten wir den Text, der in einem Eingabefeld steht.

## Zahlen lesen

Ein Mietwagen kostet 40 € pro Tag. Der Benutzer gibt die Anzahl der Tage ein und erhält den Preis.

```html,demo
<input id="days" type="number" placeholder="Anzahl Tage">
<button id="calculate">Preis berechnen</button>
<p id="answer"></p>
```

<script type="mpy-editor">
from pyscript import web, when


@when("click", "#calculate")
def calculate(event) -> None:
    days = web.page["days"]
    cost = int(days.value) * 40
    answer = web.page["answer"]
    answer.innerText = "Das kostet " + str(cost) + " €."
</script>

`value` ist immer ein String, auch bei `type="number"`. Zum Rechnen müssen wir ihn mit `int` in eine Zahl umwandeln.
Für die Ausgabe wandeln wir das Ergebnis mit `str` wieder in einen String um.

## Aufgabe 1

Beim Mietwagen soll einmal eine Gebühr von 15 € dazukommen. Ändere den Code oben, sodass bei der Eingabe `3` der Text `Das kostet 135 €.` angezeigt wird.

<details>
<summary>Lösung</summary>

```python
from pyscript import web, when


@when("click", "#calculate")
def calculate(event) -> None:
    days = web.page["days"]
    cost = int(days.value) * 40 + 15
    answer = web.page["answer"]
    answer.innerText = "Das kostet " + str(cost) + " €."
```

</details>

## Aufgabe 2

```html,demo
<input id="width" type="number" placeholder="Breite in m">
<input id="height" type="number" placeholder="Höhe in m">
<button id="show-area">Fläche berechnen</button>
<p id="area"></p>
```

Berechne die Fläche des Rechtecks. Bei der Eingabe von `3` und `4` soll `Die Fläche beträgt 12 m².` angezeigt werden.

<script type="mpy-editor">
from pyscript import web, when
</script>

<details>
<summary>Lösung</summary>

```python
from pyscript import web, when


@when("click", "#show-area")
def show_area(event) -> None:
    width = web.page["width"]
    height = web.page["height"]
    result = int(width.value) * int(height.value)
    area = web.page["area"]
    area.innerText = "Die Fläche beträgt " + str(result) + " m²."
```

</details>
