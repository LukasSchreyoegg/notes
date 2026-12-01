---
fach: Analysis
semester: 1
kapitel: "02 - Folgen"
aliases: [Cauchy-Folge, Cauchy-Kriterium, Cauchy sequence]
tags: [analysis]
---
# Cauchy-Folge (Cauchy sequence)

Eine Cauchy-Folge hat Glieder, die sich untereinander beliebig nahe kommen. Man muss den Grenzwert dabei noch nicht kennen.

## Definition
Eine Folge $(a_n)$ in $\mathbb C$ heißt Cauchy-Folge, wenn

$$
\forall\varepsilon>0\;\exists N\in\mathbb N\;\forall m,n>N:
|a_n-a_m|<\varepsilon.
$$

Ab einem passenden Index liegen also **alle** Folgenglieder nahe beieinander.

## Zusammenhang mit Konvergenz
Jede konvergente Folge ist Cauchy: Wenn $a_n\to a$, liegen spätere Glieder beide nahe bei $a$, also nahe beieinander.

Umgekehrt gilt das in $\mathbb R$ und $\mathbb C$, weil diese Räume vollständig sind. In $\mathbb Q$ kann eine Cauchy-Folge gegen eine irrationale Zahl streben und hat dann keinen Grenzwert in $\mathbb Q$.

## Beispiel
$a_n=1+\frac1n$ ist Cauchy, denn

$$
|a_n-a_m|=\left|\frac1n-\frac1m\right|\le\frac1n+\frac1m<\frac2N
$$

für $m,n>N$. Wähle $N>2/\varepsilon$; dann ist der Abstand kleiner als $\varepsilon$. Der Grenzwert muss für diesen Nachweis nicht bekannt sein.

## Intuition
Konvergenz fragt: „Kommen alle Glieder nahe an einen festen Punkt?“ Cauchy fragt: „Kommen die Glieder nahe zueinander?“ In vollständigen Räumen sind diese Fragen gleichwertig.

## Typischer Fehler
„Die Abstände aufeinanderfolgender Glieder werden klein“ reicht nicht: Bei $a_n=\sum_{k=1}^n1/k$ gilt $a_{n+1}-a_n\to0$, aber die Folge ist nicht Cauchy.
