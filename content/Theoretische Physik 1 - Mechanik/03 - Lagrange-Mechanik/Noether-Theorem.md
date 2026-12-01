---
fach: Theoretische Physik
semester: 2
kapitel: "03 - Lagrange-Mechanik"
aliases: [Noether theorem, Noether-Satz]
tags: [theoretische-physik, mechanik, lagrange]
---
# Noether-Theorem (Noether's theorem)

Jede stetige Symmetrie der Wirkung führt zu einer Erhaltungsgröße. Das Theorem erklärt, warum Symmetrien in der Mechanik so oft mit Impuls-, Drehimpuls- oder Energieerhaltung zusammen auftreten.

## Einfacher Fall
Ändert eine kontinuierliche Koordinatenverschiebung $q_i\mapsto q_i+\epsilon\,\delta q_i$ die Lagrange-Funktion nicht, dann ist
$$
Q=\sum_i\frac{\partial L}{\partial\dot q_i}\,\delta q_i
$$
erhalten. Allgemeiner darf sich $L$ um eine totale Zeitableitung ändern; dann enthält $Q$ einen zusätzlichen Randterm.

## Drei wichtige Beispiele
| Symmetrie | Erhaltungsgröße | Bedeutung |
|---|---|---|
| Verschiebung der Zeit | Energie (bei zeitunabhängigem $L$) | gleiche Dynamik zu jeder Zeit |
| Verschiebung im Raum | Gesamtimpuls | keine ausgezeichnete Position |
| Drehung | Drehimpuls | keine ausgezeichnete Richtung |

**Beispiel:** Hängt $L$ nicht vom Winkel $\varphi$ ab, ist dieser zyklisch und $p_\varphi$ bleibt erhalten. Das ist der konkrete Koordinatenfall des Symmetrieprinzips aus den [[Zyklische Koordinaten|zyklischen Koordinaten]].

Das [[Prinzip der stationären Wirkung]] macht die Aussage besonders stark: Die Symmetrie muss nicht direkt in einer einzelnen Bewegungsgleichung gesucht werden, sondern in der Wirkung.

**Typischer Fehler:** Eine Symmetrie des Potentials allein genügt nicht immer. Maßgeblich ist die Symmetrie der gesamten Dynamik beziehungsweise der Wirkung.
