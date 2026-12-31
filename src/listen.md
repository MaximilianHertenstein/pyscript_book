# Werte zwischen Klicks speichern

Eine Variable, die in einer Funktion angelegt wird, gibt es nach dem Klick nicht mehr. Wenn wir uns mehrere Eingaben merken wollen, legen wir außerhalb der Funktion eine Liste an.

```html,demo
<input id="username" placeholder="Name">
<button id="add">Hinzufügen</button>
<p id="names"></p>
```

<script type="mpy-editor">
from pyscript import web, when

all_names = []


@when("click", "#add")
def add_name(event) -> None:
    username = web.page["username"]
    all_names.append(username.value)
    names = web.page["names"]
    names.innerText = str(all_names)
</script>

Die Liste `all_names` wird nur einmal angelegt, wenn der Code ausgeführt wird. Bei jedem Klick wird ein Name angehängt.
Alle Funktionen können die Liste verwenden. Wenn die Seite neu geladen wird, ist sie wieder leer.

## Aufgabe

```html,demo
<input id="product" placeholder="Produkt">
<button id="add-product">Hinzufügen</button>
<button id="clear-products">Leeren</button>
<p id="products"></p>
```

Mit dem ersten Button soll ein Produkt zu einer Liste hinzugefügt werden. Mit dem zweiten Button sollen alle Produkte entfernt werden.

<script type="mpy-editor">
from pyscript import web, when
</script>

<details>
<summary>Tipp</summary>

Mit der Methode `clear` werden alle Elemente aus einer Liste entfernt.

</details>

<details>
<summary>Lösung</summary>

```python
from pyscript import web, when

all_products = []


@when("click", "#add-product")
def add_product(event) -> None:
    product = web.page["product"]
    all_products.append(product.value)
    products = web.page["products"]
    products.innerText = str(all_products)


@when("click", "#clear-products")
def clear_products(event) -> None:
    all_products.clear()
    products = web.page["products"]
    products.innerText = str(all_products)
```

</details>
