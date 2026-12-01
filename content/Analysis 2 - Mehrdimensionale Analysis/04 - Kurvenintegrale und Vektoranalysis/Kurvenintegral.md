---
fach: Analysis
semester: 2
kapitel: "04 - Kurvenintegrale und Vektoranalysis"
aliases: [Kurvenintegral, Linienintegral, line integral]
tags: [analysis]
---
# Kurvenintegral (line integral)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/several-variables/curves/)

Ein Kurvenintegral summiert eine Größe entlang eines Weges. Für ein Vektorfeld zählt, wie stark es in Tangentenrichtung zeigt; das ist die Arbeit entlang der Kurve.

## Vektorfeld entlang einer Kurve
Sei $\gamma:[a,b]\to\mathbb R^n$ stückweise $C^1$ und $F$ ein Vektorfeld. Dann

$$
\int_\gamma F\cdot d r
=\int_a^b F(\gamma(t))\cdot\gamma'(t)\,dt.
$$

Die Bewegungsgeschwindigkeit $\gamma'$ gewichtet die Feldkomponente entlang der Bewegungsrichtung.

## Skalares Feld entlang der Kurve
Für ein skalares Feld $g$ ist

$$
\int_\gamma g\,ds
=\int_a^b g(\gamma(t))\,\|\gamma'(t)\|\,dt.
$$

Hier wird mit Bogenlänge gewichtet, nicht mit Richtung: [[Kurve und Bogenlänge]].

## Beispiel
Für konstantes Feld $F=(1,0)$ und Gerade $\gamma(t)=(t,0)$, $0\le t\le L$:

$$
\int_\gamma F\cdot dr=\int_0^L(1,0)\cdot(1,0)\,dt=L.
$$

## Wegabhängigkeit
Im Allgemeinen hängt das Integral vom Weg ab. Bei einem konservativen Feld genügt es, Start und Ziel zu kennen: [[Konservatives Vektorfeld]]. Rotation und Divergenz helfen, solche Felder zu erkennen: [[Divergenz und Rotation]].

## Typischer Fehler
Für $F\cdot dr$ den Betrag $\|\gamma'\|$ einsetzen. Das gehört zum skalaren Integral; das Vektorfeld-Integral nutzt das Skalarprodukt mit $\gamma'$.
