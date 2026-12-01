---
fach: Lineare Algebra
semester: 1
kapitel: "04 - Determinants"
aliases: [Determinante, determinant]
tags: [linear-algebra, english]
language: en
---

![[Determinante_Flaeche.svg]]
![[Determinante_Auswahlen.svg]]
# Determinant


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/linear-algebra-visualizations/linear-maps/)

The determinant is a signed volume-scaling factor for a square linear map. Its sign records orientation; its magnitude records how much volume changes.

## Core properties
For a square matrix $A$:
- $\det A\ne0$ exactly when the columns are independent and $A$ is invertible.
- $\det(AB)=\det A\det B$.
- Swapping two rows changes the sign; adding a multiple of one row to another leaves it unchanged.
- Scaling one row by $c$ scales the determinant by $c$.

In two dimensions, the absolute value is the area scaling. In three dimensions it is the volume scaling. A zero determinant means the map collapses at least one direction, so the image has lower dimension.

## Link to eigenvalues
The eigenvalues are the roots of $\det(\lambda I-A)=0$. Thus the determinant connects volume, invertibility, and eigen-directions. The [[English/Lineare Algebra/Zusammenhang Invertierbarkeit|invertibility connections]] gathers the equivalent tests.

For practical evaluation, choose a method from [[English/Lineare Algebra/04 - Determinante/Determinante berechnen|determinant calculation methods]].

**Typical mistake:** treating $\det(A+B)$ as $\det A+\det B$. The determinant is multiplicative, not additive.
