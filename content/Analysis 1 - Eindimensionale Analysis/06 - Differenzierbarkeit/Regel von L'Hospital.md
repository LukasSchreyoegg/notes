---
fach: Analysis
semester: 1
kapitel: "06 - Differenzierbarkeit"
aliases: [L'Hôpital-Regel, Hospitalregel, l'Hôpital's rule]
tags: [analysis]
---
# Regel von L'Hospital (l'Hôpital's rule)

Die Regel ersetzt einen schwierigen Quotientengrenzwert durch den Quotienten der Ableitungen. Sie hilft nur bei einer unbestimmten Form.

## Aussage: Form $0/0$
Seien $f,g$ in einer punktierten Umgebung von $x_0$ differenzierbar, $g'(x)\ne0$, und es gelte $f(x)\to0$, $g(x)\to0$. Existiert der Grenzwert

$$
\lim_{x\to x_0}\frac{f'(x)}{g'(x)}=L
$$

(auch $L=\pm\infty$), dann gilt $\lim_{x\to x_0}f(x)/g(x)=L$. Eine analoge Form gilt bei $x\to\infty$ und bei $\infty/\infty$.

## Beispiel

$$
\lim_{x\to0}\frac{e^x-1}{x}
=\lim_{x\to0}\frac{e^x}{1}=1.
$$

Vorher liegt die Form $0/0$ vor; nach Ableiten ist der Grenzwert direkt bestimmbar.

## Wann nicht?
Bei $1/0$ liegt keine unbestimmte Form vor; der Quotient kann gegen $\pm\infty$ gehen. Auch $0\cdot\infty$, $\infty-\infty$ und $1^\infty$ müssen erst in eine Quotientenform umgeschrieben werden.

## Typische Fehler
- Zähler und Nenner ableiten, obwohl keine Form $0/0$ oder $\infty/\infty$ vorliegt.
- Die Regel einmal anwenden, ohne erneut zu prüfen, ob der neue Quotient noch unbestimmt ist.
- Ableitung des Quotienten mit Quotientenregel verwechseln: L'Hospital vergleicht $f'/g'$, nicht $(f/g)'$.
