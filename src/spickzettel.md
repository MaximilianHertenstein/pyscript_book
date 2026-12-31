# Spickzettel

## Grundgerüst

```python
from pyscript import web, when


@when("click", "#button-id")
def on_click(event) -> None:
    name = web.page["name"]
    greeting = web.page["greeting"]
    greeting.innerText = "Hallo " + name.value + "!"
```

## Bausteine

| Code | Bedeutung |
|---|---|
| `@when("click", "#start")` | ruft die Funktion darunter bei einem Klick auf das Element mit der ID `start` auf |
| `answer = web.page["answer"]` | Element mit der ID `answer` holen |
| `days.value` | Eingabe lesen, immer ein String |
| `int(days.value)` | String in eine ganze Zahl umwandeln |
| `answer.innerText = "Hallo"` | Text anzeigen |
| `answer.innerHTML = "<b>Hallo</b>"` | HTML-Code anzeigen |

## Häufige Fehler

| Meldung oder Problem | Ursache |
|---|---|
| `No elements found for selector: …` | Bei `@when` fehlt das `#` oder die ID ist falsch geschrieben. |
| `'NoneType' object has no attribute …` | Es gibt kein Element mit der ID, die bei `web.page[…]` steht. |
| `invalid syntax for integer …` | Das Eingabefeld ist leer oder enthält keine ganze Zahl. |
| `invalid syntax` | In dieser Zeile oder in der Zeile davor fehlt z. B. ein Doppelpunkt, eine Klammer oder eine Einrückung. |
| `unsupported types for __add__: 'str', 'int'` | Ein String und eine Zahl wurden mit `+` verbunden. Die Zahl muss mit `str` umgewandelt werden. |
| Bei der Eingabe `7` ergibt `days.value * 3` den Wert `777` statt `21`. | Die Eingabe wurde nicht mit `int` umgewandelt. |
| Von mehreren Elementen wird nur das letzte angezeigt. | `innerHTML` wird in der Schleife statt nach der Schleife geändert. |
| Bei einem Klick passiert nichts. | Der Code wurde noch nicht oder nach einer Änderung nicht erneut ausgeführt. |
| Nach einem Klick reagiert kein Button mehr. | Eine Schleife endet nicht. Lade die Seite neu. |
