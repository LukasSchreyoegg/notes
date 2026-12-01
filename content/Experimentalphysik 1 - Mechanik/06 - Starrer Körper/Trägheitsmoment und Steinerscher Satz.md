---
fach: Experimentalphysik
semester: 1
kapitel: "06 - Starrer Körper"
aliases: [Trägheitsmoment, Massenträgheitsmoment, Steiner theorem, parallel axis theorem]
tags: [experimentalphysik, mechanik, rotation]
---
# Trägheitsmoment und Steinerscher Satz (moment of inertia)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/rigid-body/free-rotation/)

Das Trägheitsmoment misst, wie schwer ein Körper um eine bestimmte Achse in Drehung zu versetzen ist. Masse weit von der Achse zählt besonders stark.

## Definition
Für Punktmassen $m_i$ im senkrechten Abstand $r_{\perp i}$ zur Drehachse:

$$
I=\sum_i m_i r_{\perp i}^2,\qquad
E_{\mathrm{rot}}=\tfrac12I\omega^2,\qquad
L=I\omega.
$$

Für kontinuierliche Körper: $I=\int r_\perp^2\,dm$.

## Steiner-Satz
Für eine Achse im Abstand $d$ von einer parallelen Schwerpunktachse:

$$
I_A=I_{\mathrm S}+Md^2.
$$

Das Zusatzglied entsteht, weil die ganze Masse um die zusätzliche Strecke $d$ weiter von der neuen Achse entfernt liegt.

## Beispiel: dünner Stab
Ein Stab der Länge $L$ und Masse $M$ hat um sein Zentrum $I_S=\frac1{12}ML^2$. Für die Achse am Ende ist $d=L/2$:

$$
I_A=\frac1{12}ML^2+M\left(\frac L2\right)^2=\frac13ML^2.
$$

## Warum die Achse dazugehört
Dasselbe Objekt hat verschiedene Trägheitsmomente, je nachdem, um welche Achse es rotiert. Das Moment bewirkt die Winkelbeschleunigung über das [[Drehmoment]].

## Typische Fehler
- $r$ statt des senkrechten Abstands zur Achse einsetzen.
- Steinersatz mit beliebigen, nicht parallelen Achsen verwenden.
- Masse außerhalb des Quadrats in $I=\sum mr^2$ platzieren.
