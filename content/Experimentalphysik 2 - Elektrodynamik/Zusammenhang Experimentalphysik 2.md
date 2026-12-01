---
fach: Experimentalphysik
semester: 2
kapitel: "Zusammenhänge"
aliases: [Zusammenhang Experimentalphysik 2, roter Faden Elektrodynamik]
tags: [experimentalphysik, elektrodynamik, zusammenhang]
---
# Wie hängen die Themen der Experimentalphysik 2 zusammen?

Die Elektrodynamik folgt Ladungen und Strömen von ihren elektrischen Feldern über Magnetfelder und Induktion bis zu selbstständigen elektromagnetischen Wellen. Stromkreise und Relativität zeigen zwei weitere Seiten derselben Feldtheorie.

## Der rote Faden

```mermaid
flowchart LR
  Q["Ladungen"] --> E["Elektrostatik"]
  E --> C["Leiter und Kondensatoren"]
  Q --> I["Ströme"]
  I --> B["Magnetfelder"]
  B --> F["Induktion"]
  F --> M["Maxwell-Gleichungen"]
  M --> W["Elektromagnetische Wellen"]
  I --> AC["Wechselstrom und Schwingkreise"]
  SR["Spezielle Relativität"] -. "vereinheitlicht" .-> M
```

## 01 · Elektrostatik: Wie ordnen ruhende Ladungen das elektrische Feld?

Das [[Coulombsches Gesetz|Coulombsche Gesetz]] gibt die Kraft zwischen Ladungen an. Das [[Elektrisches Feld|elektrische Feld]] beschreibt diese Wirkung unabhängig von der Testladung. Das [[Gaußsches Gesetz|Gaußsche Gesetz]] verbindet Feldfluss durch eine Fläche mit eingeschlossener Ladung.

Für ein elektrostatisches Feld lässt sich ein [[Elektrostatisches Potential|Potential]] definieren. Ein [[Elektrischer Dipol|Dipol]] zeigt, wie räumliche Ladungsverteilungen ein Feld formen. [[Leiter im elektrischen Feld]] ordnet Ladungen so um, dass das Feld im Leiterinneren verschwindet. [[Kondensator|Kondensatoren]] speichern Ladung und Feldenergie; ein [[Dielektrikum]] verändert das Feld und die Kapazität.

## 02 · Elektrischer Strom: Wie wird Ladungsbewegung bilanziert?

Die [[Stromdichte und Kontinuitätsgleichung|Stromdichte]] beschreibt Ladungsfluss lokal; die Kontinuitätsgleichung ist die lokale Ladungsbilanz. Das [[Ohmsches Gesetz|Ohmsche Gesetz]] ergänzt eine Materialbeziehung zwischen Feld und Strom.

Die [[Kirchhoffsche Regeln|Kirchhoffschen Regeln]] sind die Knoten- und Maschenbilanzen für Stromkreise. Der [[RC-Kreis]] zeigt das zeitliche Laden und Entladen eines Kondensators. [[Strom in Gasen und Plasmen|Ströme in Gasen und Plasmen]] entstehen durch bewegliche Ladungsträger in ionisierten Medien.

## 03 · Magnetostatik: Wie entstehen Magnetfelder und Kräfte auf bewegte Ladungen?

Die [[Lorentzkraft]] wirkt auf bewegte Ladungen und verbindet elektrische und magnetische Felder mit der Bewegung. Das [[Biot-Savart-Gesetz]] berechnet das Magnetfeld einer Stromverteilung; das [[Ampèresches Gesetz|Ampèresche Gesetz]] nutzt Symmetrie, um es über eine geschlossene Kurve zu bestimmen.

Ein [[Magnetischer Dipol|magnetischer Dipol]] fasst ein kleines Stromsystem zusammen. Der [[Hall-Effekt]] macht die Ablenkung bewegter Ladungsträger messbar. [[Magnetismus in Materie]] erklärt, wie mikroskopische magnetische Momente die Materialantwort prägen.

## 04 · Spezielle Relativität: Wie ändern sich Raum und Zeit zwischen Beobachtern?

Die [[Einsteinsche Postulate|Einsteinschen Postulate]] legen die Invarianz der Lichtgeschwindigkeit und die Gleichwertigkeit aller Inertialsysteme fest. Die [[Lorentz-Transformation]] übersetzt Messwerte zwischen ihnen; [[Zeitdilatation und Längenkontraktion]] sind Folgen dieser Transformation. Das [[Minkowski-Diagramm]] stellt die Raumzeitgeometrie dar. [[Relativistische Energie und Impuls]] vereinigt die Bilanzgrößen für hohe Geschwindigkeiten.

## 05 · Zeitabhängige Felder: Wie erzeugt Änderung ein anderes Feld?

Eine Änderung des magnetischen Flusses erzeugt eine Umlaufspannung: das [[Faradaysches Induktionsgesetz|Faradaysche Induktionsgesetz]]. [[Selbstinduktion]] zeigt, wie die Änderung des eigenen Stroms eine Gegenspannung erzeugt.

Der [[Verschiebungsstrom]] ergänzt die Ampère-Gleichung bei zeitlich verändertem elektrischem Feld. Zusammen ordnen die [[Maxwell-Gleichungen]] Quellen, Wirbel und zeitliche Kopplung der Felder.

## 06 · Wechselstrom: Wie rechnet man mit periodischen Größen?

Die [[Komplexe Wechselstromrechnung]] stellt sinusförmige Größen durch komplexe Amplituden dar. [[Wirk- und Blindleistung]] trennt übertragene Energie pro Zeit von periodischem Energieaustausch. [[Filterschaltungen]] lassen bestimmte Frequenzbereiche durch oder dämpfen sie. [[Generator und Transformator|Generatoren und Transformatoren]] beruhen auf elektromagnetischer Induktion.

## 07 · Elektromagnetische Schwingungen: Wie tauschen Felder Energie aus?

Im [[LRC-Schwingkreis]] wechseln Energie zwischen elektrischem Feld des Kondensators und magnetischem Feld der Spule. [[Gekoppelte Schwingkreise]] tauschen Energie zwischen zwei Schwingungssystemen aus und bilden eine elektrische Version gekoppelter mechanischer Oszillatoren.

## 08 · Elektromagnetische Wellen: Wie breiten sich gekoppelte Felder aus?

Im ladungs- und stromfreien Raum führen die [[EM-Wellen aus den Maxwell-Gleichungen|Maxwell-Gleichungen zu Wellengleichungen]]. Die [[Ebene elektromagnetische Welle]] ist eine Grundlösung; [[Energie und Impuls von EM-Wellen]] beschreiben ihren Transport.

Der [[Hertzscher Dipol|Hertzsche Dipol]] ist ein Modell für die Erzeugung und Abstrahlung. [[Polarisation]] beschreibt die Schwingungsrichtung des elektrischen Feldes; der [[Brechungsindex]] fasst zusammen, wie ein Medium die Wellenausbreitung verändert.

## Die Verbindungen, die den Kurs zusammenhalten

- **Ladung, Feld und Potential:** Coulomb und Gauß beschreiben Feldquellen; das Potential vereinfacht elektrostatische Arbeit und Energie.
- **Strom, Magnetfeld und Induktion:** Bewegte Ladungen erzeugen Magnetfelder; zeitliche Änderungen der Felder koppeln Magnetismus und elektrisches Feld.
- **Maxwell und Wellen:** Die Ergänzung durch den Verschiebungsstrom hält die Feldgleichungen mit der Ladungserhaltung konsistent und ermöglicht elektromagnetische Wellen.
- **Schaltungen und Feldenergie:** Kondensator und Spule speichern elektrische beziehungsweise magnetische Energie; so entstehen RC- und LRC-Zeitverläufe.
- **Relativität und Elektrodynamik:** Elektrische und magnetische Beschreibungen hängen vom Bezugssystem ab. Die Lorentz-Transformation macht diese Verknüpfung präzise.
- **Gemeinsame Mathematik:** Analysis 2 liefert Gradient, Divergenz und Rotation; Differentialgleichungen beschreiben zeitliche Entwicklung und Wellen.

Die Gleichungen und ihre gegenseitigen Bedingungen sind ausführlicher in [[Zusammenhang Maxwell-Gleichungen]] verbunden. Den Übergang von Mechanik zu Stromkreisen zeigt [[Zusammenhang Mechanik-Elektrik-Analogie]].

## Fachüberblick

[[Experimentalphysik 2 - Überblick]] enthält Kapitelstruktur und Leitfragen.

