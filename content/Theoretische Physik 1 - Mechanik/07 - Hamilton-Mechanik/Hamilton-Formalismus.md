---
fach: Theoretische Physik
semester: 2
kapitel: "07 - Hamilton-Mechanik"
aliases: [Hamiltonian formalism, Hamilton-Gleichungen]
tags: [theoretische-physik, mechanik, hamilton]
---
# Hamilton-Formalismus (Hamiltonian formalism)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/analytical-mechanics/phase-space/)

Der Hamilton-Formalismus beschreibt die Bewegung mit Koordinaten und Impulsen. Statt einer Bewegungsgleichung zweiter Ordnung erhält man ein gekoppeltes System erster Ordnung im Phasenraum.

## Von Lagrange zu Hamilton
Für eine Lagrange-Funktion $L(q,\dot q,t)$ definiert man den kanonischen Impuls
$$
p_i=\frac{\partial L}{\partial\dot q_i}.
$$
Wenn sich die Geschwindigkeiten eindeutig durch $q,p,t$ ausdrücken lassen, ist die Hamilton-Funktion die Legendre-Transformation
$$
H(q,p,t)=\sum_i p_i\dot q_i-L(q,\dot q,t).
$$
Die Bewegungsgleichungen lauten
$$
\dot q_i=\frac{\partial H}{\partial p_i},\qquad
\dot p_i=-\frac{\partial H}{\partial q_i}.
$$

## Rezept
1. $p_i=\partial L/\partial\dot q_i$ berechnen und nach $\dot q_i$ auflösen.
2. $H=\sum_i p_i\dot q_i-L$ bilden und Geschwindigkeiten eliminieren.
3. Die beiden Hamilton-Gleichungen für jedes Paar $(q_i,p_i)$ aufstellen.

## Beispiel: harmonischer Oszillator
Für $L=\tfrac12m\dot q^2-\tfrac12kq^2$ gilt $p=m\dot q$ und
$$
H=\frac{p^2}{2m}+\frac12kq^2,\qquad
\dot q=\frac{p}{m},\quad \dot p=-kq.
$$
Damit folgt $m\ddot q=-kq$.

Bei natürlichen Systemen ist $H$ die Gesamtenergie. Allgemein ist $H$ die Legendre-transformierte Funktion und muss nicht ohne Weiteres als Energie interpretiert werden. Die Zustände $(q,p)$ bilden den [[Phasenraum]]; [[Poisson-Klammer|Poisson-Klammern]] machen Erhaltungsgrößen und Dynamik kompakt.

**Typischer Fehler:** Den Impuls immer mit $m\dot q$ gleichsetzen. Das gilt nur für einfache kartesische Koordinaten und passende kinetische Energie.
