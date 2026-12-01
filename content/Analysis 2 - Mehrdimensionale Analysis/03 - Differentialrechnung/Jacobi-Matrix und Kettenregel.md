---
fach: Analysis
semester: 2
kapitel: "03 - Differentialrechnung"
aliases: [Jacobi-Matrix, Jacobimatrix, Jacobian matrix, Kettenregel im Rn]
tags: [analysis]
---
# Jacobi-Matrix und Kettenregel (Jacobian matrix and chain rule)

Die Jacobi-Matrix sammelt alle partiellen Änderungen einer Abbildung. Für Verkettungen werden die lokalen linearen Abbildungen in derselben Reihenfolge zusammengesetzt wie die Funktionen.

## Definition
Für $f:\mathbb R^n\to\mathbb R^m$ mit Komponenten $f_1,\ldots,f_m$:

$$
J_f(x)=\left(\frac{\partial f_i}{\partial x_j}(x)\right)_{i,j}.
$$

Sie hat $m$ Zeilen und $n$ Spalten und stellt die [[Totale Ableitung]] dar.

## Kettenregel
Für $f:\mathbb R^n\to\mathbb R^m$ und $g:\mathbb R^m\to\mathbb R^p$:

$$
J_{g\circ f}(x)=J_g(f(x))\,J_f(x).
$$

Zuerst wirkt $J_f$, danach $J_g$; deshalb steht $J_f$ rechts.

## Beispiel
Sei $f(x,y)=(x+y,xy)$ und $g(u,v)=u^2+v$. Dann

$$
J_f=\begin{pmatrix}1&1\\y&x\end{pmatrix},\qquad
J_g(u,v)=\begin{pmatrix}2u&1\end{pmatrix}.
$$

Bei $(x,y)$ ergibt sich $J_{g\circ f}=\begin{pmatrix}2(x+y)+y&2(x+y)+x\end{pmatrix}$.

## Verbindung
Die Spalten von $J_f$ sind die partiellen Ableitungen der Abbildung: [[Partielle Ableitung]]. Für skalare Funktionen entspricht die Zeile dem transponierten [[Gradient]].

## Typischer Fehler
Die Matrizen in falscher Reihenfolge multiplizieren oder die Auswertungsstelle $f(x)$ in $J_g$ vergessen.
