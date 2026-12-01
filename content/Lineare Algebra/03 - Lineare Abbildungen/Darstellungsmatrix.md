---
fach: Lineare Algebra
semester: 1
kapitel: "03 - Lineare Abbildungen"
aliases: [Abbildungsmatrix, matrix representation]
tags: [lineare-algebra, darstellungsmatrix]
---
# Darstellungsmatrix (matrix representation)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/linear-algebra-visualizations/linear-maps/)

Eine Darstellungsmatrix übersetzt eine [[Lineare Abbildung|lineare Abbildung]] in eine Rechenvorschrift für Koordinaten.

## Definition
Seien $B=(v_1,\dots,v_n)$ und $C=(w_1,\dots,w_m)$ geordnete Basen von $V$ und $W$. Schreibe
$$
\varphi(v_j)=\sum_{i=1}^{m}a_{ij}w_i.
$$
Dann ist $D_{B,C}(\varphi)=(a_{ij})$ die Darstellungsmatrix von $\varphi$.

- Die $j$-te Spalte enthält die Koordinaten von $\varphi(v_j)$ in der Basis $C$.
- Die Reihenfolge beider Basen ist wichtig.

## Erklärung
**Warum stehen die Bilder in den Spalten?**
Für $v=\sum_jx_jv_j$ folgt aus Linearität $\varphi(v)=\sum_jx_j\varphi(v_j)$. Die Matrix muss daher die Koordinaten des $j$-ten Basisvektors als $j$-te Spalte enthalten.

**Verkettung wird Matrixprodukt.**
Zuerst angewandte Abbildung steht rechts: $D(\psi\circ\varphi)=D(\psi)D(\varphi)$. Das Produkt heißt [[Matrixprodukt]].

## Intuition
Die Abbildung ist unabhängig von Koordinaten; ihre Matrix hängt von der gewählten Basis ab. Ein passender [[Basiswechsel]] kann ihre Wirkung sichtbar vereinfachen.

## Beispiel
Für $\varphi(x,y)=(x+y,y)$ in der Standardbasis gilt
$$
\varphi(e_1)=\begin{pmatrix}1\\0\end{pmatrix},\qquad
\varphi(e_2)=\begin{pmatrix}1\\1\end{pmatrix}.
$$
Diese Bilder als Spalten ergeben
$$
D(\varphi)=\begin{pmatrix}1&1\\0&1\end{pmatrix}.
$$

## Typische Fehler
- Die Bilder der Basisvektoren als Zeilen eintragen.
- Koordinaten der Bilder in der falschen Zielbasis verwenden.
