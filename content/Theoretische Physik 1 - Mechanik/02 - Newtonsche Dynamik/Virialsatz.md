---
fach: Theoretische Physik
semester: 2
kapitel: "02 - Newtonsche Dynamik"
aliases: [virial theorem, Virialtheorem]
tags: [theoretische-physik, mechanik]
---
# Virialsatz (virial theorem)

Der Virialsatz verbindet zeitlich gemittelte kinetische und potentielle Energie eines gebundenen Systems. Er sagt nicht, wie die Bewegung zu jedem einzelnen Zeitpunkt aussieht, sondern liefert eine Langzeitbeziehung.

## Aussage
Für ein gebundenes System, bei dem der zeitliche Mittelwert der Ableitung von $\sum_i m_i\vec r_i\cdot\vec v_i$ verschwindet, gilt
$$
2\langle T\rangle+\left\langle\sum_i\vec r_i\cdot\vec F_i\right\rangle=0.
$$
Ist das Potential homogen vom Grad $n$, also $U(\lambda\vec r)=\lambda^nU(\vec r)$, folgt aus $\vec r\cdot\nabla U=nU$:
$$
2\langle T\rangle=n\langle U\rangle.
$$

**Beispiel: harmonischer Oszillator.** $U\propto x^2$ hat $n=2$. Daher ist $\langle T\rangle=\langle U\rangle$. Das stimmt mit der periodischen Energieumwandlung zwischen Feder und Bewegung überein.

Für ein Gravitationspotential $U\propto -1/r$ ist $n=-1$, also $2\langle T\rangle=-\langle U\rangle$ und $\langle E\rangle=-\langle T\rangle$.

**Voraussetzung:** Der Randterm muss im zeitlichen Mittel verschwinden, etwa bei gebundener periodischer Bewegung. Für eine ungebundene Bahn darf man die Relation nicht ohne Prüfung anwenden.

**Typischer Fehler:** Das Vorzeichen von $U$ bei $U\propto-1/r$ verlieren.
