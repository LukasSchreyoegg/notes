---
fach: Analysis
semester: 2
kapitel: "03 - Differentialrechnung"
aliases: [Satz von Clairaut, Vertauschung gemischter Ableitungen, Schwarz theorem]
tags: [analysis]
---
# Satz von Schwarz (Schwarz theorem)

Unter einer Stetigkeitsvoraussetzung darf man die Reihenfolge gemischter partieller Ableitungen vertauschen.

## Aussage
Ist $f$ in einer Umgebung von $(x_0,y_0)$ zweimal stetig partiell differenzierbar, dann gilt

$$
\frac{\partial^2 f}{\partial x\,\partial y}(x_0,y_0)
=\frac{\partial^2 f}{\partial y\,\partial x}(x_0,y_0).
$$

Entsprechend stimmen alle gemischten Ableitungen gleicher Gesamtordnung überein, wenn sie in der nötigen Umgebung stetig sind.

## Warum?
Beide Ableitungsreihenfolgen messen im Grenzfall dieselbe Änderung über ein kleines Rechteck: Zuwachs in $x$ und $y$ ist unabhängig davon, welche Seite zuerst genommen wird. Stetigkeit erlaubt den Grenzübergang.

## Voraussetzungen zählen
Nur die Existenz der beiden gemischten Ableitungen an einem Punkt genügt nicht immer. Ohne Stetigkeitsannahme können die Werte verschieden sein.

## Beispiel
Für $f(x,y)=x^2y^3$:

$$
\frac{\partial^2 f}{\partial x\partial y}=6xy^2
=\frac{\partial^2 f}{\partial y\partial x}.
$$

## Verbindung
Die zweiten partiellen Ableitungen bilden die Hesse-Matrix und bestimmen die Krümmung in der [[Taylorformel im Rn]] sowie bei [[Lokale Extrema im Rn]].

## Typischer Fehler
Die Ableitungen vertauschen, ohne die notwendige Stetigkeit der zweiten Ableitungen zu prüfen.
