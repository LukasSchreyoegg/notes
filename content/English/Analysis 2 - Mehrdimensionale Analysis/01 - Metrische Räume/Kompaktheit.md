---
fach: Analysis
semester: 2
kapitel: "01 - Metric spaces"
aliases: [Kompaktheit, compactness]
tags: [analysis, english]
language: en
---
# Compactness

Compactness is a finiteness property: no matter how many open sets cover a compact set, finitely many of them already suffice.

## Definition
A set $K$ is compact if every open cover of $K$ has a finite subcover. In metric spaces, this is equivalent to sequential compactness: every sequence in $K$ has a convergent subsequence whose limit lies in $K$.

In $\mathbb R^n$, the Heine–Borel theorem says compact means closed and bounded. That equivalence is special to finite-dimensional Euclidean space.

## Why useful?
A continuous function on a compact set attains a maximum and minimum and is uniformly continuous. Compactness turns local control into global guarantees.

The [[English/Analysis 2 - Mehrdimensionale Analysis/01 - Metrische Räume/Stetigkeit in metrischen Räumen|continuity]] and [[English/Analysis 2 - Mehrdimensionale Analysis/02 - Normierte Räume/Norm|norm]] concepts provide the surrounding language. Compactness also appears in [[English/Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Satz vom Maximum|extreme value theorems]].

**Typical mistake:** use “closed and bounded” as a compactness test in an arbitrary metric space.
