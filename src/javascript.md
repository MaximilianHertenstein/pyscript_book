# Vergleich mit JavaScript

Auf den meisten Webseiten wird *JavaScript* als clientseitige Skriptsprache verwendet. Browser können JavaScript direkt ausführen, PyScript muss dagegen erst geladen werden.

Variablen, Konstanten, Verzweigungen und Schleifen gibt es auch in JavaScript. Sie werden nur anders geschrieben.

## Der Mietwagen-Rechner in JavaScript

```html,demo
<input id="js-days" type="number" placeholder="Anzahl Tage">
<button id="js-calculate">Preis berechnen</button>
<p id="js-answer"></p>
```

```javascript
{{#include beispiele/mietwagen.js}}
```

<script type="module" src="beispiele/mietwagen.js"></script>

## Gegenüberstellung

| | Python mit PyScript | JavaScript |
|---|---|---|
| Variable | `days = 7` | `let days = 7;` |
| Konstante | `MAX_DAYS = 30` | `const MAX_DAYS = 30;` |
| Rechnung | `cost = days * 40 - 20` | `cost = days * 40 - 20;` |
| Vergleich | `days == 7`, `days != 7`, `days >= 7` | `days === 7`, `days !== 7`, `days >= 7` |
| Funktion | `def double(x):` | `function double(x) { }` |
| Verzweigung | `if days >= 7:` und `else:` | `if (days >= 7) { }` und `else { }` |
| Schleife | `for i in range(1, 4):` | `for (let i = 1; i < 4; i++) { }` |
| Eingabe lesen | `web.page["days"].value` | `document.getElementById("days").value` |
| Text anzeigen | `web.page["answer"].innerText = "Hallo"` | `document.getElementById("answer").innerText = "Hallo";` |

- In JavaScript müssen Variablen mit `let` und Konstanten mit `const` *deklariert* werden. In Python reicht die erste Zuweisung.
- Wenn einer Konstanten in JavaScript ein neuer Wert zugewiesen wird, tritt ein Fehler auf. In Python zeigen nur die Großbuchstaben, dass es sich um eine Konstante handelt.
- In Python wird mit Einrückungen festgelegt, welche Anweisungen zu einer Funktion oder Schleife gehören. In JavaScript stehen diese Anweisungen zwischen geschweiften Klammern.

## Teste dich

<details>
<summary>Was gibt <code>for (let i = 1; i &lt; 4; i++) { console.log(i * 2); }</code> aus?</summary>

Es werden `2`, `4` und `6` ausgegeben. In Python sieht die Schleife so aus:

```python
for i in range(1, 4):
    print(i * 2)
```

</details>

<details>
<summary>Wie wird die Konstante <code>MAX_TICKETS = 10</code> in JavaScript deklariert?</summary>

`const MAX_TICKETS = 10;`

</details>

<details>
<summary>Welche Zeile im JavaScript-Code oben entspricht <code>@when("click", "#calculate")</code>?</summary>

Die letzte Zeile mit `addEventListener("click", calculate)`.

</details>
