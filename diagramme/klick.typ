#import "stil.typ": *
#diagramm({
  rect((-2.2, -3.3), (2.2, 1.6), radius: .15, stroke: (paint: grau, dash: "dashed"))
  content((-2, 1.4), text(fill: grau)[Webseite], anchor: "north-west")
  kasten((0, 0), "button", [Button\ `hello`], breite: 3.6)
  kasten((0, -2.4), "absatz", [Absatz\ `greeting`], breite: 3.6)
  kasten((10.6, -1.2), "funktion", [Funktion\ `say_hello`], breite: 3.2, farbe: grau)
  pfeil("button.east", (9, -1), none)
  content((5.4, .05), `@when("click", "#hello")`)
  pfeil((9, -1.4), "absatz.east", none, farbe: gruen)
  content((6, -2.6), `greeting.innerText`)
})
