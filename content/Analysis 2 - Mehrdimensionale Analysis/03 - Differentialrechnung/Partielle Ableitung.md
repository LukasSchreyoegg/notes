---
fach: Analysis
semester: 2
kapitel: "03 - Differentialrechnung"
aliases: [partielle Ableitung, partial derivative]
tags: [analysis]
---
# Partielle Ableitung (partial derivative)

Eine partielle Ableitung misst die Änderung einer Funktion, wenn man nur eine Eingabekoordinate variiert und alle anderen festhält.

## Definition
Für $f:\mathbb R^n\to\mathbb R$ ist die partielle Ableitung nach $x_i$ bei $x_0$

$$
\frac{\partial f}{\partial x_i}(x_0)
=\lim_{h\to0}\frac{f(x_0+he_i)-f(x_0)}h,
$$

sofern der Grenzwert existiert. $e_i$ ist der Einheitsvektor in $i$-ter Koordinatenrichtung.

## Beispiel
Für $f(x,y)=x^2y+\sin y$:

$$
\frac{\partial f}{\partial x}=2xy,\qquad
\frac{\partial f}{\partial y}=x^2+\cos y.
$$

Bei $\partial f/\partial x$ wird $y$ wie eine Konstante behandelt; bei $\partial f/\partial y$ bleibt $x$ fest.

## Was partielle Ableitungen nicht garantieren
Partielle Ableitungen beschreiben nur Koordinatenrichtungen. Ihre Existenz allein garantiert weder Stetigkeit noch eine lineare Näherung in allen Richtungen. Dafür braucht man die [[Totale Ableitung]].

## Zusammenhang
Partielle Ableitungen bilden die Einträge der [[Jacobi-Matrix und Kettenregel]]. Bei einer skalaren Funktion werden sie zum [[Gradient]] zusammengefasst.

## Typischer Fehler
Bei einer partiellen Ableitung alle Variablen gleichzeitig variieren. Dann erhält man eine Richtungsableitung, nicht die partielle Ableitung.
