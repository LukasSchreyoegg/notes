---
fach: Analysis
semester: 1
kapitel: "08 - Funktionenfolgen"
aliases: [uniforme Konvergenz, uniform convergence]
tags: [analysis]
---
# Gleichmäßige Konvergenz (uniform convergence)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/uniform-convergence/)

Eine Funktionenfolge konvergiert gleichmäßig, wenn ein gemeinsamer Index $N$ die gewünschte Genauigkeit im ganzen Definitionsbereich garantiert.

## Definition
$f_n:D\to\mathbb R$ konvergiert gleichmäßig gegen $f$, wenn

$$
\forall\varepsilon>0\;\exists N\;\forall n\ge N\;\forall x\in D:
|f_n(x)-f(x)|<\varepsilon.
$$

$N$ darf von $\varepsilon$ abhängen, aber **nicht** von $x$. Bei punktweiser Konvergenz darf für jeden Punkt ein anderer Index nötig sein.

## Beispiel
Auf $[0,1]$ konvergiert $f_n(x)=x^n$ punktweise gegen $f(x)=0$ für $x<1$ und $f(1)=1$, aber nicht gleichmäßig: nahe $x=1$ bleibt $x^n$ lange groß.

Auf $[0,r]$ mit $0<r<1$ gilt dagegen $|x^n|\le r^n\to0$ gleichmäßig.

## Was gleichmäßige Konvergenz erhält
Wenn jedes $f_n$ stetig ist und $f_n\to f$ gleichmäßig, dann ist $f$ stetig. Außerdem darf man bei gleichmäßiger Konvergenz auf einem kompakten Intervall Grenzwert und Integral vertauschen.

Ableitungen darf man nicht automatisch vertauschen: Es braucht zusätzliche Voraussetzungen, etwa gleichmäßige Konvergenz der Ableitungen und Konvergenz an einem Punkt.

## Intuition
Stell dir den Graphen von $f_n$ vor: Der vertikale Abstand zum Grenzgraphen wird überall zugleich kleiner.

## Typischer Fehler
Für jedes feste $x$ einen Index $N(x)$ angeben. Das beweist nur punktweise Konvergenz. Siehe [[Zusammenhang Stetig, differenzierbar, integrierbar]].
