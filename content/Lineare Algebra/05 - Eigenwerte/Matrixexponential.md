---
fach: Lineare Algebra
semester: 1
kapitel: "05 - Eigenwerte"
aliases: [Exponential einer Matrix, matrix exponential]
tags: [lineare-algebra, matrixexponential, differentialgleichungen]
---
# Matrixexponential (matrix exponential)

Das Matrixexponential ist die Lösung der linearen Differentialgleichung $\dot y=Ay$: Es beschreibt die zeitliche Entwicklung aller Anfangsvektoren zugleich.

## Welche Methode wann?

| Form von $A$ | Berechnung von $e^{At}$ |
|---|---|
| Diagonal | Exponentialfunktion auf die Diagonale anwenden |
| Diagonalisierbar | In Eigenbasis rechnen und zurücktransformieren |
| Jordanform | Jeden nilpotenten Block als endliche Reihe behandeln |

## Definition
Für $A\in K^{n\times n}$ ist
$$
e^{At}=\sum_{k=0}^{\infty}\frac{t^kA^k}{k!}.
$$
Die Lösung von $\dot y=Ay$ mit $y(0)=y_0$ lautet
$$y(t)=e^{At}y_0.$$

## Erklärung
**Warum eine Potenzreihe?**
Wie bei der gewöhnlichen Exponentialfunktion gilt $\frac{d}{dt}e^{At}=Ae^{At}$. Damit erfüllt $e^{At}y_0$ die Differentialgleichung und die Anfangsbedingung.

**Diagonalform spart Arbeit.**
Wenn $A=SDS^{-1}$ und $D=\operatorname{diag}(\lambda_i)$, dann
$$e^{At}=S\operatorname{diag}(e^{\lambda_i t})S^{-1}.$$

## Beispiel
Für $A=\operatorname{diag}(2,-1)$ gilt
$$
e^{At}=
\begin{pmatrix}e^{2t}&0\\0&e^{-t}\end{pmatrix},
\qquad
y(t)=
\begin{pmatrix}e^{2t}&0\\0&e^{-t}\end{pmatrix}y_0.
$$
Die erste Komponente wächst, die zweite fällt exponentiell ab.

## Intuition
Eigenrichtungen entwickeln sich unabhängig mit Faktoren $e^{\lambda t}$. Bei Jordan-Blöcken kommen zusätzlich Polynome in $t$ hinzu ([[Jordansche Normalform]]). Deshalb ist [[Diagonalisierbarkeit]] hilfreich, aber keine Voraussetzung für die Definition.

## Typische Fehler
- $e^A$ eintragsweise berechnen; das gilt nur bei Diagonalmatrizen.
- $e^{A+B}=e^Ae^B$ ohne $AB=BA$ annehmen.
