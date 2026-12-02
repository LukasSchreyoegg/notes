---
fach: Lineare Algebra
semester: 1
kapitel: "Theorem collection"
aliases: [All theorems in linear algebra, Linear algebra theorem list]
tags: [linear-algebra, theorem-collection, english]
language: en
---
# Theorem collection — Linear Algebra

This page gathers the main theorems, criteria, and equivalences in linear algebra, organized by topic. The linked notes provide derivations, examples, and computational methods. For the overall structure see [[English/Lineare Algebra/Lineare Algebra - Überblick|Linear algebra overview]], [[English/Lineare Algebra/Zusammenhang Lineare Algebra|How the topics fit together]], and [[English/Lineare Algebra/Zusammenhang Eigenschaften und Äquivalenzen|Properties and equivalences]].

## 01 · Matrices, rank, and linear systems

### Row operations and solvability

Elementary row operations on the augmented matrix $(A|b)$ preserve the solution set of $Ax=b$. The system is solvable exactly when

$$
\operatorname{rank}(A)=\operatorname{rank}(A|b).
$$

A homogeneous system $Ax=0$ always has at least the trivial solution $x=0$. See [[English/Lineare Algebra/01 - Matrizen und LGS/Gauß-Verfahren|Gaussian elimination]] and [[English/Lineare Algebra/01 - Matrizen und LGS/Lineares Gleichungssystem|Linear systems]].

### Rank

The rank of a matrix is both the dimension of its column space and the dimension of its image. Row rank equals column rank. For $A\in K^{m\times n}$, $\operatorname{rank}(A)\le\min(m,n)$. See [[English/Lineare Algebra/01 - Matrizen und LGS/Rang|Rank]].

For compatible matrices,

$$
\operatorname{rank}(AB)\le\min\{\operatorname{rank}(A),\operatorname{rank}(B)\}.
$$

Composition cannot create additional independent directions.

### Matrix products and composition

Matrix multiplication is associative but generally not commutative:

$$
(AB)C=A(BC),\qquad AB\ne BA\ \text{in general}.
$$

In $AB$, the right-hand matrix acts first: $(AB)x=A(Bx)$. Transposes and inverses satisfy

$$
(AB)^T=B^TA^T,\qquad (AB)^{-1}=B^{-1}A^{-1}
$$

when both factors are invertible. See [[English/Lineare Algebra/01 - Matrizen und LGS/Matrixprodukt|Matrix product]].

## 02 · Vector spaces, subspaces, bases, and dimension

### Subspace criterion

A nonempty subset $U$ of a vector space $V$ is a subspace exactly when it is closed under addition and scalar multiplication. Equivalently, check $0\in U$, $u+v\in U$, and $au\in U$ for all $u,v\in U$ and $a\in K$. Intersections of subspaces are subspaces; unions generally are not. See [[English/Lineare Algebra/02 - Vektorräume/Unterraum|Subspaces]].

### Span

The span $\langle S\rangle$ of $S\subseteq V$ is the smallest subspace containing $S$; it consists of all finite linear combinations of elements of $S$. See [[English/Lineare Algebra/02 - Vektorräume/Erzeugnis|Span]].

### Linear independence and unique representation

Vectors $v_1,\dots,v_k$ are linearly independent exactly when

$$
a_1v_1+\cdots+a_kv_k=0
\quad\Longrightarrow\quad
a_1=\cdots=a_k=0.
$$

They are independent exactly when each vector in their span has a unique linear-combination representation. In $K^m$, at most $m$ vectors can be independent. See [[English/Lineare Algebra/02 - Vektorräume/Lineare Unabhängigkeit|Linear independence]].

### Basis theorem

A basis is both a maximal linearly independent set and a minimal spanning set. All bases of a finite-dimensional vector space have the same number of elements; this number is its dimension.

In $K^n$, a list of exactly $n$ vectors is a basis exactly when it is linearly independent, and exactly when it spans the space. More than $n$ vectors are dependent. See [[English/Lineare Algebra/02 - Vektorräume/Basis und Dimension|Basis and dimension]].

## 03 · Linear maps, kernel, image, and inverses

### Kernel and injectivity

For a linear map $\varphi:V\to W$, its kernel and image are subspaces. Moreover,

$$
\varphi\text{ is injective}\quad\Longleftrightarrow\quad\ker\varphi=\{0\}.
$$

See [[English/Lineare Algebra/03 - Lineare Abbildungen/Kern|Kernel]].

### Image and surjectivity

A linear map is surjective exactly when its image is the entire codomain:

$$
\varphi\text{ is surjective}\quad\Longleftrightarrow\quad\operatorname{im}(\varphi)=W.
$$

For a matrix, $\operatorname{im}(A)$ is the span of its columns and $\dim\operatorname{im}(A)=\operatorname{rank}(A)$. See [[English/Lineare Algebra/03 - Lineare Abbildungen/Bild|Image]].

### Rank–nullity theorem

For a linear map $\varphi:V\to W$ with finite-dimensional $V$,

$$
\dim V=\dim\ker\varphi+\dim\operatorname{im}(\varphi).
$$

For $A:K^n\to K^m$, this gives $\dim\ker A=n-\operatorname{rank}(A)$. See [[English/Lineare Algebra/03 - Lineare Abbildungen/Dimensionssatz|Rank–nullity theorem]].

### Equal finite dimensions

If $V$ and $W$ are finite-dimensional with $\dim V=\dim W$, then for a linear map $\varphi:V\to W$,

$$
\varphi\text{ injective}
\quad\Longleftrightarrow\quad
\varphi\text{ surjective}
\quad\Longleftrightarrow\quad
\varphi\text{ bijective}.
$$

### Invertibility criterion

For $A\in K^{n\times n}$, the following are equivalent:

- $A$ is invertible.
- $\det A\ne0$.
- $\operatorname{rank}(A)=n$.
- $\ker A=\{0\}$.
- The columns of $A$ are linearly independent.
- $0$ is not an eigenvalue of $A$.
- For every $b\in K^n$, $Ax=b$ has exactly one solution.
- Gaussian elimination reduces $A$ to $I_n$.

See [[English/Lineare Algebra/Zusammenhang Invertierbarkeit|Invertibility and its equivalent conditions]] and [[English/Lineare Algebra/03 - Lineare Abbildungen/Inverse Matrix|Inverse matrices]].

### Matrix representations and change of basis

The columns of a matrix representation are the coordinate vectors of the images of the basis vectors. Under a basis change with matrix $S$,

$$
A_{\mathrm{new}}=S^{-1}AS.
$$

Similar matrices represent the same map in different bases. See [[English/Lineare Algebra/03 - Lineare Abbildungen/Darstellungsmatrix|Matrix representation]] and [[English/Lineare Algebra/03 - Lineare Abbildungen/Basiswechsel|Change of basis]].

## 04 · Determinants

### Multiplicativity and basic properties

For square matrices of the same size,

$$
\det(AB)=\det A\,\det B,\qquad
\det(A^T)=\det A,\qquad
\det(cA)=c^n\det A.
$$

For invertible $A$, $\det(A^{-1})=1/\det A$. Equal rows or columns force $\det A=0$; swapping two rows or columns changes the sign. For a triangular matrix, the determinant is the product of its diagonal entries. See [[English/Lineare Algebra/04 - Determinante/Determinante|Determinants]] and [[English/Lineare Algebra/04 - Determinante/Determinante berechnen|Computing determinants]].

For a block upper-triangular matrix,

$$
\det\begin{pmatrix}A&B\\0&C\end{pmatrix}=\det A\,\det C.
$$

As a signed volume factor, the determinant is linear in each column, changes sign when two columns are swapped, and satisfies $\det I_n=1$. These properties uniquely determine the determinant.

## 05 · Eigenvalues and normal forms

### Characteristic polynomial

For $A\in K^{n\times n}$, $\chi_A(t)=\det(tI-A)$ is a monic polynomial of degree $n$. Its roots in $K$ are exactly the eigenvalues of $A$. Similar matrices have the same characteristic polynomial. See [[English/Lineare Algebra/05 - Eigenwerte/Charakteristisches Polynom|Characteristic polynomial]].

### Algebraic and geometric multiplicity

For every eigenvalue $\lambda$,

$$
1\le m_g(\lambda)=\dim\ker(A-\lambda I)\le m_a(\lambda),
$$

where $m_g$ is its geometric multiplicity and $m_a$ its algebraic multiplicity. See [[English/Lineare Algebra/05 - Eigenwerte/Eigenwert|Eigenvalues and eigenvectors]].

Eigenvectors belonging to pairwise distinct eigenvalues are linearly independent. Thus $n$ distinct eigenvalues provide an eigenvector basis for $K^n$.

### Diagonalizability

A matrix is diagonalizable exactly when it has a basis of eigenvectors, or equivalently is similar to a diagonal matrix. Equivalently, its characteristic polynomial splits over $K$ and the algebraic and geometric multiplicities agree for every eigenvalue. Having $n$ distinct eigenvalues is sufficient. See [[English/Lineare Algebra/05 - Eigenwerte/Diagonalisierbarkeit|Diagonalizability]].

### Triangularization and Jordan form

If the characteristic polynomial splits over $K$, then $A$ is similar to an upper-triangular matrix; over $\mathbb C$ this is always possible. Under the same splitting condition, a Jordan normal form exists. Its blocks record the missing eigenvectors.

For an eigenvalue $\lambda$, let $d_k=\dim\ker((A-\lambda I)^k)$ and $d_0=0$. Then $d_k-d_{k-1}$ counts Jordan blocks of size at least $k$, and $2d_k-d_{k-1}-d_{k+1}$ counts blocks of size exactly $k$. See [[English/Lineare Algebra/05 - Eigenwerte/Trigonalisierung|Triangularization]] and [[English/Lineare Algebra/05 - Eigenwerte/Jordansche Normalform|Jordan normal form]].

### Trace and determinant from eigenvalues

Over $\mathbb C$, the trace is the sum and the determinant is the product of the eigenvalues, counted with algebraic multiplicity. Also, $\operatorname{tr}(AB)=\operatorname{tr}(BA)$, giving cyclic invariance of the trace of products.

## 06 · Inner products, orthogonality, and the spectral theorem

### Cauchy–Schwarz and the triangle inequality

In an inner-product space,

$$
|\langle v,w\rangle|\le\|v\|\,\|w\|,\qquad
\|v+w\|\le\|v\|+\|w\|.
$$

Equality in Cauchy–Schwarz holds exactly when $v$ and $w$ are linearly dependent. See [[English/Lineare Algebra/06 - Skalarprodukt/Skalarprodukt|Inner products]].

### Orthogonal complements and orthogonal matrices

For every subspace $U$ of a finite-dimensional inner-product space,

$$
\dim U+\dim U^\perp=\dim V,\qquad (U^\perp)^\perp=U.
$$

A real matrix $Q$ is orthogonal exactly when $Q^TQ=I$; then $Q^{-1}=Q^T$, and $Q$ preserves inner products, norms, and angles. See [[English/Lineare Algebra/06 - Skalarprodukt/Orthogonale Matrix|Orthogonal matrices]].

### Gram–Schmidt

Every finite linearly independent list can be turned into an orthonormal basis for the same span. Dependent vectors can be skipped. See [[English/Lineare Algebra/06 - Skalarprodukt/Gram-Schmidt-Verfahren|Gram–Schmidt process]].

### Spectral theorem

For every real symmetric matrix $A=A^T$, there is an orthogonal matrix $Q$ such that

$$
Q^TAQ=\operatorname{diag}(\lambda_1,\dots,\lambda_n).
$$

All eigenvalues are real, and eigenvectors belonging to distinct eigenvalues are orthogonal. Over $\mathbb C$, every normal matrix can be diagonalized by a unitary change of basis. See [[English/Lineare Algebra/06 - Skalarprodukt/Spektralsatz|Spectral theorem]] and [[English/Lineare Algebra/06 - Skalarprodukt/Hauptachsentransformation|Principal-axis theorem]].

### Definiteness

For a real symmetric matrix, $A$ is positive definite exactly when all its eigenvalues are positive; it is positive semidefinite exactly when all eigenvalues are nonnegative. Nonpositive and negative eigenvalues give the corresponding negative definite and semidefinite criteria. See [[English/Lineare Algebra/06 - Skalarprodukt/Definitheit|Definiteness]].

For a symmetric matrix $\begin{pmatrix}a&b\\b&c\end{pmatrix}$, positive definiteness is equivalent to $a>0$ and $ac-b^2>0$.

## 07 · Matrix exponential

For a constant matrix $A$, the series

$$
e^{At}=\sum_{k=0}^{\infty}\frac{t^kA^k}{k!}
$$

converges and satisfies $\frac{d}{dt}e^{At}=Ae^{At}$. Therefore the solution of $\dot y=Ay$ with $y(0)=y_0$ is

$$
y(t)=e^{At}y_0.
$$

If $A=SDS^{-1}$ with $D=\operatorname{diag}(\lambda_i)$, then

$$
e^{At}=S\operatorname{diag}(e^{\lambda_i t})S^{-1}.
$$

See [[English/Lineare Algebra/05 - Eigenwerte/Matrixexponential|Matrix exponential]].
