---
fach: Analysis
semester: 1
aliases: [MWS, Mittelwertsatz der Differentialrechnung, Satz von Rolle, mean value theorem]
tags: [analysis, satz]
---
# Mittelwertsatz (mean value theorem)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/derivative/)

Irgendwo zwischen $a$ und $b$ ist die Steigung genau so groß wie die durchschnittliche Steigung.

## Aussage
Sei $f: [a,b] \to \mathbb R$ stetig und auf $(a,b)$ differenzierbar. Dann gibt es ein $x_0 \in (a,b)$ mit

$$f'(x_0) = \frac{f(b) - f(a)}{b - a}$$

- rechts: Steigung der Sekante = durchschnittliche Steigung auf $[a,b]$
- links: Steigung der Tangente an der Stelle $x_0$
- „es gibt ein $x_0$“: mindestens eins – wo genau, sagt der Satz nicht

**Die Idee in drei Schritten:**
1. Sekante durch $(a, f(a))$ und $(b, f(b))$ legen.
2. Parallel verschieben, bis sie den Graphen gerade noch berührt.
3. Dort ist sie Tangente, hat also dieselbe Steigung.

![[Mittelwertsatz.svg]]

## Warum stimmt das?
**Sonderfall zuerst (Satz von Rolle).**
Ist $f(a) = f(b)$, gibt es ein $x_0$ mit $f'(x_0) = 0$.
- $f$ stetig auf $[a,b]$ → Maximum und Minimum werden angenommen ([[Satz vom Maximum]]).
- Ist $f$ nicht konstant, liegt eins davon innen. Dort ist die Tangente waagerecht.

**Dann den allgemeinen Fall kippen.**
Sekante abziehen:
$$F(x) = f(x) - \frac{f(b) - f(a)}{b - a}\,(x - a)$$
Jetzt ist $F(a) = f(a) = F(b)$ (mittleres Bild). Rolle liefert $F'(x_0) = 0$, also
$$f'(x_0) - \frac{f(b) - f(a)}{b - a} = 0.$$

**Der Trick:** den allgemeinen Fall so umbauen, dass der Sonderfall passt.

**Voraussetzungen – was ohne sie schiefgeht**

| fehlt | Gegenbeispiel |
|---|---|
| differenzierbar | $\lvert x \rvert$ auf $[-1,1]$: Sekante hat Steigung $0$, $f'$ ist aber nur $\pm 1$ (rechtes Bild) |
| stetig am Rand | $f(x) = x$ auf $[0,1)$, aber $f(1) = 0$: Sekante hat Steigung $0$, überall $f' = 1$ |

## Intuition
Wer in 2 Stunden 200 km fährt, fährt irgendwann genau 100 km/h – egal wie er unterwegs beschleunigt und bremst.

Der MWS ist [[Taylorentwicklung|Taylor]] nullter Ordnung: $f(b) = f(a) + f'(x_0)(b - a)$.

## Folgerungen
Der MWS übersetzt Wissen über $f'$ in Wissen über $f$. Jedes Mal mit $f(y) - f(x) = f'(x_0)(y - x)$:

| Folgerung | warum |
|---|---|
| $f' = 0$ auf $(a,b)$ ⇒ $f$ konstant | $f(y) - f(x) = 0 \cdot (y - x) = 0$ |
| $f' \geq 0$ ⇒ $f$ monoton wachsend | für $y > x$: $f(y) - f(x) = \underbrace{f'(x_0)}_{\geq 0}\underbrace{(y - x)}_{> 0} \geq 0$ |
| $\lvert f' \rvert \leq L$ ⇒ $\lvert f(y) - f(x) \rvert \leq L\,\lvert y - x \rvert$ | beschränkte Steigung → beschränkter Zuwachs |

Die erste Zeile ist der Grund, warum sich zwei Stammfunktionen nur um eine Konstante unterscheiden.

## Beispiel
**Zeige:** $\lvert \sin x - \sin y \rvert \leq \lvert x - y \rvert$ für alle $x, y \in \mathbb R$.

MWS für $\sin$ zwischen $x$ und $y$:
$$\sin x - \sin y = \cos(x_0)\,(x - y)$$
Mit $\lvert \cos x_0 \rvert \leq 1$ folgt die Behauptung. Fertig – $x_0$ muss man nie ausrechnen.

## Typische Fehler
- $x_0$ ausrechnen wollen. Der Satz sagt nur, dass es existiert.
- Differenzierbarkeit nicht prüfen (Betrag, Wurzel bei $0$).
