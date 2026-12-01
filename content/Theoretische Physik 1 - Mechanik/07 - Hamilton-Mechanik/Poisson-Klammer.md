---
fach: Theoretische Physik
semester: 2
kapitel: "07 - Hamilton-Mechanik"
aliases: [Poisson bracket, Poisson-Klammern]
tags: [theoretische-physik, mechanik, hamilton]
---
# Poisson-Klammer (Poisson bracket)

Die Poisson-Klammer beschreibt, wie eine Größe im Hamilton-Formalismus zeitlich wächst. Sie zeigt außerdem direkt, ob eine Größe erhalten bleibt.

## Definition
Für Funktionen $F(q,p,t)$ und $G(q,p,t)$ ist
$$
\{F,G\}=\sum_i\left(\frac{\partial F}{\partial q_i}\frac{\partial G}{\partial p_i}-\frac{\partial F}{\partial p_i}\frac{\partial G}{\partial q_i}\right).
$$
Mit dieser Vorzeichenkonvention gilt
$$
\frac{dF}{dt}=\{F,H\}+\frac{\partial F}{\partial t}.
$$
Setzt man $F=q_i$ beziehungsweise $p_i$, erhält man die Hamilton-Gleichungen.

## Erhaltungsgrößen
Eine zeitunabhängige Größe $F$ ist erhalten, wenn $\{F,H\}=0$. Die fundamentalen Klammern sind $\{q_i,p_j\}=\delta_{ij}$, $\{q_i,q_j\}=0$ und $\{p_i,p_j\}=0$.

**Beispiel:** Für den Oszillator $H=p^2/(2m)+kx^2/2$ gilt $\{H,H\}=0$. Da $H$ selbst nicht explizit von der Zeit abhängt, bleibt die Energie konstant.

Die Klammer ist eine kompakte Form der [[Hamilton-Formalismus|Hamilton-Dynamik]]. Symmetrien führen zu Größen, die mit $H$ kommutieren; siehe [[Noether-Theorem]].

**Typischer Fehler:** Bei der Definition die Reihenfolge vertauschen. Es gilt $\{F,G\}=-\{G,F\}$.
