#import "stil.typ": *
#diagramm({
  kasten((0, 0), "server", [*Server*], breite: 2.6, farbe: grau)
  rect((6.3, -3), (13.3, 2.2), radius: .15, stroke: (paint: grau, dash: "dashed"))
  content((6.5, 2), text(fill: grau)[Browser auf dem Gerät des Benutzers], anchor: "north-west")
  pfeil((6.3, .25), (1.3, .25), [Anfrage])
  pfeil((1.3, -.25), (6.3, -.25), align(center)[HTML-Dokument\ mit Python-Code], farbe: gruen, seite: "north")
  kasten((9.8, .6), "seite", [*Webseite*], breite: 3.6)
  kasten((9.8, -2.1), "code", [*Python-Code*], breite: 3.6)
  pfeil((9.4, 0), (9.4, -1.5), [Klick], seite: "east")
  pfeil((10.2, -1.5), (10.2, 0), [Ausgabe], farbe: gruen, seite: "west")
})
