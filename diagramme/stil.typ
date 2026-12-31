// Gemeinsames Aussehen der Diagramme. Diese Datei ist in http_book, fastapi_book und pyscript_book identisch:
// in fastapi_book ändern, dann scripts/copy-shared.sh ausführen.
#import "@preview/cetz:0.5.3": canvas, draw
#import draw: *

#let blau = rgb("#1f6fb2")
#let gruen = rgb("#2e7d4f")
#let grau = rgb("#667085")

#let diagramm(body) = {
  // Der weiße Hintergrund bleibt auch in dunklen mdBook-Designs lesbar.
  set page(width: auto, height: auto, margin: 8pt, fill: white)
  set text(font: "Open Sans", size: 10pt, lang: "de")
  show raw: set text(font: "Source Code Pro", size: 10pt)
  canvas(length: 1cm, body)
}

// Kasten mit Titel in der Mitte, erreichbar als name.west, name.east usw.
#let kasten(pos, name, inhalt, breite: 3, hoehe: 1.2, farbe: blau) = {
  rect((pos.at(0) - breite / 2, pos.at(1) - hoehe / 2), (rel: (breite, hoehe)), name: name, radius: .12, stroke: 1pt + farbe, fill: farbe.lighten(90%))
  content(name + ".center", align(center, inhalt))
}

// Pfeil mit Beschriftung über der Linie
#let pfeil(von, nach, beschriftung, farbe: blau, seite: "south") = {
  line(von, nach, stroke: 1pt + farbe, mark: (end: "stealth", fill: farbe, scale: .8), name: "p")
  content("p.mid", beschriftung, anchor: seite, padding: .12)
}

// Zeitlicher Ablauf von oben nach unten. nachrichten: (von, nach, beschriftung) oder (teilnehmer, beschriftung) für eine Notiz
#let ablauf(teilnehmer, abstand: 7, breite: 3, nachrichten) = {
  let x(i) = i * abstand
  let y = -1.1
  for nachricht in nachrichten {
    if nachricht.len() == 3 {
      let (von, nach, beschriftung) = nachricht
      pfeil((x(von), y - .5), (x(nach), y - .5), beschriftung, farbe: if nach > von { blau } else { gruen })
      y -= 1.05
    } else {
      let (i, beschriftung) = nachricht
      content((x(i), y - .35), box(fill: white, stroke: .7pt + grau, radius: 3pt, inset: 5pt, align(center, beschriftung)), name: "n")
      y -= 1
    }
  }
  on-layer(-1, for (i, name) in teilnehmer.enumerate() {
    line((x(i), 0), (x(i), y - .3), stroke: (paint: grau, dash: "dashed", thickness: .7pt))
    kasten((x(i), 0), "t" + str(i), name, breite: breite)
  })
}

// Browserfenster, ohne Adresse nur mit Titelleiste
#let browser(pos, name, inhalt, adresse: none) = {
  let (x, y) = pos
  rect((x - 2.3, y - 1.5), (x + 2.3, y + 1.5), name: name, radius: .12, stroke: 1pt + blau, fill: white)
  rect((x - 2.3, y + .95), (x + 2.3, y + 1.5), radius: (north: .12), stroke: 1pt + blau, fill: blau.lighten(90%))
  for i in range(3) { circle((x - 2.05 + i * .22, y + 1.22), radius: .06, stroke: none, fill: blau.lighten(40%)) }
  if adresse != none { content((x + .3, y + 1.22), text(size: 8pt, adresse)) }
  content((x, y - .28), align(center, inhalt))
}

// Rundweg: Browser vorher, Anfrage, Server, Antwort, Browser nachher
#let rundweg(vorher, anfrage, antwort, nachher, adresse: none) = {
  let nachricht(y, name, titel, inhalt, farbe) = {
    rect((5.6, y - 1.5), (11.4, y + 1.5), name: name, stroke: .7pt + farbe, fill: farbe.lighten(95%))
    content((5.8, y + 1.3), text(size: 9pt, weight: "bold", fill: farbe, titel), anchor: "north-west")
    content((5.8, y + .75), text(size: 9pt, inhalt), anchor: "north-west")
  }
  browser((0, 0), "vorher", vorher, adresse: adresse)
  nachricht(0, "anfrage", [HTTP-Anfrage], anfrage, blau)
  kasten((8.5, -2.9), "server", [*HTTP-Server*], farbe: grau)
  nachricht(-5.8, "antwort", [HTTP-Antwort], antwort, gruen)
  browser((0, -5.8), "nachher", nachher, adresse: adresse)
  pfeil("vorher.east", "anfrage.west", [], farbe: blau)
  pfeil("anfrage.south", "server.north", [], farbe: blau)
  pfeil("server.south", "antwort.north", [], farbe: gruen)
  pfeil("antwort.west", "nachher.east", [], farbe: gruen)
}
