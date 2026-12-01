---
fach: Lineare Algebra
semester: 1
kapitel: "02 - Vector spaces"
aliases: [Vektorraum, vector space]
tags: [linear-algebra, english]
language: en
---
# Vector space

A vector space is a collection of objects that can be added and scaled, with those operations behaving consistently. Vectors need not be arrows: polynomials and functions can also be vectors.

## Structure
A vector space $V$ over a field $K$ has vector addition and scalar multiplication. Addition makes $V$ an abelian [[English/Lineare Algebra/02 - Vektorräume/Gruppe|group]], and scalar multiplication obeys
$$
a(v+w)=av+aw,\qquad (a+b)v=av+bv,\qquad a(bv)=(ab)v,\qquad 1v=v.
$$
The zero vector and additive inverses are part of the additive group.

## Examples
$K^n$ is a vector space with componentwise operations. Polynomials of degree at most $d$ form a vector space; so do solutions of a homogeneous linear differential equation, because sums and scalar multiples remain solutions.

A [[English/Lineare Algebra/02 - Vektorräume/Unterraum|subspace]] is a smaller vector space inside $V$. [[English/Lineare Algebra/02 - Vektorräume/Erzeugnis|Spans]], [[English/Lineare Algebra/02 - Vektorräume/Lineare Unabhängigkeit|independence]], and [[English/Lineare Algebra/02 - Vektorräume/Basis und Dimension|bases]] describe how its directions are built.

**Typical mistake:** assuming vectors must have a fixed number of numeric components. The definition concerns the operations, not the appearance of the objects.
