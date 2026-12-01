---
fach: Analysis
semester: 1
kapitel: "02 - Folgen"
aliases: [monotone Konvergenz, monotone sequence]
tags: [analysis]
---
# Monotone Folge (monotone sequence)

Monotonie verhindert Richtungswechsel. Eine monotone Folge konvergiert genau dann, wenn sie auf der Bewegungsseite beschränkt bleibt.

## Definition
$(a_n)$ heißt **monoton wachsend**, wenn $a_n\le a_{n+1}$ für alle $n$, und **monoton fallend**, wenn $a_n\ge a_{n+1}$. „Monoton“ umfasst oft beide Fälle.

## Satz: monotone Konvergenz
Jede monoton wachsende und nach oben beschränkte Folge konvergiert. Ihr Grenzwert ist

$$
\lim_{n\to\infty}a_n=\sup\{a_n:n\in\mathbb N\}.
$$

Entsprechend konvergiert eine monoton fallende, nach unten beschränkte Folge gegen ihr Infimum.

**Warum?** Das Supremum $s$ ist die kleinste obere Schranke. Für jedes $\varepsilon>0$ kann daher ein Folgenglied größer als $s-\varepsilon$ sein. Wegen des Wachstums liegen alle späteren Glieder zwischen $s-\varepsilon$ und $s$.

## Beispiel
Sei $a_n=1-2^{-n}$. Dann wächst $a_n$ und $a_n<1$. Außerdem liegt jedes Folgenglied beliebig nahe an $1$, denn $1-a_n=2^{-n}\to0$. Also ist $a_n\to1$.

## Wann reicht Monotonie nicht?
$a_n=n$ ist monoton wachsend, aber nicht nach oben beschränkt und divergiert gegen $+\infty$. Beschränktheit ohne Monotonie reicht ebenfalls nicht: $(-1)^n$ oszilliert. Siehe [[Häufungspunkt und Bolzano-Weierstraß]].

## Verbindung zum Supremum
Der Beweis nutzt die Vollständigkeit von $\mathbb R$: Jede nichtleere, beschränkte Menge reeller Zahlen hat ein Supremum. Siehe [[Supremum und Infimum]].
