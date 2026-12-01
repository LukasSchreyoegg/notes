---
fach: Theoretische Physik
semester: 2
kapitel: "03 - Lagrange-Mechanik"
aliases: [cyclic coordinate, ignorable coordinate]
tags: [theoretische-physik, mechanik, lagrange]
---
# Zyklische Koordinaten (cyclic coordinates)

Eine Koordinate heißt zyklisch, wenn die Lagrange-Funktion nicht ausdrücklich von ihr abhängt. Dann ist der zugehörige generalisierte Impuls erhalten.

## Aussage und Grund
Für $\partial L/\partial q_j=0$ wird die Euler-Lagrange-Gleichung zu
$$
\frac{d}{dt}\frac{\partial L}{\partial\dot q_j}=0
\quad\Longrightarrow\quad
p_j:=\frac{\partial L}{\partial\dot q_j}=\text{konstant}.
$$
Die Koordinate selbst muss sich nicht konstant halten; erhalten ist ihr Impuls.

## Beispiel: Bewegung im Zentralpotential
In Polarkoordinaten ist
$$
L=\frac12m(\dot r^2+r^2\dot\varphi^2)-U(r).
$$
Der Winkel $\varphi$ kommt nicht explizit vor, also
$$
p_\varphi=\frac{\partial L}{\partial\dot\varphi}=mr^2\dot\varphi=L
$$
ist erhalten. Das ist die [[Zentralkraft und Drehimpulserhaltung|Drehimpulserhaltung]].

## Warum hilft das?
Eine Erhaltungsgröße kann eine Bewegungsgleichung integrieren und manchmal eine Koordinate eliminieren. Bei einer zyklischen Koordinate reduziert sich das Problem daher oft auf weniger Freiheitsgrade.

**Typischer Fehler:** $\dot q=0$ folgern. Zyklisch bedeutet $L$ hängt nicht von $q$ ab; $q$ kann sich sehr wohl bewegen.
