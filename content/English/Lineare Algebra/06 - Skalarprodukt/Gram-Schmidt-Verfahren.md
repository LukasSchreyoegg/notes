---
fach: Lineare Algebra
semester: 1
kapitel: "06 - Inner products"
aliases: [Gram-Schmidt-Verfahren, Gram–Schmidt process]
tags: [linear-algebra, english]
language: en
---
# Gram–Schmidt process

Gram–Schmidt turns an independent list into an orthogonal, then orthonormal, list spanning the same space. It changes the coordinates to make geometry and calculations simpler.

## Construction
Given independent vectors $v_1,\ldots,v_n$, set
$$
u_1=v_1,\qquad
u_k=v_k-\sum_{j=1}^{k-1}\frac{\langle v_k,u_j\rangle}{\langle u_j,u_j\rangle}u_j.
$$
Each new $u_k$ has the components along earlier directions removed. Normalize with $e_k=u_k/\|u_k\|$.

## Example idea
For $v_1=(1,1)$ and $v_2=(1,0)$ in $\mathbb R^2$, start with $u_1=(1,1)$. Subtract the projection of $v_2$ onto $u_1$:
$$
u_2=(1,0)-\frac{(1,0)\cdot(1,1)}{(1,1)\cdot(1,1)}(1,1)
=\left(\frac12,-\frac12\right).
$$
Then $u_1\cdot u_2=0$.

The process requires a genuine [[English/Lineare Algebra/06 - Skalarprodukt/Skalarprodukt|inner product]]. The resulting orthonormal basis defines an [[English/Lineare Algebra/06 - Skalarprodukt/Orthogonale Matrix|orthogonal coordinate change]].

**Typical mistake:** subtract projections onto the original vectors. Each new projection must use the already orthogonalized vectors.
