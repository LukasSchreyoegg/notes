---
fach: Analysis
semester: 2
kapitel: "02 - Normierte Räume"
aliases: [Norm, Vektornorm, norm]
tags: [analysis]
---
# Norm (norm)

Eine Norm misst die Länge eines Vektors. Mit ihr lassen sich Abstände, Konvergenz und Fehler in Vektorräumen definieren.

## Definition
Eine Abbildung $\|\cdot\|:V\to[0,\infty)$ heißt Norm, wenn für $x,y\in V$ und $\lambda\in\mathbb K$ gilt:

1. $\|x\|=0\iff x=0$,
2. $\|\lambda x\|=|\lambda|\,\|x\|$,
3. $\|x+y\|\le\|x\|+\|y\|$.

Die Norm induziert eine Metrik $d(x,y)=\|x-y\|$, also einen Abstand: [[Metrischer Raum]].

## Beispiele in $\mathbb R^n$

$$
\|x\|_1=\sum_i|x_i|,\qquad
\|x\|_2=\sqrt{\sum_i|x_i|^2},\qquad
\|x\|_\infty=\max_i|x_i|.
$$

Alle messen Länge, aber unterschiedlich. Entsprechend können Kugeln verschiedene Formen haben.

## Konvergenz
$x_n\to x$ bezüglich einer Norm bedeutet $\|x_n-x\|\to0$. In $\mathbb R^n$ liefern alle Normen dieselben konvergenten Folgen, sind aber nicht identisch; siehe [[Äquivalenz von Normen]].

## Intuition
Eine Norm ist eine verallgemeinerte Länge. Die Dreiecksungleichung sagt, dass der direkte Weg nicht länger ist als zwei aufeinanderfolgende Wege.
