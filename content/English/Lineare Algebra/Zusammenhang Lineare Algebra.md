---
fach: Lineare Algebra
semester: 1
kapitel: "Connections"
aliases: [Zusammenhang Lineare Algebra, Linear Algebra connections]
tags: [linear-algebra, connections, english]
language: en
---
# How are the topics of linear algebra connected?

Linear algebra studies vector spaces and the maps between them. Matrices make those maps calculable; rank, kernel, determinant, and eigenvalues reveal different features of the same linear structure.

## The main path
Vector spaces and bases give coordinates. Matrices represent maps and turn equations into $Ax=b$. Row reduction exposes the rank; rank, kernel, image, and determinant then show whether information is lost. Eigenvectors find directions that remain aligned with the map. Inner products add lengths and angles, allowing symmetric maps to be diagonalized along perpendicular axes.

## 01 · Matrices and linear systems
[[English/Lineare Algebra/01 - Matrizen und LGS/Matrixprodukt|Matrix multiplication]] represents composition. A [[English/Lineare Algebra/01 - Matrizen und LGS/Lineares Gleichungssystem|linear system]] asks for an input that produces a required output. [[English/Lineare Algebra/01 - Matrizen und LGS/Gauß-Verfahren|Gaussian elimination]] reveals pivots, and [[English/Lineare Algebra/01 - Matrizen und LGS/Rang|rank]] counts independent constraints and reachable directions.

## 02 · Vector spaces
A [[English/Lineare Algebra/02 - Vektorräume/Vektorraum|vector space]] provides the objects and operations. [[English/Lineare Algebra/02 - Vektorräume/Gruppe|Groups]] describe the algebra behind reversible operations; [[English/Lineare Algebra/02 - Vektorräume/Permutation|permutations]] and their [[English/Lineare Algebra/02 - Vektorräume/Signum|signs]] later enter the determinant formula.
A [[English/Lineare Algebra/02 - Vektorräume/Unterraum|subspace]] is closed under the operations. [[English/Lineare Algebra/02 - Vektorräume/Erzeugnis|Spans]] build all combinations; [[English/Lineare Algebra/02 - Vektorräume/Lineare Unabhängigkeit|independence]] detects redundancy; [[English/Lineare Algebra/02 - Vektorräume/Basis und Dimension|a basis and dimension]] give a minimal coordinate system.

## 03 · Linear maps
A [[English/Lineare Algebra/03 - Lineare Abbildungen/Lineare Abbildung|linear map]] preserves combinations. Its [[English/Lineare Algebra/03 - Lineare Abbildungen/Kern|kernel]] contains erased directions and its [[English/Lineare Algebra/03 - Lineare Abbildungen/Bild|image]] contains reachable outputs. The [[English/Lineare Algebra/03 - Lineare Abbildungen/Dimensionssatz|rank–nullity theorem]] balances the two.
An [[English/Lineare Algebra/03 - Lineare Abbildungen/Inverse Matrix|inverse]] exists when no information is lost and every output is reached. A [[English/Lineare Algebra/03 - Lineare Abbildungen/Darstellungsmatrix|matrix representation]] depends on the chosen [[English/Lineare Algebra/03 - Lineare Abbildungen/Basiswechsel|basis]].

## 04 · Determinants
The [[English/Lineare Algebra/04 - Determinante/Determinante|determinant]] measures signed volume scaling and detects invertibility. [[English/Lineare Algebra/04 - Determinante/Determinante berechnen|Calculation methods]] turn that idea into an efficient procedure.

## 05 · Eigenvalues
An [[English/Lineare Algebra/05 - Eigenwerte/Eigenwert|eigenvalue]] is a scaling along a preserved direction. The [[English/Lineare Algebra/05 - Eigenwerte/Charakteristisches Polynom|characteristic polynomial]] finds the possible values. [[English/Lineare Algebra/05 - Eigenwerte/Diagonalisierbarkeit|Diagonalization]] works when eigenvectors form a basis; otherwise [[English/Lineare Algebra/05 - Eigenwerte/Trigonalisierung|triangularization]] or [[English/Lineare Algebra/05 - Eigenwerte/Jordansche Normalform|Jordan form]] records the remaining structure. The [[English/Lineare Algebra/05 - Eigenwerte/Matrixexponential|matrix exponential]] uses this structure to solve linear evolution equations.

## 06 · Inner products
An [[English/Lineare Algebra/06 - Skalarprodukt/Skalarprodukt|inner product]] defines geometry. [[English/Lineare Algebra/06 - Skalarprodukt/Gram-Schmidt-Verfahren|Gram–Schmidt]] builds orthonormal coordinates; [[English/Lineare Algebra/06 - Skalarprodukt/Orthogonale Matrix|orthogonal matrices]] preserve geometry. The [[English/Lineare Algebra/06 - Skalarprodukt/Spektralsatz|spectral theorem]] gives an orthogonal eigenbasis for symmetric matrices; [[English/Lineare Algebra/06 - Skalarprodukt/Hauptachsentransformation|principal axes]] and [[English/Lineare Algebra/06 - Skalarprodukt/Definitheit|definiteness]] follow.

## Key cross-connections
- **Rank, kernel, and determinant** detect the same loss of dimension: [[English/Lineare Algebra/Zusammenhang Invertierbarkeit|invertibility equivalences]].
- **Eigenvectors and basis changes** explain when the matrix becomes diagonal: [[English/Lineare Algebra/Zusammenhang Diagonalisierbarkeit|diagonalizability criteria]].
- **All core equivalences** are collected in [[English/Lineare Algebra/Zusammenhang Eigenschaften und Äquivalenzen|the properties map]].

Course overview: [[English/Lineare Algebra/Lineare Algebra - Überblick|Linear Algebra overview]]
German version: [[Lineare Algebra/Zusammenhang Lineare Algebra|German version]]
