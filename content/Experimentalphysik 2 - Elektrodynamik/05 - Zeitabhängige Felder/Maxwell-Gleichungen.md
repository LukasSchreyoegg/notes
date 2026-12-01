---
fach: Experimentalphysik
semester: 2
kapitel: "05 - Zeitabhängige Felder"
aliases: [Maxwell-Gleichungen, Maxwell's equations]
tags: [experimentalphysik, elektrodynamik, felder]
---
# Maxwell-Gleichungen (Maxwell's equations)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/em-waves/displacement-current/)

Die Maxwell-Gleichungen fassen zusammen, wie elektrische und magnetische Felder entstehen und einander verändern. Sie verbinden Ladungen und Ströme mit elektromagnetischen Wellen.

## Im Vakuum in differentieller Form

$$
\begin{aligned}
\nabla\cdot\vec E &= \frac{\rho}{\varepsilon_0} && \text{Ladungen erzeugen elektrische Quellen}\\
\nabla\cdot\vec B &= 0 && \text{keine magnetischen Monopole}\\
\nabla\times\vec E &= -\frac{\partial\vec B}{\partial t} && \text{Faraday-Induktion}\\
\nabla\times\vec B &= \mu_0\vec j+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t} && \text{Strom und veränderliches E-Feld}
\end{aligned}
$$

$\rho$ ist Ladungsdichte, $\vec j$ Stromdichte. In Materie nutzt man oft zusätzlich $\vec D$ und $\vec H$.

## Was zusammenhängt
- Zeitlich veränderliches Magnetfeld erzeugt ein Wirbel-E-Feld: [[Faradaysches Induktionsgesetz]].
- Strom und veränderliches E-Feld erzeugen ein Wirbel-B-Feld: [[Verschiebungsstrom]].
- Die Kopplung erlaubt Wellen, die sich auch im Vakuum ausbreiten: [[EM-Wellen aus den Maxwell-Gleichungen]].

## Integralformen
Die Divergenzgleichungen bilanzieren Fluss durch geschlossene Flächen; die Rotationsgleichungen bilanzieren Umlauf entlang geschlossener Kurven. So zeigen sie direkt Quellen, Wirbel und Erhaltung.

## Typischer Fehler
Den Verschiebungsstromterm $\mu_0\varepsilon_0\partial\vec E/\partial t$ weglassen. Dann wäre die Ampère-Gleichung bei einem ladenden Kondensator nicht konsistent.
