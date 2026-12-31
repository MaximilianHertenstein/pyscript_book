# Schleifen auf Webseiten

## HTML-Code mit einer Schleife erzeugen

Wir wollen auf einer Webseite anzeigen, was ein Mietwagen für 1 Tag, 2 Tage, 3 Tage usw. kostet. Der Benutzer soll eingeben können, wie lang die Liste ist.

```html,demo
<input id="max-days" type="number" value="5">
<button id="show-prices">Preise anzeigen</button>
<ol id="prices"></ol>
```

In einem Skript könnten wir die Preise in einer Schleife mit `print` ausgeben. Auf der Webseite brauchen wir für jeden Preis ein `<li>`-Element.
Dafür verwenden wir das Akkumulator-Pattern. Wir beginnen mit einem leeren String und hängen in jedem Schleifendurchlauf ein Element an.

<script type="mpy-editor">
from pyscript import web, when

PRICE_PER_DAY = 40


@when("click", "#show-prices")
def show_prices(event) -> None:
    max_days = int(web.page["max-days"].value)
    web.page["prices"].innerHTML = render_prices(max_days)


def render_prices(max_days: int) -> str:
    items = ""
    for days in range(1, max_days + 1):
        items = items + "<li>" + str(days * PRICE_PER_DAY) + " €</li>"
    return items
</script>

Die Funktion `render_prices` gibt den HTML-Code für alle Elemente zurück. Bei der Eingabe `2` ist das `<li>40 €</li><li>80 €</li>`.
Erst nach der Schleife wird dieser String mit `innerHTML` auf der Webseite angezeigt.

## Aufgabe 1

Ab 3 Tagen soll es 20 € Rabatt geben. Ändere den Code oben so, dass die richtigen Preise angezeigt werden.

<details>
<summary>Lösung</summary>

Der Preis wird jetzt in einer eigenen Funktion berechnet. Diese rufen wir in der Schleife auf.

```python
def render_prices(max_days: int) -> str:
    items = ""
    for days in range(1, max_days + 1):
        items = items + "<li>" + str(rental_car_cost(days)) + " €</li>"
    return items


def rental_car_cost(days: int) -> int:
    if days >= 3:
        return days * PRICE_PER_DAY - 20
    return days * PRICE_PER_DAY
```

</details>

## Aufgabe 2

Die Funktion `show_prices` wird folgendermaßen geändert. Was wird bei der Eingabe `5` angezeigt? Schreibe zuerst deine Vermutung auf und probiere es dann oben aus.

```python
@when("click", "#show-prices")
def show_prices(event) -> None:
    max_days = int(web.page["max-days"].value)
    for days in range(1, max_days + 1):
        web.page["prices"].innerHTML = "<li>" + str(days * PRICE_PER_DAY) + " €</li>"
```

<details>
<summary>Lösung</summary>

Es wird nur `200 €` angezeigt. In jedem Schleifendurchlauf wird `innerHTML` ein neuer Wert zugewiesen. Dadurch wird das vorherige Element ersetzt.

</details>

## Eingaben in einer Liste sammeln

Eine Variable, die außerhalb der Funktionen angelegt wurde, behält ihren Wert zwischen zwei Klicks. So können wir mehrere Eingaben in einer Liste sammeln.

```html,demo
<input id="product" placeholder="Produkt">
<button id="add-product">Hinzufügen</button>
<ul id="shopping-list"></ul>
```

<script type="mpy-editor">
from pyscript import web, when

products = []


@when("click", "#add-product")
def add_product(event) -> None:
    products.append(web.page["product"].value)
    web.page["shopping-list"].innerHTML = render_products(products)


def render_products(products: list[str]) -> str:
    items = ""
    for product in products:
        items = items + "<li>" + product + "</li>"
    return items
</script>

Bei jedem Klick wird die Eingabe an die Liste angehängt. Danach wird der HTML-Code für alle Produkte neu erzeugt.
Die Liste gibt es nur im Browser. Wenn du die Seite neu lädst, ist sie wieder leer.

## Aufgabe 3

Wenn das Eingabefeld leer ist, soll nichts zur Liste hinzugefügt werden. Ergänze die Prüfung im Code oben.

<details>
<summary>Lösung</summary>

```python
@when("click", "#add-product")
def add_product(event) -> None:
    product = web.page["product"].value
    if product != "":
        products.append(product)
    web.page["shopping-list"].innerHTML = render_products(products)
```

</details>
