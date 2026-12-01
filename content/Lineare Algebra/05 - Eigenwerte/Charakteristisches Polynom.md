---
fach: Lineare Algebra
semester: 1
kapitel: "05 - Eigenwerte"
aliases: [charakteristische Gleichung, characteristic polynomial]
tags: [lineare-algebra, eigenwerte, polynome]
---
# Charakteristisches Polynom (characteristic polynomial)

Das charakteristische Polynom macht die Eigenwertsuche zu einer Gleichung in einer Variablen.

## Definition
Für $A\in K^{n\times n}$ ist
$$
\chi_A(t)=\det(tI_n-A).
$$
Es ist ein normiertes Polynom vom Grad $n$. Seine Nullstellen in $K$ sind genau die [[Eigenwert|Eigenwerte]] von $A$. Für das Ausrechnen braucht man die [[Determinante]].

- $tI_n-A$ ist singulär genau dann, wenn es einen Vektor $v\neq0$ mit $Av=tv$ gibt.
- Die Vielfachheit einer Nullstelle heißt algebraische Vielfachheit.

## Erklärung
**Der Körper ist wichtig.**
Ein Polynom kann über $\mathbb R$ keine Nullstelle haben und über $\mathbb C$ zerfallen. Daher kann dieselbe Matrix über $\mathbb R$ und $\mathbb C$ verschieden viele Eigenwerte haben.

**Ähnliche Matrizen haben dasselbe Polynom.**
Ein Basiswechsel ändert die Matrixdarstellung, aber nicht ihre Eigenwerte ([[Basiswechsel]]).

## Intuition
Die Determinante erkennt, wann $tI-A$ eine Richtung auf null drückt. Genau in diesen Fällen ist $t$ ein Eigenwert.

## Beispiel
Für $A=\begin{pmatrix}2&0\\0&3\end{pmatrix}$:
$$
\chi_A(t)=\det\begin{pmatrix}t-2&0\\0&t-3\end{pmatrix}
=(t-2)(t-3).
$$
Die Nullstellen $2$ und $3$ sind die Eigenwerte.

## Typische Fehler
- $\det(A-tI)$ und $\det(tI-A)$ haben dieselben Nullstellen, aber bei ungeradem $n$ entgegengesetztes Vorzeichen.
- Ein Polynom über $\mathbb R$ nicht automatisch als vollständig faktorisiert ansehen.
