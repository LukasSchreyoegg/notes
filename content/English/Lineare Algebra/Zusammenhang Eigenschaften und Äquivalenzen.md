---
fach: Lineare Algebra
semester: 1
kapitel: "Connections"
aliases: [Eigenschaften & Äquivalenzen, properties and equivalences]
tags: [linear-algebra, connections, english]
language: en
---
# How do the main properties of linear algebra fit together?

Vector spaces, maps, determinants, eigenvalues, and inner products describe different sides of the same linear structure.

## Connected statements

| Area | Statement or equivalence | Geometric meaning |
|---|---|---|
| Groups and fields | The scalars form an abelian group under addition; the nonzero scalars form a group under multiplication. A vector space adds scalar multiplication to vector addition. | Algebraic operations have identities and inverses. |
| Subspaces | A subset $U\subseteq V$ is a subspace exactly when it contains zero and is closed under addition and scaling. Intersections and sums are subspaces; unions usually are not. | Combining allowed directions never leaves the subspace. |
| Basis | A basis is a maximal independent set and a minimal spanning set. All bases of a finite-dimensional space have the same size, its dimension. More than $n$ vectors in $K^n$ are dependent. | A basis is a complete coordinate system with no redundant direction. |
| Linear maps | A map is a homomorphism when it preserves addition and scalar multiplication; a bijective linear map is an isomorphism. | Applying the map and taking a linear combination commute. |
| Linearity test | A square map such as $f(x)=x^2$ fails additivity; an affine shift $f(x)=Ax+b$ with $b\ne0$ fails $f(0)=0$. | Linear maps preserve combinations and send zero to zero. |
| Kernel and injectivity | $T$ is injective exactly when $\ker(T)=\{0\}$. | No two inputs collapse to the same output. |
| Image and surjectivity | $T$ is surjective exactly when $\operatorname{im}(T)$ equals the target space. | Every target direction is reachable. |
| Rank–nullity | $\dim V=\dim\ker(T)+\dim\operatorname{im}(T)$ for finite-dimensional $V$. For $A:K^n\to K^m$, nullity is $n-\operatorname{rank}(A)$. | Input directions are either erased or contribute to reachable outputs. |
| Product rank | $\operatorname{rank}(AB)\le\min(\operatorname{rank}(A),\operatorname{rank}(B))$. | Composing maps cannot restore a direction already lost. |
| Matrix rules | $(AB)^T=B^TA^T$ and $(AB)^{-1}=B^{-1}A^{-1}$ when both inverses exist. | Reversing a composition reverses its order. |
| Determinant | $\det(AB)=\det A\det B$, $\det(A^T)=\det A$, and $\det(A^{-1})=1/\det A$. Scaling all rows by $c$ gives $\det(cA)=c^n\det A$. Block-triangular determinants multiply along the diagonal blocks. | Signed volume factors multiply under composition. |
| Permutations | The determinant sums over permutations, weighted by their signs. Swapping two rows or columns reverses the sign. | Each term chooses one entry from every row and column. |
| Invertibility | For square $A$, invertibility, nonzero determinant, full rank, trivial kernel, independent columns, no zero eigenvalue, and a unique solution for every right-hand side are equivalent. | No direction is flattened, so the map can be undone. |
| Eigenvalues and kernel | $\lambda$ is an eigenvalue exactly when $\det(\lambda I-A)=0$, equivalently $\ker(A-\lambda I)\ne\{0\}$. | At an eigenvalue, the shifted map loses a direction. |
| Multiplicities | Geometric multiplicity $\dim\ker(A-\lambda I)$ is at least one and at most algebraic multiplicity. | Algebraic multiplicity counts a root; geometric multiplicity counts independent eigen-directions. |
| Diagonalizability | $A$ is diagonalizable when its characteristic polynomial splits and each eigenvalue has equal algebraic and geometric multiplicity. Distinct eigenvalues are sufficient. | An eigenbasis makes each direction scale independently. |
| Triangular and Jordan forms | Over a field where the characteristic polynomial splits, a matrix can be triangularized and put into Jordan form. For $d_k=\dim\ker((A-\lambda I)^k)$ and $d_0=0$, $d_k-d_{k-1}$ counts blocks of size at least $k$; $2d_k-d_{k-1}-d_{k+1}$ counts blocks of size exactly $k$. | Jordan blocks encode the eigen-directions that are missing. |
| Symmetric matrices | A real symmetric matrix has real eigenvalues and an orthogonal eigenbasis: $Q^TAQ=D$. | Perpendicular principal directions make the map independent along each axis. |
| Trace | $\operatorname{tr}(AB)=\operatorname{tr}(BA)$ and trace is unchanged by cyclic permutation of a product. Over $\mathbb C$, trace is the sum and determinant is the product of eigenvalues with multiplicity. | Trace and determinant summarize eigenvalues by sum and product. |
| Inner product | An inner product defines length and angle. Cauchy–Schwarz implies the triangle inequality; equality holds when the vectors are dependent. | Algebra now has measurable geometry. |
| Orthogonality | $\dim U+\dim U^\perp=\dim V$ and $(U^\perp)^\perp=U$. An orthogonal matrix satisfies $Q^TQ=I$. | Perpendicular directions complete a space; rotations and reflections preserve length. |
| Definiteness | For symmetric $A$, positive definiteness is equivalent to all eigenvalues being positive. In two dimensions, a symmetric matrix is positive definite when its first leading entry and determinant are positive. | Principal directions reveal whether the quadratic form curves upward, downward, or both. |

## Why the statements connect

**Kernel links maps, rank, and determinant.** A nonzero kernel means some input direction is flattened. The columns are dependent, rank is not full, determinant is zero, and zero is an eigenvalue. For a square matrix, a trivial kernel means the map is bijective.

**Eigenvalues organize a map by direction.** The characteristic polynomial finds the candidate scalings. If eigenvectors form a basis, the matrix is diagonal; if they do not, triangular or Jordan forms show what is missing. Symmetry guarantees an orthogonal eigenbasis.

**A basis change changes coordinates, not the map.** Similar matrices $S^{-1}AS$ have the same eigenvalues, characteristic polynomial, trace, and determinant. The trace identity explains why.

**An inner product adds geometry.** It defines length and orthogonality, linking eigenvectors to principal axes and definiteness.

## Example: several properties fail together
Let
$$
A=\begin{pmatrix}1&1\\1&1\end{pmatrix}.
$$
The columns are equal, so they are dependent, $\operatorname{rank}(A)=1$, and $\det A=0$. Also
$$
\ker(A)=\operatorname{span}\{(1,-1)^T\},\qquad
\operatorname{im}(A)=\operatorname{span}\{(1,1)^T\}.
$$
Rank–nullity gives $1+1=2$. The eigenvalues are $0$ and $2$. Although $A$ is not invertible, it is diagonalizable because it is symmetric.

Its quadratic form is $x^TAx=(x_1+x_2)^2\ge0$, but it is not positive definite because it vanishes for the nonzero vector $(1,-1)^T$.

## How to use the connections
For a square system, check rank or determinant to decide invertibility and uniqueness. For eigen-directions, solve the characteristic equation and then find each eigenspace. If the matrix is symmetric, use an orthogonal eigenbasis to analyze its quadratic form or principal axes.

German version: [[Lineare Algebra/Zusammenhang Eigenschaften und Äquivalenzen|German version]]
