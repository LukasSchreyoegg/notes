---
fach: Lineare Algebra
semester: 1
kapitel: "06 - Skalarprodukt"
aliases: [Spektraltheorem, spectral theorem]
tags: [lineare-algebra, spektralsatz]
---
# Spektralsatz (spectral theorem)

Der Spektralsatz sagt, wann sich eine Matrix mit orthogonalen oder unitären Eigenvektoren diagonal schreiben lässt.

## Aussage
Für eine reelle symmetrische Matrix $A=A^T$ gibt es eine orthogonale Matrix $Q$ mit
$$
Q^TAQ=\operatorname{diag}(\lambda_1,\dots,\lambda_n).
$$
Allgemeiner gilt über $\mathbb C$: Jede normale Matrix, also $A^*A=AA^*$, lässt sich durch einen unitären Basiswechsel diagonalisieren. Hier ist $A^*=\bar A^T$.

- Symmetrische reelle Matrizen haben nur reelle Eigenwerte.
- Eigenvektoren zu verschiedenen Eigenwerten stehen senkrecht.
- Der Spezialfall reell symmetrischer Matrizen heißt [[Hauptachsentransformation]].

## Warum stimmt das?
**Der Trick:** Eigenräume zu verschiedenen Eigenwerten sind orthogonal. Innerhalb eines mehrfachen Eigenraums erzeugt [[Gram-Schmidt-Verfahren|Gram-Schmidt]] eine Orthonormalbasis.

## Voraussetzungen – was ohne sie schiefgeht

| Voraussetzung | Ohne sie |
|---|---|
| Symmetrie über $\mathbb R$ | Eine nicht symmetrische Matrix muss keine orthogonale Eigenbasis haben |
| Normalität über $\mathbb C$ | Eine beliebige komplexe Matrix muss keine unitäre Eigenbasis besitzen |

## Intuition
Die Eigenrichtungen liefern senkrechte Achsen, entlang derer die Matrix nur streckt. Für symmetrische Matrizen sind diese Achsen immer zu finden.

## Beispiel
Für $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ sind $(1,1)^T$ und $(1,-1)^T$ Eigenvektoren zu $3$ und $1$. Nach Normierung bilden sie eine Orthonormalbasis, in der $A$ diagonal ist.

## Typische Fehler
- Über $\mathbb C$ symmetrisch ($A^T=A$) mit hermitesch ($A^*=A$) verwechseln.
- Den Spektralsatz auf jede Matrix anwenden; die Voraussetzungen gehören zur Aussage.
