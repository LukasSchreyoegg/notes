---
fach: Lineare Algebra
semester: 1
kapitel: "02 - Vektorräume"
aliases: [sgn, Vorzeichen einer Permutation, Fehlstellen, sign of a permutation]
tags: [lineare-algebra]
---
# Signum einer Permutation (sign)

Eine [[Permutation]] mischt die Zahlen $1, \dots, n$. Das Signum sagt nur eins: Ist dabei eine gerade oder eine ungerade Anzahl von Paaren verdreht worden? Ergebnis $+1$ oder $-1$.

**Schreibweise:** $\sigma = 2\,3\,1$ heißt $\sigma(1) = 2$, $\sigma(2) = 3$, $\sigma(3) = 1$.
Im Bild: oben $i$, unten $\sigma(i)$, eine Linie von $i$ nach $\sigma(i)$.

![[Signum_Kreuzungen.svg]]

## Definition
Eine **Fehlstelle** von $\sigma$ ist ein Paar $(i, j)$ mit
$$i < j \quad \text{und} \quad \sigma(i) > \sigma(j).$$
Mit $w(\sigma)$ = Anzahl der Fehlstellen ist
$$\operatorname{sgn}(\sigma) = (-1)^{w(\sigma)}.$$

- $i < j$, aber $\sigma(i) > \sigma(j)$: $i$ kommt vor $j$, sein Bild aber nach dem von $j$. Das Paar ist verdreht.
- $(-1)^{w(\sigma)}$: gerade Anzahl verdrehter Paare → $+1$, ungerade → $-1$.

## Erklärung
**Fehlstelle = Kreuzung.**
Beginnt die Linie von $i$ links von der von $j$ und endet rechts davon, müssen sich die beiden kreuzen. Fehlstellen zählen heißt Kreuzungen im Bild zählen.

**Ein Tausch kippt das Vorzeichen.**
Tauscht man nur $i$ und $j$, kreuzen sich diese beiden Linien einmal. Jede Linie dazwischen wird zweimal gekreuzt. Zusammen ungerade → $\operatorname{sgn} = -1$.

**Multiplikativ:**
$$\operatorname{sgn}(\sigma \tau) = \operatorname{sgn}(\sigma) \cdot \operatorname{sgn}(\tau)$$
Hintereinander ausführen = Bilder übereinanderstapeln. Die Kreuzungen addieren sich. Doppelte Kreuzungen lassen sich entwirren, aber nur paarweise. Gerade bleibt gerade.

→ Daraus folgt: $\operatorname{sgn}(\sigma) = (-1)^{\text{Anzahl Tausche}}$, egal wie man $\sigma$ in Tausche zerlegt.

## Intuition
Das Signum merkt sich nur, ob man insgesamt gerade oft oder ungerade oft getauscht hat. Wie beim Spiegeln: zweimal gespiegelt ist wieder richtig herum.

Genau deshalb wechselt die [[Determinante]] beim Tauschen zweier Spalten das Vorzeichen: Jeder Summand bekommt einen Tausch mehr.

## Beispiel
Alle Permutationen von $\{1, 2, 3\}$:

| $\sigma$ | Fehlstellen | $\operatorname{sgn}$ |
|---|---|---|
| $1\,2\,3$ | keine | $+1$ |
| $2\,3\,1$ | $(1,3),\ (2,3)$ | $+1$ |
| $3\,1\,2$ | $(1,2),\ (1,3)$ | $+1$ |
| $1\,3\,2$ | $(2,3)$ | $-1$ |
| $2\,1\,3$ | $(1,2)$ | $-1$ |
| $3\,2\,1$ | $(1,2),\ (1,3),\ (2,3)$ | $-1$ |

**Schneller per Tauschen:** so lange zwei Zahlen tauschen, bis alles sortiert ist.
- $2\,3\,1 \to 2\,1\,3 \to 1\,2\,3$: zwei Tausche → $+1$
- $3\,2\,1 \to 1\,2\,3$ ($1$ und $3$ tauschen): ein Tausch → $-1$
