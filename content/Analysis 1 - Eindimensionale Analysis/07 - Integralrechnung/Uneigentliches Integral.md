---
fach: Analysis
semester: 1
kapitel: "07 - Integralrechnung"
aliases: [uneigentliches Integral, improper integral]
tags: [analysis]
---
# Uneigentliches Integral (improper integral)

Ein uneigentliches Integral reicht bis ins Unendliche oder hat eine unbeschränkte Funktion. Sein Wert ist per Definition ein Grenzwert; er kann endlich sein oder divergieren.

## Unendliche Grenze

$$
\int_a^\infty f(x)\,dx:=\lim_{R\to\infty}\int_a^R f(x)\,dx.
$$

Das Integral konvergiert genau dann, wenn dieser Grenzwert endlich existiert.

## Singularität am Rand
Ist $f$ bei $b$ unbeschränkt, definiert man

$$
\int_a^b f(x)\,dx:=\lim_{c\to b^-}\int_a^c f(x)\,dx.
$$

Liegt eine Singularität im Inneren, muss man dort aufteilen und beide Teilintegrale getrennt konvergieren lassen.

## p-Test
Für $\int_1^\infty x^{-p}\,dx$ gilt:

- konvergent für $p>1$,
- divergent für $p\le1$.

Zum Beispiel ist $\int_1^\infty x^{-2}dx=1$, während $\int_1^\infty x^{-1}dx$ divergiert.

## Verbindung zu Reihen
Bei einer positiven, fallenden Funktion vergleicht der Integraltest die Reihe $\sum f(n)$ mit $\int f(x)dx$. Beide konvergieren entweder gemeinsam oder divergieren gemeinsam: [[Konvergenzkriterien für Reihen]].

## Typische Fehler
- Eine Singularität im Inneren nicht aufteilen.
- Den Grenzwert durch Einsetzen der unendlichen Grenze behandeln.
- Bei $\int_{-\infty}^{\infty}$ nur einen Grenzwert bilden; beide Seiten müssen einzeln konvergieren.
