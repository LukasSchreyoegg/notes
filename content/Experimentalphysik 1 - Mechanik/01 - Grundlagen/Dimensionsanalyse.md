---
fach: Experimentalphysik
semester: 1
kapitel: "01 - Grundlagen"
aliases: [Einheitenanalyse, dimensional analysis]
tags: [experimentalphysik, mechanik]
---
# Dimensionsanalyse (dimensional analysis)

Dimensionsanalyse prüft, welche Größen eine physikalische Gleichung enthalten darf. Sie findet nicht immer den Zahlenfaktor, aber oft die richtige Form.

## Grundregel
In einer Summe dürfen nur Größen gleicher Dimension stehen. Beide Seiten einer Gleichung müssen dieselbe Dimension haben.

Beispiele:
- $[x]=\mathrm m$, $[t]=\mathrm s$, $[v]=\mathrm{m/s}$.
- In $x=x_0+vt$ haben alle Terme die Dimension einer Länge.
- Einheiten darf man umrechnen; Dimensionen sind die physikalische Art der Größe.

## Skalierung mit Potenzen
Gesucht sei die Schwingungsdauer $T$ eines Pendels der Länge $l$ im Schwerefeld $g$. Nimm an $T\propto l^a g^b$. Dann

$$
[T]=[l]^a[g]^b
=\mathrm m^a(\mathrm{m/s^2})^b
=\mathrm m^{a+b}\mathrm s^{-2b}.
$$

Vergleich mit $[T]=\mathrm s$ gibt $a+b=0$ und $-2b=1$. Also $a=\tfrac12$, $b=-\tfrac12$:

$$
T=C\sqrt{\frac lg}.
$$

Die dimensionslose Konstante $C$ braucht eine genauere Theorie; beim Fadenpendel für kleine Winkel ist $C=2\pi$.

## Typische Fehler
- Einheiten nur am Ende einsetzen statt jede Gleichung zu prüfen.
- Aus passender Dimension schließen, dass die Gleichung sicher richtig ist: Mehrere Formeln können dieselben Dimensionen haben.
