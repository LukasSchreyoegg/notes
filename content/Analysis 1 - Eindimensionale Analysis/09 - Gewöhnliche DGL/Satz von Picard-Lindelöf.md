---
fach: Analysis
semester: 1
kapitel: "09 - Gewöhnliche DGL"
aliases: [Picard-Lindelöf-Satz, Satz von Cauchy-Lipschitz, Picard–Lindelöf theorem]
tags: [analysis]
---
# Satz von Picard-Lindelöf (Picard–Lindelöf theorem)

Der Satz sagt, wann ein Anfangswertproblem lokal genau eine Lösung besitzt. Stetigkeit liefert Existenz; lokale Lipschitz-Stetigkeit in der Zustandsvariablen sichert Eindeutigkeit.

## Aussage
Betrachte

$$
y'=F(x,y),\qquad y(x_0)=y_0.
$$

Ist $F$ in einer Umgebung von $(x_0,y_0)$ stetig und lokal Lipschitz-stetig bezüglich $y$, dann gibt es auf einem genügend kleinen Intervall um $x_0$ genau eine Lösung.

Ein hinreichendes Kriterium für die Lipschitz-Bedingung ist eine beschränkte partielle Ableitung $\partial F/\partial y$ in der Umgebung.

## Bedeutung
- Der Satz garantiert eine Lösung, gibt aber normalerweise keine geschlossene Formel.
- Eindeutigkeit bedeutet: Zwei Lösungen mit denselben Anfangsdaten können lokal nicht auseinanderlaufen.
- Die Intervalllänge ist lokal und hängt von Umgebung und Schranken ab.

## Beweisidee
Man schreibt die DGL als Integralgleichung und wendet den [[Banachscher Fixpunktsatz|Banachschen Fixpunktsatz]] auf den zugehörigen Integraloperator an. Der Fixpunkt ist die Lösung.

## Warum die Lipschitz-Bedingung zählt
Für $y'=\sqrt{|y|}$ mit $y(0)=0$ ist $F(y)$ stetig, aber nahe $0$ nicht Lipschitz-stetig. Es gibt mehrere Lösungen: $y(x)=0$ und Lösungen, die erst nach einer Wartezeit positiv werden. Eindeutigkeit kann also scheitern.

## Typischer Fehler
„$F$ stetig“ allein reicht nicht für Eindeutigkeit. Die Lipschitz-Bedingung bezieht sich auf die Zustandsvariable $y$.
