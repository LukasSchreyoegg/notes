---
fach: Lineare Algebra
semester: 1
kapitel: "05 - Eigenwerte"
aliases: [Eigenvektor, eigenvalue, eigenvector]
tags: [lineare-algebra, eigenwerte]
---
# Eigenwert (eigenvalue)

Ein Eigenvektor ist eine Richtung, die eine lineare Abbildung nicht verlässt. Der zugehörige Eigenwert sagt, wie diese Richtung gestreckt oder umgedreht wird.

## Definition
Für $A\in K^{n\times n}$ heißt $\lambda\in K$ Eigenwert, wenn es einen Vektor $v\neq0$ gibt mit
$$Av=\lambda v.$$
Ein solcher $v$ heißt Eigenvektor. Der Eigenraum ist
$$
E_\lambda=\operatorname{Kern}(A-\lambda I_n).
$$

- $v$ darf nicht null sein; sonst wäre die Gleichung für jedes $\lambda$ erfüllt.
- $\lambda=0$ ist möglich; dann liegt $v$ im [[Kern]] von $A$.

## Erklärung
**Wie findet man Eigenwerte?**
Die Gleichung wird zu $(A-\lambda I)v=0$. Eine nichttriviale Lösung existiert genau dann, wenn
$$\det(A-\lambda I)=0.$$
Die linke Seite ist das charakteristische Polynom.

## Intuition
Eigenvektoren sind natürliche Bewegungsrichtungen einer Abbildung. In der Physik sind Eigenwerte zum Beispiel Eigenfrequenzen gekoppelter Schwingungen.

## Beispiel
Für $A=\begin{pmatrix}2&0\\0&3\end{pmatrix}$ gilt
$$
Ae_1=2e_1,\qquad Ae_2=3e_2.
$$
Also sind $e_1,e_2$ Eigenvektoren zu $2$ und $3$. Die [[Diagonalisierbarkeit|Diagonalisierung]] stellt eine Abbildung in einer Basis solcher Richtungen dar.

## Typische Fehler
- Den Nullvektor als Eigenvektor zulassen.
- Eigenwerte und Eigenvektoren verwechseln: Der Eigenwert ist ein Skalar, der Eigenvektor eine Richtung.
