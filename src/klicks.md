# Auf Klicks reagieren

## Eine Webseite ohne Python-Code

Die folgende Webseite besteht aus einem Button und einem leeren Absatz.

```html,demo
<button id="hello">Sag Hallo</button>
<p id="greeting"></p>
```

Wenn du auf den Button klickst, passiert nichts. Es ist noch nicht festgelegt, was bei einem Klick ausgeführt werden soll.

## Funktionen bei einem Klick aufrufen

Mit dem folgenden Code wird bei einem Klick eine Begrüßung angezeigt. Führe ihn aus und klicke danach noch einmal auf den Button `Sag Hallo`.

<script type="mpy-editor">
from pyscript import web, when


@when("click", "#hello")
def say_hello(event) -> None:
    web.page["greeting"].innerText = "Hallo Welt!"
</script>

- In der ersten Zeile *importieren* wir `web` und `when`. Hinter `from` steht der Name der Bibliothek und hinter `import` steht, was wir daraus verwenden wollen.
- Die Zeile mit `@when` steht direkt über einer Funktion. Sie legt fest, dass die Funktion bei einem Klick (`"click"`) auf das Element mit der ID `hello` aufgerufen wird. Vor der ID steht wie bei ID-Selektoren in CSS ein `#`.
- Beim Aufruf wird der Funktion ein Argument mit Informationen über den Klick übergeben. Deshalb braucht sie den Parameter `event`, auch wenn wir ihn hier nicht verwenden.
- Mit `web.page["greeting"]` erhalten wir das Element mit der ID `greeting`. Hier steht kein `#` vor der ID.
- `innerText` ist der Text, der in diesem Element steht. Wir weisen ihm wie einer Variablen einen neuen Wert zu.

Die Funktion `say_hello` rufen wir nicht selbst auf. Das übernimmt der Browser bei jedem Klick.

## Text und HTML-Code anzeigen

Wenn die Ausgabe HTML-Code enthält, müssen wir `innerHTML` verwenden. Mit `innerText` werden die Tags als Text angezeigt.

```python
web.page["greeting"].innerText = "<b>Hallo</b>"
web.page["greeting"].innerHTML = "<b>Hallo</b>"
```

Nach der ersten Zeile steht `<b>Hallo</b>` auf der Seite, nach der zweiten Zeile ein fett gedrucktes **Hallo**.

## Aufgabe 1

Ändere den Code oben so, dass du mit deinem Namen begrüßt wirst. Der Name soll fett angezeigt werden.

<details>
<summary>Lösung</summary>

```python
from pyscript import web, when


@when("click", "#hello")
def say_hello(event) -> None:
    web.page["greeting"].innerHTML = "Hallo <b>Ada</b>!"
```

</details>

## Aufgabe 2

```html,demo
<button id="morning">Morgens</button>
<button id="evening">Abends</button>
<p id="daytime"></p>
```

Der erste Button funktioniert, sobald du den Code ausgeführt hast. Ergänze eine zweite Funktion, sodass bei einem Klick auf `Abends` der Text `Gute Nacht!` angezeigt wird.

<script type="mpy-editor">
from pyscript import web, when


@when("click", "#morning")
def say_good_morning(event) -> None:
    web.page["daytime"].innerText = "Guten Morgen!"
</script>

<details>
<summary>Lösung</summary>

```python
from pyscript import web, when


@when("click", "#morning")
def say_good_morning(event) -> None:
    web.page["daytime"].innerText = "Guten Morgen!"


@when("click", "#evening")
def say_good_night(event) -> None:
    web.page["daytime"].innerText = "Gute Nacht!"
```

</details>
