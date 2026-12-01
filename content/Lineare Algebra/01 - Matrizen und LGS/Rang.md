---
fach: Lineare Algebra
semester: 1
kapitel: "01 - Matrizen und LGS"
aliases: [Matrixrang, rank]
tags: [lineare-algebra, rang]
---
# Rang (rank)

Der Rang zählt, wie viele unabhängige Richtungen eine Matrix erhält. Er ist zugleich die Dimension ihres Bildes.

## Definition
Für $A\in K^{m\times n}$ ist $\operatorname{rg}(A)$ die Anzahl der Pivots, wenn $A$ mit dem [[Gauß-Verfahren]] auf Zeilenstufenform gebracht wird.

Gleichwertig:
$$
\operatorname{rg}(A)
=\dim\langle\text{Spalten von }A\rangle
=\dim\operatorname{Bild}(A).
$$
Es gilt $\operatorname{rg}(A)\leq\min(m,n)$.

## Erklärung
- Rang $n$: Die Spalten sind unabhängig; keine Eingangsrichtung geht verloren.
- Rang kleiner als $n$: Es gibt ein $x\neq0$ mit $Ax=0$.
- Das System $Ax=b$ ist lösbar genau dann, wenn $\operatorname{rg}(A)=\operatorname{rg}(A|b)$.

**Zeilenrang = Spaltenrang.**
Beide zählen die unabhängigen Richtungen derselben Matrix, auch wenn man sie verschieden erkennt.

## Intuition
Die Abbildung $x\mapsto Ax$ kann den Raum auf eine Ebene, Gerade oder den Nullpunkt zusammendrücken. Der Rang ist die Dimension dessen, was nach dem Zusammendrücken übrig bleibt.

## Beispiel
$$
A=\begin{pmatrix}1&2&3\\2&4&6\end{pmatrix}
\xrightarrow{Z_2-2Z_1}
\begin{pmatrix}1&2&3\\0&0&0\end{pmatrix}.
$$
Es gibt einen Pivot, also $\operatorname{rg}(A)=1$. Die drei Spalten liegen alle auf derselben Geraden.

Der Rang verbindet die Lösbarkeit von [[Lineares Gleichungssystem|LGS]] mit der Dimension des [[Bild|Bildes]].

## Typische Fehler
- Die Anzahl der Spalten mit dem Rang verwechseln.
- Den Rang aus den ursprünglichen Zeilen ablesen, ohne Abhängigkeiten zu prüfen.
