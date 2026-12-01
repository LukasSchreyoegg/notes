---
fach: Lineare Algebra
semester: 1
kapitel: "02 - Vektorräume"
aliases: [Spann, linearer Spann, span]
tags: [lineare-algebra, erzeugnis]
---
# Erzeugnis (span)

Das Erzeugnis einer Vektormenge enthält genau die Vektoren, die sich aus ihr durch Addieren und Strecken bauen lassen.

## Definition
Für $S\subseteq V$ ist
$$
\langle S\rangle
=\left\{\sum_{j=1}^{n}a_js_j\ \middle|\ n\in\mathbb N,\ a_j\in K,\ s_j\in S\right\}.
$$
Es ist der kleinste [[Unterraum]] von $V$, der $S$ enthält.

- $a_j$ sind beliebige Skalare aus $K$.
- Nur endliche Linearkombinationen sind gemeint.
- Für $S=\emptyset$ gilt $\langle S\rangle=\{0\}$.

## Erklärung
**Ein Erzeuger kann überflüssig sein.**
Wenn einer schon Linearkombination der anderen ist, ändert sein Weglassen den Spann nicht.

**Mit einem LGS prüfen.**
Ob $v\in\langle v_1,\dots,v_n\rangle$ gilt, entscheidet die Lösbarkeit von $\sum a_iv_i=v$ ([[Lineares Gleichungssystem]]).

## Intuition
Im $\mathbb R^2$ erzeugt ein Nichtnullvektor eine Gerade durch den Ursprung. Zwei unabhängige Vektoren erzeugen die ganze Ebene. Das Erzeugnis hängt von den erzeugten Richtungen ab, nicht von der Anzahl der aufgelisteten Vektoren.

## Beispiel
$$
\left\langle
\begin{pmatrix}1\\0\end{pmatrix},
\begin{pmatrix}0\\1\end{pmatrix}
\right\rangle
=\mathbb R^2,
\qquad
\left\langle
\begin{pmatrix}1\\0\end{pmatrix},
\begin{pmatrix}2\\0\end{pmatrix}
\right\rangle
=\left\langle\begin{pmatrix}1\\0\end{pmatrix}\right\rangle.
$$
Der zweite Vektor in der rechten Menge ist nur das Doppelte des ersten.

## Typische Fehler
- Erzeugnis und Vektormenge gleichsetzen: Das Erzeugnis enthält alle ihre Linearkombinationen.
- Bei einer Menge nur positive Koeffizienten zulassen.
