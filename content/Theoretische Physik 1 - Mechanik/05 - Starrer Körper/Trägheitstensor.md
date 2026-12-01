---
fach: Theoretische Physik
semester: 2
kapitel: "05 - Starrer Körper"
aliases: [inertia tensor, Massenträgheitstensor]
tags: [theoretische-physik, mechanik, starrer-koerper]
---
# Trägheitstensor (inertia tensor)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/rigid-body/free-rotation/)

Bei einem starren Körper hängt der Drehimpuls im Allgemeinen nicht parallel zur Winkelgeschwindigkeit. Der Trägheitstensor beschreibt diese Richtungs- und Massenverteilung.

## Definition
Für eine Massenverteilung mit Ortsvektor $\vec r$ relativ zum gewählten Bezugspunkt ist
$$
I_{ij}=\int \rho(\vec r)\left(r^2\delta_{ij}-x_i x_j\right)dV.
$$
Für diskrete Massen ersetzt man das Integral durch $\sum_a m_a(r_a^2\delta_{ij}-x_{a,i}x_{a,j})$. Dann gilt
$$
\vec L=\mathbf I\,\vec\omega,\qquad
T_{\rm rot}=\frac12\vec\omega\cdot\mathbf I\vec\omega.
$$

## Hauptachsen
Der Trägheitstensor ist symmetrisch. Deshalb gibt es orthogonale Hauptachsen, in denen er diagonal ist: $\mathbf I=\operatorname{diag}(I_1,I_2,I_3)$. Dort gilt komponentenweise $L_i=I_i\omega_i$.

**Beispiel: dünner Ring.** Um seine Symmetrieachse ist jeder Massenpunkt im gleichen Abstand $R$, daher $I_z=mR^2$. Um eine Achse durch den Mittelpunkt in der Ringebene ist der Wert wegen des Satzes von den senkrechten Achsen $I_x=I_y=\tfrac12mR^2$.

Die Wahl des Bezugspunkts ist wichtig. Verschiebt man die Achse, ändert sich $\mathbf I$; für eine Achse parallel zur Schwerpunktachse gilt der [[Trägheitsmoment und Steinerscher Satz|Satz von Steiner]]. Die Drehgleichungen in Hauptachsenform sind die [[Euler-Gleichungen]].

**Typischer Fehler:** $\vec L=I\vec\omega$ mit einem einzelnen Skalar für beliebige Rotationsachsen verwenden.
