---
fach: Analysis
semester: 1
kapitel: "01 - Grundlagen"
aliases: [Induktionsbeweis, mathematical induction]
tags: [analysis]
---
# Vollständige Induktion (mathematical induction)

Induktion beweist eine Aussage für alle natürlichen Zahlen, indem man einen Startpunkt prüft und zeigt, dass jeder wahre Schritt den nächsten mitnimmt.

## Methode
Für eine Aussage $P(n)$:

1. **Induktionsanfang:** $P(n_0)$ direkt prüfen.
2. **Induktionsannahme:** Für ein beliebiges, aber festes $n\ge n_0$ annehmen, dass $P(n)$ gilt.
3. **Induktionsschritt:** Unter dieser Annahme $P(n+1)$ herleiten.

Dann gilt $P(n)$ für alle $n\ge n_0$. Die Annahme ist nur ein Zwischenschritt im Beweis, kein Zirkelschluss.

## Beispiel
Für $n\ge1$ gilt $1+2+\dots+n=\frac{n(n+1)}2$.

**Anfang:** Bei $n=1$ sind beide Seiten $1$.

**Schritt:** Angenommen, die Formel gilt bei $n$. Dann

$$
\begin{aligned}
1+\dots+n+(n+1)
&= \frac{n(n+1)}2+(n+1)\\
&= \frac{(n+1)(n+2)}2.
\end{aligned}
$$

Das ist die Formel für $n+1$.

## Intuition
Wie eine unendliche Reihe Dominosteine: Der erste fällt, und jeder gefallene Stein stößt den nächsten an. Deshalb fallen alle.

## Typische Fehler
- Der Induktionsanfang fehlt oder beginnt beim falschen $n_0$.
- Im Schritt wird $P(n+1)$ einfach behauptet, statt aus der Annahme $P(n)$ herzuleiten.
- Die Aussage wird für ein einzelnes $n$ geprüft, aber der Schritt für ein beliebiges $n$ nicht gezeigt.
