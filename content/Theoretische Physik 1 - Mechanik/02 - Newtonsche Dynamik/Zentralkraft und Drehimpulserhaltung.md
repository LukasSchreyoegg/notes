---
fach: Theoretische Physik
semester: 2
kapitel: "02 - Newtonsche Dynamik"
aliases: [central force, Drehimpulserhaltung bei Zentralkräften]
tags: [theoretische-physik, mechanik]
---
# Zentralkraft und Drehimpulserhaltung (central force and angular momentum conservation)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/orbits/kepler/)

Eine Zentralkraft zeigt immer zum selben Zentrum und hängt nur vom Abstand ab: $\vec F=F(r)\vec e_r$. Weil ihr Hebelarm parallel zur Kraft ist, erzeugt sie kein Drehmoment um das Zentrum.

## Drehimpuls bleibt konstant
Für $\vec L=\vec r\times\vec p$ gilt
$$
\frac{d\vec L}{dt}=\vec r\times\vec F=0.
$$
Also bleiben Betrag und Richtung von $\vec L$ erhalten. Die Bahn liegt in einer festen Ebene senkrecht zu $\vec L$.

## Flächensatz
In einer kurzen Zeit $dt$ überstreicht der Radiusvektor die Fläche
$$
dA=\frac12|\vec r\times d\vec r|=\frac{L}{2m}\,dt.
$$
Gleiche Zeiten bedeuten gleiche Flächen. In Polarkoordinaten ist $L=mr^2\dot\varphi$, daher
$$
\dot A=\frac12r^2\dot\varphi=\frac{L}{2m}=\text{konstant}.
$$

**Beispiel:** Ein Planet bewegt sich nahe dem Zentralstern schneller, wenn er näher am Stern ist: Bei kleinerem $r$ muss $\dot\varphi$ größer sein, damit $r^2\dot\varphi$ konstant bleibt.

Die Bewegung lässt sich deshalb auf eine Ebene und später auf ein eindimensionales Problem mit einem [[Effektives Potential]] reduzieren. Das Kepler-Problem ist ein wichtiger Spezialfall.

**Typischer Fehler:** Nur zu sagen, die Kraft sei radial. Entscheidend für Drehimpulserhaltung ist, dass das Drehmoment um den gewählten Ursprung verschwindet.
