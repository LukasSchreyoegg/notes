---
fach: Theoretische Physik
semester: 2
kapitel: "03 - Lagrange-Mechanik"
aliases: [constraints, Lagrange multipliers, holonomic constraints]
tags: [theoretische-physik, mechanik, lagrange]
---
# Zwangsbedingungen und Lagrange-Multiplikatoren (constraints and Lagrange multipliers)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/analytical-mechanics/bead-on-hoop/)

Eine Zwangsbedingung schränkt die möglichen Konfigurationen ein. Man kann sie entweder in die Koordinaten einbauen oder mit Multiplikatoren in die Bewegungsgleichungen aufnehmen.

## Holonome Zwangsbedingungen
Eine holonome Bedingung lässt sich als $f_a(q_1,\ldots,q_n,t)=0$ schreiben. Bei einer Kugel auf einer festen Sphäre wäre $x^2+y^2+z^2-R^2=0$.

Für ideale Zwangskräfte lautet die erweiterte Lagrange-Funktion
$$
L'=L+\sum_a\lambda_a f_a.
$$
Variation nach $q_i$ ergibt
$$
\frac{d}{dt}\frac{\partial L}{\partial\dot q_i}-\frac{\partial L}{\partial q_i}
=\sum_a\lambda_a\frac{\partial f_a}{\partial q_i},
\qquad f_a=0.
$$
Die Gleichung $f_a=0$ gehört dazu; $\lambda_a$ sind unbekannt und werden zusammen mit der Bewegung bestimmt. Der Multiplikator kodiert die Stärke der Zwangskraft in Normalenrichtung.

## Wann welche Methode?
- **Koordinaten anpassen:** wenige Freiheitsgrade und einfache Geometrie, etwa ein Pendelwinkel.
- **Multiplikatoren:** Zwangsfläche bleibt übersichtlich, aber die resultierenden Gleichungen werden gekoppelt.

**Beispiel:** Eine Masse auf einer Kugel hat drei kartesische Koordinaten, aber die Bedingung $r^2=R^2$ nimmt einen Freiheitsgrad weg. Der Multiplikator liefert die radiale Normalkraft.

Nicht jede Geschwindigkeitsbedingung ist holonom. Die Methode mit $f(q,t)=0$ deckt daher nicht beliebige Zwangsbedingungen ab.

**Typischer Fehler:** Nach dem Variieren die Bedingung $f_a=0$ weglassen oder $\lambda_a$ als vorgegebene Konstante behandeln.
