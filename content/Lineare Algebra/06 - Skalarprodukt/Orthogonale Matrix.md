---
fach: Lineare Algebra
semester: 1
kapitel: "06 - Skalarprodukt"
aliases: [orthogonale Transformation, orthogonal matrix]
tags: [lineare-algebra, orthogonalitaet]
---
# Orthogonale Matrix (orthogonal matrix)

Eine orthogonale Matrix dreht oder spiegelt den Raum, ohne Längen oder Winkel zu verändern.

## Definition
Eine reelle quadratische Matrix $Q$ heißt orthogonal, wenn
$$Q^TQ=I_n.$$
Das ist gleichbedeutend damit, dass ihre Spalten eine Orthonormalbasis bilden. Daraus folgen
$$Q^{-1}=Q^T,\qquad \langle Qv,Qw\rangle=\langle v,w\rangle.$$

## Erklärung
**Warum ist die Inverse so einfach?**
Die Spalten sind orthonormal. Ihr Skalarprodukt ist $1$ mit sich selbst und $0$ mit den anderen; genau das liefert $Q^TQ=I$.

**Drehung oder Spiegelung?**
$\det Q=1$ beschreibt eine orientierungserhaltende Bewegung; $\det Q=-1$ kehrt die Orientierung um.

## Intuition
Eine orthogonale Matrix ändert nur die Orientierung des Koordinatensystems. Sie ist ein besonders bequemer [[Basiswechsel]] und kommt beim [[Spektralsatz]] zum Einsatz. Ihre Spalten kann man mit [[Gram-Schmidt-Verfahren|Gram-Schmidt]] konstruieren.

## Beispiel
$$
Q=\begin{pmatrix}0&-1\\1&0\end{pmatrix},
\qquad Q^TQ=I_2.
$$
Sie dreht jeden Vektor um $90^\circ$. Für $v=(1,2)^T$ wird $Qv=(-2,1)^T$; beide haben Norm $\sqrt5$.

## Typische Fehler
- Orthogonalität mit paarweiser Orthogonalität der Spalten verwechseln: Die Spalten müssen zusätzlich Norm $1$ haben.
- Bei komplexen Matrizen $Q^T$ statt der konjugiert transponierten Matrix verwenden.
