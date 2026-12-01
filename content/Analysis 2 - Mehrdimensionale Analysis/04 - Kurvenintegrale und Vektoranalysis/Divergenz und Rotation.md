---
fach: Analysis
semester: 2
kapitel: "04 - Kurvenintegrale und Vektoranalysis"
aliases: [Divergenz, Rotation, curl, divergence]
tags: [analysis]
---
# Divergenz und Rotation (divergence and curl)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/vector-calculus/divergence-curl/)

Divergenz und Rotation beschreiben zwei lokale Eigenschaften eines Vektorfelds: Quellen oder Senken einerseits, Wirbel andererseits.

## Definition in $\mathbb R^3$
Für $F=(F_1,F_2,F_3)$:

$$
\operatorname{div}F=\nabla\cdot F
=\frac{\partial F_1}{\partial x}+\frac{\partial F_2}{\partial y}+\frac{\partial F_3}{\partial z},
$$

$$
\operatorname{rot}F=\nabla\times F
=\begin{pmatrix}
\partial_yF_3-\partial_zF_2\\
\partial_zF_1-\partial_xF_3\\
\partial_xF_2-\partial_yF_1
\end{pmatrix}.
$$

In zwei Dimensionen hat die Rotation die skalare Komponente $\partial_xF_2-\partial_yF_1$.

## Bild im Kopf
- Positive Divergenz: lokal fließt mehr hinaus als hinein (Quelle).
- Negative Divergenz: lokal sammelt sich Fluss (Senke).
- Rotation: lokale Wirbelneigung des Feldes.

## Zusammenhang mit Potentialen
Für ein Gradientenfeld $F=\nabla\phi$ gilt $\operatorname{rot}F=0$ (bei hinreichender Glattheit). Auf geeigneten Gebieten kann man daraus ein Potential folgern: [[Konservatives Vektorfeld]] und [[Poincaré-Lemma]].

## Beispiel
$F(x,y,z)=(x,y,z)$ hat $\operatorname{div}F=3$ und $\operatorname{rot}F=0$: überall Quelle, aber kein lokaler Wirbel.

## Typischer Fehler
Divergenz ist ein Skalar, Rotation ein Vektor in $\mathbb R^3$ (in $\mathbb R^2$ ein Skalar). Die Vorzeichen hängen von der Reihenfolge der partiellen Ableitungen ab.
