---
fach: Lineare Algebra
semester: 1
kapitel: "05 - Eigenwerte"
aliases: [Jordan-Form, Jordan normal form]
tags: [lineare-algebra, jordan]
---
# Jordansche Normalform (Jordan normal form)

Die Jordansche Normalform zeigt, wie weit eine Matrix von einer Diagonalmatrix entfernt ist. Sie verfeinert die [[Trigonalisierung]] und baut auf dem [[Charakteristisches Polynom|charakteristischen Polynom]] auf. Fehlende Eigenvektoren erscheinen als Einsen direkt über der Diagonale.

## Definition
Ein Jordan-Block zum Eigenwert $\lambda$ mit Länge $k$ ist
$$
J_k(\lambda)=
\begin{pmatrix}
\lambda&1&&0\\
&\lambda&\ddots&\\
&&\ddots&1\\
0&&&\lambda
\end{pmatrix}.
$$
Eine Jordansche Normalform ist eine Blockdiagonalmatrix aus solchen Blöcken.

Ist das charakteristische Polynom über $K$ in Linearfaktoren zerlegbar, dann ist $A$ zu einer Jordanschen Normalform ähnlich.

## Erklärung
**Was bedeuten die Einsen?**
Ein Block steht für eine Kette verallgemeinerter Eigenvektoren. Der letzte Vektor der Kette ist ein Eigenvektor; die vorherigen werden durch $A-\lambda I$ Schritt für Schritt auf ihn abgebildet.

**Blockgrößen.**
Die Summe der Blocklängen zu $\lambda$ ist die algebraische Vielfachheit. Die Anzahl dieser Blöcke ist die Dimension des Eigenraums, also die geometrische Vielfachheit.

## Intuition
Sind alle Blöcke Länge eins, ist die Matrix diagonalisierbar. Ein längerer Block zeigt genau, wo Eigenvektoren fehlen ([[Diagonalisierbarkeit]]).

## Beispiel
$$
A=\begin{pmatrix}1&1\\0&1\end{pmatrix}=J_2(1).
$$
Der Eigenraum ist $\langle(1,0)^T\rangle$, also nur eindimensional, obwohl der Eigenwert algebraische Vielfachheit zwei hat. Die Eins über der Diagonale hält die fehlende zweite Eigenrichtung fest.

## Typische Fehler
- Die Eins eines Blocks unter statt über die Diagonale schreiben.
- Jordan-Blöcke verschiedener Eigenwerte durch eine Eins verbinden.
