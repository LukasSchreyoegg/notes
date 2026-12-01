---
fach: Theoretische Physik
semester: 2
kapitel: "05 - Starrer Körper"
aliases: [Euler equations, Kreiselgleichungen]
tags: [theoretische-physik, mechanik, starrer-koerper]
---
# Euler-Gleichungen (Euler equations for rigid bodies)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/rigid-body/free-rotation/)

Die Euler-Gleichungen sind Newtons Drehgesetz in einem mitrotierenden körperfesten Koordinatensystem. Dort ist der Trägheitstensor konstant, aber die Basis selbst dreht sich.

## Drehgesetz im Körperrahmen
Für einen körperfesten Vektor gilt
$$
\left(\frac{d\vec L}{dt}\right)_{\!\rm inertial}
=\left(\frac{d\vec L}{dt}\right)_{\!\rm körper}+\vec\omega\times\vec L
=\vec\tau.
$$
In Hauptachsen mit $L_i=I_i\omega_i$ folgt
$$
\begin{aligned}
I_1\dot\omega_1+(I_3-I_2)\omega_2\omega_3&=\tau_1,\\
I_2\dot\omega_2+(I_1-I_3)\omega_3\omega_1&=\tau_2,\\
I_3\dot\omega_3+(I_2-I_1)\omega_1\omega_2&=\tau_3.
\end{aligned}
$$

## Was ist der Zusatzterm?
Der Term $\vec\omega\times\vec L$ erscheint, weil die körperfesten Achsen rotieren. Selbst wenn sich die Komponenten von $\vec L$ im Körperrahmen nicht ändern, kann sich seine Richtung im Inertialsystem ändern.

**Spezialfall:** Ist der Körper kugelsymmetrisch, $I_1=I_2=I_3$, verschwindet der Kreuzterm. Dann ist $\vec L$ parallel zu $\vec\omega$ und $\vec\tau=I\dot{\vec\omega}$.

Die Hauptmomente stammen aus dem [[Trägheitstensor]]. Beim [[Symmetrischer Kreisel und Euler-Winkel|symmetrischen Kreisel]] vereinfachen sich die Gleichungen wegen $I_1=I_2$.

**Typischer Fehler:** Die Ableitung im rotierenden Körperrahmen mit der inertialen Ableitung gleichsetzen.
