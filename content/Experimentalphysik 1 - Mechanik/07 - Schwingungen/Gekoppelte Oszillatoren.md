---
fach: Experimentalphysik
semester: 1
kapitel: "07 - Schwingungen"
aliases: [gekoppelte Schwingungen, coupled oscillators]
tags: [experimentalphysik, mechanik, schwingungen]
---
# Gekoppelte Oszillatoren (coupled oscillators)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/oscillations/coupled-pendulums/)

Bei gekoppelten Oszillatoren beeinflusst die Bewegung des einen die Kraft auf den anderen. Das System lässt sich in Normalmoden zerlegen, die jeweils mit einer eigenen Frequenz schwingen.

## Zwei gleiche Massen
Zwei Massen $m$ hängen je an einer Feder mit Konstante $k$ und sind zusätzlich durch eine Feder $\kappa$ gekoppelt:

$$
m\ddot x_1=-(k+\kappa)x_1+\kappa x_2,\qquad
m\ddot x_2=\kappa x_1-(k+\kappa)x_2.
$$

## Normalmoden
- **Gleichphasig:** $x_1=x_2$. Die Kopplungsfeder bleibt ungedehnt; $\omega_+=\sqrt{k/m}$.
- **Gegenphasig:** $x_1=-x_2$. Die Kopplungsfeder wird zusätzlich gedehnt; $\omega_-=\sqrt{(k+2\kappa)/m}$.

Jede Bewegung ist eine Überlagerung dieser beiden Moden.

## Beispiel
Für $m=1\,\mathrm{kg}$, $k=4\,\mathrm{N/m}$, $\kappa=1\,\mathrm{N/m}$:

$$
\omega_+=2{,}0\,\mathrm{s^{-1}},\qquad
\omega_-=\sqrt6=2{,}45\,\mathrm{s^{-1}}.
$$

Startet man nur eine Masse aus der Ruhelage, werden beide Moden angeregt. Ihre Überlagerung erzeugt einen periodischen Energieaustausch zwischen den Massen.

## Intuition
Die Normalmoden sind die Bewegungsmuster, die sich nicht gegenseitig verändern: Beide Massen schwingen dabei mit fester Phasenbeziehung.

## Verbindung
Jede Normalmode ist ein [[Harmonischer Oszillator]]. Bei vielen gekoppelten Massen entstehen viele Eigenfrequenzen und die Grundlage für Wellen in Ketten.

## Typische Fehler
- Die Kopplungsfeder in der Gleichphasenschwingung als gedehnt betrachten.
- Eine beliebige Anfangsbewegung als einzelne Normalmode behandeln.
