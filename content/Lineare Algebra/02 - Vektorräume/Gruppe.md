---
fach: Lineare Algebra
semester: 1
kapitel: "02 - Vektorräume"
aliases: [Gruppenstruktur, group]
tags: [lineare-algebra, gruppe]
---
# Gruppe (group)

Eine Gruppe beschreibt Rechenoperationen, bei denen man zusammensetzen und rückgängig machen kann. Vektorräume bauen auf einer abelschen Gruppe auf ([[Vektorraum]]).

## Definition
Eine Menge $G$ mit einer Verknüpfung $(a,b)\mapsto ab$ heißt Gruppe, wenn für alle $a,b,c\in G$ gilt:
$$
(ab)c=a(bc),\qquad
\exists e\in G:\ ea=ae=a,\qquad
\forall a\in G\ \exists a^{-1}\in G:\ aa^{-1}=a^{-1}a=e.
$$

- Die Verknüpfung ist abgeschlossen: $ab$ liegt wieder in $G$.
- Assoziativität erlaubt Klammern zu verschieben.
- $e$ ist das neutrale Element, $a^{-1}$ macht $a$ rückgängig.
- Falls zusätzlich $ab=ba$, heißt die Gruppe abelsch.

## Erklärung
**Warum ist Addition ein Sonderfall?**
Bei einer additiven Gruppe schreibt man $+$ statt Produkt, $0$ statt $e$ und $-a$ statt $a^{-1}$.

**Nicht jede vertraute Menge ist eine Gruppe.**
Die ganzen Zahlen unter Addition bilden eine abelsche Gruppe. Die positiven ganzen Zahlen unter Multiplikation sind keine Gruppe: Die meisten besitzen dort kein Inverses.

## Intuition
Symmetrien lassen sich hintereinander ausführen und rückgängig machen. Drehungen eines Quadrats bilden deshalb eine Gruppe. Permutationen sind ebenfalls Gruppen-Elemente ([[Permutation]]).

## Beispiel
Die von null verschiedenen reellen Zahlen mit Multiplikation bilden eine abelsche Gruppe: neutrales Element $1$, Inverses von $a$ ist $1/a$. Die ganzen Zahlen ohne null bilden unter Multiplikation keine Gruppe, weil etwa $2^{-1}=1/2$ nicht darin liegt.

## Typische Fehler
- Assoziativität mit Kommutativität verwechseln.
- Prüfen, ob ein Inverses existiert, ohne zu prüfen, ob es in $G$ liegt.
