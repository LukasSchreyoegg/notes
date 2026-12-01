---
fach: Experimentalphysik
semester: 2
kapitel: "03 - Magnetostatik"
aliases: [Biot-Savart-Gesetz, Biot–Savart law]
tags: [experimentalphysik, elektrodynamik, magnetostatik]
---
# Biot-Savart-Gesetz (Biot–Savart law)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/magnetic-field-simulator/)

Das Biot-Savart-Gesetz berechnet das Magnetfeld eines stationären Stroms, indem man die Beiträge kleiner Leiterstücke addiert.

## Gesetz
Für ein Stromelement $I\,d\vec\ell$ und Beobachtungspunkt im Abstand $r$:

$$
d\vec B=\frac{\mu_0}{4\pi}\frac{I\,d\vec\ell\times\hat{\vec r}}{r^2}.
$$

$\hat{\vec r}$ zeigt vom Stromelement zum Beobachtungspunkt. Die Richtung folgt aus dem Kreuzprodukt beziehungsweise der rechten-Hand-Regel.

## Langer gerader Leiter
Durch Integration über einen unendlich langen Draht erhält man im Abstand $r$:

$$
B(r)=\frac{\mu_0 I}{2\pi r}.
$$

Die Feldlinien sind konzentrische Kreise um den Leiter.

## Beispiel
Ein langer Draht führt $I=5{,}0\,\mathrm A$. In $r=0{,}10\,\mathrm m$ Abstand:

$$
B=\frac{4\pi\cdot10^{-7}\cdot5}{2\pi\cdot0{,}10}
=1{,}0\cdot10^{-5}\,\mathrm T.
$$

## Verbindung
Für symmetrische Geometrien lässt sich dasselbe Feld oft einfacher über das [[Ampèresches Gesetz]] finden. Auf bewegte Ladungen wirkt es über die [[Lorentzkraft]].

## Typische Fehler
- $r$ statt $r^2$ in der differentiellen Form einsetzen.
- $\hat r$ falsch orientieren: Es zeigt vom Stromelement zum Feldpunkt.
