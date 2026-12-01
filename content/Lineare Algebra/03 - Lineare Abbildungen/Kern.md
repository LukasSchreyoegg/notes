---
fach: Lineare Algebra
semester: 1
kapitel: "03 - Lineare Abbildungen"
aliases: [Nullraum, kernel, null space]
tags: [lineare-algebra, kern]
---
# Kern (kernel)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/linear-algebra-visualizations/linear-maps/)

Der Kern sammelt alle Vektoren, die eine lineare Abbildung auf null schickt. Er zeigt, welche Information bei der Abbildung verloren geht.

## Definition
Für eine lineare Abbildung $\varphi:V\to W$ ist
$$
\operatorname{Kern}(\varphi)=\{v\in V\mid \varphi(v)=0\}.
$$
Bei einer Matrix $A$ ist $\operatorname{Kern}(A)=\{x\mid Ax=0\}$.

- Der Kern liegt im Definitionsraum $V$.
- Er ist ein Unterraum: Summen und Vielfache von Vektoren im Kern bleiben im Kern.

## Erklärung
**Kern und Injektivität.**
$\varphi$ ist genau dann injektiv, wenn $\operatorname{Kern}(\varphi)=\{0\}$. Denn gleiche Bilder bedeuten $\varphi(v-w)=0$.

**Rechnen.**
Für eine Matrix ist der Kern die Lösungsmenge des homogenen [[Lineares Gleichungssystem|LGS]] $Ax=0$.

## Intuition
Ein nichttrivialer Kern bedeutet, dass verschiedene Eingaben dasselbe Bild haben. Der Vektor im Kern ist die Differenz zwischen solchen Eingaben.

## Beispiel
Sei $A=\begin{pmatrix}1&1\\2&2\end{pmatrix}$. Aus $Ax=0$ folgt $x_1+x_2=0$. Daher
$$
\operatorname{Kern}(A)=
\left\langle\begin{pmatrix}1\\-1\end{pmatrix}\right\rangle.
$$
Die ganze Richtung $(t,-t)$ wird auf null abgebildet. Der [[Dimensionssatz]] zählt diese verlorenen Richtungen.

## Typische Fehler
- Den Kern im Zielraum suchen: Er besteht aus Eingaben und liegt deshalb in $V$.
- Nur $A x=0$ lösen und nicht alle Lösungen als Unterraum angeben.
