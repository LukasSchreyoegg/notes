---
fach: Experimentalphysik
semester: 2
kapitel: "02 - Elektrischer Strom"
aliases: [Stromdichte, Kontinuitätsgleichung, current density]
tags: [experimentalphysik, elektrodynamik, strom]
---
# Stromdichte und Kontinuitätsgleichung (current density)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/currents/drift/)

Stromstärke zählt, wie viel Ladung pro Zeit durch eine Fläche fließt. Die Stromdichte zeigt zusätzlich, in welche Richtung und wie konzentriert der Strom fließt.

## Stromdichte

$$
I=\frac{dQ}{dt},\qquad
I=\int_A\vec j\cdot d\vec A.
$$

Bei gleichförmiger Stromdichte senkrecht zur Fläche: $I=jA$. Für Ladungsträgerdichte $n$, Ladung $q$ und Driftgeschwindigkeit $\vec v_d$ gilt $\vec j=nq\vec v_d$.

## Ladungserhaltung
Ladung kann nicht verschwinden. Lokale Ladungsbilanz:

$$
\frac{\partial\rho}{\partial t}+\nabla\cdot\vec j=0.
$$

Fließt mehr Strom aus einem Volumen heraus als hinein, nimmt die darin gespeicherte Ladung ab.

## Beispiel
Durch einen Leiterquerschnitt $A=2\,\mathrm{mm^2}$ fließt gleichmäßig $I=4\,\mathrm A$:

$$
j=I/A=2{,}0\cdot10^6\,\mathrm{A/m^2}.
$$

## Verbindung
In einem ohmschen Material ist Stromdichte proportional zum Feld: [[Ohmsches Gesetz]]. In Schaltungen drücken Knotenregeln Ladungserhaltung aus: [[Kirchhoffsche Regeln]].

## Typische Fehler
- Stromdichte und Stromstärke verwechseln; $j$ hängt von der Fläche ab.
- In der Kontinuitätsgleichung das Vorzeichen von $\nabla\cdot j$ vertauschen.
