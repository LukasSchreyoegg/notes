---
fach: Lineare Algebra
semester: 1
kapitel: "01 - Matrices and linear systems"
aliases: [Gauß-Verfahren, Gaussian elimination, row reduction]
tags: [linear-algebra, english]
language: en
---
# Gaussian elimination

Gaussian elimination solves a linear system by replacing it with an equivalent one that is easier to read. The allowed row operations preserve the solution set.

## The three allowed operations
1. Swap two rows.
2. Multiply a row by a nonzero scalar.
3. Add a multiple of one row to another row.

Apply them to the augmented matrix $[A\mid b]$. Pivots mark the variables that are determined; a non-pivot column corresponds to a free variable.

## Worked system
For $2x+y=5$ and $x-y=1$:
$$
\begin{aligned}
\begin{pmatrix}2&1&|&5\\1&-1&|&1\end{pmatrix}
&\longrightarrow
\begin{pmatrix}1&-1&|&1\\2&1&|&5\end{pmatrix} && R_1\leftrightarrow R_2\\
&\longrightarrow
\begin{pmatrix}1&-1&|&1\\0&3&|&3\end{pmatrix} && R_2\leftarrow R_2-2R_1\\
&\longrightarrow
\begin{pmatrix}1&0&|&2\\0&1&|&1\end{pmatrix} && R_2\leftarrow R_2/3,\ R_1\leftarrow R_1+R_2.
\end{aligned}
$$
Thus $x=2$, $y=1$.

## What the final rows tell you
A row $[0\ \cdots\ 0\mid c]$ with $c\ne0$ signals inconsistency. If there is no contradiction but some variable has no pivot, that variable is free. The number of pivots is the [[English/Lineare Algebra/01 - Matrizen und LGS/Rang|rank]].

For larger systems, row reduction is also the practical route to testing independence and finding a [[English/Lineare Algebra/03 - Lineare Abbildungen/Kern|kernel]].

**Typical mistake:** performing an operation on the coefficient matrix but forgetting to apply it to the right-hand side.
