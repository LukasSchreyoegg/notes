---
fach: Analysis
semester: 1
kapitel: "05 - Stetigkeit"
aliases: [stetige Funktion, continuity, continuous function]
tags: [analysis]
---
# Stetigkeit (continuity)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/continuity/)

Eine Funktion ist stetig, wenn kleine Änderungen der Eingabe kleine Änderungen des Funktionswerts bewirken. Ihr Graph hat an der Stelle keinen Sprung oder Loch.

## Definition
$f$ ist stetig in $x_0$, wenn

$$
\forall\varepsilon>0\;\exists\delta>0\;\forall x:
|x-x_0|<\delta\Rightarrow |f(x)-f(x_0)|<\varepsilon.
$$

Das ist dieselbe Bedingung wie beim [[Grenzwert einer Funktion]], nur dass der Grenzwert $f(x_0)$ sein muss.

## Rechenregeln
Summen, Produkte und Verkettungen stetiger Funktionen sind stetig. Ein Quotient ist dort stetig, wo der Nenner nicht null ist. Polynome sind überall stetig; rationale Funktionen auf ihrem Definitionsbereich.

## Folgenkriterium
$f$ ist stetig in $x_0$ genau dann, wenn für jede Folge $x_n\to x_0$ gilt: $f(x_n)\to f(x_0)$. Damit kann man Stetigkeit widerlegen, indem zwei Folgen gegen dieselbe Stelle gehen, ihre Bildfolgen aber verschiedene Grenzwerte haben.

## Beispiel
$f(x)=|x|$ ist in $0$ stetig, denn $||x|-0|=|x|$. Die Sprungfunktion $f(x)=0$ für $x<0$, $f(x)=1$ für $x\ge0$ ist bei $0$ unstetig: links und rechts sind die Grenzwerte verschieden.

## Was Stetigkeit garantiert
Auf einem abgeschlossenen, beschränkten Intervall nimmt eine stetige Funktion Minimum und Maximum an: [[Satz vom Maximum]]. Sie nimmt außerdem jeden Zwischenwert an: [[Zwischenwertsatz]].

## Typische Fehler
- „Stetig“ bedeutet nicht automatisch „differenzierbar“: $|x|$ ist bei $0$ nicht differenzierbar.
- Stetigkeit in einer Stelle verlangt auch, dass $f(x_0)$ definiert ist.
