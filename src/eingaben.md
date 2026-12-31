# Eingaben lesen und prüfen

## Vom Skript zur Webseite

Mit dem folgenden Skript kann berechnet werden, was ein Mietwagen kostet. Ab 3 Tagen gibt es 20 € Rabatt, ab 7 Tagen 50 €.

```python
def rental_car_cost(days: int) -> int:
    if days >= 7:
        return days * 40 - 50
    if days >= 3:
        return days * 40 - 20
    return days * 40


days = int(input("Anzahl Tage: "))
print("Das kostet " + str(rental_car_cost(days)) + " €.")
```

Für eine Webseite können wir die Funktion `rental_car_cost` unverändert übernehmen. Nur die Eingabe und die Ausgabe müssen wir anpassen.

| Im Skript | Auf der Webseite |
|---|---|
| `input()` | `web.page["days"].value` |
| `print("Hallo")` | `web.page["answer"].innerText = "Hallo"` |
| Das Skript wird einmal von oben nach unten ausgeführt. | Die Funktion unter `@when` wird bei jedem Klick aufgerufen. |

## Eingaben lesen

```html,demo
<input id="days" type="number" placeholder="Anzahl Tage">
<button id="calculate">Preis berechnen</button>
<p id="answer"></p>
```

<script type="mpy-editor">
from pyscript import web, when


@when("click", "#calculate")
def calculate(event) -> None:
    days = int(web.page["days"].value)
    cost = rental_car_cost(days)
    web.page["answer"].innerText = "Das kostet " + str(cost) + " €."


def rental_car_cost(days: int) -> int:
    if days >= 7:
        return days * 40 - 50
    if days >= 3:
        return days * 40 - 20
    return days * 40
</script>

Mit `value` erhalten wir den Text, der im Eingabefeld steht. Wie bei `input` ist das immer ein String, auch bei `type="number"`.
Wenn wir mit der Eingabe rechnen oder sie mit einer Zahl vergleichen wollen, müssen wir sie deshalb mit `int` umwandeln.

## Eingaben prüfen

Lass das Eingabefeld leer und klicke auf den Button. Es wird ein Fehler angezeigt, weil `int` einen leeren String nicht in eine Zahl umwandeln kann.
Gib danach `-5` ein. Jetzt wird ein negativer Preis angezeigt.

Bevor wir mit einer Eingabe rechnen, sollten wir prüfen, ob sie sinnvoll ist. Das nennt man *Plausibilitätsprüfung*. Dafür verwenden wir Vergleiche und `if`.

## Aufgabe 1

Ändere den Code oben so, dass die Eingabe geprüft wird:

- Wenn das Eingabefeld leer ist, wird `Bitte gib eine Anzahl ein.` angezeigt.
- Wenn die Zahl kleiner als 1 ist, wird `Du musst mindestens 1 Tag mieten.` angezeigt.
- Sonst wird der Preis angezeigt.

<details>
<summary>Tipp</summary>

Prüfe zuerst mit `if text == "":`, ob das Eingabefeld leer ist. Erst danach kannst du die Eingabe mit `int` umwandeln.

</details>

<details>
<summary>Lösung</summary>

```python
from pyscript import web, when


@when("click", "#calculate")
def calculate(event) -> None:
    text = web.page["days"].value
    web.page["answer"].innerText = get_message(text)


def get_message(text: str) -> str:
    if text == "":
        return "Bitte gib eine Anzahl ein."
    days = int(text)
    if days < 1:
        return "Du musst mindestens 1 Tag mieten."
    return "Das kostet " + str(rental_car_cost(days)) + " €."


def rental_car_cost(days: int) -> int:
    if days >= 7:
        return days * 40 - 50
    if days >= 3:
        return days * 40 - 20
    return days * 40
```

</details>

## Variablen und Konstanten

In Python wird eine Variable angelegt, sobald wir ihr zum ersten Mal einen Wert zuweisen. Bei jedem Klick kann `days` einen anderen Wert haben.

Der Preis `40` ändert sich dagegen nicht, während das Programm läuft. Solche Werte nennt man *Konstanten*.
Im Code oben steht die `40` an drei Stellen. Wenn der Preis erhöht wird, müssen wir alle drei Stellen ändern. Das können wir vermeiden, indem wir der Konstanten einen Namen geben.

```python
PRICE_PER_DAY = 40
```

Die Namen von Konstanten werden in Python in Großbuchstaben geschrieben. Python verhindert nicht, dass einer Konstanten später ein neuer Wert zugewiesen wird. Die Schreibweise zeigt nur, dass das nicht passieren soll.

## Aufgabe 2

Ersetze die `40` im Code oben an allen Stellen durch die Konstante `PRICE_PER_DAY`. Lege für die Rabatte die Konstanten `SMALL_DISCOUNT` und `BIG_DISCOUNT` an.

<details>
<summary>Lösung</summary>

Die Konstanten stehen direkt unter dem Import.

```python
PRICE_PER_DAY = 40
SMALL_DISCOUNT = 20
BIG_DISCOUNT = 50
```

Die Funktion `rental_car_cost` sieht dann so aus:

```python
def rental_car_cost(days: int) -> int:
    if days >= 7:
        return days * PRICE_PER_DAY - BIG_DISCOUNT
    if days >= 3:
        return days * PRICE_PER_DAY - SMALL_DISCOUNT
    return days * PRICE_PER_DAY
```

</details>
