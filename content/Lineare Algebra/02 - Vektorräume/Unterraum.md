---
fach: Lineare Algebra
semester: 1
kapitel: "02 - Vektorräume"
aliases: [Untervektorraum, Teilraum, subspace]
tags: [lineare-algebra]
---
# Unterraum (subspace)

Ein Unterraum ist ein Teil eines [[Vektorraum|Vektorraums]], aus dem man mit Addieren und Strecken nie herauskommt. Damit ist er selbst wieder ein Vektorraum. Im $\mathbb R^2$ und $\mathbb R^3$ sind das genau: der Nullpunkt, Geraden und Ebenen durch den Ursprung und der ganze Raum.

## Definition
Sei $V$ ein $K$-Vektorraum. Eine Teilmenge $U \subseteq V$ heißt **Unterraum**, wenn gilt:

$$
\begin{aligned}
&(1)\quad U \neq \emptyset \\
&(2)\quad \forall\, v, w \in U:\ v + w \in U \\
&(3)\quad \forall\, a \in K,\ v \in U:\ a v \in U
\end{aligned}
$$

- **(1)** In $U$ liegt mindestens ein Vektor.
- **(2)** Zwei beliebige Vektoren aus $U$ addiert ergeben wieder einen Vektor in $U$.
- **(3)** Ein Vektor aus $U$, mit irgendeiner Zahl gestreckt, gestaucht oder umgedreht, bleibt in $U$.

(2) und (3) zusammen heißen: $U$ ist **abgeschlossen** unter $+$ und $\cdot$.

![[Unterraum_Geraden.svg]]

## Erklärung
**Warum reichen drei Bedingungen?**
Rechenregeln wie $a(v + w) = av + aw$ gelten in ganz $V$, also auch in $U$. Prüfen muss man nur, dass man nicht aus $U$ herausfällt.

**$0$ liegt immer drin.**
(3) mit $a = 0$ ergibt $0 \cdot v = 0 \in U$.
→ Schnelltest: $0 \notin U \Rightarrow$ kein Unterraum.

**Schnitt ja, Vereinigung nein.**
- $U_1 \cap U_2$ ist immer ein Unterraum.
- $U_1 \cup U_2$ meist nicht: $e_1 + e_2$ fällt raus (rechtes Bild oben).

Weil Schnitte klappen, gibt es zu jeder Menge $S$ einen kleinsten Unterraum, der sie enthält: das [[Erzeugnis]] $\langle S \rangle$.

## Intuition
Unterraum = **flach** und **durch den Ursprung**.
- *Flach:* Addieren und Strecken erzeugen keine Krümmung.
- *Durch den Ursprung:* Strecken mit $0$ landet immer dort.

Eine verschobene Gerade ist ein Unterraum plus ein fester Vektor (affiner Raum). So sehen z. B. die Lösungen inhomogener LGS aus.

Das gilt auch für Funktionen: Die Lösungen einer homogenen linearen Differentialgleichung bilden einen Unterraum. Deshalb darf man Schwingungen und Wellen überlagern (Superposition).

## Beispiel
Ist $U = \{(x, y, z)^T \in \mathbb R^3 \mid x + 2y - z = 0\}$ ein Unterraum?

- **$0 \in U$:** $0 + 2 \cdot 0 - 0 = 0$ ✓
- **Summe** (umsortieren):
$$(v_1 + w_1) + 2(v_2 + w_2) - (v_3 + w_3) = \underbrace{(v_1 + 2v_2 - v_3)}_{=\,0} + \underbrace{(w_1 + 2w_2 - w_3)}_{=\,0} = 0$$
✓
- **Vielfaches** ($a$ ausklammern):
$$a v_1 + 2 a v_2 - a v_3 = a\,(v_1 + 2v_2 - v_3) = 0$$
✓

→ Unterraum, eine Ebene durch $0$. Allgemein ist jede Lösungsmenge von $Ax = 0$ ein Unterraum: der [[Kern]] von $A$.

Mit $= 1$ statt $= 0$: $0 \notin U$, also kein Unterraum.
