---
fach: Lineare Algebra
semester: 1
kapitel: "01 - Matrices and linear systems"
aliases: [Lineares Gleichungssystem, linear system, system of linear equations]
tags: [linear-algebra, english]
language: en
---
# Linear systems

A linear system asks which vector $x$ produces a prescribed output $b$ under a linear map. In matrix form, all equations are collected into $Ax=b$.

## What the symbols mean
- $A$ is the coefficient matrix and represents the map.
- $x$ is the unknown input.
- $b$ is the required output.

A solution is a vector $x$ that satisfies every equation at once. Geometrically, each equation describes a hyperplane; the solution set is their intersection.

## How many solutions?
The system can have no solution, exactly one, or infinitely many. Row reduction reveals which case occurs. A contradictory row such as $0=1$ means there is no solution. A pivot in every unknown gives a unique solution. Free variables produce infinitely many solutions when the system is consistent.

For the homogeneous system $Ax=0$, the solutions form the [[English/Lineare Algebra/03 - Lineare Abbildungen/Kern|kernel]] of $A$. For a consistent nonhomogeneous system, all solutions are one particular solution plus a vector from that kernel.

## Example
Solve
$$
2x+y=5,\qquad x-y=1.
$$
Adding the equations gives $3x=6$, so $x=2$. Then $y=1$. Substitution checks both equations.

The [[English/Lineare Algebra/01 - Matrizen und LGS/Gauß-Verfahren|Gaussian elimination method]] finds solutions systematically. The [[English/Lineare Algebra/01 - Matrizen und LGS/Rang|rank]] explains how many independent equations constrain the unknowns.

**Typical mistake:** checking only one equation after solving. A candidate is a solution only if it satisfies the entire system.
