---
fach: Analysis
semester: 2
kapitel: "01 - Metrische Räume"
aliases: [metrischer Raum, metric space]
tags: [analysis]
---
# Metrischer Raum (metric space)

Ein metrischer Raum ist eine Menge, in der Abstände sinnvoll definiert sind. Damit lassen sich Konvergenz, Offenheit und Stetigkeit unabhängig von Koordinaten beschreiben.

## Definition
Eine Abbildung $d:X\times X\to[0,\infty)$ heißt **Metrik**, wenn für alle $x,y,z\in X$ gilt:

1. $d(x,y)=0\iff x=y$,
2. $d(x,y)=d(y,x)$,
3. $d(x,z)\le d(x,y)+d(y,z)$.

Das Paar $(X,d)$ ist dann ein metrischer Raum.

## Beispiele
- Auf $\mathbb R^n$: euklidischer Abstand $d(x,y)=\sqrt{\sum_i(x_i-y_i)^2}$.
- Auf einem Funktionenraum: $d(f,g)=\sup_{x\in D}|f(x)-g(x)|$, wenn dieses Supremum endlich ist.
- Die diskrete Metrik: $d(x,y)=0$ bei $x=y$ und $1$ sonst.

Die Wahl des Abstands beeinflusst, welche Folgen konvergieren und welche Mengen offen sind.

## Offene Kugeln
Mit $r>0$ heißt

$$
B_r(x)=\{y\in X\mid d(x,y)<r\}
$$

die offene Kugel um $x$. Sie ist die Grundform, aus der Offenheit in metrischen Räumen definiert wird: [[Offene und abgeschlossene Mengen]].

## Intuition
Eine Metrik braucht keine Koordinaten, aber sie muss die vertrauten Abstandseigenschaften erfüllen. Dreiecksungleichung heißt: Der direkte Weg ist nicht länger als ein Umweg.
