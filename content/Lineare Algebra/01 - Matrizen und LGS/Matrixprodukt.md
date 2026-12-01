---
fach: Lineare Algebra
semester: 1
kapitel: "01 - Matrizen und LGS"
aliases: [Matrizenmultiplikation, matrix product]
tags: [lineare-algebra, matrizen]
---
# Matrixprodukt (matrix product)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/linear-algebra-visualizations/linear-maps/)

Das Matrixprodukt setzt zwei lineare Schritte zu einer Abbildung zusammen: $AB$ bedeutet zuerst $B$, dann $A$.

## Definition
Für $A=(a_{ij})\in K^{m\times n}$ und $B=(b_{ij})\in K^{n\times \ell}$ gilt
$$
(AB)_{ij}=\sum_{k=1}^{n}a_{ik}b_{kj}.
$$

- Die inneren Dimensionen müssen übereinstimmen: $m\times n$ mal $n\times\ell$.
- Der Eintrag $(i,j)$ ist das Skalarprodukt der $i$-ten Zeile von $A$ mit der $j$-ten Spalte von $B$.

## Erklärung
**Warum ist die Reihenfolge wichtig?**
Matrizen stellen lineare Abbildungen dar. Bei einer Verkettung wird die zuerst ausgeführte Abbildung rechts geschrieben: $(AB)v=A(Bv)$.

**Assoziativ, aber nicht kommutativ.**
Klammern darf man bei drei Faktoren verschieben. Vertauschen darf man die Faktoren im Allgemeinen nicht.

## Intuition
Eine Matrix ist eine Maschine für Vektoren. Das Produkt beschreibt zwei Maschinen hintereinander. Die Spalten einer Darstellungsmatrix sind die Bilder der Basisvektoren ([[Darstellungsmatrix]]). Auch ein [[Lineares Gleichungssystem|LGS]] wird kompakt als Matrixprodukt geschrieben.

## Beispiel
$$
\begin{aligned}
AB
&=
\begin{pmatrix}1&1\\0&1\end{pmatrix}
\begin{pmatrix}1&0\\1&1\end{pmatrix}\\
&=
\begin{pmatrix}1+1&0+1\\0+1&0+1\end{pmatrix}
=
\begin{pmatrix}2&1\\1&1\end{pmatrix}.
\end{aligned}
$$
In umgekehrter Reihenfolge ergibt sich $\begin{pmatrix}1&1\\1&2\end{pmatrix}$.

## Typische Fehler
- Nur die inneren Dimensionen müssen gleich sein; das Ergebnis hat die äußeren Dimensionen.
- $AB$ und $BA$ gleichsetzen.
