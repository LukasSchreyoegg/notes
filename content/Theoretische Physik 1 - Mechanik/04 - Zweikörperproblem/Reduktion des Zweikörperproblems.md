---
fach: Theoretische Physik
semester: 2
kapitel: "04 - Zweikörperproblem"
aliases: [two-body reduction, Schwerpunkt- und Relativkoordinaten]
tags: [theoretische-physik, mechanik]
---
# Reduktion des Zweikörperproblems (two-body reduction)

Zwei wechselwirkende Teilchen scheinen zwei gekoppelte Bewegungen zu haben. Wenn die Kraft nur vom Abstand abhängt, zerfällt das Problem in eine freie Schwerpunktbewegung und eine Einteilchenbewegung mit reduzierter Masse.

## Koordinatenwechsel
Für Massen $m_1,m_2$ und Orte $\vec r_1,\vec r_2$ definiere
$$
\vec R=\frac{m_1\vec r_1+m_2\vec r_2}{M},\qquad
\vec r=\vec r_1-\vec r_2,
\qquad M=m_1+m_2,
$$
und $\mu=m_1m_2/M$. Die kinetische Energie wird
$$
T=\frac12M\dot{\vec R}^{,2}+\frac12\mu\dot{\vec r}^{,2}.
$$
Für ein Potential $U(|\vec r_1-\vec r_2|)=U(r)$ hängt nur der Relativteil vom Potential ab:
$$
L=\frac12M\dot{\vec R}^{,2}+\left(\frac12\mu\dot{\vec r}^{,2}-U(r)\right).
$$

## Bedeutung
Der Schwerpunkt folgt der äußeren Kraftbilanz. Im Schwerpunktssystem ist $\vec R$ konstant; die relative Bewegung ist wie die Bewegung eines Teilchens der Masse $\mu$ im Potential $U(r)$.

**Grenzfall:** Ist $m_2\gg m_1$, dann $\mu\approx m_1$: Das schwere Teilchen wirkt fast unbeweglich.

Diese Reduktion führt direkt zum [[Effektives Potential]] und zum [[Kepler-Problem]]. Sie ist ein Spezialfall der Schwerpunktidee für [[Systeme von Massenpunkten]].

**Typischer Fehler:** Die reduzierte Masse mit der Gesamtmasse verwechseln oder das Potential mit einem zusätzlichen Faktor $\mu$ multiplizieren.
