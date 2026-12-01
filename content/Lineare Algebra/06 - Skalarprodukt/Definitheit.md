---
fach: Lineare Algebra
semester: 1
kapitel: "06 - Skalarprodukt"
aliases: [Definitheit einer Matrix, definite matrix]
tags: [lineare-algebra, definitheit]
---
# Definitheit (definiteness)

Die Definitheit einer symmetrischen Matrix beschreibt das Vorzeichen ihrer quadratischen Form $x^TAx$.

## Definition
Für eine reelle symmetrische Matrix $A$ heißt $A$:
| Name | Bedingung für $x^TAx$ |
|---|---|
| positiv definit | $>0$ für alle $x\neq0$ |
| positiv semidefinit | $\geq0$ für alle $x$ |
| negativ definit | $<0$ für alle $x\neq0$ |
| negativ semidefinit | $\leq0$ für alle $x$ |
| indefinit | sowohl positive als auch negative Werte kommen vor |

Über die [[Hauptachsentransformation]] gilt $x^TAx=\sum_i\lambda_i y_i^2$ in Hauptachsenkoordinaten. Daher entscheidet das Vorzeichen der Eigenwerte.

## Erklärung
**Definitheit und Eigenwerte.**
- Alle Eigenwerte positiv: positiv definit.
- Alle nichtnegativ: positiv semidefinit.
- Gemischte Vorzeichen: indefinit.

**Warum zählt Symmetrie?**
Bei symmetrischen Matrizen gibt es eine orthogonale Eigenbasis; dadurch zerfällt die quadratische Form in einzelne Quadrate.

## Intuition
Positiv definit ist wie eine Schüssel, positiv semidefinit wie eine Schüssel mit flachen Richtungen, indefinit wie ein Sattel.

## Beispiel
Für $A=\begin{pmatrix}2&0\\0&-1\end{pmatrix}$ gilt
$$x^TAx=2x_1^2-x_2^2.$$
Mit $x=(1,0)^T$ ist der Wert positiv, mit $x=(0,1)^T$ negativ. Also ist $A$ indefinit. Die Matrix $\begin{pmatrix}2&0\\0&0\end{pmatrix}$ ist dagegen positiv semidefinit, aber nicht positiv definit.

Ein positives definites Skalarprodukt lässt sich durch eine symmetrische positiv definite Matrix definieren ([[Skalarprodukt]]).

## Typische Fehler
- Positive Diagonaleinträge mit positiver Definitheit gleichsetzen.
- Semidefinit mit definit verwechseln: Ein Eigenwert null schließt Definitheit aus.
