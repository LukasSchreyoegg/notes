---
fach: Experimentalphysik
semester: 1
kapitel: "02 - Kinematik"
aliases: [schiefer Wurf, projectile motion]
tags: [experimentalphysik, mechanik, kinematik]
---
# Wurf (projectile motion)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/motion/projectile/)

Ohne Luftwiderstand sind Horizontal- und Vertikalbewegung unabhängig: horizontal bleibt die Geschwindigkeit konstant, vertikal beschleunigt die Schwerkraft nach unten.

## Modell
Für Startgeschwindigkeit $v_0$ unter Winkel $\theta$:

$$
x(t)=x_0+v_0\cos\theta\,t,\qquad
y(t)=y_0+v_0\sin\theta\,t-\tfrac12gt^2.
$$

Die Bahn ist eine Parabel. Die Formeln setzen konstantes $g$ und vernachlässigbaren Luftwiderstand voraus.

## Beispiel: gleicher Start- und Landepunkt
Ein Ball startet mit $v_0=20\,\mathrm{m/s}$ bei $\theta=30^\circ$. Mit $g=9{,}81\,\mathrm{m/s^2}$:

$$
v_x=20\cos30^\circ=17{,}3\,\mathrm{m/s},\quad
v_y=20\sin30^\circ=10\,\mathrm{m/s}.
$$

Bei der Landung ist $y(t)-y_0=0$; außer $t=0$ ergibt das $t=2v_y/g=2{,}04\,\mathrm s$. Die Reichweite ist $x=v_xt=35{,}3\,\mathrm m$; die maximale Höhe beträgt $v_y^2/(2g)=5{,}10\,\mathrm m$.

## Typische Fehler
- Für den Flugweg die Gesamtgeschwindigkeit statt ihrer Komponenten verwenden.
- Die symmetrische Flugzeit $2v_y/g$ benutzen, wenn Start- und Landepunkt unterschiedlich hoch liegen.
- Den Luftwiderstand stillschweigend ignorieren, obwohl er in der Aufgabe relevant ist.
