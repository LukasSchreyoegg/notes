---
fach: Lineare Algebra
semester: 1
kapitel: "06 - Inner products"
aliases: [Hauptachsentransformation, principal-axis transformation]
tags: [linear-algebra, english]
language: en
---
# Principal-axis transformation

A principal-axis transformation chooses coordinates along eigenvectors of a symmetric matrix. In those coordinates, a quadratic form has no mixed terms.

## Quadratic forms
For $q(x)=x^TAx$ with $A=A^T$, the [[English/Lineare Algebra/06 - Skalarprodukt/Spektralsatz|spectral theorem]] gives an orthogonal $Q$ with $Q^TAQ=D$. Set $x=Qy$. Then
$$
q(x)=y^TDy=\sum_i\lambda_i y_i^2.
$$
Each coordinate now contributes independently.

## Physical picture
For an ellipsoid, principal axes are the directions along which its shape stretches independently. In mechanics, the same idea diagonalizes the inertia tensor, simplifying rotational energy and angular momentum.

The signs of the diagonal entries determine whether the form is positive, negative, or mixed; see [[English/Lineare Algebra/06 - Skalarprodukt/Definitheit|definiteness]]. In dynamics, eigenvectors also identify [[English/Theoretische Physik 1 - Mechanik/06 - Kleine Schwingungen/Normalmoden|normal modes]].

**Typical mistake:** use a non-orthogonal eigenbasis and still assume lengths or angles are preserved.
