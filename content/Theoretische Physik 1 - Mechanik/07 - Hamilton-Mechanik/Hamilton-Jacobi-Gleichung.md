---
fach: Theoretische Physik
semester: 2
kapitel: "07 - Hamilton-Mechanik"
aliases: [Hamilton-Jacobi equation, Hamilton-Jacobi-Formalismus]
tags: [theoretische-physik, mechanik, hamilton]
---
# Hamilton-Jacobi-Gleichung (Hamilton-Jacobi equation)

Die Hamilton-Jacobi-Gleichung verpackt die klassische Dynamik in eine einzige partielle Differentialgleichung für die Wirkungsfunktion $S(q,t)$. Eine passende Lösung kann die Bewegung vollständig integrieren.

## Gleichung
Setzt man die Impulse als Ableitungen der Wirkung an,
$$
p_i=\frac{\partial S}{\partial q_i},
$$
so wird die Hamilton-Funktion zur Gleichung
$$
H\left(q_1,\ldots,q_n,\frac{\partial S}{\partial q_1},\ldots,\frac{\partial S}{\partial q_n},t\right)+\frac{\partial S}{\partial t}=0.
$$
Eine vollständige Lösung enthält genügend freie Konstanten, um die Anfangsbedingungen festzulegen.

## Beispiel: freies Teilchen
Für $H=p^2/(2m)$ ist
$$
S(x,t)=px-\frac{p^2}{2m}t
$$
eine Lösung, denn $S_x=p$ und $S_t=-p^2/(2m)$; die beiden Terme der Gleichung heben sich auf.

## Verbindung zum kanonischen Formalismus
Die Wirkung dient als erzeugende Funktion einer [[Kanonische Transformation|kanonischen Transformation]]. In den neuen Variablen wird die Dynamik so einfach wie möglich; bei vollständiger Integration bleiben die neuen Impulse konstant.

**Typischer Fehler:** $S$ mit der momentanen Lagrange-Funktion $L$ verwechseln. $S$ hängt von Ort und Zeit als Funktion ab; entlang einer Bahn entspricht ihre Änderung der integrierten Wirkung.
