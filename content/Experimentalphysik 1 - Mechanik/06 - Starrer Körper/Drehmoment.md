---
fach: Experimentalphysik
semester: 1
kapitel: "06 - Starrer Körper"
aliases: [Drehmoment, Torque]
tags: [experimentalphysik, mechanik, rotation]
---
# Drehmoment (torque)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/rigid-body/gyroscope/)

Das Drehmoment beschreibt, wie stark eine Kraft eine Drehbewegung um einen gewählten Punkt oder eine Achse verändert. Nicht nur die Kraftgröße, auch Hebelarm und Richtung zählen.

## Definition
Für Ortsvektor $\vec r$ vom Drehpunkt zum Angriffspunkt:

$$
\vec\tau=\vec r\times\vec F,\qquad
|\tau|=rF\sin\theta=F\,r_\perp.
$$

Der Hebelarm $r_\perp$ ist der senkrechte Abstand der Wirkungslinie zur Drehachse.

## Rotationsdynamik
Um eine feste Achse gilt

$$
\sum\tau=I\alpha
$$

bei konstantem Trägheitsmoment $I$. Allgemeiner ist $\sum\vec\tau=d\vec L/dt$.

## Beispiel
Auf einen $25\,\mathrm{cm}$ langen Schraubenschlüssel wirkt senkrecht eine Kraft von $40\,\mathrm N$:

$$
\tau=0{,}25\cdot40=10\,\mathrm{N\,m}.
$$

Wirkt dieselbe Kraft entlang des Schlüssels, ist $\theta=0$ und das Drehmoment null.

## Verbindung
Das Drehmoment ändert den [[Drehimpuls]]. Für einen starren Körper bestimmt das [[Trägheitsmoment und Steinerscher Satz]], wie stark er darauf beschleunigt.

## Typische Fehler
- Abstand zum Drehpunkt statt senkrechtem Hebelarm verwenden.
- Drehpunkt beziehungsweise Achse nicht festlegen.
- Drehmoment als Kraft behandeln; Einheit ist Newtonmeter, aber die physikalische Größe ist verschieden.
