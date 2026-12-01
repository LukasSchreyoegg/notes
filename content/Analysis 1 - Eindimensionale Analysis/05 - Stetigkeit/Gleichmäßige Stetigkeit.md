---
fach: Analysis
semester: 1
kapitel: 05 - Stetigkeit
aliases:
  - gleichmäßig stetige Funktion
  - uniform continuity
tags:
  - analysis
---
# Gleichmäßige Stetigkeit (uniform continuity)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/continuity/)

Bei gleichmäßiger Stetigkeit funktioniert dieselbe Eingabe-Toleranz $\delta$ überall im Definitionsbereich. Bei gewöhnlicher Stetigkeit darf $\delta$ von der betrachteten Stelle abhängen.

## Definition
$f:D\to\mathbb R$ heißt gleichmäßig stetig, wenn

$$
\forall\varepsilon>0\;\exists\delta>0\;\forall x,y\in D:
|x-y|<\delta\Rightarrow |f(x)-f(y)|<\varepsilon.
$$

Vergleich: Bei Stetigkeit in $x_0$ hängt $\delta$ von $x_0$ ab; hier nicht.

## Beispiel
$f(x)=x^2$ ist auf jedem beschränkten Intervall gleichmäßig stetig, aber nicht auf ganz $\mathbb R$. Auf $\mathbb R$ gilt für $x,y$ nahe bei $n$, dass schon ein kleiner Abstand die Funktionswerte stark auseinanderziehen kann, weil $f'(x)=2x$ unbegrenzt wächst.

$f(x)=x$ ist auf $\mathbb R$ gleichmäßig stetig: Für jedes $\varepsilon$ wähle $\delta=\varepsilon$.

## Wichtiger Satz
Jede stetige Funktion auf einem kompakten Intervall $[a,b]$ ist gleichmäßig stetig (Satz von Heine-Cantor). Die Kompaktheit verhindert, dass lokal immer kleinere $\delta$ nötig werden.

## Intuition
Stetigkeit ist ein lokales Versprechen an jedem Punkt. Gleichmäßige Stetigkeit macht daraus eine gemeinsame Schrittweite für den ganzen Bereich.

## Typische Fehler
- Gleichmäßige Stetigkeit mit bloßer Stetigkeit verwechseln.
- Aus fehlender Beschränktheit des Definitionsbereichs auf fehlende gleichmäßige Stetigkeit schließen: $f(x)=x$ ist ein Gegenbeispiel.
