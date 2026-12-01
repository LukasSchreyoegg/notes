---
fach: Lineare Algebra
semester: 1
kapitel: "06 - Skalarprodukt"
aliases: [inner product, euklidisches Skalarprodukt]
tags: [lineare-algebra, skalarprodukt]
---
# Skalarprodukt (inner product)

Ein Skalarprodukt ergänzt einen Vektorraum um Längen, Winkel und den Begriff „senkrecht“.

## Definition
Auf einem reellen Vektorraum $V$ ist ein Skalarprodukt eine Abbildung $\langle\cdot,\cdot\rangle:V\times V\to\mathbb R$, die bilinear, symmetrisch und positiv definit ist:
$$
\langle av+bw,z\rangle=a\langle v,z\rangle+b\langle w,z\rangle,\quad
\langle v,w\rangle=\langle w,v\rangle,\quad
\langle v,v\rangle>0\ \text{für }v\neq0.
$$
Im $\mathbb R^n$ ist das Standardskalarprodukt $\langle v,w\rangle=v^Tw$.

Daraus folgen Norm und Winkel:
$$
\|v\|=\sqrt{\langle v,v\rangle},\qquad
\cos\alpha=\frac{\langle v,w\rangle}{\|v\|\|w\|}.
$$

## Erklärung
**Senkrechtstehen.**
$v$ und $w$ sind orthogonal, wenn $\langle v,w\rangle=0$.

**Komplexe Vektoren.**
Dort wird im ersten Argument konjugiert: $\langle v,w\rangle=\bar v^Tw$. So bleibt $\langle v,v\rangle$ reell und nichtnegativ.

## Intuition
Das Skalarprodukt misst, wie viel von einem Vektor in Richtung des anderen zeigt. Es bildet die Grundlage für [[Gram-Schmidt-Verfahren|Orthogonalisieren]] und [[Orthogonale Matrix|orthogonale Matrizen]]. Seine Positivität ist ein Fall von [[Definitheit]].

## Beispiel
Für $v=(1,0)^T$ und $w=(1,1)^T$ gilt
$$
\langle v,w\rangle=1,\quad \|v\|=1,\quad \|w\|=\sqrt2,
\quad \cos\alpha=\frac1{\sqrt2}.
$$
Also ist $\alpha=45^\circ$.

## Typische Fehler
- Im Komplexen die Konjugation weglassen.
- Skalarprodukt und Erzeugnis mit derselben Klammernotation verwechseln.
