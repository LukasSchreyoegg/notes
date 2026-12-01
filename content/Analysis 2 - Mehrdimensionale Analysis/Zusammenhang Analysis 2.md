---
fach: Analysis
semester: 2
kapitel: "Zusammenhänge"
aliases: [Analysis 2 Zusammenhang, roter Faden Analysis 2]
tags: [analysis, mehrdimensionale-analysis, zusammenhang]
---
# Wie hängen die Themen der Analysis 2 zusammen?

Analysis 2 verallgemeinert Grenzwerte und Ableitungen auf mehrere Dimensionen. Die zentrale Idee bleibt dieselbe: Nähe wird präzise gemessen und eine komplizierte Funktion wird lokal durch eine lineare Abbildung angenähert.

## Der rote Faden

```mermaid
flowchart LR
  M["Metrik und Norm"] --> T["Stetigkeit und Topologie"]
  M --> D["Totale Ableitung"]
  D --> J["Jacobi-Matrix und Gradient"]
  J --> E["Taylorformel und Extrema"]
  D --> I["Inverse und implizite Funktion"]
  I --> U["Untermannigfaltigkeiten"]
  J --> V["Kurven- und Feldintegrale"]
  V --> P["Potentiale und Vektoranalysis"]
  P --> W["DGL und Variationsrechnung"]
```

## 01 · Metrische Räume: Wie misst man Nähe ohne Koordinaten?

Ein [[Metrischer Raum]] macht Abstände und damit Grenzwerte definierbar. [[Offene und abgeschlossene Mengen]] beschreiben, ob Punkte mit einer kleinen Umgebung dazugehören; [[Rand, Inneres und Abschluss]] zerlegt eine Menge in ihre topologischen Teile.

[[Kompaktheit]] sorgt für wichtige Existenzsätze wie beschränkte Folgen mit konvergenten Teilfolgen und stetige Funktionen mit Extremwerten. [[Zusammenhängende Menge]] formalisiert „in einem Stück“. [[Stetigkeit in metrischen Räumen]] trägt die Grenzwertidee auf allgemeine Räume.

## 02 · Normierte Räume: Wie misst man Vektoren und Fehler?

Eine [[Norm]] misst die Länge eines Vektors und erzeugt über den Abstand $d(x,y)=\|x-y\|$ eine Metrik. [[Äquivalenz von Normen]] sagt, wann verschiedene Längenbegriffe dieselbe Konvergenz und dieselbe Topologie liefern. Die [[Operatornorm]] misst, wie stark eine lineare Abbildung Vektoren maximal vergrößern kann.

Damit treffen Analysis und [[Lineare Algebra - Überblick|lineare Algebra]] direkt aufeinander: Normen messen Vektoren, Operatornormen messen Matrizen und lineare Abbildungen.

## 03 · Differentialrechnung: Wie wird eine mehrdimensionale Funktion lokal linear?

[[Partielle Ableitung]] ändert eine Koordinate, während die anderen festgehalten werden; [[Richtungsableitung]] prüft eine gewählte Richtung. Beides einzeln garantiert noch keine gute Näherung. Die [[Totale Ableitung]] fasst die Änderung aller Richtungen in einer linearen Abbildung zusammen.

In Koordinaten ist diese lineare Abbildung die [[Jacobi-Matrix und Kettenregel|Jacobi-Matrix]]. Die Kettenregel wird zur Komposition linearer Näherungen. Für skalare Funktionen stellt der [[Gradient]] die Ableitung mit einem Skalarprodukt als Vektor dar.

Der [[Satz von Schwarz]] erklärt, wann gemischte zweite Ableitungen vertauscht werden dürfen. Die [[Taylorformel im Rn]] ergänzt die lineare Näherung um Krümmung; mit ihr untersucht man [[Lokale Extrema im Rn]].

## 04 · Kurvenintegrale und Vektoranalysis: Wie summiert man entlang eines Weges?

Eine [[Kurve und Bogenlänge|parametrisierte Kurve]] beschreibt den Weg und seine Länge. Das [[Kurvenintegral]] summiert ein Feld entlang dieses Weges; bei einer Kraft ist das die Arbeit.

Ist das Feld [[Konservatives Vektorfeld|konservativ]], hängt das Integral nur von den Endpunkten ab und das Feld kommt aus einem Potential. Die [[Divergenz und Rotation]] messen Quellen und Wirbel lokal. Das [[Poincaré-Lemma]] verknüpft verschwindende Rotation und Potentialdarstellung unter passenden Gebietsbedingungen.

Diese Werkzeuge geben die mathematische Sprache für Feldgesetze in der Elektrodynamik, etwa das [[Gaußsches Gesetz|Gaußsche Gesetz]] und das Induktionsgesetz.

## 05 · Umkehrsatz und Untermannigfaltigkeiten: Wann lassen sich Gleichungen lokal auflösen?

Der [[Satz über die Umkehrfunktion]] sagt, wann eine differenzierbare Abbildung lokal invertierbar ist. Der [[Satz über implizite Funktionen]] löst Gleichungen lokal nach ausgewählten Variablen auf.

Lösungsmengen solcher Gleichungen können [[Untermannigfaltigkeit|Untermannigfaltigkeiten]] bilden. Ihr [[Tangentialraum und Normalraum|Tangentialraum]] beschreibt erlaubte Bewegungsrichtungen, der Normalraum die dazu senkrechten Richtungen. Damit lassen sich [[Extrema unter Nebenbedingungen]] als stationäre Punkte auf einer eingeschränkten Menge behandeln.

## 06 · DGL und Variationsrechnung: Welche Kurve erfüllt eine Differential- oder Extremalbedingung?

Eine [[Exakte DGL]] lässt sich über ein Potential beziehungsweise eine Stammfunktion integrieren. In der [[Euler-Lagrange-Gleichung]] wird eine ganze Kurve gesucht, die ein Integral stationär macht. Die [[Variationsrechnung mit Nebenbedingungen]] ergänzt dieses Prinzip um Bedingungen, etwa wenn die Kurve auf einer Fläche bleiben soll.

Dies ist die mathematische Grundlage des [[Lagrange-Formalismus|Lagrange-Formalismus]] der theoretischen Mechanik: Eine Wirkungsfunktion wird variiert, und daraus folgt eine Bewegungsgleichung.

## Die wichtigsten Querbezüge

- **Norm, Metrik und Stetigkeit:** Eine Norm erzeugt eine Metrik; Stetigkeit und Konvergenz lassen sich dadurch auf Funktionenräume und Vektorfelder übertragen.
- **Totale Ableitung und lineare Algebra:** Die Jacobi-Matrix ist die Matrixdarstellung einer linearen Näherung; der Gradient entsteht aus derselben Ableitung plus Skalarprodukt.
- **Kurvenintegral und Potential:** Ein konservatives Feld erlaubt, Arbeit über eine Potentialdifferenz statt über den ganzen Weg zu berechnen.
- **Nebenbedingungen und Geometrie:** Tangentialräume beschreiben zulässige Verschiebungen; Multiplikatoren setzen die Bedingungen in Extremalaufgaben um.
- **Physikalische Anwendung:** Gradient, Divergenz und Rotation ordnen Potentiale, Quellen und Wirbel in der Elektrostatik und in den [[Maxwell-Gleichungen]].

## Fachüberblick

[[Analysis 2 - Überblick]] enthält die Kapitelstruktur und die Leitfragen der einzelnen Notizen.

