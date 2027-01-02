# Auf Klicks reagieren

## Elemente holen

Mit PyScript können wir auf die Elemente einer Webseite zugreifen. Die folgende Webseite besteht aus einem Absatz und einem Eingabefeld.

```html,demo
<p id="message">Hallo <b>Welt</b>!</p>
<input id="username" value="Ada">
```

<script type="mpy-editor">
from pyscript import web

print(web.page["message"])
</script>

- In der ersten Zeile *importieren* wir `web`. Hinter `from` steht der Name der Bibliothek und hinter `import` steht, was wir daraus verwenden wollen.
- Mit `web.page["message"]` erhalten wir das Element mit der ID `message`.
- In der Ausgabe steht `p object`, weil das Element ein Absatz (`<p>`) ist. Die Zahl dahinter ist für uns nicht wichtig. Den Text sehen wir so noch nicht.

## Inhalt lesen

Wir speichern die Elemente in Variablen. Danach können wir auf ihren Inhalt zugreifen.

<script type="mpy-editor">
from pyscript import web

message = web.page["message"]
print(message.innerText)
print(message.innerHTML)

username = web.page["username"]
print(username.value)
</script>

- `innerText` ist der Text, der in einem Element steht.
- `innerHTML` ist der HTML-Code, der in einem Element steht. Hier sind auch die Tags enthalten.
- `value` ist der Text, der in einem Eingabefeld steht. Ändere den Namen auf der Webseite oben und führe den Code noch einmal aus.

## Inhalt ändern

Wir können `innerText` auch einen neuen Wert zuweisen. Dadurch ändert sich der Text auf der Webseite oben.

<script type="mpy-editor">
from pyscript import web

message = web.page["message"]
message.innerText = "Hallo Ada!"
</script>

## Funktionen bei einem Klick aufrufen

Die folgende Webseite besteht aus einem Button und einem leeren Absatz.

```html,demo
<button id="hello">Sag Hallo</button>
<p id="greeting"></p>
```

Wenn du auf den Button klickst, passiert nichts. Es ist noch nicht festgelegt, was bei einem Klick ausgeführt werden soll.

Der Text soll erst bei einem Klick geändert werden. Dafür schreiben wir die beiden Zeilen in eine Funktion. Führe den Code aus und klicke danach noch einmal auf den Button `Sag Hallo`.

<script type="mpy-editor">
from pyscript import web, when


@when("click", "#hello")
def say_hello(event) -> None:
    greeting = web.page["greeting"]
    greeting.innerText = "Hallo Welt!"
</script>

- Zusätzlich zu `web` importieren wir `when`.
- Die Zeile mit `@when` steht direkt über einer Funktion. Sie legt fest, dass die Funktion bei einem Klick (`"click"`) auf das Element mit der ID `hello` aufgerufen wird. Vor der ID steht wie bei ID-Selektoren in CSS ein `#`. Bei `web.page` steht kein `#` vor der ID.
- Beim Aufruf wird der Funktion ein Argument mit Informationen über den Klick übergeben. Deshalb braucht sie den Parameter `event`, auch wenn wir ihn hier nicht verwenden.

Die Funktion `say_hello` wird bei jedem Klick vom Browser aufgerufen.

![Ein Klick auf den Button hello ruft über @when die Funktion say_hello auf. Diese ändert mit innerText den Text im Absatz greeting.](diagramme/klick.svg)

## Text und HTML-Code anzeigen

Wenn der neue Text HTML-Code enthält, müssen wir ihn `innerHTML` zuweisen. Mit `innerText` werden die Tags als Text angezeigt.

```python
greeting.innerText = "<b>Hallo</b>"
greeting.innerHTML = "<b>Hallo</b>"
```

Nach der ersten Zeile steht `<b>Hallo</b>` auf der Seite, nach der zweiten Zeile ein fett gedrucktes **Hallo**.

## Aufgabe 1

Ändere die Funktion `say_hello` oben so, dass du mit deinem Namen begrüßt wirst. Der Name soll fett angezeigt werden.

<details>
<summary>Lösung</summary>

```python
from pyscript import web, when


@when("click", "#hello")
def say_hello(event) -> None:
    greeting = web.page["greeting"]
    greeting.innerHTML = "Hallo <b>Ada</b>!"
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
    daytime = web.page["daytime"]
    daytime.innerText = "Guten Morgen!"
</script>

<details>
<summary>Lösung</summary>

```python
from pyscript import web, when


@when("click", "#morning")
def say_good_morning(event) -> None:
    daytime = web.page["daytime"]
    daytime.innerText = "Guten Morgen!"


@when("click", "#evening")
def say_good_night(event) -> None:
    daytime = web.page["daytime"]
    daytime.innerText = "Gute Nacht!"
```

</details>
