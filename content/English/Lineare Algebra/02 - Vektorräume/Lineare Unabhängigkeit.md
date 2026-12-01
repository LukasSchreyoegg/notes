---
fach: Lineare Algebra
semester: 1
kapitel: "02 - Vector spaces"
aliases: [Lineare Unabhängigkeit, linear independence]
tags: [linear-algebra, english]
language: en
---
# Linear independence

A family of vectors is linearly independent when none of its members can be built from the others. Equivalently, the zero vector has only the trivial representation as a linear combination.

## Definition
Vectors $v_1,\ldots,v_n$ are linearly independent if
$$
a_1v_1+\cdots+a_nv_n=0
\quad\Longrightarrow\quad
a_1=\cdots=a_n=0.
$$
If a nonzero coefficient choice gives zero, the vectors are dependent and at least one is redundant.

## Example
The coordinate vectors $(1,0)$ and $(0,1)$ are independent. The vectors $(1,1)$ and $(2,2)$ are dependent because $2(1,1)-(2,2)=0$.

Independence gives uniqueness of coordinates. A [[English/Lineare Algebra/02 - Vektorräume/Basis und Dimension|basis]] combines independence with spanning. In a finite-dimensional space, more than $n$ vectors in $K^n$ must be dependent.

**Typical mistake:** proving that each vector is nonzero. Two nonzero vectors can still be multiples of each other and therefore dependent.
