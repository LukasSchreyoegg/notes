---
fach: Theoretische Physik
semester: 2
kapitel: "05 - Starrer Körper"
aliases: [symmetric top, Euler angles, symmetrischer Kreisel]
tags: [theoretische-physik, mechanik, starrer-koerper]
---
# Symmetrischer Kreisel und Euler-Winkel (symmetric top and Euler angles)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/rigid-body/gyroscope/)

Ein symmetrischer Kreisel hat zwei gleiche Hauptträgheitsmomente, $I_1=I_2=I$, und eine ausgezeichnete Symmetrieachse mit Moment $I_3$. Euler-Winkel beschreiben, wie seine Achse im Raum liegt und wie der Körper um sie rotiert.

## Winkel und Energie
Wir verwenden die übliche $z$-$x$-$z$-Konvention: $\varphi$ beschreibt die Drehung um die raumfeste Vertikale, $\theta$ die Neigung der Symmetrieachse gegen die nach oben gerichtete Vertikale, $\psi$ die Eigendrehung. Dann
$$
T=\frac12I\left(\dot\theta^2+\dot\varphi^2\sin^2\theta\right)
+\frac12I_3\left(\dot\psi+\dot\varphi\cos\theta\right)^2.
$$
Bei Schwerpunktabstand $\ell$ und Masse $M$ ist im Schwerefeld $U=Mg\ell\cos\theta$.

## Erhaltungsgrößen und Nutation
Da $\varphi$ und $\psi$ nicht explizit in $L=T-U$ vorkommen, sind beide zyklisch:
$$
\begin{gathered}
p_\psi=I_3(\dot\psi+\dot\varphi\cos\theta)=\text{konstant},\\
p_\varphi=I\dot\varphi\sin^2\theta+p_\psi\cos\theta=\text{konstant}.
\end{gathered}
$$
Die Neigung $\theta$ kann sich dennoch ändern; dieses „Nicken“ heißt Nutation. Bei gleichförmiger Präzession bleibt $\theta$ konstant.

Die Gleichungen folgen aus dem [[Lagrange-Formalismus]] und den [[Zyklische Koordinaten|zyklischen Koordinaten]]. Die allgemeinen Rotationsgleichungen dazu sind die [[Euler-Gleichungen]].

**Typische Fehler:** Euler-Winkel-Konventionen mischen; Vorzeichen und Winkelbedeutung hängen von der Konvention ab. Bei $\sin\theta=0$ wird die Winkelbeschreibung singulär, obwohl der Körperzustand glatt sein kann.
