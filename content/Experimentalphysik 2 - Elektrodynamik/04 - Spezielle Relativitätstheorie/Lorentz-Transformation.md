---
fach: Experimentalphysik
semester: 2
kapitel: "04 - Spezielle Relativitätstheorie"
aliases: [Lorentz-Transformation, Lorentz transformation]
tags: [experimentalphysik, relativität]
---
# Lorentz-Transformation (Lorentz transformation)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/relativity/time-dilation/)

Die Lorentz-Transformation verbindet Raum- und Zeitkoordinaten zweier Inertialsysteme, die sich relativ zueinander bewegen. Sie erhält die Lichtgeschwindigkeit und das Raumzeitintervall.

## Standardkonfiguration
Sei $S'$ relativ zu $S$ mit Geschwindigkeit $v$ entlang der $x$-Achse unterwegs. Die Ursprünge fallen bei $t=t'=0$ zusammen:

$$
x'=\gamma(x-vt),\qquad
t'=\gamma\left(t-\frac{vx}{c^2}\right),\qquad y'=y,\quad z'=z,
$$

mit $\gamma=1/\sqrt{1-v^2/c^2}$. Die inverse Transformation erhält man durch $v\to-v$.

## Raumzeitintervall
Für zwei Ereignisse ist

$$
\Delta s^2=c^2\Delta t^2-\Delta x^2-\Delta y^2-\Delta z^2
$$

in allen Inertialsystemen gleich. Licht erfüllt $\Delta s^2=0$.

## Beispiel
Ein Ereignis hat in $S$ die Koordinaten $x=360\,\mathrm m$, $t=2{,}0\,\mu\mathrm s$. Für $v=0{,}60c$ ist $\gamma=1{,}25$:

$$
x'=1{,}25(360-0{,}60c\cdot2{,}0\,\mu\mathrm s)=0,\qquad
t'=1{,}25(2{,}0-0{,}60\cdot1{,}2)\,\mu\mathrm s=1{,}60\,\mu\mathrm s.
$$

Das Ereignis liegt am Ursprung von $S'$ zum Zeitpunkt $t'$.

## Verbindung
Die Konsequenzen für Uhrzeiten und Längen heißen [[Zeitdilatation und Längenkontraktion]]. Die Geometrie dieser Transformation zeigt das [[Minkowski-Diagramm]].

## Typische Fehler
- In $t'$ den Faktor $1/c^2$ vergessen.
- $\gamma$ ohne Bezugssystem ansetzen; welche Strecke und Zeit gemessen wird, muss klar sein.
