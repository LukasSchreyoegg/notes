---
fach: Analysis
semester: 1
kapitel: "03 - Reihen"
aliases: [Reihenkriterien, convergence tests, series tests]
tags: [analysis]
---
# Konvergenzkriterien für Reihen (convergence tests)

Ein Konvergenzkriterium vergleicht eine Reihe mit einer bekannten oder leichteren Reihe. Vor jedem Test lohnt sich der schnelle Check $a_n\to0$.

## Welche Methode wann?
| Situation | Kriterium | Schluss |
|---|---|---|
| $a_n\ge0$, Vergleich bekannt | Majoranten-/Minorantenkriterium | kleinere als konvergente Reihe konvergiert; größere als divergente divergiert |
| Quotienten werden einfach | Quotientenkriterium | Grenzwert $<1$: absolut konvergent; $>1$: divergent |
| $n$-te Wurzel einfach | Wurzelkriterium | Grenzwert $<1$: absolut konvergent; $>1$: divergent |
| Vorzeichen wechseln, Betrag fällt gegen $0$ | Leibniz-Kriterium | Reihe konvergiert |
| allgemeine Summanden | notwendiges Kriterium | $a_n\not\to0$ bedeutet Divergenz |

## Kriterien
**Vergleich:** Sind ab einem Index $0\le a_n\le b_n$ und $\sum b_n$ konvergent, dann konvergiert $\sum a_n$. Sind $0\le b_n\le a_n$ und $\sum b_n$ divergent, divergiert $\sum a_n$.

**Quotient:** Für $L=\lim |a_{n+1}/a_n|$ gilt absolute Konvergenz bei $L<1$ und Divergenz bei $L>1$. Bei $L=1$ entscheidet der Test nicht.

**Wurzel:** Für $L=\limsup\sqrt[n]{|a_n|}$ gelten dieselben Schlüsse: $L<1$ absolut konvergent, $L>1$ divergent.

**Leibniz:** Wenn $a_n\ge0$, $a_n\downarrow0$, dann konvergiert $\sum(-1)^na_n$. Der Fehler nach $N$ Summanden ist höchstens $a_{N+1}$.

## Beispiel
$\sum_{n=1}^{\infty}\frac1{n^2}$ konvergiert per Vergleich mit dem Integral $\int_1^\infty x^{-2}\,dx=1$. Dagegen divergiert $\sum1/n$, obwohl die Summanden gegen null gehen.

## Typische Fehler
- Quotienten- oder Wurzeltest mit Grenzwert $1$ als Beweis verwenden: Dann braucht man ein anderes Kriterium.
- Beim Vergleich die Ungleichungsrichtung verwechseln.
- Leibniz anwenden, ohne Monotonie und Grenzwert $0$ beiderseits zu prüfen.
