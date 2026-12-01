---
fach: Analysis
semester: 2
kapitel: "02 - Normierte Räume"
aliases: [Operatornorm, induzierte Norm, operator norm]
tags: [analysis]
---
# Operatornorm (operator norm)

Die Operatornorm misst die größte Verstärkung, die eine lineare Abbildung auf einem Einheitsvektor erreichen kann.

## Definition
Für lineare $A:X\to Y$ zwischen normierten Räumen:

$$
\|A\|=\sup_{\|x\|_X=1}\|Ax\|_Y
=\sup_{x\ne0}\frac{\|Ax\|_Y}{\|x\|_X}.
$$

Sie ist die kleinste Konstante $C$, für die $\|Ax\|_Y\le C\|x\|_X$ für alle $x$ gilt.

## Folgen
- $A$ ist genau dann beschränkt, wenn $\|A\|<\infty$.
- Beschränkte lineare Abbildungen sind stetig.
- $\|AB\|\le\|A\|\,\|B\|$.

In endlichdimensionalen Räumen ist jede lineare Abbildung stetig; die Norm hängt von den gewählten Vektornormen ab: [[Norm]] und [[Äquivalenz von Normen]].

## Beispiel
Für die Matrix $A=\begin{pmatrix}2&0\\0&1\end{pmatrix}$ mit euklidischer Norm ist $\|A\|=2$: Der Vektor $e_1$ wird um Faktor $2$ gestreckt, kein Einheitsvektor stärker.

## Intuition
Die Operatornorm ist der schlimmste mögliche Verstärkungsfaktor. Bei Fehlern ist sie eine obere Schranke dafür, wie stark $A$ einen Eingabefehler vergrößern kann.

## Typischer Fehler
Die Norm einer Matrix nicht absolut betrachten: Sie hängt im Allgemeinen von der Norm auf dem Definitions- und Zielraum ab.
