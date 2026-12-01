---
fach: Lineare Algebra
semester: 1
kapitel: "02 - Vektorräume"
aliases: [Basis, Dimension, basis and dimension]
tags: [lineare-algebra, basis, dimension]
---
# Basis und Dimension (basis and dimension)

Eine Basis ist ein möglichst kleines Koordinatensystem für einen Vektorraum: Sie erzeugt den ganzen Raum und enthält keine überflüssige Richtung. Sie ist zugleich ein unabhängiges [[Erzeugnis]].

## Definition
Eine Menge $B\subseteq V$ heißt Basis, wenn sie
1. [[Lineare Unabhängigkeit|linear unabhängig]] ist und
2. $V$ erzeugt: $\langle B\rangle=V$.

In einem endlich erzeugten Vektorraum haben alle Basen gleich viele Elemente. Diese Zahl heißt $\dim V$.

- Erzeugen sorgt dafür, dass jeder Vektor Koordinaten bekommt.
- Unabhängigkeit sorgt dafür, dass diese Koordinaten eindeutig sind.

## Erklärung
**Zwei gleichwertige Tests.**
Eine Basis ist ein maximales unabhängiges System oder ein minimales Erzeugendensystem.

**Endliche Räume.**
In $K^n$ genügen bei genau $n$ Vektoren eine der beiden Prüfungen: [[Lineare Unabhängigkeit|unabhängig]] oder erzeugend. Die andere folgt daraus.

## Intuition
Die Standardbasis zeigt die Idee: In $\mathbb R^3$ reichen drei Achsenrichtungen, und jede Koordinate ist eindeutig. Ein anderer Satz aus drei unabhängigen Vektoren ist ein gekipptes Koordinatensystem.

## Beispiel
Die Vektoren $e_1=(1,0,0)^T$, $e_2=(0,1,0)^T$, $e_3=(0,0,1)^T$ sind unabhängig und erzeugen $\mathbb R^3$. Also bilden sie eine Basis und $\dim\mathbb R^3=3$.

Beim LGS $Ax=0$ gilt
$$
\dim\operatorname{Kern}(A)=n-\operatorname{rg}(A),
$$
also zählen freie Variablen die Dimension des Lösungsraums.

## Typische Fehler
- Ein Erzeugendensystem automatisch Basis nennen: Es kann abhängig sein.
- Koordinaten ohne festgelegte Reihenfolge der Basisvektoren angeben.
