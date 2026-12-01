---
fach: Theoretische Physik
semester: 2
kapitel: "06 - Kleine Schwingungen"
aliases: [normal modes, Eigenmoden]
tags: [theoretische-physik, mechanik, schwingungen]
---
# Normalmoden (normal modes)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/oscillations/coupled-pendulums/)

Eine Normalmode ist eine kollektive Schwingungsform, bei der alle Koordinaten mit derselben Frequenz schwingen. Beliebige kleine Bewegungen entstehen als Überlagerung dieser einfachen Grundbewegungen.

## Eigenwertproblem
Für $M\ddot{\boldsymbol\eta}+K\boldsymbol\eta=0$ setzt man eine harmonische Bewegung $\boldsymbol\eta=\boldsymbol a\cos(\omega t+\phi)$ an. Es folgt
$$
(K-\omega^2M)\boldsymbol a=0.
$$
Nichttriviale Lösungen gibt es, wenn $\det(K-\omega^2M)=0$. Die Eigenwerte liefern $\omega^2$, die Eigenvektoren die Auslenkungsmuster.

## Beispiel: zwei gleiche Massen
Zwei Massen $m$ sind jeweils mit einer Wandfeder $k$ verbunden und zusätzlich durch eine Feder $k_c$ gekoppelt. Dann
$$
K=\begin{pmatrix}k+k_c&-k_c\\-k_c&k+k_c\end{pmatrix},\qquad M=mI.
$$
- Gleichphasig: $\boldsymbol a_+=(1,1)^T$, die Koppelfeder bleibt ungedehnt, also $\omega_+^2=k/m$.
- Gegenphasig: $\boldsymbol a_-=(1,-1)^T$, die Koppelfeder wird zusätzlich gedehnt, also $\omega_-^2=(k+2k_c)/m$.

Für entkoppelte Normalmoden lässt sich die Gesamtbewegung als Summe unabhängiger Oszillatoren lösen. Die Voraussetzung ist die Linearisierung bei [[Kleine Schwingungen|kleinen Schwingungen]]. In der Kontinuumsgrenze werden daraus Moden einer [[Schwingende Saite|schwingenden Saite]].

**Typischer Fehler:** Eine Eigenfrequenz mit einer Eigenform verwechseln: Das eine ist eine Zahl, das andere ein Vektor.
