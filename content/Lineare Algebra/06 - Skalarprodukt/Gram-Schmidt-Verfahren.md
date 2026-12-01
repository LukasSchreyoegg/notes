---
fach: Lineare Algebra
semester: 1
kapitel: "06 - Skalarprodukt"
aliases: [Gram-Schmidt-Orthogonalisierung, Gram–Schmidt process]
tags: [lineare-algebra, methode, orthogonalitaet]
---
# Gram-Schmidt-Verfahren (Gram–Schmidt process)

Gram-Schmidt macht aus einer unabhängigen Vektorliste eine Orthonormalbasis desselben Unterraums.

## Welche Methode wann?
| Ausgangslage | Vorgehen |
|---|---|
| Unabhängige Vektoren, orthonormale Basis gesucht | Gram-Schmidt, dann normieren |
| Abhängige Vektoren | Einen Schritt mit $w_i=0$ überspringen |
| Eigenraum einer symmetrischen Matrix | Gram-Schmidt innerhalb dieses Eigenraums |

## Rezept
Für Vektoren $v_1,\dots,v_k$:
1. Setze $w_1=v_1$ und $u_1=w_1/\|w_1\|$.
2. Ziehe von jedem nächsten $v_i$ seine Projektionen auf die bereits gefundenen $u_j$ ab:
$$
w_i=v_i-\sum_{j<i}\langle u_j,v_i\rangle u_j.
$$
3. Falls $w_i\neq0$, normiere: $u_i=w_i/\|w_i\|$.

## Beispiel
Für $v_1=(1,1)^T$, $v_2=(1,0)^T$:
$$
u_1=\frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix},\qquad
w_2=v_2-\langle u_1,v_2\rangle u_1
=\frac12\begin{pmatrix}1\\-1\end{pmatrix}.
$$
Da $\|w_2\|=1/\sqrt2$, folgt
$$u_2=\frac1{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix}.$$
Probe: $\langle u_1,u_2\rangle=0$ und $\|u_1\|=\|u_2\|=1$.

## Intuition
Jeder neue Vektor wird von den alten Richtungen befreit. Übrig bleibt nur sein Anteil senkrecht zu ihnen. Die Ausgabe ist eine Orthonormalbasis. Als Spalten angeordnet entsteht eine [[Orthogonale Matrix|orthogonale Matrix]], etwa bei der [[Hauptachsentransformation]].

## Typische Fehler
- Auf die schon orthonormalisierten $u_j$ projizieren, nicht auf die ursprünglichen $v_j$.
- Den Restvektor normieren, obwohl er null ist.
