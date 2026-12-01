---
fach: Lineare Algebra
semester: 1
kapitel: "02 - Vector spaces"
aliases: [Gruppe, group]
tags: [linear-algebra, english]
language: en
---
# Group

A group is a set where one operation can be combined consistently and undone. It is the basic language for symmetry and reversible algebraic operations.

## Definition
A set $G$ with an operation $*$ is a group if:
1. **Closure:** $a*b\in G$ for all $a,b\in G$.
2. **Associativity:** $(a*b)*c=a*(b*c)$.
3. **Identity:** an element $e$ satisfies $e*a=a*e=a$.
4. **Inverse:** every $a$ has an element $a^{-1}$ with $a*a^{-1}=a^{-1}*a=e$.

If also $a*b=b*a$, the group is **abelian**.

## Examples
The integers with addition form an abelian group: $0$ is the identity and $-a$ reverses $a$. The nonzero real numbers with multiplication form another. All real numbers under multiplication do not form a group because $0$ has no multiplicative inverse.

The additive part of a [[English/Lineare Algebra/02 - Vektorräume/Vektorraum|vector space]] is an abelian group. Permutations also form a group under composition, which is why [[English/Lineare Algebra/02 - Vektorräume/Permutation|permutations]] are useful in the determinant formula.

**Typical mistake:** assuming that a familiar operation automatically has inverses. The set matters as much as the operation.
