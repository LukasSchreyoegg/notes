---
fach: Theoretische Physik
semester: 2
aliases: [Lagrange, Lagrange-Gleichungen 2. Art, Lagrange-Funktion, Euler-Lagrange, Warum Lagrange statt Newton]
tags: [theoretische-physik, mechanik, lagrange]
---
# Lagrange-Formalismus (Lagrange-Gleichungen 2. Art)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/analytical-mechanics/least-action/)

Statt Kräfte als Vektoren zu zerlegen, schreibt man zwei Skalare hin, kinetische und potentielle Energie, und leitet ab. Zwangskräfte wie die Seilkraft tauchen gar nicht erst auf.

![[Newton_vs_Lagrange.svg]]

## Warum nicht einfach Newton?
**Newton braucht alle Kräfte als Vektoren.**
Auch die Zwangskräfte (Seilkraft, Normalkraft), die man gar nicht kennt und oft gar nicht wissen will. Dazu muss man jede Kraft in Komponenten zerlegen.

**Newton denkt kartesisch.**
Bewegt sich etwas auf einem Kreis, muss man Beschleunigungen in Polarkoordinaten kennen ($-l\dot\theta^2$, $l\ddot\theta$, Coriolis …).

**Lagrange dreht das um.**
- Man wählt Koordinaten, die zum Problem passen (beim Pendel nur $\theta$).
- Man schreibt nur $T$ und $U$ hin, zwei Zahlen statt Vektoren.
- Zwangskräfte stehen senkrecht zur erlaubten Bewegung, leisten keine Arbeit und kommen in $T$ und $U$ nicht vor.

Die Physik ist dieselbe: Für $L = \tfrac12 m\dot x^2 - U(x)$ liefert Lagrange genau $m\ddot x = -U'(x)$.

## Formalismus
**Formal:**
$$L(q, \dot q, t) = T - U, \qquad \frac{d}{dt}\left(\frac{\partial L}{\partial \dot q_i}\right) = \frac{\partial L}{\partial q_i}, \quad i = 1, \dots, N$$

- $q_i$: generalisierte Koordinaten, so viele wie Freiheitsgrade (Winkel, Abstände …)
- $L = T - U$: das Minus ist wesentlich. $T + U$ wäre die Energie.
- $\dfrac{\partial L}{\partial \dot q_i}$: generalisierter Impuls (beim Pendel der Drehimpuls $ml^2\dot\theta$)
- $\dfrac{d}{dt}$: **totale** Zeitableitung, mit Produkt- und Kettenregel
- $\dfrac{\partial L}{\partial q_i}$: generalisierte Kraft

**Das Rezept in vier Schritten:**
1. Koordinaten $q_i$ wählen, Ortsvektoren $\vec r$ darin ausdrücken.
2. $T = \tfrac12 m\dot{\vec r}^{\,2}$ und $U$ in den $q_i$ hinschreiben.
3. $L = T - U$ bilden.
4. Für jedes $q_i$: $\partial L/\partial\dot q_i$, dessen totale Zeitableitung, $\partial L/\partial q_i$ → gleichsetzen.

## Warum funktioniert das?
**Hinter $L$ steckt ein Extremalprinzip.**
Die echte Bahn macht die Wirkung $S = \int L\,dt$ stationär ([[Prinzip der stationären Wirkung]]). Die Euler-Lagrange-Gleichung ist genau die Bedingung dafür ([[Euler-Lagrange-Gleichung]], Ana 2).

**Die Gleichung hängt nicht an einer speziellen Koordinatenwahl.**
Bei einem glatten, invertierbaren Koordinatenwechsel beschreibt dieselbe Bahn dieselbe Wirkung. Deshalb kann man die Euler-Lagrange-Gleichungen auch in passenden verallgemeinerten Koordinaten aufstellen. Die Koordinaten müssen dabei regulär sein; ein Wechsel mit verschwindender Ableitung ist an dieser Stelle keine zulässige glatte Umparametrisierung.

**Ideale Zwangskräfte müssen nicht als unbekannte Kräfte mitgeführt werden.**
Bei idealen festen Zwangsbedingungen steht die Zwangskraft senkrecht auf jeder erlaubten virtuellen Verschiebung. Parametrisiert man direkt nur die erlaubten Bewegungen, leistet sie deshalb keine virtuelle Arbeit und erscheint nicht als generalisierte Kraft. Die Zwangsbedingung kann trotzdem in der Kinematik stecken; die Zwangskraft lässt sich anschließend aus der Bewegung bestimmen.

## Beispiel 1: Fadenpendel, beide Wege
**Newton** (Komponenten entlang der Bahn und entlang des Fadens):
$$
\begin{aligned}
\text{tangential:} \quad m\,l\ddot\theta &= -mg\sin\theta \\
\text{radial:} \quad -m\,l\dot\theta^2 &= mg\cos\theta - S && S \text{ unbekannt} \\
\ddot\theta + \tfrac{g}{l}\sin\theta &= 0
\end{aligned}
$$
Dafür muss man wissen, dass die Bahnbeschleunigung $l\ddot\theta$ und die Zentripetalbeschleunigung $l\dot\theta^2$ ist, und die Kräfte richtig zerlegen.

**Lagrange** ($y$ nach oben, Aufhängepunkt im Ursprung):
$$
\begin{aligned}
x &= l\sin\theta, & y &= -l\cos\theta \\
\dot x &= l\dot\theta\cos\theta, & \dot y &= l\dot\theta\sin\theta \\[4pt]
T &= \tfrac12 m\left(\dot x^2 + \dot y^2\right) = \tfrac12 m l^2\dot\theta^2\left(\cos^2\theta + \sin^2\theta\right) = \tfrac12 m l^2\dot\theta^2 \\
U &= mgy = -mgl\cos\theta \\
L &= \tfrac12 m l^2\dot\theta^2 + mgl\cos\theta \\[4pt]
\frac{\partial L}{\partial\dot\theta} &= ml^2\dot\theta \quad\Rightarrow\quad \frac{d}{dt}\frac{\partial L}{\partial\dot\theta} = ml^2\ddot\theta \\
\frac{\partial L}{\partial\theta} &= -mgl\sin\theta \\[4pt]
ml^2\ddot\theta &= -mgl\sin\theta \\
\ddot\theta + \tfrac{g}{l}\sin\theta &= 0
\end{aligned}
$$
Dasselbe Ergebnis, ohne dass die Seilkraft $S$ je vorkam.

## Beispiel 2: Federpendel (Masse an einer Feder, die schwingt *und* länger wird)
Zwei Koordinaten: Dehnung $x$ (Ruhelänge $l$) und Winkel $\theta$. Mit Newton bräuchte man hier Zentrifugal- und Corioliskraft. Bei Lagrange kommen sie von selbst.
$$
\begin{aligned}
\vec r &= (l + x)\begin{pmatrix}\sin\theta \\ -\cos\theta\end{pmatrix} \\
\dot{\vec r}^{\,2} &= \dot x^2 + (l + x)^2\dot\theta^2 && \text{Polarkoordinaten} \\[4pt]
T &= \tfrac{m}{2}\left(\dot x^2 + (l + x)^2\dot\theta^2\right) \\
U &= -mg\,(l + x)\cos\theta + \tfrac12 kx^2 \\
L &= \tfrac{m}{2}\left(\dot x^2 + (l + x)^2\dot\theta^2\right) + mg\,(l + x)\cos\theta - \tfrac12 kx^2
\end{aligned}
$$

**$x$-Gleichung:**
$$
\begin{aligned}
\frac{\partial L}{\partial\dot x} &= m\dot x \quad\Rightarrow\quad \frac{d}{dt}\frac{\partial L}{\partial\dot x} = m\ddot x \\
\frac{\partial L}{\partial x} &= m(l + x)\dot\theta^2 + mg\cos\theta - kx \\
m\ddot x &= \underbrace{m(l + x)\dot\theta^2}_{\text{Zentrifugal}} + mg\cos\theta - kx
\end{aligned}
$$

**$\theta$-Gleichung:**
$$
\begin{aligned}
\frac{\partial L}{\partial\dot\theta} &= m(l + x)^2\dot\theta \\
\frac{d}{dt}\frac{\partial L}{\partial\dot\theta} &= m(l + x)^2\ddot\theta + 2m(l + x)\,\dot x\,\dot\theta && \text{Produkt- und Kettenregel} \\
\frac{\partial L}{\partial\theta} &= -mg\,(l + x)\sin\theta \\
m(l + x)^2\ddot\theta + 2m(l + x)\,\dot x\,\dot\theta &= -mg\,(l + x)\sin\theta && :\ m(l + x) \\
(l + x)\,\ddot\theta + \underbrace{2\dot x\,\dot\theta}_{\text{Coriolis}} &= -g\sin\theta
\end{aligned}
$$
Für $x = 0$ (starrer Faden) bleibt das Fadenpendel aus Beispiel 1.

## Typische Fehler
- $\frac{d}{dt}\frac{\partial L}{\partial\dot q}$ als partielle statt totale Ableitung. Dann fehlen Terme wie $2\dot x\dot\theta$.
- $T$ in den neuen Koordinaten raten, statt über $\dot{\vec r}^{\,2}$ herzuleiten. Mischterme gehen dabei verloren.
- Vorzeichen von $U$: Zeigt die $y$-Achse nach oben, ist $U = +mgy$.
- $L = T + U$ statt $T - U$.
