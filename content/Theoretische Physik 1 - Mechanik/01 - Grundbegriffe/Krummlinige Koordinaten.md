---
fach: Theoretische Physik
semester: 2
kapitel: "01 - Grundbegriffe"
aliases: [curvilinear coordinates, generalisierte Koordinaten]
tags: [theoretische-physik, mechanik]
---
# Krummlinige Koordinaten (curvilinear coordinates)

Kartesische Koordinaten sind nicht immer die bequemsten: Ein Pendel bewegt sich auf einem Kreis, ein Zentralfeld hängt nur vom Abstand ab. Krummlinige Koordinaten passen sich an solche Geometrien an.

## Koordinaten und Maßfaktoren
Ein Punkt wird durch Koordinaten $q_1,q_2,q_3$ beschrieben. Die Ortsänderung lautet
$$
d\vec r=\sum_i \frac{\partial\vec r}{\partial q_i}\,dq_i
=\sum_i h_i\,\vec e_i\,dq_i,
$$
wobei $h_i=\left|\partial\vec r/\partial q_i\right|$ der Maßfaktor ist. Für orthogonale Koordinaten stehen die Richtungen $\vec e_i$ senkrecht aufeinander, also
$$
ds^2=\sum_i h_i^2\,dq_i^2,\qquad
v^2=\sum_i h_i^2\dot q_i^2.
$$

## Beispiel: Polarkoordinaten in der Ebene
Mit $x=r\cos\varphi$, $y=r\sin\varphi$ sind $h_r=1$ und $h_\varphi=r$. Daher
$$
\begin{aligned}
ds^2&=dr^2+r^2d\varphi^2,\\
v^2&=\dot r^2+r^2\dot\varphi^2,\\
T&=\frac12m\left(\dot r^2+r^2\dot\varphi^2\right).
\end{aligned}
$$
Der Faktor $r^2$ ist kein zusätzlicher physikalischer Effekt: Ein Winkel-Schritt $d\varphi$ entspricht auf einem Kreis mit Radius $r$ der Strecke $r,d\varphi$.

## Warum ist das nützlich?
Bei einer Zwangsbewegung kann eine Koordinate entfallen. Beim starren Pendel genügt der Winkel $\varphi$; die Länge bleibt konstant. So wird die Wahl der Koordinaten zur Wahl der Freiheitsgrade im [[Lagrange-Formalismus]].

**Typischer Fehler:** $v^2$ in Polarkoordinaten als $\dot r^2+\dot\varphi^2$ schreiben. Winkelgeschwindigkeit hat die Einheit $1/\mathrm{s}$; erst $r\dot\varphi$ ist eine Geschwindigkeit.
