---
fach: Lineare Algebra
semester: 1
kapitel: "02 - Vektorräume"
aliases: [Vertauschung, permutation]
tags: [lineare-algebra, permutation]
---
# Permutation (permutation)

Eine Permutation ordnet die Elemente einer endlichen Menge neu, ohne eines zu verlieren oder doppelt zu verwenden.

## Definition
Eine Permutation einer Menge $A$ ist eine bijektive Abbildung $\sigma:A\to A$. Für $A=\{1,\dots,n\}$ bilden alle Permutationen zusammen die symmetrische Gruppe $S_n$.

In Zykelschreibweise bedeutet $(1\,2\,3)$:
$$1\mapsto2,\quad 2\mapsto3,\quad 3\mapsto1,$$
während alle nicht genannten Elemente fest bleiben.

## Erklärung
**Verknüpfen heißt hintereinander ausführen.**
Bei $\sigma\tau$ wird zuerst $\tau$, dann $\sigma$ angewandt. Die Reihenfolge ist wichtig: Permutationen vertauschen im Allgemeinen nicht.

**Jede Permutation zerfällt in Zyklen.**
Jeder Startwert wird so lange abgebildet, bis die Folge wieder beim Start landet. So entstehen disjunkte Zyklen.

## Intuition
Eine Permutation ist ein Umordnen von Plätzen. Sie bildet die Grundlage des [[Signum|Vorzeichens einer Permutation]] und der Summanden in der [[Determinante]].

## Beispiel
Für $A=\{1,2,3\}$ vertauscht $(1\,2)$ die ersten beiden Zahlen und lässt $3$ fest. Der Zyklus $(1\,2\,3)$ verschiebt alle drei Plätze. In $S_3$ gibt es $3!=6$ Permutationen.

## Typische Fehler
- Bei $\sigma\tau$ zuerst die linke Permutation anwenden.
- Eine Zykelschreibweise als Liste aller Bilder lesen; nicht genannte Elemente bleiben fest.
