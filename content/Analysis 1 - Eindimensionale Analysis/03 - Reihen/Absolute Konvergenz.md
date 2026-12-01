---
fach: Analysis
semester: 1
kapitel: "03 - Reihen"
aliases: [absolute Konvergenz, absolute convergence]
tags: [analysis]
---
# Absolute Konvergenz (absolute convergence)

Eine Reihe konvergiert absolut, wenn selbst die Beträge ihrer Summanden eine endliche Summe ergeben. Dann ist die Konvergenz stabil gegenüber jeder Umordnung.

## Definition
$\sum a_n$ heißt absolut konvergent, wenn $\sum |a_n|$ konvergiert.

**Satz.** Absolute Konvergenz impliziert Konvergenz. Für reelle oder komplexe Reihen darf man eine absolut konvergente Reihe beliebig umordnen; der Wert bleibt gleich.

## Warum?
Für jede endliche Menge von Summanden ist der Betrag der Summe höchstens die Summe der Beträge:

$$
\left|\sum_{n=p}^{q}a_n\right|\le\sum_{n=p}^{q}|a_n|.
$$

Wenn die Betragsreihe konvergiert, werden ihre Reststücke beliebig klein. Damit erfüllen die Partialsummen von $\sum a_n$ die [[Cauchy-Folge|Cauchy-Bedingung]].

## Absolut oder nur bedingt?
Die alternierende harmonische Reihe

$$
\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}n
$$

konvergiert nach Leibniz, aber nicht absolut, weil $\sum1/n$ divergiert. Sie ist **bedingt konvergent**; ihre Umordnung kann den Reihenwert verändern.

## Zusammenhang
Erst prüft man oft die Betragsreihe mit Quotienten-, Wurzel- oder Vergleichstest: [[Konvergenzkriterien für Reihen]]. Potenzreihen werden innerhalb ihres Konvergenzradius sogar absolut konvergent: [[Potenzreihe]].

## Typischer Fehler
Konvergenz und absolute Konvergenz gleichsetzen. Bei alternierenden Reihen ist das ein echter Unterschied.
