---
fach: Theoretische Physik
semester: 2
kapitel: "04 - Zweikörperproblem"
aliases: [Kepler problem, Keplerbahnen]
tags: [theoretische-physik, mechanik, kepler]
---
# Kepler-Problem (Kepler problem)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/orbits/kepler/)

Das Kepler-Problem beschreibt zwei Körper, die sich mit einer anziehenden Kraft proportional zu $1/r^2$ wechselwirken. Nach der Zweikörperreduktion ist es eine Relativbewegung im Potential $U(r)=-\kappa/r$.

## Bahnform
Die Bewegung liegt in einer Ebene und der Drehimpuls $L$ ist erhalten. Die Bahn lautet in Polarkoordinaten
$$
r(\varphi)=\frac{p}{1+e\cos\varphi},\qquad
p=\frac{L^2}{\mu\kappa}.
$$
$e$ ist die Exzentrizität. Nach einer Drehung des Winkelursprungs kann das Perizentrum bei $\varphi=0$ liegen.

| Energie | Exzentrizität | Bahn |
|---|---:|---|
| $E<0$ | $0\le e<1$ | Ellipse, bei $e=0$ Kreis |
| $E=0$ | $e=1$ | Parabel |
| $E>0$ | $e>1$ | Hyperbel |

## Keplersche Gesetze als Dynamik
1. Die Bahn ist ein Kegelschnitt mit Zentralkörper in einem Brennpunkt.
2. Der Radiusvektor überstreicht gleiche Flächen in gleichen Zeiten, weil $L$ erhalten ist.
3. Für eine gebundene Bahn mit großer Halbachse $a$ gilt $T^2\propto a^3$.

Das zweite Gesetz folgt direkt aus der [[Zentralkraft und Drehimpulserhaltung]]. Die Form der Radialbewegung lässt sich am [[Effektives Potential|effektiven Potential]] ablesen.

**Typischer Fehler:** Keplers Gesetze mit beliebigen Zentralpotentialen verbinden. Die Kegelschnittbahnen und das dritte Gesetz in dieser Form kennzeichnen gerade das $1/r$-Potential.
